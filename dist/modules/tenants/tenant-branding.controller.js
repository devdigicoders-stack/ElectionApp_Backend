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
exports.TenantBrandingController = void 0;
const common_1 = require("@nestjs/common");
const tenants_service_1 = require("./tenants.service");
const tenant_dto_1 = require("./tenant.dto");
const tenant_editor_guard_1 = require("../../common/guards/tenant-editor.guard");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
let TenantBrandingController = class TenantBrandingController {
    constructor(tenantsService) {
        this.tenantsService = tenantsService;
    }
    getMyBranding(req) {
        return req.tenant.branding || {};
    }
    async updateMyBranding(req, dto) {
        const updated = await this.tenantsService.updateBranding(req.tenant._id, dto);
        return updated?.branding || {};
    }
};
exports.TenantBrandingController = TenantBrandingController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantBrandingController.prototype, "getMyBranding", null);
__decorate([
    (0, common_1.Patch)(),
    (0, common_1.UseGuards)(tenant_editor_guard_1.TenantEditorGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, tenant_dto_1.UpdateBrandingDto]),
    __metadata("design:returntype", Promise)
], TenantBrandingController.prototype, "updateMyBranding", null);
exports.TenantBrandingController = TenantBrandingController = __decorate([
    (0, common_1.Controller)('dashboard/branding'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [tenants_service_1.TenantsService])
], TenantBrandingController);
//# sourceMappingURL=tenant-branding.controller.js.map