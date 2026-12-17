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
exports.SocialMediaController = void 0;
const common_1 = require("@nestjs/common");
const promises_1 = require("node:stream/promises");
const social_media_service_1 = require("./social-media.service");
const social_media_dto_1 = require("./social-media.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const types_1 = require("../../shared/types");
let SocialMediaController = class SocialMediaController {
    constructor(socialMediaService) {
        this.socialMediaService = socialMediaService;
    }
    live(req) {
        return this.socialMediaService.getLiveBroadcast(req.tenant);
    }
    getPosts(req, query) {
        return this.socialMediaService.getPosts(req.tenant, query);
    }
    async getMedia(req, postId, res, slot = 'media', carouselIndex) {
        const media = await this.socialMediaService.getMediaStream(req.tenant, postId, slot, carouselIndex, req.headers.range);
        res.status(media.status);
        res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
        res.setHeader('Accept-Ranges', media.acceptRanges || 'bytes');
        if (media.contentType)
            res.setHeader('Content-Type', media.contentType);
        if (media.contentLength)
            res.setHeader('Content-Length', media.contentLength);
        if (media.contentRange)
            res.setHeader('Content-Range', media.contentRange);
        await (0, promises_1.pipeline)(media.stream, res);
    }
    getStatus(req) {
        return this.socialMediaService.getStatusForTenant(req.tenant);
    }
    triggerSync(req) {
        return this.socialMediaService.syncTenant(req.tenant, {
            trigger: 'manual',
            ignoreDisabled: true,
        });
    }
};
exports.SocialMediaController = SocialMediaController;
__decorate([
    (0, common_1.Get)('live'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SocialMediaController.prototype, "live", null);
__decorate([
    (0, common_1.Get)('posts'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, social_media_dto_1.QuerySocialPostsDto]),
    __metadata("design:returntype", void 0)
], SocialMediaController.prototype, "getPosts", null);
__decorate([
    (0, common_1.Get)('media/:postId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('postId')),
    __param(2, (0, common_1.Res)()),
    __param(3, (0, common_1.Query)('slot')),
    __param(4, (0, common_1.Query)('carouselIndex')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object, String, String]),
    __metadata("design:returntype", Promise)
], SocialMediaController.prototype, "getMedia", null);
__decorate([
    (0, common_1.Get)('status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN, types_1.UserRole.LEADER, types_1.UserRole.ADMIN, types_1.UserRole.CONTENT_MANAGER),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SocialMediaController.prototype, "getStatus", null);
__decorate([
    (0, common_1.Post)('sync'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN, types_1.UserRole.LEADER, types_1.UserRole.ADMIN, types_1.UserRole.CONTENT_MANAGER),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SocialMediaController.prototype, "triggerSync", null);
exports.SocialMediaController = SocialMediaController = __decorate([
    (0, common_1.Controller)('api/social-media'),
    __metadata("design:paramtypes", [social_media_service_1.SocialMediaService])
], SocialMediaController);
//# sourceMappingURL=social-media.controller.js.map