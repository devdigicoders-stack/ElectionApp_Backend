import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialMediaSyncLogDocument = SocialMediaSyncLog & Document;

@Schema({ timestamps: true, collection: 'social_media_sync_logs' })
export class SocialMediaSyncLog {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ type: String, enum: ['facebook', 'instagram', 'all'], required: true, index: true })
  platform: string;

  @Prop({ type: String, enum: ['scheduled', 'manual', 'webhook', 'initial'], default: 'manual' })
  syncType: string;

  @Prop({ type: String, enum: ['running', 'success', 'partial', 'failed'], default: 'running', index: true })
  status: string;

  @Prop({ type: Date, required: true })
  startedAt: Date;

  @Prop({ type: Date, default: null })
  completedAt: Date | null;

  @Prop({ type: Number, default: 0 })
  fetchedCount: number;

  @Prop({ type: Number, default: 0 })
  insertedCount: number;

  @Prop({ type: Number, default: 0 })
  updatedCount: number;

  @Prop({ type: Number, default: 0 })
  skippedCount: number;

  @Prop({ type: Number, default: 0 })
  failedCount: number;

  @Prop({ type: Number, default: 0 })
  durationMs: number;

  @Prop({ type: String, default: '' })
  sanitizedError: string;
}

export const SocialMediaSyncLogSchema = SchemaFactory.createForClass(SocialMediaSyncLog);
SocialMediaSyncLogSchema.index({ tenantId: 1, createdAt: -1 });
