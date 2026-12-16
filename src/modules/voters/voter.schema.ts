import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type VoterDocument = Voter & Document;

@Schema({ _id: true })
export class VoterWorkLog {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ default: '', trim: true })
  description: string;

  @Prop({ default: '', trim: true })
  department: string;

  @Prop({ default: 'completed', trim: true })
  status: string;

  @Prop({ default: '', trim: true })
  loggedBy: string;

  @Prop({ default: () => new Date() })
  loggedAt: Date;
}

export const VoterWorkLogSchema = SchemaFactory.createForClass(VoterWorkLog);

@Schema({ timestamps: true })
export class Voter {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, index: true })
  tenantId: Types.ObjectId;

  @Prop({ required: true, trim: true, index: true })
  constituency: string;

  @Prop({ required: true, trim: true, uppercase: true })
  epicNumber: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ default: '', trim: true })
  fatherOrHusbandName: string;

  @Prop({ type: Date })
  dob?: Date;

  @Prop({ type: Number, default: null })
  age?: number | null;

  @Prop({ default: '', trim: true })
  gender: string;

  @Prop({ default: '', trim: true, index: true })
  boothNumber: string;

  @Prop({ default: '', trim: true })
  ward: string;

  @Prop({ default: '', trim: true })
  partNumber: string;

  @Prop({ default: '', trim: true })
  serialNumber: string;

  @Prop({ default: '', trim: true })
  mobile: string;

  @Prop({ default: '', trim: true })
  address: string;

  @Prop({ type: [VoterWorkLogSchema], default: [] })
  workHistory: VoterWorkLog[];

  @Prop({ default: '', trim: true })
  outreachNotes: string;

  @Prop({ default: null })
  lastContactedAt: Date;
}

export const VoterSchema = SchemaFactory.createForClass(Voter);
VoterSchema.index({ tenantId: 1, epicNumber: 1 }, { unique: true });
VoterSchema.index({ tenantId: 1, constituency: 1, boothNumber: 1 });
