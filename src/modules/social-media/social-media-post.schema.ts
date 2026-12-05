import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialMediaPostDocument = SocialMediaPost & Document;

export enum SocialPlatform {
  FACEBOOK = 'facebook',
  INSTAGRAM = 'instagram',
}

export enum SocialMediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  REEL = 'REEL',
  CAROUSEL_ALBUM = 'CAROUSEL_ALBUM',
  LINK = 'LINK',
  TEXT = 'TEXT',
}

export interface SocialCarouselItem {
  id: string;
  mediaType: 'IMAGE' | 'VIDEO';
  mediaUrl: string;
  thumbnailUrl?: string | null;
}

@Schema({ timestamps: true, collection: 'social_media_posts' })
export class SocialMediaPost {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({
    type: String,
    required: true,
    enum: Object.values(SocialPlatform),
    index: true,
  })
  platform: SocialPlatform;

  @Prop({ type: String, required: true })
  originalPostId: string;

  @Prop({
    type: String,
    required: true,
    enum: Object.values(SocialMediaType),
    default: SocialMediaType.TEXT,
  })
  mediaType: SocialMediaType;

  @Prop({ type: String, default: '' })
  caption: string;

  @Prop({ type: String, default: null })
  mediaUrl?: string | null;

  @Prop({ type: String, default: null })
  thumbnailUrl?: string | null;

  @Prop({
    type: [
      {
        id: { type: String, required: true },
        mediaType: { type: String, enum: ['IMAGE', 'VIDEO'], required: true },
        mediaUrl: { type: String, required: true },
        thumbnailUrl: { type: String, default: null },
      },
    ],
    default: [],
  })
  carouselItems: SocialCarouselItem[];

  @Prop({ type: String, required: true })
  permalink: string;

  @Prop({ type: Date, required: true, index: true })
  publishedAt: Date;

  @Prop({ type: Date, required: true })
  lastSyncedAt: Date;

  @Prop({ type: Boolean, default: true, index: true })
  isActive: boolean;
}

export const SocialMediaPostSchema =
  SchemaFactory.createForClass(SocialMediaPost);

SocialMediaPostSchema.index(
  { tenantId: 1, platform: 1, originalPostId: 1 },
  { unique: true },
);
SocialMediaPostSchema.index({
  tenantId: 1,
  isActive: 1,
  platform: 1,
  publishedAt: -1,
});
SocialMediaPostSchema.index({ tenantId: 1, isActive: 1, publishedAt: -1 });
