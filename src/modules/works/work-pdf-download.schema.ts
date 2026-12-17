import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type WorkPdfDownloadDocument = WorkPdfDownload & Document;

@Schema({ timestamps: true })
export class WorkPdfDownload {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ default: null })
  userId?: string;

  @Prop({ default: 'Citizen' })
  userName: string;

  @Prop({ default: '' })
  userMobile: string;

  @Prop({ type: Number, default: null })
  latitude?: number;

  @Prop({ type: Number, default: null })
  longitude?: number;

  @Prop({ default: '' })
  address: string;

  @Prop({ default: '' })
  photoUrl: string;

  @Prop({ default: 'All' })
  filterCategory: string;

  @Prop({ type: Number, default: 0 })
  recordCount: number;
}

export const WorkPdfDownloadSchema = SchemaFactory.createForClass(WorkPdfDownload);
WorkPdfDownloadSchema.index({ tenantId: 1, createdAt: -1 });
