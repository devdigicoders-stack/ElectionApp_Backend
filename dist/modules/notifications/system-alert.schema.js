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
exports.SystemAlertSchema = exports.SystemAlert = exports.AlertCategory = exports.AlertType = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var AlertType;
(function (AlertType) {
    AlertType["ALERT"] = "alert";
    AlertType["INFO"] = "info";
    AlertType["SUCCESS"] = "success";
    AlertType["WARNING"] = "warning";
})(AlertType || (exports.AlertType = AlertType = {}));
var AlertCategory;
(function (AlertCategory) {
    AlertCategory["SYSTEM"] = "system";
    AlertCategory["TENANT"] = "tenant";
    AlertCategory["SUBSCRIPTION"] = "subscription";
    AlertCategory["PAYMENT"] = "payment";
    AlertCategory["DOMAIN"] = "domain";
    AlertCategory["SECURITY"] = "security";
    AlertCategory["MAINTENANCE"] = "maintenance";
})(AlertCategory || (exports.AlertCategory = AlertCategory = {}));
let SystemAlert = class SystemAlert {
};
exports.SystemAlert = SystemAlert;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], SystemAlert.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], SystemAlert.prototype, "message", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: Object.values(AlertType),
        default: AlertType.INFO,
    }),
    __metadata("design:type", String)
], SystemAlert.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: Object.values(AlertCategory),
        default: AlertCategory.SYSTEM,
    }),
    __metadata("design:type", String)
], SystemAlert.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], SystemAlert.prototype, "isRead", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [{ type: mongoose_2.Types.ObjectId, ref: 'AdminUser' }], default: [] }),
    __metadata("design:type", Array)
], SystemAlert.prototype, "readBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", String)
], SystemAlert.prototype, "actionUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], SystemAlert.prototype, "metadata", void 0);
exports.SystemAlert = SystemAlert = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], SystemAlert);
exports.SystemAlertSchema = mongoose_1.SchemaFactory.createForClass(SystemAlert);
exports.SystemAlertSchema.index({ createdAt: -1 });
exports.SystemAlertSchema.index({ isRead: 1, createdAt: -1 });
//# sourceMappingURL=system-alert.schema.js.map