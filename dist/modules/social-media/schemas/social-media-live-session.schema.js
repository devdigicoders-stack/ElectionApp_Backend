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
exports.SocialMediaLiveSessionSchema = exports.SocialMediaLiveSession = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let SocialMediaLiveSession = class SocialMediaLiveSession {
};
exports.SocialMediaLiveSession = SocialMediaLiveSession;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SocialMediaLiveSession.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['facebook', 'instagram'], required: true, index: true }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "platform", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "externalLiveId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: 'Live Broadcast' }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "thumbnailUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "liveUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "embedUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['LIVE', 'ENDED', 'SCHEDULED'], default: 'LIVE', index: true }),
    __metadata("design:type", String)
], SocialMediaLiveSession.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaLiveSession.prototype, "isManual", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: () => new Date() }),
    __metadata("design:type", Date)
], SocialMediaLiveSession.prototype, "startedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaLiveSession.prototype, "endedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaLiveSession.prototype, "scheduledEndAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: () => new Date() }),
    __metadata("design:type", Date)
], SocialMediaLiveSession.prototype, "lastCheckedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaLiveSession.prototype, "notificationSentAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true, index: true }),
    __metadata("design:type", Boolean)
], SocialMediaLiveSession.prototype, "isPublished", void 0);
exports.SocialMediaLiveSession = SocialMediaLiveSession = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'social_media_live_sessions' })
], SocialMediaLiveSession);
exports.SocialMediaLiveSessionSchema = mongoose_1.SchemaFactory.createForClass(SocialMediaLiveSession);
exports.SocialMediaLiveSessionSchema.index({ tenantId: 1, platform: 1, externalLiveId: 1 }, { unique: true });
exports.SocialMediaLiveSessionSchema.index({ tenantId: 1, status: 1, isPublished: 1 });
//# sourceMappingURL=social-media-live-session.schema.js.map