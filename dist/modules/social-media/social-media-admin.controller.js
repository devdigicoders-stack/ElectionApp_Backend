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
exports.SuperAdminSocialMediaController = exports.TenantSocialMediaController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const types_1 = require("../../shared/types");
const social_media_service_1 = require("./social-media.service");
let TenantSocialMediaController = class TenantSocialMediaController {
    constructor(socialMediaService) {
        this.socialMediaService = socialMediaService;
    }
    getDashboard(req) {
        return this.socialMediaService.getAdminDashboard(String(req.tenant._id));
    }
    getConfig(req) {
        return this.socialMediaService.getSanitizedConfig(String(req.tenant._id));
    }
    updateConfig(req, body) {
        return this.socialMediaService.upsertTenantConfig(String(req.tenant._id), body, req.user?.sub);
    }
    connect(req, body) {
        return this.socialMediaService.connectTenantAccounts(String(req.tenant._id), body, req.user?.sub);
    }
    disconnect(req, body) {
        return this.socialMediaService.disconnectTenantAccounts(String(req.tenant._id), body?.platform || 'all');
    }
    testConnection(req) {
        return this.socialMediaService.testTenantConnection(String(req.tenant._id));
    }
    verifyToken(req) {
        return this.socialMediaService.verifyTenantToken(String(req.tenant._id));
    }
    updateToken(req, body) {
        return this.socialMediaService.updateTenantToken(String(req.tenant._id), body.facebookAccessToken, req.user?.sub);
    }
    syncNow(req, body) {
        return this.socialMediaService.triggerTenantSync(String(req.tenant._id), body?.platform || 'all');
    }
    getSyncLogs(req, limit) {
        return this.socialMediaService.getSyncLogs(String(req.tenant._id), Number(limit) || 30);
    }
    getPosts(req, query) {
        return this.socialMediaService.getAdminPosts(String(req.tenant._id), query);
    }
    setPostStatus(req, id, body) {
        return this.socialMediaService.setPostPublishStatus(String(req.tenant._id), id, Boolean(body.isPublished));
    }
    setPostPin(req, id, body) {
        return this.socialMediaService.setPostPinStatus(String(req.tenant._id), id, Boolean(body.isPinned));
    }
    notifyPost(req, id) {
        return this.socialMediaService.sendPostNotificationManually(String(req.tenant._id), id);
    }
    getLiveSessions(req) {
        return this.socialMediaService.getLiveSessions(String(req.tenant._id));
    }
    startManualLive(req, body) {
        return this.socialMediaService.startManualInstagramLive(String(req.tenant._id), body);
    }
    endLive(req, id) {
        return this.socialMediaService.endLiveSession(String(req.tenant._id), id);
    }
};
exports.TenantSocialMediaController = TenantSocialMediaController;
__decorate([
    (0, common_1.Get)('dashboard'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('config'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "getConfig", null);
__decorate([
    (0, common_1.Put)('config'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "updateConfig", null);
__decorate([
    (0, common_1.Post)('connect'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "connect", null);
__decorate([
    (0, common_1.Post)('disconnect'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "disconnect", null);
__decorate([
    (0, common_1.Post)('test-connection'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "testConnection", null);
__decorate([
    (0, common_1.Post)('verify-token'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "verifyToken", null);
__decorate([
    (0, common_1.Post)('update-token'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "updateToken", null);
__decorate([
    (0, common_1.Post)('sync'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "syncNow", null);
__decorate([
    (0, common_1.Get)('sync-logs'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "getSyncLogs", null);
__decorate([
    (0, common_1.Get)('posts'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "getPosts", null);
__decorate([
    (0, common_1.Patch)('posts/:id/status'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "setPostStatus", null);
__decorate([
    (0, common_1.Patch)('posts/:id/pin'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "setPostPin", null);
__decorate([
    (0, common_1.Post)('posts/:id/notify'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "notifyPost", null);
__decorate([
    (0, common_1.Get)('live'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "getLiveSessions", null);
__decorate([
    (0, common_1.Post)('live/manual'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "startManualLive", null);
__decorate([
    (0, common_1.Patch)('live/:id/end'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TenantSocialMediaController.prototype, "endLive", null);
exports.TenantSocialMediaController = TenantSocialMediaController = __decorate([
    (0, common_1.Controller)('api/admin/social-media'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.ADMIN, types_1.UserRole.SUPER_ADMIN),
    __metadata("design:paramtypes", [social_media_service_1.SocialMediaService])
], TenantSocialMediaController);
let SuperAdminSocialMediaController = class SuperAdminSocialMediaController {
    constructor(socialMediaService) {
        this.socialMediaService = socialMediaService;
    }
    getOverview() {
        return this.socialMediaService.getSuperAdminOverview();
    }
    listConfigs() {
        return this.socialMediaService.listAllTenantConfigs();
    }
    getTenantConfig(tenantId) {
        return this.socialMediaService.getSanitizedConfig(tenantId);
    }
    connectTenant(tenantId, req, body) {
        return this.socialMediaService.connectTenantAccounts(tenantId, body, req.user?.sub);
    }
    verifyTenantToken(tenantId) {
        return this.socialMediaService.verifyTenantToken(tenantId);
    }
    syncTenant(tenantId, body) {
        return this.socialMediaService.triggerTenantSync(tenantId, body?.platform || 'all');
    }
    disconnectTenant(tenantId, body) {
        return this.socialMediaService.disconnectTenantAccounts(tenantId, body?.platform || 'all');
    }
    getGlobalPosts(query) {
        return this.socialMediaService.getGlobalPostsForSuperAdmin(query);
    }
    getGlobalSyncLogs(tenantId, limit) {
        return this.socialMediaService.getSyncLogs(tenantId || null, Number(limit) || 50);
    }
};
exports.SuperAdminSocialMediaController = SuperAdminSocialMediaController;
__decorate([
    (0, common_1.Get)('overview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "getOverview", null);
__decorate([
    (0, common_1.Get)('configs'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "listConfigs", null);
__decorate([
    (0, common_1.Get)('tenants/:tenantId/config'),
    __param(0, (0, common_1.Param)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "getTenantConfig", null);
__decorate([
    (0, common_1.Post)('tenants/:tenantId/connect'),
    __param(0, (0, common_1.Param)('tenantId')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "connectTenant", null);
__decorate([
    (0, common_1.Post)('tenants/:tenantId/verify-token'),
    __param(0, (0, common_1.Param)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "verifyTenantToken", null);
__decorate([
    (0, common_1.Post)('tenants/:tenantId/sync'),
    __param(0, (0, common_1.Param)('tenantId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "syncTenant", null);
__decorate([
    (0, common_1.Post)('tenants/:tenantId/disconnect'),
    __param(0, (0, common_1.Param)('tenantId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "disconnectTenant", null);
__decorate([
    (0, common_1.Get)('posts'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "getGlobalPosts", null);
__decorate([
    (0, common_1.Get)('sync-logs'),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SuperAdminSocialMediaController.prototype, "getGlobalSyncLogs", null);
exports.SuperAdminSocialMediaController = SuperAdminSocialMediaController = __decorate([
    (0, common_1.Controller)('api/super-admin/social-media'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN),
    __metadata("design:paramtypes", [social_media_service_1.SocialMediaService])
], SuperAdminSocialMediaController);
//# sourceMappingURL=social-media-admin.controller.js.map