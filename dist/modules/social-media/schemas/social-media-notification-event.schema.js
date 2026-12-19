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
exports.SocialMediaNotificationEventSchema = exports.SocialMediaNotificationEvent = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let SocialMediaNotificationEvent = class SocialMediaNotificationEvent {
};
exports.SocialMediaNotificationEvent = SocialMediaNotificationEvent;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SocialMediaNotificationEvent.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, unique: true, index: true }),
    __metadata("design:type", String)
], SocialMediaNotificationEvent.prototype, "eventKey", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['SOCIAL_MEDIA_POST', 'SOCIAL_MEDIA_LIVE'], required: true }),
    __metadata("design:type", String)
], SocialMediaNotificationEvent.prototype, "eventType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['facebook', 'instagram'], required: true }),
    __metadata("design:type", String)
], SocialMediaNotificationEvent.prototype, "platform", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], SocialMediaNotificationEvent.prototype, "targetId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ['pending', 'sent', 'failed', 'skipped'], default: 'pending', index: true }),
    __metadata("design:type", String)
], SocialMediaNotificationEvent.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaNotificationEvent.prototype, "attempts", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaNotificationEvent.prototype, "successCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaNotificationEvent.prototype, "failureCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaNotificationEvent.prototype, "lastError", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaNotificationEvent.prototype, "sentAt", void 0);
exports.SocialMediaNotificationEvent = SocialMediaNotificationEvent = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'social_media_notification_events' })
], SocialMediaNotificationEvent);
exports.SocialMediaNotificationEventSchema = mongoose_1.SchemaFactory.createForClass(SocialMediaNotificationEvent);
//# sourceMappingURL=social-media-notification-event.schema.js.map