import { BadRequestException, Injectable, NotFoundException, Logger } from '@nestjs/common';
import { Complaint } from '../complaints/complaint.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, isValidObjectId } from 'mongoose';
import { Work, WorkDocument } from './work.schema';
import { WorkPdfDownload, WorkPdfDownloadDocument } from './work-pdf-download.schema';
import { TenantDocument } from '../tenants/tenant.schema';
import { WorkStatus } from '../../shared/types';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class WorksService {
  private readonly logger = new Logger(WorksService.name);

  constructor(
    @InjectModel(Work.name) private workModel: Model<WorkDocument>,
    @InjectModel(WorkPdfDownload.name) private pdfDownloadModel: Model<WorkPdfDownloadDocument>,
    private notificationsService: NotificationsService,
    @InjectModel(Complaint.name) private complaints: Model<Complaint>,
  ) {}

  private toObjectId(id: string) {
    return isValidObjectId(id) ? new Types.ObjectId(id) : id;
  }

  private async workFields(tenant: TenantDocument, input: any, current?: Work) {
    const data: Record<string, any> = {};
    for (const key of ['title', 'description', 'category', 'areaId', 'budget', 'location',
      'images', 'beforeAfter', 'status', 'isPublished']) {
      if (input[key] !== undefined) data[key] = input[key];
    }
    let received = current?.complaintDate;
    if (input.complaintId !== undefined) {
      if (input.complaintId === null || input.complaintId === '') {
        data.complaintId = data.complaintDate = null;
        received = undefined;
      } else {
        if (typeof input.complaintId !== 'string' || !isValidObjectId(input.complaintId)) {
          throw new BadRequestException('Invalid complaint ID');
        }
        const complaint = await this.complaints.findOne({
          _id: input.complaintId, tenantId: tenant._id,
        }).select('createdAt').lean<{ _id: Types.ObjectId; createdAt: Date }>();
        if (!complaint?.createdAt) throw new BadRequestException('Complaint or received date unavailable');
        received = complaint.createdAt.toLocaleDateString('sv-SE', { timeZone: 'Asia/Kolkata' });
        data.complaintId = complaint._id;
        data.complaintDate = received;
      }
    }
    for (const key of ['startDate', 'endDate'] as const) {
      const value = input[key];
      if (value === undefined) continue;
      if (value === null || value === '') {
        data[key] = null;
        continue;
      }
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
          !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
        throw new BadRequestException('Enter a valid work date (YYYY-MM-DD)');
      }
      data[key] = value;
    }
    const start = input.startDate === undefined ? current?.startDate : data.startDate;
    const end = input.endDate === undefined ? current?.endDate : data.endDate;
    const status = data.status ?? current?.status;
    if (received && start && start < received) throw new BadRequestException('Work cannot start before the complaint date');
    if (end && (!start || end < start)) throw new BadRequestException('End date requires a start date on or before it');
    if (received && !start && [WorkStatus.IN_PROGRESS, WorkStatus.COMPLETED].includes(status)) {
      throw new BadRequestException('Enter the work start date');
    }
    if (received && status === WorkStatus.COMPLETED && !end) throw new BadRequestException('Enter the work end date');
    return data;
  }

  async logPdfDownload(tenant: TenantDocument, data: any) {
    return this.pdfDownloadModel.create({ tenantId: tenant._id, ...data });
  }

  async getPdfDownloads(tenant: TenantDocument) {
    return this.pdfDownloadModel.find({ tenantId: tenant._id }).sort({ createdAt: -1 }).limit(100).lean();
  }

  async create(tenant: TenantDocument, input: any) {
    const data = await this.workFields(tenant, input);
    const created = await this.workModel.create({ ...data, tenantId: tenant._id, pdfEnabled: false });
    this.notificationsService.sendQuickPush(tenant, {
      title: 'नया विकास कार्य (New Work Added)',
      body: created.title || 'नया विकास कार्य जोड़ा गया है।',
      type: 'work',
      data: { workId: created._id.toString() },
    });
    return created;
  }

  async findAll(tenant: TenantDocument, filters: { status?: WorkStatus; areaId?: string; category?: string; page?: number; limit?: number }) {
    const { status, areaId, category, page = 1, limit = 20 } = filters;
    const query: any = { tenantId: tenant._id, isPublished: true };
    if (status) query.status = status;
    if (areaId) query.areaId = areaId;
    if (category) {
      const cats = category.split(',').map((c) => c.trim()).filter(Boolean);
      if (cats.length > 1) query.category = { $in: cats };
      else if (cats.length === 1) query.category = cats[0];
    }

    const [data, total] = await Promise.all([
      this.workModel.find(query).select('+complaintId')
        .populate('areaId', 'name')
        .populate('complaintId', 'complaintNumber')
        .sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      this.workModel.countDocuments(query),
    ]);
    return { data, total, page, limit };
  }

  async linkedComplaint(tenant: TenantDocument, id: string) {
    const work = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id })
      .select('+complaintId').lean();
    if (!work?.complaintId) return null;
    return this.complaints.findOne({ _id: work.complaintId, tenantId: tenant._id })
      .select('complaintNumber title createdAt').lean();
  }

  async findOne(tenant: TenantDocument, id: string) {
    const work = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id }).populate('areaId', 'name');
    if (!work) throw new NotFoundException('Work not found');
    return work;
  }

  async update(tenant: TenantDocument, id: string, input: any) {
    const existingWork = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id });
    if (!existingWork) throw new NotFoundException('Work not found');
    
    const previousStatus = existingWork.status;
    const data = await this.workFields(tenant, input, existingWork);
    
    const work = await this.workModel.findOneAndUpdate(
      { _id: this.toObjectId(id), tenantId: tenant._id },
      { $set: data },
      { new: true }
    );
    if (!work) throw new NotFoundException('Work not found');

    // Send FCM notification for status change
    if (data.status !== undefined && data.status !== previousStatus) {
      try {
        const areaId = work.areaId?.toString();
        await this.notificationsService.sendQuickPush(tenant, {
          title: 'Work Status Updated',
          body: `"${work.title}" status changed to ${data.status}`,
          data: {
            type: 'work_status',
            workId: work._id.toString(),
            actionUrl: `/works/${work._id}`,
            newStatus: data.status,
            areaId: areaId,
          },
        });
      } catch (err) {
        this.logger.warn('FCM notification for work status change failed', err);
      }
    }

    return work;
  }

  async remove(tenant: TenantDocument, id: string) {
    return this.workModel.findOneAndDelete({ _id: this.toObjectId(id), tenantId: tenant._id });
  }

  async getStatsByStatus(tenant: TenantDocument, category?: string) {
    const match: any = { tenantId: tenant._id, isPublished: true };
    if (category) {
      const cats = category.split(',').map((c) => c.trim()).filter(Boolean);
      if (cats.length > 1) match.category = { $in: cats };
      else if (cats.length === 1) match.category = cats[0];
    }
    return this.workModel.aggregate([
      { $match: match },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
  }
}
