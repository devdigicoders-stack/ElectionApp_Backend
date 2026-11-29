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
exports.InquiriesController = void 0;
const common_1 = require("@nestjs/common");
const inquiries_service_1 = require("./inquiries.service");
const inquiries_dto_1 = require("./inquiries.dto");
let InquiriesController = class InquiriesController {
    constructor(inquiriesService) {
        this.inquiriesService = inquiriesService;
    }
    async createPublicInquiry(dto) {
        return this.inquiriesService.create(dto);
    }
    async getSuperAdminInquiries(query) {
        return this.inquiriesService.findAll(query);
    }
    async getInquiriesStats() {
        return this.inquiriesService.getStats();
    }
    async getInquiryById(id) {
        return this.inquiriesService.findOne(id);
    }
    async updateStatus(id, dto) {
        return this.inquiriesService.updateStatus(id, dto);
    }
    async deleteInquiry(id) {
        return this.inquiriesService.remove(id);
    }
};
exports.InquiriesController = InquiriesController;
__decorate([
    (0, common_1.Post)('public/inquiries'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [inquiries_dto_1.CreateInquiryDto]),
    __metadata("design:returntype", Promise)
], InquiriesController.prototype, "createPublicInquiry", null);
__decorate([
    (0, common_1.Get)('super-admin/inquiries'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [inquiries_dto_1.QueryInquiriesDto]),
    __metadata("design:returntype", Promise)
], InquiriesController.prototype, "getSuperAdminInquiries", null);
__decorate([
    (0, common_1.Get)('super-admin/inquiries/stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], InquiriesController.prototype, "getInquiriesStats", null);
__decorate([
    (0, common_1.Get)('super-admin/inquiries/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InquiriesController.prototype, "getInquiryById", null);
__decorate([
    (0, common_1.Patch)('super-admin/inquiries/:id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, inquiries_dto_1.UpdateInquiryStatusDto]),
    __metadata("design:returntype", Promise)
], InquiriesController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)('super-admin/inquiries/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InquiriesController.prototype, "deleteInquiry", null);
exports.InquiriesController = InquiriesController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [inquiries_service_1.InquiriesService])
], InquiriesController);
//# sourceMappingURL=inquiries.controller.js.map