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
exports.WorksService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const work_schema_1 = require("./work.schema");
const notifications_service_1 = require("../notifications/notifications.service");
let WorksService = class WorksService {
    constructor(workModel, notificationsService) {
        this.workModel = workModel;
        this.notificationsService = notificationsService;
    }
    toObjectId(id) {
        return (0, mongoose_2.isValidObjectId)(id) ? new mongoose_2.Types.ObjectId(id) : id;
    }
    async create(tenant, data) {
        const created = await this.workModel.create({ tenantId: tenant._id, ...data });
        this.notificationsService.sendQuickPush(tenant, {
            title: 'नया विकास कार्य (New Work Added)',
            body: created.title || 'नया विकास कार्य जोड़ा गया है।',
            type: 'work',
            data: { workId: created._id.toString() },
        });
        return created;
    }
    async findAll(tenant, filters) {
        const { status, areaId, category, page = 1, limit = 20 } = filters;
        const query = { tenantId: tenant._id, isPublished: true };
        if (status)
            query.status = status;
        if (areaId)
            query.areaId = areaId;
        if (category) {
            const cats = category.split(',').map((c) => c.trim()).filter(Boolean);
            if (cats.length > 1)
                query.category = { $in: cats };
            else if (cats.length === 1)
                query.category = cats[0];
        }
        const [data, total] = await Promise.all([
            this.workModel.find(query).populate('areaId', 'name').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
            this.workModel.countDocuments(query),
        ]);
        return { data, total, page, limit };
    }
    async findOne(tenant, id) {
        const work = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id }).populate('areaId', 'name');
        if (!work)
            throw new common_1.NotFoundException('Work not found');
        return work;
    }
    async update(tenant, id, data) {
        const work = await this.workModel.findOneAndUpdate({ _id: this.toObjectId(id), tenantId: tenant._id }, { $set: data }, { new: true });
        if (!work)
            throw new common_1.NotFoundException('Work not found');
        return work;
    }
    async remove(tenant, id) {
        return this.workModel.findOneAndDelete({ _id: this.toObjectId(id), tenantId: tenant._id });
    }
    async getStatsByStatus(tenant, category) {
        const match = { tenantId: tenant._id, isPublished: true };
        if (category) {
            const cats = category.split(',').map((c) => c.trim()).filter(Boolean);
            if (cats.length > 1)
                match.category = { $in: cats };
            else if (cats.length === 1)
                match.category = cats[0];
        }
        return this.workModel.aggregate([
            { $match: match },
            { $group: { _id: '$status', count: { $sum: 1 } } },
        ]);
    }
};
exports.WorksService = WorksService;
exports.WorksService = WorksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(work_schema_1.Work.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        notifications_service_1.NotificationsService])
], WorksService);
//# sourceMappingURL=works.service.js.map