import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebsiteInquiryDocument = WebsiteInquiry & Document;

export enum InquiryStatus {
  PENDING = 'pending',
  CONTACTED = 'contacted',
  DEMO_SCHEDULED = 'demo_scheduled',
  CONVERTED = 'converted',
  REJECTED = 'rejected',
}

@Schema({ timestamps: true, collection: 'website_inquiries' })
export class WebsiteInquiry {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  phone: string;

  @Prop({ trim: true, default: '' })
  email?: string;

  @Prop({ default: 'MLA / Candidate', trim: true })
  role: string;

  @Prop({ default: '', trim: true })
  constituency: string;

  @Prop({ default: 'Uttar Pradesh', trim: true })
  state: string;

  @Prop({ default: '', trim: true })
  message: string;

  @Prop({ default: 'website', trim: true })
  source: string;

  @Prop({ type: String, enum: InquiryStatus, default: InquiryStatus.PENDING })
  status: InquiryStatus;

  @Prop({ trim: true, default: '' })
  adminNotes?: string;

  @Prop()
  contactedAt?: Date;

  @Prop({ default: false })
  isArchived: boolean;
}

export const WebsiteInquirySchema = SchemaFactory.createForClass(WebsiteInquiry);
WebsiteInquirySchema.index({ createdAt: -1 });
WebsiteInquirySchema.index({ status: 1 });
WebsiteInquirySchema.index({ phone: 1 });
