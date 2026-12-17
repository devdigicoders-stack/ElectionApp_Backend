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
exports.PosterWorkspaceItemSchema = exports.PosterWorkspaceItem = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let PosterWorkspaceItem = class PosterWorkspaceItem {
};
exports.PosterWorkspaceItem = PosterWorkspaceItem;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], PosterWorkspaceItem.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], PosterWorkspaceItem.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['photo', 'template', 'preview', 'design'] }),
    __metadata("design:type", String)
], PosterWorkspaceItem.prototype, "kind", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], PosterWorkspaceItem.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], PosterWorkspaceItem.prototype, "fileUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], PosterWorkspaceItem.prototype, "previewUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: null }),
    __metadata("design:type", Object)
], PosterWorkspaceItem.prototype, "designData", void 0);
exports.PosterWorkspaceItem = PosterWorkspaceItem = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], PosterWorkspaceItem);
exports.PosterWorkspaceItemSchema = mongoose_1.SchemaFactory.createForClass(PosterWorkspaceItem);
exports.PosterWorkspaceItemSchema.index({ tenantId: 1, userId: 1, kind: 1, createdAt: -1 });
//# sourceMappingURL=poster-workspace.schema.js.map