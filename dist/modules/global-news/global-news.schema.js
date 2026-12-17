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
exports.RssSourceSchema = exports.RssSource = exports.GlobalNewsSchema = exports.GlobalNews = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let GlobalNews = class GlobalNews {
};
exports.GlobalNews = GlobalNews;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], GlobalNews.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "scopeKey", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], GlobalNews.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], GlobalNews.prototype, "imageUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], GlobalNews.prototype, "videoUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], GlobalNews.prototype, "mediaType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "articleUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'Google News' }),
    __metadata("design:type", String)
], GlobalNews.prototype, "sourceName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], GlobalNews.prototype, "sourceUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'Latest News', index: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [], index: true }),
    __metadata("design:type", Array)
], GlobalNews.prototype, "categories", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'IN', index: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "country", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', index: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "state", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', index: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "district", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', index: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "city", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'en', index: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "language", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: Date.now, index: true }),
    __metadata("design:type", Date)
], GlobalNews.prototype, "publishedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: Date.now }),
    __metadata("design:type", Date)
], GlobalNews.prototype, "fetchedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], GlobalNews.prototype, "guid", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false, index: true }),
    __metadata("design:type", Boolean)
], GlobalNews.prototype, "isBreaking", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false, index: true }),
    __metadata("design:type", Boolean)
], GlobalNews.prototype, "isFeatured", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false, index: true }),
    __metadata("design:type", Boolean)
], GlobalNews.prototype, "isHidden", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean }),
    __metadata("design:type", Boolean)
], GlobalNews.prototype, "pushPending", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], GlobalNews.prototype, "pushAttempts", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], GlobalNews.prototype, "nextPushAt", void 0);
exports.GlobalNews = GlobalNews = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'tenant_local_news' })
], GlobalNews);
exports.GlobalNewsSchema = mongoose_1.SchemaFactory.createForClass(GlobalNews);
exports.GlobalNewsSchema.index({ tenantId: 1, scopeKey: 1, publishedAt: -1 });
exports.GlobalNewsSchema.index({ tenantId: 1, scopeKey: 1, guid: 1 }, { unique: true });
exports.GlobalNewsSchema.index({ articleUrl: 1 });
exports.GlobalNewsSchema.index({ category: 1, language: 1, publishedAt: -1 });
exports.GlobalNewsSchema.index({ categories: 1, language: 1, publishedAt: -1 });
exports.GlobalNewsSchema.index({ title: 'text', description: 'text' });
let RssSource = class RssSource {
};
exports.RssSource = RssSource;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], RssSource.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], RssSource.prototype, "url", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'Latest News' }),
    __metadata("design:type", String)
], RssSource.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'IN' }),
    __metadata("design:type", String)
], RssSource.prototype, "country", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'en' }),
    __metadata("design:type", String)
], RssSource.prototype, "language", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], RssSource.prototype, "isEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Date)
], RssSource.prototype, "lastSyncedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], RssSource.prototype, "lastError", void 0);
exports.RssSource = RssSource = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], RssSource);
exports.RssSourceSchema = mongoose_1.SchemaFactory.createForClass(RssSource);
//# sourceMappingURL=global-news.schema.js.map