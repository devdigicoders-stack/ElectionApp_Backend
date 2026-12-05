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
exports.SocialSyncStateSchema = exports.SocialSyncState = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let SocialSyncState = class SocialSyncState {
};
exports.SocialSyncState = SocialSyncState;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, default: 'default' }),
    __metadata("design:type", String)
], SocialSyncState.prototype, "key", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', index: true, default: null }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "lastSyncStartedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "lastSyncCompletedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "lastSyncSuccessAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "lastError", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "rateLimitUntil", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: {
            lastSuccessAt: { type: Date, default: null },
            lastError: { type: String, default: null },
            fetchedCount: { type: Number, default: 0 },
            tokenValid: { type: Boolean, default: true },
        },
        default: () => ({
            lastSuccessAt: null,
            lastError: null,
            fetchedCount: 0,
            tokenValid: true,
        }),
    }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "facebook", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: {
            lastSuccessAt: { type: Date, default: null },
            lastError: { type: String, default: null },
            fetchedCount: { type: Number, default: 0 },
            tokenValid: { type: Boolean, default: true },
        },
        default: () => ({
            lastSuccessAt: null,
            lastError: null,
            fetchedCount: 0,
            tokenValid: true,
        }),
    }),
    __metadata("design:type", Object)
], SocialSyncState.prototype, "instagram", void 0);
exports.SocialSyncState = SocialSyncState = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'social_sync_states' })
], SocialSyncState);
exports.SocialSyncStateSchema = mongoose_1.SchemaFactory.createForClass(SocialSyncState);
//# sourceMappingURL=social-sync-state.schema.js.map