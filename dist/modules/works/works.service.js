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
var WorksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorksService = void 0;
const common_1 = require("@nestjs/common");
const complaint_schema_1 = require("../complaints/complaint.schema");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const work_schema_1 = require("./work.schema");
const work_pdf_download_schema_1 = require("./work-pdf-download.schema");
const types_1 = require("../../shared/types");
const notifications_service_1 = require("../notifications/notifications.service");
let WorksService = WorksService_1 = class WorksService {
    constructor(workModel, pdfDownloadModel, notificationsService, complaints) {
        this.workModel = workModel;
        this.pdfDownloadModel = pdfDownloadModel;
        this.notificationsService = notificationsService;
        this.complaints = complaints;
        this.logger = new common_1.Logger(WorksService_1.name);
    }
    toObjectId(id) {
        return (0, mongoose_2.isValidObjectId)(id) ? new mongoose_2.Types.ObjectId(id) : id;
    }
    async workFields(tenant, input, current) {
        const data = {};
        for (const key of ['title', 'description', 'category', 'areaId', 'budget', 'location',
            'images', 'beforeAfter', 'status', 'isPublished']) {
            if (input[key] !== undefined)
                data[key] = input[key];
        }
        let received = current?.complaintDate;
        if (input.complaintId !== undefined) {
            if (input.complaintId === null || input.complaintId === '') {
                data.complaintId = data.complaintDate = null;
                received = undefined;
            }
            else {
                if (typeof input.complaintId !== 'string' || !(0, mongoose_2.isValidObjectId)(input.complaintId)) {
                    throw new common_1.BadRequestException('Invalid complaint ID');
                }
                const complaint = await this.complaints.findOne({
                    _id: input.complaintId, tenantId: tenant._id,
                }).select('createdAt').lean();
                if (!complaint?.createdAt)
                    throw new common_1.BadRequestException('Complaint or received date unavailable');
                received = complaint.createdAt.toLocaleDateString('sv-SE', { timeZone: 'Asia/Kolkata' });
                data.complaintId = complaint._id;
                data.complaintDate = received;
            }
        }
        for (const key of ['startDate', 'endDate']) {
            const value = input[key];
            if (value === undefined)
                continue;
            if (value === null || value === '') {
                data[key] = null;
                continue;
            }
            if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
                !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
                throw new common_1.BadRequestException('Enter a valid work date (YYYY-MM-DD)');
            }
            data[key] = value;
        }
        const start = input.startDate === undefined ? current?.startDate : data.startDate;
        const end = input.endDate === undefined ? current?.endDate : data.endDate;
        const status = data.status ?? current?.status;
        if (received && start && start < received)
            throw new common_1.BadRequestException('Work cannot start before the complaint date');
        if (end && (!start || end < start))
            throw new common_1.BadRequestException('End date requires a start date on or before it');
        if (received && !start && [types_1.WorkStatus.IN_PROGRESS, types_1.WorkStatus.COMPLETED].includes(status)) {
            throw new common_1.BadRequestException('Enter the work start date');
        }
        if (received && status === types_1.WorkStatus.COMPLETED && !end)
            throw new common_1.BadRequestException('Enter the work end date');
        return data;
    }
    async logPdfDownload(tenant, data) {
        return this.pdfDownloadModel.create({ tenantId: tenant._id, ...data });
    }
    async getPdfDownloads(tenant) {
        return this.pdfDownloadModel.find({ tenantId: tenant._id }).sort({ createdAt: -1 }).limit(100).lean();
    }
    async create(tenant, input) {
        const data = await this.workFields(tenant, input);
        const created = await this.workModel.create({ ...data, tenantId: tenant._id, pdfEnabled: false });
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
            this.workModel.find(query).select('+complaintId')
                .populate('areaId', 'name')
                .populate('complaintId', 'complaintNumber')
                .sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
            this.workModel.countDocuments(query),
        ]);
        return { data, total, page, limit };
    }
    async linkedComplaint(tenant, id) {
        const work = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id })
            .select('+complaintId').lean();
        if (!work?.complaintId)
            return null;
        return this.complaints.findOne({ _id: work.complaintId, tenantId: tenant._id })
            .select('complaintNumber title createdAt').lean();
    }
    async findOne(tenant, id) {
        const work = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id }).populate('areaId', 'name');
        if (!work)
            throw new common_1.NotFoundException('Work not found');
        return work;
    }
    async update(tenant, id, input) {
        const existingWork = await this.workModel.findOne({ _id: this.toObjectId(id), tenantId: tenant._id });
        if (!existingWork)
            throw new common_1.NotFoundException('Work not found');
        const previousStatus = existingWork.status;
        const data = await this.workFields(tenant, input, existingWork);
        const work = await this.workModel.findOneAndUpdate({ _id: this.toObjectId(id), tenantId: tenant._id }, { $set: data }, { new: true });
        if (!work)
            throw new common_1.NotFoundException('Work not found');
        if (data.status !== undefined && data.status !== previousStatus) {
            try {
                const areaId = work.areaId?.toString();
                await this.notificationsService.sendQuickPush(tenant, {
                    title: 'Work Status Updated',
                    body: `"${work.title}" status changed to ${data.status}`,
                    data: {
                        type: 'work_status',
                        workId: work._id.toString(),
                        actionUrl: `/works/${work._id}`,
                        newStatus: data.status,
                        areaId: areaId,
                    },
                });
            }
            catch (err) {
                this.logger.warn('FCM notification for work status change failed', err);
            }
        }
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
exports.WorksService = WorksService = WorksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(work_schema_1.Work.name)),
    __param(1, (0, mongoose_1.InjectModel)(work_pdf_download_schema_1.WorkPdfDownload.name)),
    __param(3, (0, mongoose_1.InjectModel)(complaint_schema_1.Complaint.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        notifications_service_1.NotificationsService,
        mongoose_2.Model])
], WorksService);
//# sourceMappingURL=works.service.js.map