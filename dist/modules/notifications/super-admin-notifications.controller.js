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
exports.SuperAdminNotificationsController = void 0;
const common_1 = require("@nestjs/common");
const notifications_service_1 = require("./notifications.service");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const firebase_service_1 = require("./firebase.service");
let SuperAdminNotificationsController = class SuperAdminNotificationsController {
    constructor(notificationsService, firebaseService) {
        this.notificationsService = notificationsService;
        this.firebaseService = firebaseService;
    }
    async getInbox(page, limit, search, type, category) {
        return this.notificationsService.getSystemInbox({
            page: page ? parseInt(page, 10) : 1,
            limit: limit ? parseInt(limit, 10) : 20,
            search,
            type,
            category,
        });
    }
    async markRead(id) {
        return this.notificationsService.markAlertRead(id);
    }
    async markAllRead() {
        return this.notificationsService.markAllAlertsRead();
    }
    async deleteAlert(id) {
        return this.notificationsService.deleteAlert(id);
    }
    async getBroadcasts(page, limit) {
        return this.notificationsService.getBroadcasts(page ? parseInt(page, 10) : 1, limit ? parseInt(limit, 10) : 20);
    }
    async sendBroadcast(body, req) {
        const adminUser = req.user;
        return this.notificationsService.sendPlatformBroadcast(body, adminUser);
    }
    async registerFcmToken(body, req) {
        const userId = req.user?.sub || req.user?._id;
        return this.notificationsService.registerFcmToken(userId, body.token);
    }
    async testFcm(body) {
        return this.notificationsService.testFcm(body.token);
    }
    async getFirebaseStatus() {
        return this.firebaseService.testFcmConnection();
    }
};
exports.SuperAdminNotificationsController = SuperAdminNotificationsController;
__decorate([
    (0, common_1.Get)('inbox'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __param(3, (0, common_1.Query)('type')),
    __param(4, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "getInbox", null);
__decorate([
    (0, common_1.Patch)('inbox/:id/read'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "markRead", null);
__decorate([
    (0, common_1.Patch)('inbox/read-all'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "markAllRead", null);
__decorate([
    (0, common_1.Delete)('inbox/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "deleteAlert", null);
__decorate([
    (0, common_1.Get)('broadcasts'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "getBroadcasts", null);
__decorate([
    (0, common_1.Post)('broadcast'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "sendBroadcast", null);
__decorate([
    (0, common_1.Post)('register-fcm-token'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "registerFcmToken", null);
__decorate([
    (0, common_1.Post)('test-fcm'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "testFcm", null);
__decorate([
    (0, common_1.Get)('firebase-status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SuperAdminNotificationsController.prototype, "getFirebaseStatus", null);
exports.SuperAdminNotificationsController = SuperAdminNotificationsController = __decorate([
    (0, common_1.Controller)('super-admin/notifications'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [notifications_service_1.NotificationsService,
        firebase_service_1.FirebaseService])
], SuperAdminNotificationsController);
//# sourceMappingURL=super-admin-notifications.controller.js.map