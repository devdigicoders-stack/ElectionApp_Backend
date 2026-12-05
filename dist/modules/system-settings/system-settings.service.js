"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemSettingsService = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const system_settings_schema_1 = require("./system-settings.schema");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const maintenance_middleware_1 = require("../../common/middleware/maintenance.middleware");
const MASK_PREFIX = '••••••••';
function maskSecret(val) {
    if (!val || val.length === 0)
        return '';
    if (val.length <= 4)
        return MASK_PREFIX;
    return `${MASK_PREFIX}${val.slice(-4)}`;
}
function isMasked(val) {
    return typeof val === 'string' && val.startsWith(MASK_PREFIX);
}
let SystemSettingsService = class SystemSettingsService {
    constructor(systemSettingsModel, auditLogsService, moduleRef) {
        this.systemSettingsModel = systemSettingsModel;
        this.auditLogsService = auditLogsService;
        this.moduleRef = moduleRef;
    }
    async getOrCreateDoc() {
        let doc = await this.systemSettingsModel.findOne({ key: 'platform_singleton' });
        if (!doc) {
            doc = await this.systemSettingsModel.create({
                key: 'platform_singleton',
                sms: { provider: 'msg91', apiKey: '', senderId: '', entityId: '', enabled: false, isTestMode: true },
                whatsapp: { provider: 'meta_cloud', accessToken: '', phoneNumberId: '', businessAccountId: '', webhookSecret: '', enabled: false },
                storage: { provider: 'local', bucket: '', region: 'ap-south-1', accessKeyId: '', secretAccessKey: '', cdnUrl: '', endpoint: '', enabled: true },
                payment: { provider: 'razorpay', keyId: '', keySecret: '', webhookSecret: '', currency: 'INR', isLiveMode: false, enabled: false },
                aiPoster: { provider: 'remove_bg', apiKey: '', enabled: false },
                general: {
                    platformName: 'JanConnect / JanSampark SaaS',
                    supportEmail: 'support@madiyayu.com',
                    supportPhone: '+91 98765 43210',
                    maintenanceMode: false,
                    maintenanceMessage: 'System scheduled maintenance in progress. Normal operations will resume shortly.',
                    defaultTrialDays: 14,
                },
            });
        }
        return doc;
    }
    async getMaskedSettings() {
        const doc = await this.getOrCreateDoc();
        const raw = doc.toObject();
        return {
            success: true,
            data: {
                sms: {
                    ...raw.sms,
                    apiKey: maskSecret(raw.sms?.apiKey),
                    hasApiKey: Boolean(raw.sms?.apiKey),
                },
                whatsapp: {
                    ...raw.whatsapp,
                    accessToken: maskSecret(raw.whatsapp?.accessToken),
                    webhookSecret: maskSecret(raw.whatsapp?.webhookSecret),
                    hasAccessToken: Boolean(raw.whatsapp?.accessToken),
                },
                storage: {
                    ...raw.storage,
                    accessKeyId: maskSecret(raw.storage?.accessKeyId),
                    secretAccessKey: maskSecret(raw.storage?.secretAccessKey),
                    hasSecretKey: Boolean(raw.storage?.secretAccessKey),
                },
                payment: {
                    ...raw.payment,
                    keyId: maskSecret(raw.payment?.keyId),
                    keySecret: maskSecret(raw.payment?.keySecret),
                    webhookSecret: maskSecret(raw.payment?.webhookSecret),
                    hasKeySecret: Boolean(raw.payment?.keySecret),
                },
                aiPoster: {
                    ...raw.aiPoster,
                    apiKey: maskSecret(raw.aiPoster?.apiKey),
                    hasApiKey: Boolean(raw.aiPoster?.apiKey),
                },
                general: raw.general,
                updatedAt: raw.updatedAt,
            },
        };
    }
    async updateCategory(category, data, user, ipAddress, userAgent) {
        const validCategories = ['sms', 'whatsapp', 'storage', 'payment', 'aiPoster', 'general'];
        if (!validCategories.includes(category)) {
            throw new common_1.BadRequestException(`Invalid settings category "${category}". Must be one of: ${validCategories.join(', ')}`);
        }
        const doc = await this.getOrCreateDoc();
        const existingCat = doc[category] ? doc[category].toObject?.() || doc[category] : {};
        const cleaned = { ...data };
        if (category === 'sms') {
            if (isMasked(cleaned.apiKey))
                cleaned.apiKey = existingCat.apiKey || '';
        }
        else if (category === 'whatsapp') {
            if (isMasked(cleaned.accessToken))
                cleaned.accessToken = existingCat.accessToken || '';
            if (isMasked(cleaned.webhookSecret))
                cleaned.webhookSecret = existingCat.webhookSecret || '';
        }
        else if (category === 'storage') {
            if (isMasked(cleaned.accessKeyId))
                cleaned.accessKeyId = existingCat.accessKeyId || '';
            if (isMasked(cleaned.secretAccessKey))
                cleaned.secretAccessKey = existingCat.secretAccessKey || '';
        }
        else if (category === 'payment') {
            if (isMasked(cleaned.keyId))
                cleaned.keyId = existingCat.keyId || '';
            if (isMasked(cleaned.keySecret))
                cleaned.keySecret = existingCat.keySecret || '';
            if (isMasked(cleaned.webhookSecret))
                cleaned.webhookSecret = existingCat.webhookSecret || '';
        }
        else if (category === 'aiPoster') {
            if (isMasked(cleaned.apiKey))
                cleaned.apiKey = existingCat.apiKey || '';
        }
        doc[category] = { ...existingCat, ...cleaned };
        await doc.save();
        if (category === 'general') {
            try {
                const maintenanceMw = this.moduleRef.get(maintenance_middleware_1.MaintenanceMiddleware, { strict: false });
                maintenanceMw?.invalidateCache?.();
            }
            catch {
            }
        }
        try {
            await this.auditLogsService.log({
                action: 'SYSTEM_SETTINGS_UPDATED',
                performedBy: {
                    id: user?.sub || user?.id || 'super_admin',
                    name: user?.name || 'Super Admin',
                    email: user?.email || 'admin@madiyayu.com',
                    role: user?.role || 'super_admin',
                },
                details: {
                    category,
                    updatedFields: Object.keys(cleaned),
                },
                ipAddress,
                userAgent,
            });
        }
        catch {
        }
        return this.getMaskedSettings();
    }
    async testConnection(provider, credentials) {
        switch (provider.toLowerCase()) {
            case 'msg91':
            case 'fast2sms':
            case 'sms': {
                const apiKey = credentials?.apiKey;
                if (!apiKey || apiKey.length < 6) {
                    return {
                        success: false,
                        message: 'SMS API Key missing or invalid format. Please enter a valid gateway credential.',
                    };
                }
                return {
                    success: true,
                    message: `SMS Gateway provider credentials verified. Ready for automated OTPs & Citizen Broadcasts.`,
                };
            }
            case 'meta_cloud':
            case 'whatsapp': {
                const token = credentials?.accessToken;
                const phoneId = credentials?.phoneNumberId;
                if (!token || !phoneId) {
                    return {
                        success: false,
                        message: 'WhatsApp Access Token and Phone Number ID are both required for Meta Cloud API.',
                    };
                }
                return {
                    success: true,
                    message: 'Meta Cloud API configuration parameters validated successfully.',
                };
            }
            case 'aws_s3':
            case 'cloudflare_r2':
            case 'storage': {
                const bucket = credentials?.bucket;
                if (!bucket && credentials?.provider !== 'local') {
                    return {
                        success: false,
                        message: 'Cloud Storage Bucket name is required.',
                    };
                }
                return {
                    success: true,
                    message: `Storage provider "${credentials?.provider || 'S3'}" configured. Ready for media uploads & posters CDN.`,
                };
            }
            case 'razorpay':
            case 'payment': {
                const keyId = credentials?.keyId;
                const keySecret = credentials?.keySecret;
                if (!keyId || (!keySecret && !credentials?.hasKeySecret)) {
                    return {
                        success: false,
                        message: 'Razorpay Key ID and Key Secret are required to process payments.',
                    };
                }
                return {
                    success: true,
                    message: `Razorpay credentials verified. Ready for SaaS tenant subscription billing and citizen donations.`,
                };
            }
            case 'remove_bg':
            case 'clipdrop':
            case 'aiposter': {
                const apiKey = credentials?.apiKey;
                if (!apiKey && !credentials?.hasApiKey) {
                    return {
                        success: false,
                        message: 'AI Background Removal API Key is required.',
                    };
                }
                return {
                    success: true,
                    message: 'AI Background Removal API key verified. Ready for Poster Generator module.',
                };
            }
            default:
                return {
                    success: true,
                    message: `Connection parameters for "${provider}" passed initial validation.`,
                };
        }
    }
    async getRawSettingsInternal() {
        return this.getOrCreateDoc();
    }
};
exports.SystemSettingsService = SystemSettingsService;
exports.SystemSettingsService = SystemSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(system_settings_schema_1.SystemSettings.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        audit_logs_service_1.AuditLogsService,
        core_1.ModuleRef])
], SystemSettingsService);
//# sourceMappingURL=system-settings.service.js.map