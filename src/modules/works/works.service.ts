import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, isValidObjectId } from 'mongoose';
import { Work, WorkDocument } from './work.schema';
import { TenantDocument } from '../tenants/tenant.schema';
import { WorkStatus } from '../../shared/types';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class WorksService {
  private readonly logger = new Logger(WorksService.name);

  constructor(
    @InjectModel(Work.name) private workModel: Model<WorkDocument>,
    private notificationsService: NotificationsService,
  ) {}

  private toObjectId(id: string) {
    return isValidObjectId(id) ? new Types.ObjectId(id) : id;
  }

  async create(tenant: TenantDocument, data: any) {
    const created = await this.workModel.create({ tenantId: tenant._id, ...data });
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
      this.workModel.find(query).populate('areaId', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      this.workModel.countDocuments(query),
    ]);
    return { data, total, page, limit };
  }

  async findOne(tenant: TenantDocument, id: string) {
    const work = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id }).populate('areaId', 'name');
    if (!work) throw new NotFoundException('Work not found');
    return work;
  }

  async update(tenant: TenantDocument, id: string, data: any) {
    const existingWork = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id });
    if (!existingWork) throw new NotFoundException('Work not found');
    
    const previousStatus = existingWork.status;
    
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
