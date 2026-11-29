import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebsiteInquiry, WebsiteInquiryDocument, InquiryStatus } from './inquiry.schema';
import { CreateInquiryDto, UpdateInquiryStatusDto, QueryInquiriesDto } from './inquiries.dto';

@Injectable()
export class InquiriesService {
  constructor(
    @InjectModel(WebsiteInquiry.name)
    private readonly inquiryModel: Model<WebsiteInquiryDocument>,
  ) {}

  async create(dto: CreateInquiryDto): Promise<WebsiteInquiry> {
    const inquiry = new this.inquiryModel({
      ...dto,
      status: InquiryStatus.PENDING,
    });
    return inquiry.save();
  }

  async findAll(query: QueryInquiriesDto) {
    const { status, search, page = 1, limit = 20 } = query;
    const filter: any = { isArchived: { $ne: true } };

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { constituency: { $regex: search, $options: 'i' } },
        { state: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total, stats] = await Promise.all([
      this.inquiryModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).exec(),
      this.inquiryModel.countDocuments(filter),
      this.getStats(),
    ]);

    return {
      items,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)) || 1,
      stats,
    };
  }

  async getStats() {
    const [pending, contacted, scheduled, converted, rejected, total] = await Promise.all([
      this.inquiryModel.countDocuments({ status: InquiryStatus.PENDING, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.CONTACTED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.DEMO_SCHEDULED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.CONVERTED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.REJECTED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ isArchived: { $ne: true } }),
    ]);

    return { total, pending, contacted, scheduled, converted, rejected };
  }

  async findOne(id: string): Promise<WebsiteInquiry> {
    const item = await this.inquiryModel.findById(id).exec();
    if (!item) throw new NotFoundException('Inquiry not found');
    return item;
  }

  async updateStatus(id: string, dto: UpdateInquiryStatusDto): Promise<WebsiteInquiry> {
    const updateData: any = {
      status: dto.status,
    };
    if (dto.adminNotes !== undefined) updateData.adminNotes = dto.adminNotes;
    if (dto.status === InquiryStatus.CONTACTED || dto.status === InquiryStatus.DEMO_SCHEDULED || dto.status === InquiryStatus.CONVERTED) {
      updateData.contactedAt = new Date();
    }

    const updated = await this.inquiryModel.findByIdAndUpdate(id, { $set: updateData }, { new: true }).exec();
    if (!updated) throw new NotFoundException('Inquiry not found');
    return updated;
  }

  async remove(id: string): Promise<{ success: boolean }> {
    const res = await this.inquiryModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Inquiry not found');
    return { success: true };
  }
}
