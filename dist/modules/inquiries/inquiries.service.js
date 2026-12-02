"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var InquiriesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InquiriesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const nodemailer = __importStar(require("nodemailer"));
const inquiry_schema_1 = require("./inquiry.schema");
let InquiriesService = InquiriesService_1 = class InquiriesService {
    constructor(inquiryModel) {
        this.inquiryModel = inquiryModel;
        this.logger = new common_1.Logger(InquiriesService_1.name);
    }
    async create(dto) {
        const inquiry = new this.inquiryModel({
            ...dto,
            status: inquiry_schema_1.InquiryStatus.PENDING,
        });
        const savedInquiry = await inquiry.save();
        this.sendNotificationEmail(dto).catch((err) => {
            this.logger.error(`Failed to send inquiry notification email: ${err.message}`);
        });
        return savedInquiry;
    }
    async sendNotificationEmail(dto) {
        const configuredSmtpHost = process.env.SMTP_HOST?.trim();
        const smtpHost = !configuredSmtpHost || configuredSmtpHost.toLowerCase() === 'mail.vikasdarpan.com'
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
    async findAll(query) {
        const { status, search, page = 1, limit = 20 } = query;
        const filter = { isArchived: { $ne: true } };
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
            this.inquiryModel.countDocuments({ status: inquiry_schema_1.InquiryStatus.PENDING, isArchived: { $ne: true } }),
            this.inquiryModel.countDocuments({ status: inquiry_schema_1.InquiryStatus.CONTACTED, isArchived: { $ne: true } }),
            this.inquiryModel.countDocuments({ status: inquiry_schema_1.InquiryStatus.DEMO_SCHEDULED, isArchived: { $ne: true } }),
            this.inquiryModel.countDocuments({ status: inquiry_schema_1.InquiryStatus.CONVERTED, isArchived: { $ne: true } }),
            this.inquiryModel.countDocuments({ status: inquiry_schema_1.InquiryStatus.REJECTED, isArchived: { $ne: true } }),
            this.inquiryModel.countDocuments({ isArchived: { $ne: true } }),
        ]);
        return { total, pending, contacted, scheduled, converted, rejected };
    }
    async findOne(id) {
        const item = await this.inquiryModel.findById(id).exec();
        if (!item)
            throw new common_1.NotFoundException('Inquiry not found');
        return item;
    }
    async updateStatus(id, dto) {
        const updateData = {
            status: dto.status,
        };
        if (dto.adminNotes !== undefined)
            updateData.adminNotes = dto.adminNotes;
        if (dto.status === inquiry_schema_1.InquiryStatus.CONTACTED || dto.status === inquiry_schema_1.InquiryStatus.DEMO_SCHEDULED || dto.status === inquiry_schema_1.InquiryStatus.CONVERTED) {
            updateData.contactedAt = new Date();
        }
        const updated = await this.inquiryModel.findByIdAndUpdate(id, { $set: updateData }, { new: true }).exec();
        if (!updated)
            throw new common_1.NotFoundException('Inquiry not found');
        return updated;
    }
    async remove(id) {
        const res = await this.inquiryModel.findByIdAndDelete(id).exec();
        if (!res)
            throw new common_1.NotFoundException('Inquiry not found');
        return { success: true };
    }
};
exports.InquiriesService = InquiriesService;
exports.InquiriesService = InquiriesService = InquiriesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(inquiry_schema_1.WebsiteInquiry.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], InquiriesService);
//# sourceMappingURL=inquiries.service.js.map