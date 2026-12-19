import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialMediaLiveSessionDocument = SocialMediaLiveSession & Document;

@Schema({ timestamps: true, collection: 'social_media_live_sessions' })
export class SocialMediaLiveSession {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ type: String, enum: ['facebook', 'instagram'], required: true, index: true })
  platform: string;

  @Prop({ type: String, required: true })
  externalLiveId: string;

  @Prop({ type: String, default: 'Live Broadcast' })
  title: string;

  @Prop({ type: String, default: '' })
  description: string;

  @Prop({ type: String, default: '' })
  thumbnailUrl: string;

  @Prop({ type: String, required: true })
  liveUrl: string;

  @Prop({ type: String, default: '' })
  embedUrl: string;

  @Prop({ type: String, enum: ['LIVE', 'ENDED', 'SCHEDULED'], default: 'LIVE', index: true })
  status: string;

  @Prop({ type: Boolean, default: false })
  isManual: boolean;

  @Prop({ type: Date, default: () => new Date() })
  startedAt: Date;

  @Prop({ type: Date, default: null })
  endedAt: Date | null;

  @Prop({ type: Date, default: null })
  scheduledEndAt: Date | null;

  @Prop({ type: Date, default: () => new Date() })
  lastCheckedAt: Date;

  @Prop({ type: Date, default: null })
  notificationSentAt: Date | null;

  @Prop({ type: Boolean, default: true, index: true })
  isPublished: boolean;
}

export const SocialMediaLiveSessionSchema = SchemaFactory.createForClass(SocialMediaLiveSession);
SocialMediaLiveSessionSchema.index({ tenantId: 1, platform: 1, externalLiveId: 1 }, { unique: true });
SocialMediaLiveSessionSchema.index({ tenantId: 1, status: 1, isPublished: 1 });
