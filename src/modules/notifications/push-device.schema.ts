import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PushDeviceDocument = PushDevice & Document;

@Schema({ timestamps: true })
export class PushDevice {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ required: true, trim: true, unique: true })
  token: string;

  @Prop({ default: 'unknown' })
  platform: string;

  @Prop({ default: '' })
  firebaseProjectId: string;

  @Prop({ default: true, index: true })
  isActive: boolean;

  @Prop({ default: false })
  needsRefresh?: boolean;

  @Prop({ default: Date.now })
  lastSeenAt: Date;
}

export const PushDeviceSchema = SchemaFactory.createForClass(PushDevice);
PushDeviceSchema.index({ tenantId: 1, isActive: 1 });
