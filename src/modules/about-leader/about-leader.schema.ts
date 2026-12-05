import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AboutLeaderDocument = AboutLeader & Document;

@Schema({ timestamps: true })
export class AboutLeader {
  @Prop({ type: Types.ObjectId, ref: 'Tenant', required: true, unique: true })
  tenantId: Types.ObjectId;

  @Prop({ required: true })
  fullName: string;

  @Prop({ default: null })
  designation?: string; // MLA, Gram Pradhan, Councillor etc.

  @Prop({ default: null })
  party?: string;

  @Prop({ default: null })
  constituency?: string;

  @Prop({ default: null })
  profileImageUrl?: string;

  @Prop({ default: null })
  coverImageUrl?: string;

  @Prop({ default: null })
  bio?: string; // short bio

  @Prop({ default: null })
  message?: string; // leader's message to citizens

  @Prop({ type: [String], default: [] })
  achievements: string[];

  @Prop({ type: Object, default: {} })
  contactInfo: {
    phone?: string;
    email?: string;
    address?: string;
    officeAddress?: string;
  };

  @Prop({ type: Object, default: {} })
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
    whatsapp?: string;
    website?: string;
  };

  @Prop({ type: [{ year: String, periodLabel: String, title: String, description: String, imageUrl: String }], default: [] })
  timeline: { year: string; periodLabel?: string; title: string; description?: string; imageUrl?: string }[];

  @Prop({
    type: [
      {
        name: { type: String, required: true },
        designation: { type: String, default: null },
        partyRole: { type: String, default: null },
        photoUrl: { type: String, default: null },
        order: { type: Number, default: 0 },
      },
    ],
    default: [],
  })
  seniorLeaders: {
    name: string;
    designation?: string;
    partyRole?: string;
    photoUrl?: string;
    order?: number;
  }[];
}

export const AboutLeaderSchema = SchemaFactory.createForClass(AboutLeader);
