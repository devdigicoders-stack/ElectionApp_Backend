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
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorksController = void 0;
const common_1 = require("@nestjs/common");
const works_service_1 = require("./works.service");
const tenant_middleware_1 = require("../../common/middleware/tenant.middleware");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const feature_guard_1 = require("../../common/guards/feature.guard");
const feature_decorator_1 = require("../../common/decorators/feature.decorator");
const types_1 = require("../../shared/types");
let WorksController = class WorksController {
    constructor(worksService) {
        this.worksService = worksService;
    }
    create(req, body) {
        return this.worksService.create(req.tenant, body);
    }
    findAll(req, status, areaId, category, page, limit) {
        return this.worksService.findAll(req.tenant, { status, areaId, category, page, limit });
    }
    getStats(req, category) {
        return this.worksService.getStatsByStatus(req.tenant, category);
    }
    findOne(req, id) {
        return this.worksService.findOne(req.tenant, id);
    }
    update(req, id, body) {
        return this.worksService.update(req.tenant, id, body);
    }
    remove(req, id) {
        return this.worksService.remove(req.tenant, id);
    }
};
exports.WorksController = WorksController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], WorksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('areaId')),
    __param(3, (0, common_1.Query)('category')),
    __param(4, (0, common_1.Query)('page')),
    __param(5, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _c : Object, typeof (_d = typeof types_1.WorkStatus !== "undefined" && types_1.WorkStatus) === "function" ? _d : Object, String, String, Number, Number]),
    __metadata("design:returntype", void 0)
], WorksController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _e : Object, String]),
    __metadata("design:returntype", void 0)
], WorksController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _f : Object, String]),
    __metadata("design:returntype", void 0)
], WorksController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _g : Object, String, Object]),
    __metadata("design:returntype", void 0)
], WorksController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _h : Object, String]),
    __metadata("design:returntype", void 0)
], WorksController.prototype, "remove", null);
exports.WorksController = WorksController = __decorate([
    (0, common_1.Controller)('works'),
    (0, common_1.UseGuards)(feature_guard_1.FeatureGuard),
    (0, feature_decorator_1.RequireFeature)(types_1.FeatureKey.WORKS),
    __metadata("design:paramtypes", [typeof (_a = typeof works_service_1.WorksService !== "undefined" && works_service_1.WorksService) === "function" ? _a : Object])
], WorksController);
