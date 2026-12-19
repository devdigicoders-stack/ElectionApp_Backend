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
exports.WorkPdfDownloadSchema = exports.WorkPdfDownload = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let WorkPdfDownload = class WorkPdfDownload {
};
exports.WorkPdfDownload = WorkPdfDownload;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], WorkPdfDownload.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", String)
], WorkPdfDownload.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'Citizen' }),
    __metadata("design:type", String)
], WorkPdfDownload.prototype, "userName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfDownload.prototype, "userMobile", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: null }),
    __metadata("design:type", Number)
], WorkPdfDownload.prototype, "latitude", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: null }),
    __metadata("design:type", Number)
], WorkPdfDownload.prototype, "longitude", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfDownload.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], WorkPdfDownload.prototype, "photoUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'All' }),
    __metadata("design:type", String)
], WorkPdfDownload.prototype, "filterCategory", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], WorkPdfDownload.prototype, "recordCount", void 0);
exports.WorkPdfDownload = WorkPdfDownload = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], WorkPdfDownload);
exports.WorkPdfDownloadSchema = mongoose_1.SchemaFactory.createForClass(WorkPdfDownload);
exports.WorkPdfDownloadSchema.index({ tenantId: 1, createdAt: -1 });
//# sourceMappingURL=work-pdf-download.schema.js.map