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
exports.MasterAreasController = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const master_areas_service_1 = require("./master-areas.service");
let MasterAreasController = class MasterAreasController {
    constructor(masterAreasService) {
        this.masterAreasService = masterAreasService;
    }
    getStates() {
        return this.masterAreasService.getStates();
    }
    getLokSabhas(stateId) {
        return this.masterAreasService.getLokSabhas(stateId);
    }
    getDistricts(stateId) {
        return this.masterAreasService.getDistricts(stateId);
    }
    getVidhanSabhas(stateId, lokSabhaId, districtId) {
        return this.masterAreasService.getVidhanSabhas({ stateId, lokSabhaId, districtId });
    }
    getBlocks(stateId, lokSabhaId, districtId, vidhanSabhaId) {
        return this.masterAreasService.getBlocks({ stateId, lokSabhaId, districtId, vidhanSabhaId });
    }
    getPanchayats(stateId, vidhanSabhaId, blockId) {
        return this.masterAreasService.getPanchayats({ stateId, vidhanSabhaId, blockId });
    }
    getGrams(panchayatId, blockId) {
        return this.masterAreasService.getGrams({ panchayatId, blockId });
    }
    getWards(gramId, panchayatId, blockId) {
        return this.masterAreasService.getWards({ gramId, panchayatId, blockId });
    }
    getSummary() {
        return this.masterAreasService.getSummaryCounts();
    }
    getTree(stateId) {
        return this.masterAreasService.getHierarchyTree(stateId);
    }
    getByParent(parentId) {
        return this.masterAreasService.getByParent(parentId);
    }
    seedUttarPradesh() {
        return this.masterAreasService.seedUttarPradesh();
    }
    createMasterAreaBulk(body) {
        const items = Array.isArray(body) ? body : body.items || [];
        return this.masterAreasService.createMasterAreaBulk(items);
    }
    provisionTenant(req, tenantId, body) {
        if (!req.user?.isSuperAdmin || req.user.isImpersonated)
            throw new common_2.ForbiddenException();
        return this.masterAreasService.provisionTenantFromMaster(tenantId, body);
    }
    createMasterArea(body) {
        return this.masterAreasService.createMasterArea(body);
    }
    getById(id) {
        return this.masterAreasService.getById(id);
    }
    updateMasterArea(id, body) {
        return this.masterAreasService.updateMasterArea(id, body);
    }
    deleteMasterArea(id) {
        return this.masterAreasService.deleteMasterArea(id);
    }
};
exports.MasterAreasController = MasterAreasController;
__decorate([
    (0, common_1.Get)(['states', 'state']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getStates", null);
__decorate([
    (0, common_1.Get)(['lok-sabhas', 'lok-sabha', 'lok-shabhas', 'lok-shabha']),
    __param(0, (0, common_1.Query)('stateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getLokSabhas", null);
__decorate([
    (0, common_1.Get)(['districts', 'district']),
    __param(0, (0, common_1.Query)('stateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getDistricts", null);
__decorate([
    (0, common_1.Get)(['vidhan-sabhas', 'vidhan-sabha']),
    __param(0, (0, common_1.Query)('stateId')),
    __param(1, (0, common_1.Query)('lokSabhaId')),
    __param(2, (0, common_1.Query)('districtId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getVidhanSabhas", null);
__decorate([
    (0, common_1.Get)(['blocks', 'block']),
    __param(0, (0, common_1.Query)('stateId')),
    __param(1, (0, common_1.Query)('lokSabhaId')),
    __param(2, (0, common_1.Query)('districtId')),
    __param(3, (0, common_1.Query)('vidhanSabhaId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getBlocks", null);
__decorate([
    (0, common_1.Get)(['panchayats', 'panchayat']),
    __param(0, (0, common_1.Query)('stateId')),
    __param(1, (0, common_1.Query)('vidhanSabhaId')),
    __param(2, (0, common_1.Query)('blockId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getPanchayats", null);
__decorate([
    (0, common_1.Get)(['grams', 'gram']),
    __param(0, (0, common_1.Query)('panchayatId')),
    __param(1, (0, common_1.Query)('blockId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getGrams", null);
__decorate([
    (0, common_1.Get)(['wards', 'ward']),
    __param(0, (0, common_1.Query)('gramId')),
    __param(1, (0, common_1.Query)('panchayatId')),
    __param(2, (0, common_1.Query)('blockId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getWards", null);
__decorate([
    (0, common_1.Get)('summary'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getSummary", null);
__decorate([
    (0, common_1.Get)('tree'),
    __param(0, (0, common_1.Query)('stateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getTree", null);
__decorate([
    (0, common_1.Get)('by-parent/:parentId'),
    __param(0, (0, common_1.Param)('parentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getByParent", null);
__decorate([
    (0, common_1.Post)('seed-up'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "seedUttarPradesh", null);
__decorate([
    (0, common_1.Post)('bulk'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "createMasterAreaBulk", null);
__decorate([
    (0, common_1.Post)('provision-tenant/:tenantId'),
    (0, common_2.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_2.Req)()),
    __param(1, (0, common_1.Param)('tenantId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "provisionTenant", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "createMasterArea", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "getById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "updateMasterArea", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MasterAreasController.prototype, "deleteMasterArea", null);
exports.MasterAreasController = MasterAreasController = __decorate([
    (0, common_1.Controller)('master-areas'),
    __metadata("design:paramtypes", [master_areas_service_1.MasterAreasService])
], MasterAreasController);
//# sourceMappingURL=master-areas.controller.js.map