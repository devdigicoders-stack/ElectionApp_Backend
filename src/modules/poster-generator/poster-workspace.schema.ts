import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PosterWorkspaceItemDocument = PosterWorkspaceItem & Document;

@Schema({ timestamps: true })
export class PosterWorkspaceItem {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ required: true, enum: ['photo', 'template', 'preview', 'design'] })
  kind: string;

  @Prop({ default: '' })
  name: string;

  @Prop({ default: '' })
  fileUrl: string;

  @Prop({ default: '' })
  previewUrl: string;

  @Prop({ type: Object, default: null })
  designData?: Record<string, any>;
}

export const PosterWorkspaceItemSchema = SchemaFactory.createForClass(PosterWorkspaceItem);
PosterWorkspaceItemSchema.index({ tenantId: 1, userId: 1, kind: 1, createdAt: -1 });
