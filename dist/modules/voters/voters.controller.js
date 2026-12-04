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
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CitizenVotersController = exports.AdminVotersController = exports.SuperAdminVotersController = void 0;
const common_1 = require("@nestjs/common");
const voters_service_1 = require("./voters.service");
const voters_dto_1 = require("./voters.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const types_1 = require("../../shared/types");
const tenant_middleware_1 = require("../../common/middleware/tenant.middleware");
let SuperAdminVotersController = class SuperAdminVotersController {
    constructor(votersService) {
        this.votersService = votersService;
    }
    bulkUpload(tenantId, dto) {
        return this.votersService.bulkUploadForTenant(tenantId, dto);
    }
    listForTenant(tenantId, search, constituency, boothNumber, page, limit) {
        return this.votersService.listForTenant(tenantId, {
            search,
            constituency,
            boothNumber,
            page,
            limit,
        });
    }
    deleteConstituency(tenantId, constituency) {
        return this.votersService.deleteConstituencyForTenant(tenantId, constituency);
    }
};
exports.SuperAdminVotersController = SuperAdminVotersController;
__decorate([
    (0, common_1.Post)('upload/:tenantId'),
    __param(0, (0, common_1.Param)('tenantId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_b = typeof voters_dto_1.BulkUploadVotersDto !== "undefined" && voters_dto_1.BulkUploadVotersDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], SuperAdminVotersController.prototype, "bulkUpload", null);
__decorate([
    (0, common_1.Get)('tenant/:tenantId'),
    __param(0, (0, common_1.Param)('tenantId')),
    __param(1, (0, common_1.Query)('search')),
    __param(2, (0, common_1.Query)('constituency')),
    __param(3, (0, common_1.Query)('boothNumber')),
    __param(4, (0, common_1.Query)('page')),
    __param(5, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Number, Number]),
    __metadata("design:returntype", void 0)
], SuperAdminVotersController.prototype, "listForTenant", null);
__decorate([
    (0, common_1.Delete)('tenant/:tenantId/constituency'),
    __param(0, (0, common_1.Param)('tenantId')),
    __param(1, (0, common_1.Query)('constituency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SuperAdminVotersController.prototype, "deleteConstituency", null);
exports.SuperAdminVotersController = SuperAdminVotersController = __decorate([
    (0, common_1.Controller)('super-admin/voters'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN),
    __metadata("design:paramtypes", [typeof (_a = typeof voters_service_1.VotersService !== "undefined" && voters_service_1.VotersService) === "function" ? _a : Object])
], SuperAdminVotersController);
let AdminVotersController = class AdminVotersController {
    constructor(votersService) {
        this.votersService = votersService;
    }
    listVoters(req, search, constituency, boothNumber, page, limit) {
        return this.votersService.listForTenant(req.tenant._id, {
            search,
            constituency,
            boothNumber,
            page,
            limit,
        });
    }
    lookupByEpic(req, epicNumber) {
        return this.votersService.lookupByEpic(req.tenant._id, epicNumber);
    }
    logWork(req, id, dto) {
        const staffName = req.user?.name || req.user?.email || 'Office Staff';
        return this.votersService.logWork(req.tenant._id, id, dto, staffName);
    }
};
exports.AdminVotersController = AdminVotersController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('search')),
    __param(2, (0, common_1.Query)('constituency')),
    __param(3, (0, common_1.Query)('boothNumber')),
    __param(4, (0, common_1.Query)('page')),
    __param(5, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _d : Object, String, String, String, Number, Number]),
    __metadata("design:returntype", void 0)
], AdminVotersController.prototype, "listVoters", null);
__decorate([
    (0, common_1.Get)('epic/:epicNumber'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('epicNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _e : Object, String]),
    __metadata("design:returntype", void 0)
], AdminVotersController.prototype, "lookupByEpic", null);
__decorate([
    (0, common_1.Post)(':id/work'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_g = typeof voters_dto_1.LogVoterWorkDto !== "undefined" && voters_dto_1.LogVoterWorkDto) === "function" ? _g : Object]),
    __metadata("design:returntype", void 0)
], AdminVotersController.prototype, "logWork", null);
exports.AdminVotersController = AdminVotersController = __decorate([
    (0, common_1.Controller)('admin/voters'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.ADMIN, types_1.UserRole.STAFF),
    __metadata("design:paramtypes", [typeof (_c = typeof voters_service_1.VotersService !== "undefined" && voters_service_1.VotersService) === "function" ? _c : Object])
], AdminVotersController);
let CitizenVotersController = class CitizenVotersController {
    constructor(votersService) {
        this.votersService = votersService;
    }
    listVoters(req, search, constituency, boothNumber, page, limit) {
        return this.votersService.listForTenant(req.tenant._id, {
            search,
            constituency,
            boothNumber,
            page,
            limit,
        });
    }
    lookupByEpic(req, epicNumber) {
        return this.votersService.lookupByEpic(req.tenant._id, epicNumber);
    }
};
exports.CitizenVotersController = CitizenVotersController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('search')),
    __param(2, (0, common_1.Query)('constituency')),
    __param(3, (0, common_1.Query)('boothNumber')),
    __param(4, (0, common_1.Query)('page')),
    __param(5, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _j : Object, String, String, String, Number, Number]),
    __metadata("design:returntype", void 0)
], CitizenVotersController.prototype, "listVoters", null);
__decorate([
    (0, common_1.Get)('epic/:epicNumber'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('epicNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _k : Object, String]),
    __metadata("design:returntype", void 0)
], CitizenVotersController.prototype, "lookupByEpic", null);
exports.CitizenVotersController = CitizenVotersController = __decorate([
    (0, common_1.Controller)('voters'),
    __metadata("design:paramtypes", [typeof (_h = typeof voters_service_1.VotersService !== "undefined" && voters_service_1.VotersService) === "function" ? _h : Object])
], CitizenVotersController);
//# sourceMappingURL=voters.controller.js.map