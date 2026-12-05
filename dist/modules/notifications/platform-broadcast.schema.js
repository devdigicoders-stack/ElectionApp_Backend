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
exports.PlatformBroadcastSchema = exports.PlatformBroadcast = exports.BroadcastPriority = exports.BroadcastType = exports.BroadcastTarget = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var BroadcastTarget;
(function (BroadcastTarget) {
    BroadcastTarget["ALL_TENANTS"] = "ALL_TENANTS";
    BroadcastTarget["BY_PLAN"] = "BY_PLAN";
    BroadcastTarget["BY_STATUS"] = "BY_STATUS";
    BroadcastTarget["SPECIFIC_TENANTS"] = "SPECIFIC_TENANTS";
    BroadcastTarget["SYSTEM_STAFF"] = "SYSTEM_STAFF";
})(BroadcastTarget || (exports.BroadcastTarget = BroadcastTarget = {}));
var BroadcastType;
(function (BroadcastType) {
    BroadcastType["ANNOUNCEMENT"] = "announcement";
    BroadcastType["MAINTENANCE"] = "maintenance";
    BroadcastType["BILLING"] = "billing";
    BroadcastType["FEATURE"] = "feature";
    BroadcastType["ALERT"] = "alert";
})(BroadcastType || (exports.BroadcastType = BroadcastType = {}));
var BroadcastPriority;
(function (BroadcastPriority) {
    BroadcastPriority["NORMAL"] = "normal";
    BroadcastPriority["HIGH"] = "high";
    BroadcastPriority["CRITICAL"] = "critical";
})(BroadcastPriority || (exports.BroadcastPriority = BroadcastPriority = {}));
let PlatformBroadcast = class PlatformBroadcast {
};
exports.PlatformBroadcast = PlatformBroadcast;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "message", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: Object.values(BroadcastType),
        default: BroadcastType.ANNOUNCEMENT,
    }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: Object.values(BroadcastPriority),
        default: BroadcastPriority.NORMAL,
    }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "priority", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: Object.values(BroadcastTarget),
        default: BroadcastTarget.ALL_TENANTS,
    }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "targetAudience", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Plan', default: null }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], PlatformBroadcast.prototype, "targetPlanId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "targetStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [{ type: mongoose_2.Types.ObjectId, ref: 'Tenant' }], default: [] }),
    __metadata("design:type", Array)
], PlatformBroadcast.prototype, "targetTenantIds", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: ['in_app'] }),
    __metadata("design:type", Array)
], PlatformBroadcast.prototype, "channels", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "actionUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'AdminUser', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], PlatformBroadcast.prototype, "sentBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], PlatformBroadcast.prototype, "sentByName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlatformBroadcast.prototype, "recipientCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlatformBroadcast.prototype, "pushSuccessCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], PlatformBroadcast.prototype, "pushFailureCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], PlatformBroadcast.prototype, "isSent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => new Date() }),
    __metadata("design:type", Date)
], PlatformBroadcast.prototype, "sentAt", void 0);
exports.PlatformBroadcast = PlatformBroadcast = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], PlatformBroadcast);
exports.PlatformBroadcastSchema = mongoose_1.SchemaFactory.createForClass(PlatformBroadcast);
exports.PlatformBroadcastSchema.index({ createdAt: -1 });
exports.PlatformBroadcastSchema.index({ targetAudience: 1, type: 1 });
//# sourceMappingURL=platform-broadcast.schema.js.map