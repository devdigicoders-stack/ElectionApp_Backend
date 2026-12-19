import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialMediaPostDocument = SocialMediaPost & Document;

export enum SocialPlatform {
  FACEBOOK = 'facebook',
  INSTAGRAM = 'instagram',
}

export enum SocialMediaType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  CAROUSEL = 'CAROUSEL',
  CAROUSEL_ALBUM = 'CAROUSEL_ALBUM',
  REEL = 'REEL',
  LINK = 'LINK',
  LIVE = 'LIVE',
  STORY = 'STORY',
  UNKNOWN = 'UNKNOWN',
}

export interface SocialMediaItem {
  externalMediaId: string;
  mediaType: 'IMAGE' | 'VIDEO';
  mediaUrl: string;
  thumbnailUrl?: string | null;
  width?: number | null;
  height?: number | null;
  duration?: number | null;
  order: number;
  isPlayable: boolean;
  originalUrl?: string | null;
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

  @Prop({ type: String, default: '' })
  externalAccountId: string;

  @Prop({ type: String, default: '' })
  accountName: string;

  @Prop({ type: String, default: '' })
  accountUsername: string;

  @Prop({ type: String, default: '' })
  accountProfilePicture: string;

  @Prop({
    type: String,
    required: true,
    enum: Object.values(SocialMediaType),
    default: SocialMediaType.TEXT,
    index: true,
  })
  mediaType: SocialMediaType;

  @Prop({ type: String, default: '' })
  mediaProductType: string;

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

  @Prop({
    type: [
      {
        externalMediaId: { type: String, required: true },
        mediaType: { type: String, enum: ['IMAGE', 'VIDEO'], required: true },
        mediaUrl: { type: String, required: true },
        thumbnailUrl: { type: String, default: null },
        width: { type: Number, default: null },
        height: { type: Number, default: null },
        duration: { type: Number, default: null },
        order: { type: Number, default: 0 },
        isPlayable: { type: Boolean, default: true },
        originalUrl: { type: String, default: null },
      },
    ],
    default: [],
  })
  mediaItems: SocialMediaItem[];

  @Prop({ type: String, required: true })
  permalink: string;

  @Prop({ type: Number, default: 0 })
  likesCount: number;

  @Prop({ type: Number, default: 0 })
  commentsCount: number;

  @Prop({ type: Number, default: 0 })
  sharesCount: number;

  @Prop({ type: Date, required: true, index: true })
  publishedAt: Date;

  @Prop({ type: Date, default: null })
  externalUpdatedAt: Date | null;

  @Prop({ type: Date, required: true })
  lastSyncedAt: Date;

  @Prop({ type: Date, default: null })
  mediaRefreshedAt: Date | null;

  @Prop({ type: Boolean, default: true, index: true })
  isActive: boolean;

  @Prop({ type: Boolean, default: true, index: true })
  isPublished: boolean;

  @Prop({ type: Boolean, default: false, index: true })
  isPinned: boolean;

  @Prop({ type: Boolean, default: false })
  isDeleted: boolean;

  @Prop({ type: Boolean, default: true })
  isAvailable: boolean;

  @Prop({ type: Date, default: null })
  notificationSentAt: Date | null;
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
