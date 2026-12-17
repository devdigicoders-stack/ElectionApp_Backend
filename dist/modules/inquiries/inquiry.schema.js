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
exports.WebsiteInquirySchema = exports.WebsiteInquiry = exports.InquiryStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
var InquiryStatus;
(function (InquiryStatus) {
    InquiryStatus["PENDING"] = "pending";
    InquiryStatus["CONTACTED"] = "contacted";
    InquiryStatus["DEMO_SCHEDULED"] = "demo_scheduled";
    InquiryStatus["CONVERTED"] = "converted";
    InquiryStatus["REJECTED"] = "rejected";
})(InquiryStatus || (exports.InquiryStatus = InquiryStatus = {}));
let WebsiteInquiry = class WebsiteInquiry {
};
exports.WebsiteInquiry = WebsiteInquiry;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'MLA / Candidate', trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "role", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "constituency", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'Uttar Pradesh', trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "state", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "message", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'website', trim: true }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "source", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: InquiryStatus, default: InquiryStatus.PENDING }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], WebsiteInquiry.prototype, "adminNotes", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], WebsiteInquiry.prototype, "contactedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], WebsiteInquiry.prototype, "isArchived", void 0);
exports.WebsiteInquiry = WebsiteInquiry = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'website_inquiries' })
], WebsiteInquiry);
exports.WebsiteInquirySchema = mongoose_1.SchemaFactory.createForClass(WebsiteInquiry);
exports.WebsiteInquirySchema.index({ createdAt: -1 });
exports.WebsiteInquirySchema.index({ status: 1 });
exports.WebsiteInquirySchema.index({ phone: 1 });
//# sourceMappingURL=inquiry.schema.js.map