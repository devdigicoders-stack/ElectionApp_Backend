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
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintsController = void 0;
const common_1 = require("@nestjs/common");
const express_1 = require("express");
const complaints_service_1 = require("./complaints.service");
const tenant_middleware_1 = require("../../common/middleware/tenant.middleware");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const feature_guard_1 = require("../../common/guards/feature.guard");
const feature_decorator_1 = require("../../common/decorators/feature.decorator");
const types_1 = require("../../shared/types");
const complaints_dto_1 = require("./complaints.dto");
let ComplaintsController = class ComplaintsController {
    constructor(complaintsService) {
        this.complaintsService = complaintsService;
    }
    // ══════════════════════════════════════════════════════════════
    // CATEGORIES (SRS 53 complaint_categories)
    // ══════════════════════════════════════════════════════════════
    /**
     * 1. Get all available complaint categories (public/citizen/admin)
     * GET /complaints/categories
     */
    getCategories(req) {
        return this.complaintsService.getCategories(req.tenant);
    }
    /**
     * 2. Add custom complaint category (Admin)
     * POST /complaints/categories
     */
    createCategory(req, dto) {
        return this.complaintsService.createCategory(req.tenant, dto);
    }
    /**
     * 3. Update complaint category (Admin)
     * PATCH /complaints/categories/:catId
     */
    updateCategory(req, catId, dto) {
        return this.complaintsService.updateCategory(req.tenant, catId, dto);
    }
    /**
     * 4. Delete complaint category (Admin)
     * DELETE /complaints/categories/:catId
     */
    deleteCategory(req, catId) {
        return this.complaintsService.deleteCategory(req.tenant, catId);
    }
    // ══════════════════════════════════════════════════════════════
    // CITIZEN DASHBOARD & SELF-SERVICE (SRS Sec 15)
    // ══════════════════════════════════════════════════════════════
    /**
     * 5. Citizen: List own submitted complaints
     * GET /complaints/my
     */
    findMine(req) {
        return this.complaintsService.findByUser(req.tenant, req.user.sub);
    }
    /**
     * 6. Citizen: Get my complaint status counters (SRS Sec 15 Citizen Dashboard)
     * GET /complaints/my/stats
     */
    getMyStats(req) {
        return this.complaintsService.getCitizenDashboardCounters(req.tenant, req.user.sub);
    }
    /**
     * 6b. Public Complaints Feed for Citizen PWA Community Board
     * GET /complaints/public
     */
    findPublic(req, query) {
        return this.complaintsService.findPublic(req.tenant, query);
    }
    // ══════════════════════════════════════════════════════════════
    // COMPLAINT ANALYTICS (SRS Sec 17)
    // ══════════════════════════════════════════════════════════════
    /**
     * 7. Comprehensive Complaint Analytics (SRS Sec 17)
     * GET /complaints/analytics
     */
    getAnalytics(req) {
        return this.complaintsService.getAnalytics(req.tenant);
    }
    /**
     * 8. Simple Dashboard Stats (Backward Compatible)
     * GET /complaints/stats
     */
    getStats(req, category) {
        return this.complaintsService.getDashboardStats(req.tenant, category);
    }
    // ══════════════════════════════════════════════════════════════
    // SUBMISSION & ADMIN LISTING
    // ══════════════════════════════════════════════════════════════
    /**
     * 9. Citizen: Submit a new complaint (SRS Sec 15)
     * POST /complaints
     */
    create(req, dto) {
        return this.complaintsService.create(req.tenant, req.user.sub, dto);
    }
    /**
     * 10. Admin: List & Search Complaints with advanced filters (SRS Sec 16)
     * GET /complaints
     */
    findAll(req, query) {
        return this.complaintsService.findAll(req.tenant, query);
    }
    /**
     * 11. Admin: Export Filtered Complaints to CSV or Excel (SRS Sec 58 & 59)
     * GET /complaints/export
     */
    exportComplaints(req, query, res, ip, userAgent) {
        return this.complaintsService.exportComplaints(req.tenant, query, res, query.format || 'csv', req.user, ip, userAgent);
    }
    /**
     * 12. Single Complaint Detail (SRS Sec 15 & 16)
     * GET /complaints/:id
     */
    findOne(req, id) {
        return this.complaintsService.findOne(req.tenant, id, req.user);
    }
    // ══════════════════════════════════════════════════════════════
    // ADMIN WORKFLOW & DISPATCH (SRS Sec 16)
    // ══════════════════════════════════════════════════════════════
    /**
     * 12. Admin: Assign Complaint to Staff / Field Coordinator (SRS Sec 16)
     * PATCH /complaints/:id/assign
     */
    assignComplaint(req, id, dto) {
        return this.complaintsService.assignComplaint(req.tenant, id, dto, req.user);
    }
    /**
     * 13. Admin: Update Complaint Priority (Low, Medium, High, Urgent - SRS Sec 16)
     * PATCH /complaints/:id/priority
     */
    updatePriority(req, id, dto) {
        return this.complaintsService.updatePriority(req.tenant, id, dto, req.user);
    }
    /**
     * 14. Admin: Add Internal or Public Remark (SRS Sec 16)
     * POST /complaints/:id/remarks
     */
    addRemark(req, id, dto) {
        return this.complaintsService.addRemark(req.tenant, id, dto, req.user);
    }
    /**
     * 15. Admin: Resolve Complaint with Proof Media (SRS Sec 16)
     * PATCH /complaints/:id/resolve
     */
    resolveComplaint(req, id, dto) {
        return this.complaintsService.resolveComplaint(req.tenant, id, dto, req.user);
    }
    /**
     * 16. Admin: Close Complaint (SRS Sec 16)
     * PATCH /complaints/:id/close
     */
    closeComplaint(req, id, dto) {
        return this.complaintsService.closeComplaint(req.tenant, id, dto, req.user);
    }
    /**
     * 17. Admin: Reject Complaint with reason (SRS Sec 15 & 16)
     * PATCH /complaints/:id/reject
     */
    rejectComplaint(req, id, dto) {
        return this.complaintsService.rejectComplaint(req.tenant, id, dto, req.user);
    }
    /**
     * 18. Admin: Generic status transition (Backward Compatible)
     * PATCH /complaints/:id/status
     */
    updateStatus(req, id, body) {
        return this.complaintsService.updateStatus(req.tenant, id, body.status, body.note ?? '', req.user.sub);
    }
    /**
     * 19. Admin: Toggle Public Visibility on Citizen PWA
     * PATCH /complaints/:id/public
     */
    togglePublic(req, id, dto) {
        return this.complaintsService.togglePublic(req.tenant, id, dto, req.user);
    }
    /**
     * 20. Admin: Delete Complaint
     * DELETE /complaints/:id
     */
    remove(req, id) {
        return this.complaintsService.remove(req.tenant, id, req.user);
    }
};
exports.ComplaintsController = ComplaintsController;
__decorate([
    (0, common_1.Get)('categories'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "getCategories", null);
__decorate([
    (0, common_1.Post)('categories'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _c : Object, typeof (_d = typeof complaints_dto_1.CreateCategoryDto !== "undefined" && complaints_dto_1.CreateCategoryDto) === "function" ? _d : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "createCategory", null);
__decorate([
    (0, common_1.Patch)('categories/:catId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('catId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _e : Object, String, typeof (_f = typeof complaints_dto_1.UpdateCategoryDto !== "undefined" && complaints_dto_1.UpdateCategoryDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "updateCategory", null);
__decorate([
    (0, common_1.Delete)('categories/:catId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('catId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _g : Object, String]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "deleteCategory", null);
__decorate([
    (0, common_1.Get)('my'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "findMine", null);
__decorate([
    (0, common_1.Get)('my/stats'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "getMyStats", null);
__decorate([
    (0, common_1.Get)('public'),
    (0, common_1.SetMetadata)(jwt_auth_guard_1.IS_PUBLIC, true),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _k : Object, typeof (_l = typeof complaints_dto_1.QueryPublicComplaintsDto !== "undefined" && complaints_dto_1.QueryPublicComplaintsDto) === "function" ? _l : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "findPublic", null);
__decorate([
    (0, common_1.Get)('analytics'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_m = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _m : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "getAnalytics", null);
__decorate([
    (0, common_1.Get)('stats'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_o = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _o : Object, String]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_q = typeof complaints_dto_1.CreateComplaintDto !== "undefined" && complaints_dto_1.CreateComplaintDto) === "function" ? _q : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_r = typeof tenant_middleware_1.TenantRequest !== "undefined" && tenant_middleware_1.TenantRequest) === "function" ? _r : Object, typeof (_s = typeof complaints_dto_1.QueryComplaintsDto !== "undefined" && complaints_dto_1.QueryComplaintsDto) === "function" ? _s : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('export'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN, types_1.UserRole.LEADER, types_1.UserRole.ADMIN, types_1.UserRole.AREA_COORDINATOR, types_1.UserRole.CONTENT_MANAGER),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Res)()),
    __param(3, (0, common_1.Ip)()),
    __param(4, (0, common_1.Headers)('user-agent')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, typeof (_v = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _v : Object, String, String]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "exportComplaints", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/assign'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_y = typeof complaints_dto_1.AssignComplaintDto !== "undefined" && complaints_dto_1.AssignComplaintDto) === "function" ? _y : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "assignComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/priority'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_0 = typeof complaints_dto_1.UpdatePriorityDto !== "undefined" && complaints_dto_1.UpdatePriorityDto) === "function" ? _0 : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "updatePriority", null);
__decorate([
    (0, common_1.Post)(':id/remarks'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_2 = typeof complaints_dto_1.AddRemarkDto !== "undefined" && complaints_dto_1.AddRemarkDto) === "function" ? _2 : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "addRemark", null);
__decorate([
    (0, common_1.Patch)(':id/resolve'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_4 = typeof complaints_dto_1.ResolveComplaintDto !== "undefined" && complaints_dto_1.ResolveComplaintDto) === "function" ? _4 : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "resolveComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/close'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_6 = typeof complaints_dto_1.CloseComplaintDto !== "undefined" && complaints_dto_1.CloseComplaintDto) === "function" ? _6 : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "closeComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/reject'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_8 = typeof complaints_dto_1.RejectComplaintDto !== "undefined" && complaints_dto_1.RejectComplaintDto) === "function" ? _8 : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "rejectComplaint", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Patch)(':id/public'),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN, types_1.UserRole.LEADER, types_1.UserRole.ADMIN, types_1.UserRole.COMPLAINT_MANAGER, types_1.UserRole.AREA_COORDINATOR),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_11 = typeof complaints_dto_1.TogglePublicComplaintDto !== "undefined" && complaints_dto_1.TogglePublicComplaintDto) === "function" ? _11 : Object]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "togglePublic", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN, types_1.UserRole.LEADER, types_1.UserRole.ADMIN, types_1.UserRole.COMPLAINT_MANAGER),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ComplaintsController.prototype, "remove", null);
exports.ComplaintsController = ComplaintsController = __decorate([
    (0, common_1.Controller)('complaints'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, feature_guard_1.FeatureGuard),
    (0, feature_decorator_1.RequireFeature)(types_1.FeatureKey.COMPLAINTS),
    __metadata("design:paramtypes", [typeof (_a = typeof complaints_service_1.ComplaintsService !== "undefined" && complaints_service_1.ComplaintsService) === "function" ? _a : Object])
], ComplaintsController);
