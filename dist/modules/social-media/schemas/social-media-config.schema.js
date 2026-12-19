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
exports.SocialMediaConfigSchema = exports.SocialMediaConfig = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let SocialMediaConfig = class SocialMediaConfig {
};
exports.SocialMediaConfig = SocialMediaConfig;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, unique: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SocialMediaConfig.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "facebookPageId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "facebookPageName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "facebookPageUsername", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "facebookPageProfilePicture", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "facebookPageCoverUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "facebookPageUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaConfig.prototype, "facebookFollowersCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "encryptedFacebookAccessToken", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "instagramBusinessId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "instagramUsername", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "instagramDisplayName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "instagramProfilePicture", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "instagramBiography", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaConfig.prototype, "instagramFollowersCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaConfig.prototype, "instagramMediaCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "instagramProfileUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "facebookEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "instagramEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "facebookLiveEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "instagramLiveEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "autoSyncEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "autoPublishEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "notificationEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 5, min: 1, max: 1440 }),
    __metadata("design:type", Number)
], SocialMediaConfig.prototype, "syncIntervalMinutes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 25, min: 5, max: 100 }),
    __metadata("design:type", Number)
], SocialMediaConfig.prototype, "historicalImportLimit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: 'PAGE' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "tokenType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "tokenValid", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "tokenExpiresAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "dataAccessExpiresAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], SocialMediaConfig.prototype, "grantedPermissions", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: ['disconnected', 'connected', 'error', 'expired'],
        default: 'disconnected',
    }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "connectionStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "lastTokenVerifiedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "lastFacebookSyncAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "lastInstagramSyncAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "initialFacebookSyncCompleted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaConfig.prototype, "initialInstagramSyncCompleted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaConfig.prototype, "lastError", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "createdBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', default: null }),
    __metadata("design:type", Object)
], SocialMediaConfig.prototype, "updatedBy", void 0);
exports.SocialMediaConfig = SocialMediaConfig = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'social_media_configs' })
], SocialMediaConfig);
exports.SocialMediaConfigSchema = mongoose_1.SchemaFactory.createForClass(SocialMediaConfig);
//# sourceMappingURL=social-media-config.schema.js.map