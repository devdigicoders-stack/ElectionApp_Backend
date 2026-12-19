import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialMediaNotificationEventDocument = SocialMediaNotificationEvent & Document;

@Schema({ timestamps: true, collection: 'social_media_notification_events' })
export class SocialMediaNotificationEvent {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ type: String, required: true, unique: true, index: true })
  eventKey: string;

  @Prop({ type: String, enum: ['SOCIAL_MEDIA_POST', 'SOCIAL_MEDIA_LIVE'], required: true })
  eventType: string;

  @Prop({ type: String, enum: ['facebook', 'instagram'], required: true })
  platform: string;

  @Prop({ type: String, required: true })
  targetId: string;

  @Prop({ type: String, enum: ['pending', 'sent', 'failed', 'skipped'], default: 'pending', index: true })
  status: string;

  @Prop({ type: Number, default: 0 })
  attempts: number;

  @Prop({ type: Number, default: 0 })
  successCount: number;

  @Prop({ type: Number, default: 0 })
  failureCount: number;

  @Prop({ type: String, default: '' })
  lastError: string;

  @Prop({ type: Date, default: null })
  sentAt: Date | null;
}

export const SocialMediaNotificationEventSchema =
  SchemaFactory.createForClass(SocialMediaNotificationEvent);
