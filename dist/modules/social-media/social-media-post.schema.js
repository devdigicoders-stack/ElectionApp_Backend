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
exports.SocialMediaPostSchema = exports.SocialMediaPost = exports.SocialMediaType = exports.SocialPlatform = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var SocialPlatform;
(function (SocialPlatform) {
    SocialPlatform["FACEBOOK"] = "facebook";
    SocialPlatform["INSTAGRAM"] = "instagram";
})(SocialPlatform || (exports.SocialPlatform = SocialPlatform = {}));
var SocialMediaType;
(function (SocialMediaType) {
    SocialMediaType["TEXT"] = "TEXT";
    SocialMediaType["IMAGE"] = "IMAGE";
    SocialMediaType["VIDEO"] = "VIDEO";
    SocialMediaType["CAROUSEL"] = "CAROUSEL";
    SocialMediaType["CAROUSEL_ALBUM"] = "CAROUSEL_ALBUM";
    SocialMediaType["REEL"] = "REEL";
    SocialMediaType["LINK"] = "LINK";
    SocialMediaType["LIVE"] = "LIVE";
    SocialMediaType["STORY"] = "STORY";
    SocialMediaType["UNKNOWN"] = "UNKNOWN";
})(SocialMediaType || (exports.SocialMediaType = SocialMediaType = {}));
let SocialMediaPost = class SocialMediaPost {
};
exports.SocialMediaPost = SocialMediaPost;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SocialMediaPost.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        enum: Object.values(SocialPlatform),
        index: true,
    }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "platform", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "originalPostId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "externalAccountId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "accountName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "accountUsername", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "accountProfilePicture", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        enum: Object.values(SocialMediaType),
        default: SocialMediaType.TEXT,
        index: true,
    }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "mediaType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "mediaProductType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: '' }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "caption", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", Object)
], SocialMediaPost.prototype, "mediaUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", Object)
], SocialMediaPost.prototype, "thumbnailUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                id: { type: String, required: true },
                mediaType: { type: String, enum: ['IMAGE', 'VIDEO'], required: true },
                mediaUrl: { type: String, required: true },
                thumbnailUrl: { type: String, default: null },
            },
        ],
        default: [],
    }),
    __metadata("design:type", Array)
], SocialMediaPost.prototype, "carouselItems", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                externalMediaId: { type: String, required: true },
                mediaType: { type: String, enum: ['IMAGE', 'VIDEO'], required: true },
                mediaUrl: { type: String, required: true },
                thumbnailUrl: { type: String, default: null },
                width: { type: Number, default: null },
                height: { type: Number, default: null },
                duration: { type: Number, default: null },
                order: { type: Number, default: 0 },
                isPlayable: { type: Boolean, default: true },
                originalUrl: { type: String, default: null },
            },
        ],
        default: [],
    }),
    __metadata("design:type", Array)
], SocialMediaPost.prototype, "mediaItems", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], SocialMediaPost.prototype, "permalink", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaPost.prototype, "likesCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaPost.prototype, "commentsCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], SocialMediaPost.prototype, "sharesCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true, index: true }),
    __metadata("design:type", Date)
], SocialMediaPost.prototype, "publishedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaPost.prototype, "externalUpdatedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true }),
    __metadata("design:type", Date)
], SocialMediaPost.prototype, "lastSyncedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaPost.prototype, "mediaRefreshedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true, index: true }),
    __metadata("design:type", Boolean)
], SocialMediaPost.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true, index: true }),
    __metadata("design:type", Boolean)
], SocialMediaPost.prototype, "isPublished", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false, index: true }),
    __metadata("design:type", Boolean)
], SocialMediaPost.prototype, "isPinned", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], SocialMediaPost.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true }),
    __metadata("design:type", Boolean)
], SocialMediaPost.prototype, "isAvailable", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialMediaPost.prototype, "notificationSentAt", void 0);
exports.SocialMediaPost = SocialMediaPost = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'social_media_posts' })
], SocialMediaPost);
exports.SocialMediaPostSchema = mongoose_1.SchemaFactory.createForClass(SocialMediaPost);
exports.SocialMediaPostSchema.index({ tenantId: 1, platform: 1, originalPostId: 1 }, { unique: true });
exports.SocialMediaPostSchema.index({
    tenantId: 1,
    isActive: 1,
    platform: 1,
    publishedAt: -1,
});
exports.SocialMediaPostSchema.index({ tenantId: 1, isActive: 1, publishedAt: -1 });
//# sourceMappingURL=social-media-post.schema.js.map