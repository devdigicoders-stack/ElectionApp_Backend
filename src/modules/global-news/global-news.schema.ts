import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type GlobalNewsDocument = GlobalNews & Document;
export type RssSourceDocument = RssSource & Document;

@Schema({ timestamps: true, collection: 'tenant_local_news' })
export class GlobalNews {
  @Prop({ type: Types.ObjectId, required: true })
  tenantId: Types.ObjectId;

  @Prop({ required: true })
  scopeKey: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ default: '' })
  imageUrl: string;

  @Prop({ default: '' })
  videoUrl: string;

  @Prop({ default: '' })
  mediaType: string;

  @Prop({ required: true, trim: true })
  articleUrl: string;

  @Prop({ default: 'Google News' })
  sourceName: string;

  @Prop({ default: '' })
  sourceUrl: string;

  @Prop({ default: 'Latest News', index: true })
  category: string;

  @Prop({ type: [String], default: [], index: true })
  categories: string[];

  @Prop({ default: 'IN', index: true })
  country: string;

  @Prop({ default: '', index: true })
  state: string;

  @Prop({ default: '', index: true })
  district: string;

  @Prop({ default: '', index: true })
  city: string;

  @Prop({ default: 'en', index: true })
  language: string;

  @Prop({ type: Date, default: Date.now, index: true })
  publishedAt: Date;

  @Prop({ type: Date, default: Date.now })
  fetchedAt: Date;

  @Prop({ required: true, trim: true })
  guid: string;

  @Prop({ default: false, index: true })
  isBreaking: boolean;

  @Prop({ default: false, index: true })
  isFeatured: boolean;

  @Prop({ default: false, index: true })
  isHidden: boolean;

  // Only newly archived articles enter the push queue.
  @Prop({ type: Boolean })
  pushPending?: boolean;

  @Prop({ default: 0 })
  pushAttempts: number;

  @Prop({ type: Date })
  nextPushAt?: Date;
}

export const GlobalNewsSchema = SchemaFactory.createForClass(GlobalNews);
GlobalNewsSchema.index({ tenantId: 1, scopeKey: 1, publishedAt: -1 });
GlobalNewsSchema.index({ tenantId: 1, scopeKey: 1, guid: 1 }, { unique: true });
GlobalNewsSchema.index({ articleUrl: 1 });
GlobalNewsSchema.index({ category: 1, language: 1, publishedAt: -1 });
GlobalNewsSchema.index({ categories: 1, language: 1, publishedAt: -1 });
GlobalNewsSchema.index({ title: 'text', description: 'text' });

@Schema({ timestamps: true })
export class RssSource {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  url: string;

  @Prop({ default: 'Latest News' })
  category: string;

  @Prop({ default: 'IN' })
  country: string;

  @Prop({ default: 'en' })
  language: string;

  @Prop({ default: true })
  isEnabled: boolean;

  @Prop({ type: Date, default: null })
  lastSyncedAt?: Date;

  @Prop({ default: '' })
  lastError: string;
}

export const RssSourceSchema = SchemaFactory.createForClass(RssSource);
