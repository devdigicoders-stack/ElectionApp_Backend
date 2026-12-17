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
exports.MasterAreaSchema = exports.MasterArea = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let MasterArea = class MasterArea {
};
exports.MasterArea = MasterArea;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], MasterArea.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true }),
    __metadata("design:type", String)
], MasterArea.prototype, "code", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        enum: [
            'state',
            'lok_sabha',
            'district',
            'vidhan_sabha',
            'block',
            'panchayat',
            'gram',
            'ward',
            'municipal_body',
            'zone',
            'mohalla',
            'street',
            'booth',
        ],
    }),
    __metadata("design:type", String)
], MasterArea.prototype, "levelType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true }),
    __metadata("design:type", String)
], MasterArea.prototype, "nameHindi", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true }),
    __metadata("design:type", String)
], MasterArea.prototype, "municipalBodyType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "stateId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "lokSabhaId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "districtId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "vidhanSabhaId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "blockId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "panchayatId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "gramId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MasterArea', default: null }),
    __metadata("design:type", Object)
], MasterArea.prototype, "parentId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], MasterArea.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MasterArea.prototype, "sortOrder", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], MasterArea.prototype, "metadata", void 0);
exports.MasterArea = MasterArea = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], MasterArea);
exports.MasterAreaSchema = mongoose_1.SchemaFactory.createForClass(MasterArea);
exports.MasterAreaSchema.index({ levelType: 1, name: 1 });
exports.MasterAreaSchema.index({ levelType: 1, stateId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, lokSabhaId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, districtId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, vidhanSabhaId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, blockId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, panchayatId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, gramId: 1 });
exports.MasterAreaSchema.index({ levelType: 1, parentId: 1 });
//# sourceMappingURL=master-area.schema.js.map