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
exports.SocialMediaSyncLogSchema = exports.SocialMediaSyncLog = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let SocialMediaSyncLog = class SocialMediaSyncLog {
};
exports.SocialMediaSyncLog = SocialMediaSyncLog;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SocialMediaSyncLog.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['facebook', 'instagram', 'all'], required: true, index: true }),
    __metadata("design:type", String)
], SocialMediaSyncLog.prototype, "platform", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['scheduled', 'manual', 'webhook', 'initial'], default: 'manual' }),
    __metadata("design:type", String)
], SocialMediaSyncLog.prototype, "syncType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['running', 'success', 'partial', 'failed'], default: 'running', index: true }),
    __metadata("design:type", String)
], SocialMediaSyncLog.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true }),
    __metadata("design:type", Date)
], SocialMediaSyncLog.prototype, "startedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaSyncLog.prototype, "completedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaSyncLog.prototype, "fetchedCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaSyncLog.prototype, "insertedCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaSyncLog.prototype, "updatedCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaSyncLog.prototype, "skippedCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaSyncLog.prototype, "failedCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaSyncLog.prototype, "durationMs", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaSyncLog.prototype, "sanitizedError", void 0);
exports.SocialMediaSyncLog = SocialMediaSyncLog = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'social_media_sync_logs' })
], SocialMediaSyncLog);
exports.SocialMediaSyncLogSchema = mongoose_1.SchemaFactory.createForClass(SocialMediaSyncLog);
exports.SocialMediaSyncLogSchema.index({ tenantId: 1, createdAt: -1 });
//# sourceMappingURL=social-media-sync-log.schema.js.map