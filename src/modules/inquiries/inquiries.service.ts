import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as nodemailer from 'nodemailer';
import { WebsiteInquiry, WebsiteInquiryDocument, InquiryStatus } from './inquiry.schema';
import { CreateInquiryDto, UpdateInquiryStatusDto, QueryInquiriesDto } from './inquiries.dto';

@Injectable()
export class InquiriesService {
  private readonly logger = new Logger(InquiriesService.name);

  constructor(
    @InjectModel(WebsiteInquiry.name)
    private readonly inquiryModel: Model<WebsiteInquiryDocument>,
  ) {}

  async create(dto: CreateInquiryDto): Promise<WebsiteInquiry> {
    const inquiry = new this.inquiryModel({
      ...dto,
      status: InquiryStatus.PENDING,
    });
    const savedInquiry = await inquiry.save();

    this.sendNotificationEmail(dto).catch((err) => {
      this.logger.error(`Failed to send inquiry notification email: ${err.message}`);
    });

    return savedInquiry;
  }

  private async sendNotificationEmail(dto: CreateInquiryDto): Promise<void> {
    const configuredSmtpHost = process.env.SMTP_HOST?.trim();
    const smtpHost =
      !configuredSmtpHost || configuredSmtpHost.toLowerCase() === 'mail.vikasdarpan.com'
        ? '103.120.179.212'
        : configuredSmtpHost;
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      throw new Error('Inquiry email SMTP configuration is incomplete');
    }

    const phoneDigits = dto.phone.replace(/\D/g, '');
    const phoneNumber = phoneDigits.length === 10 ? `+91${phoneDigits}` : `+${phoneDigits}`;
    const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;

    const mailSubject = `New website inquiry - ${dto.name}`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background-color: #ffffff;">
        <div style="background: linear-gradient(135deg, #f26522, #0c2340); padding: 24px; text-align: center; color: #ffffff;">
          <h1 style="margin: 0; font-size: 22px; font-weight: 800;">विकास दर्पण (Vikas Darpan)</h1>
          <p style="margin: 4px 0 0; font-size: 13px; font-weight: 600; opacity: 0.95;">आपकी आवाज़ | बेहतर कल की ओर — जनता से जनहित तक</p>
          <p style="margin: 6px 0 0; font-size: 12px; opacity: 0.85;">नई वेबसाइट पूछताछ (New Website Inquiry / Demo Request)</p>
        </div>
        
