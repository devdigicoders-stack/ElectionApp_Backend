import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialSyncStateDocument = SocialSyncState & Document;

export interface PlatformSyncMetrics {
  lastSuccessAt: Date | null;
  lastError: string | null;
  fetchedCount: number;
  tokenValid: boolean;
}

@Schema({ timestamps: true, collection: 'social_sync_states' })
export class SocialSyncState {
  @Prop({ required: true, unique: true, default: 'default' })
  key: string;

  @Prop({ type: Types.ObjectId, ref: 'Tenant', index: true, default: null })
  tenantId?: Types.ObjectId | null;

  @Prop({ type: Date, default: null })
  lastSyncStartedAt: Date | null;

  @Prop({ type: Date, default: null })
  lastSyncCompletedAt: Date | null;

  @Prop({ type: Date, default: null })
  lastSyncSuccessAt: Date | null;

  @Prop({ type: String, default: null })
  lastError: string | null;

  @Prop({ type: Date, default: null })
  rateLimitUntil: Date | null;

  @Prop({
    type: {
      lastSuccessAt: { type: Date, default: null },
      lastError: { type: String, default: null },
      fetchedCount: { type: Number, default: 0 },
      tokenValid: { type: Boolean, default: true },
    },
    default: () => ({
      lastSuccessAt: null,
      lastError: null,
      fetchedCount: 0,
      tokenValid: true,
    }),
  })
  facebook: PlatformSyncMetrics;

  @Prop({
    type: {
      lastSuccessAt: { type: Date, default: null },
      lastError: { type: String, default: null },
      fetchedCount: { type: Number, default: 0 },
      tokenValid: { type: Boolean, default: true },
    },
    default: () => ({
      lastSuccessAt: null,
      lastError: null,
      fetchedCount: 0,
      tokenValid: true,
    }),
  })
  instagram: PlatformSyncMetrics;
}

export const SocialSyncStateSchema =
  SchemaFactory.createForClass(SocialSyncState);
