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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemSettingsSchema = exports.SystemSettings = exports.GeneralSettings = exports.AiPosterSettings = exports.PaymentSettings = exports.StorageSettings = exports.WhatsAppSettings = exports.SmsSettings = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let SmsSettings = class SmsSettings {
};
exports.SmsSettings = SmsSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'msg91' }),
    __metadata("design:type", String)
], SmsSettings.prototype, "provider", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], SmsSettings.prototype, "apiKey", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], SmsSettings.prototype, "senderId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], SmsSettings.prototype, "entityId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], SmsSettings.prototype, "enabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], SmsSettings.prototype, "isTestMode", void 0);
exports.SmsSettings = SmsSettings = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], SmsSettings);
let WhatsAppSettings = class WhatsAppSettings {
};
exports.WhatsAppSettings = WhatsAppSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'meta_cloud' }),
    __metadata("design:type", String)
], WhatsAppSettings.prototype, "provider", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WhatsAppSettings.prototype, "accessToken", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WhatsAppSettings.prototype, "phoneNumberId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WhatsAppSettings.prototype, "businessAccountId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WhatsAppSettings.prototype, "webhookSecret", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], WhatsAppSettings.prototype, "enabled", void 0);
exports.WhatsAppSettings = WhatsAppSettings = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], WhatsAppSettings);
let StorageSettings = class StorageSettings {
};
exports.StorageSettings = StorageSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'local' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "provider", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "bucket", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'ap-south-1' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "region", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "accessKeyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "secretAccessKey", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "cdnUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], StorageSettings.prototype, "endpoint", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], StorageSettings.prototype, "enabled", void 0);
exports.StorageSettings = StorageSettings = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], StorageSettings);
let PaymentSettings = class PaymentSettings {
};
exports.PaymentSettings = PaymentSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'razorpay' }),
    __metadata("design:type", String)
], PaymentSettings.prototype, "provider", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], PaymentSettings.prototype, "keyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], PaymentSettings.prototype, "keySecret", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], PaymentSettings.prototype, "webhookSecret", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'INR' }),
    __metadata("design:type", String)
], PaymentSettings.prototype, "currency", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], PaymentSettings.prototype, "isLiveMode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], PaymentSettings.prototype, "enabled", void 0);
exports.PaymentSettings = PaymentSettings = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], PaymentSettings);
let AiPosterSettings = class AiPosterSettings {
};
exports.AiPosterSettings = AiPosterSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'remove_bg' }),
    __metadata("design:type", String)
], AiPosterSettings.prototype, "provider", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], AiPosterSettings.prototype, "apiKey", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], AiPosterSettings.prototype, "enabled", void 0);
exports.AiPosterSettings = AiPosterSettings = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], AiPosterSettings);
let GeneralSettings = class GeneralSettings {
};
exports.GeneralSettings = GeneralSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'JanConnect / JanSampark SaaS' }),
    __metadata("design:type", String)
], GeneralSettings.prototype, "platformName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'support@madiyayu.com' }),
    __metadata("design:type", String)
], GeneralSettings.prototype, "supportEmail", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '+91 98765 43210' }),
    __metadata("design:type", String)
], GeneralSettings.prototype, "supportPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], GeneralSettings.prototype, "maintenanceMode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'System scheduled maintenance in progress. Normal operations will resume shortly.' }),
    __metadata("design:type", String)
], GeneralSettings.prototype, "maintenanceMessage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 14 }),
    __metadata("design:type", Number)
], GeneralSettings.prototype, "defaultTrialDays", void 0);
exports.GeneralSettings = GeneralSettings = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], GeneralSettings);
let SystemSettings = class SystemSettings {
};
exports.SystemSettings = SystemSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 'platform_singleton', unique: true }),
    __metadata("design:type", String)
], SystemSettings.prototype, "key", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: SmsSettings, default: () => ({}) }),
    __metadata("design:type", SmsSettings)
], SystemSettings.prototype, "sms", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: WhatsAppSettings, default: () => ({}) }),
    __metadata("design:type", WhatsAppSettings)
], SystemSettings.prototype, "whatsapp", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: StorageSettings, default: () => ({}) }),
    __metadata("design:type", StorageSettings)
], SystemSettings.prototype, "storage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: PaymentSettings, default: () => ({}) }),
    __metadata("design:type", PaymentSettings)
], SystemSettings.prototype, "payment", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: AiPosterSettings, default: () => ({}) }),
    __metadata("design:type", AiPosterSettings)
], SystemSettings.prototype, "aiPoster", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: GeneralSettings, default: () => ({}) }),
    __metadata("design:type", GeneralSettings)
], SystemSettings.prototype, "general", void 0);
exports.SystemSettings = SystemSettings = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], SystemSettings);
exports.SystemSettingsSchema = mongoose_1.SchemaFactory.createForClass(SystemSettings);
//# sourceMappingURL=system-settings.schema.js.map