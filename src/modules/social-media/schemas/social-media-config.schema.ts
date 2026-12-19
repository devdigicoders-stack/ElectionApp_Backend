import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SocialMediaConfigDocument = SocialMediaConfig & Document;

@Schema({ timestamps: true, collection: 'social_media_configs' })
export class SocialMediaConfig {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, unique: true, index: true })
  tenantId: Types.ObjectId;

  // Facebook Page
  @Prop({ type: String, default: '' })
  facebookPageId: string;

  @Prop({ type: String, default: '' })
  facebookPageName: string;

  @Prop({ type: String, default: '' })
  facebookPageUsername: string;

  @Prop({ type: String, default: '' })
  facebookPageProfilePicture: string;

  @Prop({ type: String, default: '' })
  facebookPageCoverUrl: string;

  @Prop({ type: String, default: '' })
  facebookPageUrl: string;

  @Prop({ type: Number, default: 0 })
  facebookFollowersCount: number;

  @Prop({ type: String, default: '' })
  encryptedFacebookAccessToken: string;

  // Instagram Business Account
  @Prop({ type: String, default: '' })
  instagramBusinessId: string;

  @Prop({ type: String, default: '' })
  instagramUsername: string;

  @Prop({ type: String, default: '' })
  instagramDisplayName: string;

  @Prop({ type: String, default: '' })
  instagramProfilePicture: string;

  @Prop({ type: String, default: '' })
  instagramBiography: string;

  @Prop({ type: Number, default: 0 })
  instagramFollowersCount: number;

  @Prop({ type: Number, default: 0 })
  instagramMediaCount: number;

  @Prop({ type: String, default: '' })
  instagramProfileUrl: string;

  // Toggles & Settings
  @Prop({ type: Boolean, default: false })
  facebookEnabled: boolean;

  @Prop({ type: Boolean, default: false })
  instagramEnabled: boolean;

  @Prop({ type: Boolean, default: false })
  facebookLiveEnabled: boolean;

  @Prop({ type: Boolean, default: false })
  instagramLiveEnabled: boolean;

  @Prop({ type: Boolean, default: true })
  autoSyncEnabled: boolean;

  @Prop({ type: Boolean, default: true })
  autoPublishEnabled: boolean;

  @Prop({ type: Boolean, default: true })
  notificationEnabled: boolean;

  @Prop({ type: Number, default: 5, min: 1, max: 1440 })
  syncIntervalMinutes: number;

  @Prop({ type: Number, default: 25, min: 5, max: 100 })
  historicalImportLimit: number;

  // Token Health
  @Prop({ type: String, default: 'PAGE' })
  tokenType: string;

  @Prop({ type: Boolean, default: false })
  tokenValid: boolean;

  @Prop({ type: Date, default: null })
  tokenExpiresAt: Date | null;

  @Prop({ type: Date, default: null })
  dataAccessExpiresAt: Date | null;

  @Prop({ type: [String], default: [] })
  grantedPermissions: string[];

  @Prop({
    type: String,
    enum: ['disconnected', 'connected', 'error', 'expired'],
    default: 'disconnected',
  })
  connectionStatus: string;

  @Prop({ type: Date, default: null })
  lastTokenVerifiedAt: Date | null;

  @Prop({ type: Date, default: null })
  lastFacebookSyncAt: Date | null;

  @Prop({ type: Date, default: null })
  lastInstagramSyncAt: Date | null;

  @Prop({ type: Boolean, default: false })
  initialFacebookSyncCompleted: boolean;

  @Prop({ type: Boolean, default: false })
  initialInstagramSyncCompleted: boolean;

  @Prop({ type: String, default: '' })
  lastError: string;

  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  createdBy: Types.ObjectId | null;

  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  updatedBy: Types.ObjectId | null;
}

export const SocialMediaConfigSchema = SchemaFactory.createForClass(SocialMediaConfig);
