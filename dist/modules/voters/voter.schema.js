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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoterSchema = exports.Voter = exports.VoterWorkLogSchema = exports.VoterWorkLog = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let VoterWorkLog = class VoterWorkLog {
};
exports.VoterWorkLog = VoterWorkLog;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], VoterWorkLog.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], VoterWorkLog.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], VoterWorkLog.prototype, "department", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'completed', trim: true }),
    __metadata("design:type", String)
], VoterWorkLog.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], VoterWorkLog.prototype, "loggedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => new Date() }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], VoterWorkLog.prototype, "loggedAt", void 0);
exports.VoterWorkLog = VoterWorkLog = __decorate([
    (0, mongoose_1.Schema)({ _id: true })
], VoterWorkLog);
exports.VoterWorkLogSchema = mongoose_1.SchemaFactory.createForClass(VoterWorkLog);
let Voter = class Voter {
};
exports.Voter = Voter;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Tenant', required: true, index: true }),
    __metadata("design:type", typeof (_b = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _b : Object)
], Voter.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, index: true }),
    __metadata("design:type", String)
], Voter.prototype, "constituency", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, uppercase: true }),
    __metadata("design:type", String)
], Voter.prototype, "epicNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "fatherOrHusbandName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", Number)
], Voter.prototype, "age", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "gender", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true, index: true }),
    __metadata("design:type", String)
], Voter.prototype, "boothNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "ward", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "partNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "serialNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "mobile", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [exports.VoterWorkLogSchema], default: [] }),
    __metadata("design:type", Array)
], Voter.prototype, "workHistory", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '', trim: true }),
    __metadata("design:type", String)
], Voter.prototype, "outreachNotes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], Voter.prototype, "lastContactedAt", void 0);
exports.Voter = Voter = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Voter);
exports.VoterSchema = mongoose_1.SchemaFactory.createForClass(Voter);
exports.VoterSchema.index({ tenantId: 1, epicNumber: 1 }, { unique: true });
exports.VoterSchema.index({ tenantId: 1, constituency: 1, boothNumber: 1 });
//# sourceMappingURL=voter.schema.js.map