        <div style="padding: 24px; color: #334155;">
          <h3 style="color: #0c2340; margin-top: 0; border-bottom: 2px solid #f26522; padding-bottom: 8px;">
            📋 डेमो अनुरोध विवरण (Inquiry Details)
          </h3>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b; width: 140px;">नाम (Name):</td>
              <td style="padding: 8px 0; font-weight: bold; color: #0f172a;">${dto.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">मोबाइल नंबर:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #f26522; font-size: 16px;">
                <a href="tel:${phoneNumber}" style="color: #f26522; text-decoration: none;">📞 ${dto.phone}</a>
              </td>
            </tr>
            ${dto.email ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">ईमेल (Email):</td>
              <td style="padding: 8px 0; color: #0f172a;">${dto.email}</td>
            </tr>` : ''}
            ${dto.role ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">पद / प्रोफ़ाइल (Role):</td>
              <td style="padding: 8px 0; color: #0f172a;">${dto.role}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">क्षेत्र / शहर:</td>
              <td style="padding: 8px 0; color: #0f172a;">${dto.city || dto.constituency || 'लागू नहीं'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">राज्य (State):</td>
              <td style="padding: 8px 0; color: #0f172a;">${dto.state || 'उत्तर प्रदेश'}</td>
            </tr>
            ${dto.message ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">संदेश (Message):</td>
              <td style="padding: 8px 0; color: #0f172a;">${dto.message}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">स्रोत (Source):</td>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">${dto.source || 'Website Demo Form'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">तारीख व समय:</td>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
            </tr>
          </table>
          <table role="presentation" style="border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 0 8px 8px 0;">
                <a href="tel:${phoneNumber}" style="display: inline-block; padding: 12px 18px; border-radius: 6px; background-color: #f26522; color: #ffffff; font-weight: bold; text-decoration: none;">Call</a>
              </td>
              <td style="padding: 0 8px 8px 0;">
                <a href="https://wa.me/${whatsappNumber}" style="display: inline-block; padding: 12px 18px; border-radius: 6px; background-color: #0a8543; color: #ffffff; font-weight: bold; text-decoration: none;">WhatsApp</a>
              </td>
              <td style="padding: 0 8px 8px 0;">
                <a href="sms:${phoneNumber}" style="display: inline-block; padding: 12px 18px; border-radius: 6px; background-color: #0c2340; color: #ffffff; font-weight: bold; text-decoration: none;">SMS</a>
              </td>
            </tr>
          </table>
        </div>
        
        <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
          यह ईमेल विकास दर्पण (Vikas Darpan / DigiCoders) बैकएंड इन्क्वायरी सिस्टम द्वारा स्वचालित भेजा गया है।
        </div>
      </div>
    `;

    const mailOptions = {
      from: { name: 'Vikas Darpan Website', address: smtpUser },
      envelope: { from: smtpUser, to: 'digicoderstech@gmail.com' },
      to: 'digicoderstech@gmail.com',
      replyTo: dto.email || smtpUser,
      subject: mailSubject,
      text: `New Inquiry:\nName: ${dto.name}\nPhone: ${dto.phone}\nCall: tel:${phoneNumber}\nWhatsApp: https://wa.me/${whatsappNumber}\nSMS: sms:${phoneNumber}\nLocation: ${dto.city || dto.constituency || ''}\nMessage: ${dto.message || ''}`,
      html: htmlContent,
    };

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 8000,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      tls: {
        servername: process.env.SMTP_TLS_SERVERNAME || 'mail.vikasdarpan.com',
      },
    });

    const info = await transporter.sendMail(mailOptions);
    this.logger.log(`Inquiry email sent successfully: ${info.messageId}`);
  }

  async findAll(query: QueryInquiriesDto) {
    const { status, search, page = 1, limit = 20 } = query;
    const filter: any = { isArchived: { $ne: true } };

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { constituency: { $regex: search, $options: 'i' } },
        { state: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total, stats] = await Promise.all([
      this.inquiryModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).exec(),
      this.inquiryModel.countDocuments(filter),
      this.getStats(),
    ]);

    return {
      items,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)) || 1,
      stats,
    };
  }

  async getStats() {
    const [pending, contacted, scheduled, converted, rejected, total] = await Promise.all([
      this.inquiryModel.countDocuments({ status: InquiryStatus.PENDING, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.CONTACTED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.DEMO_SCHEDULED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.CONVERTED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ status: InquiryStatus.REJECTED, isArchived: { $ne: true } }),
      this.inquiryModel.countDocuments({ isArchived: { $ne: true } }),
    ]);

    return { total, pending, contacted, scheduled, converted, rejected };
  }

  async findOne(id: string): Promise<WebsiteInquiry> {
    const item = await this.inquiryModel.findById(id).exec();
    if (!item) throw new NotFoundException('Inquiry not found');
    return item;
  }

  async updateStatus(id: string, dto: UpdateInquiryStatusDto): Promise<WebsiteInquiry> {
    const updateData: any = {
      status: dto.status,
    };
    if (dto.adminNotes !== undefined) updateData.adminNotes = dto.adminNotes;
    if (dto.status === InquiryStatus.CONTACTED || dto.status === InquiryStatus.DEMO_SCHEDULED || dto.status === InquiryStatus.CONVERTED) {
      updateData.contactedAt = new Date();
    }

    const updated = await this.inquiryModel.findByIdAndUpdate(id, { $set: updateData }, { new: true }).exec();
    if (!updated) throw new NotFoundException('Inquiry not found');
    return updated;
  }

  async remove(id: string): Promise<{ success: boolean }> {
    const res = await this.inquiryModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Inquiry not found');
    return { success: true };
  }
}
