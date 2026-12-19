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
exports.VotersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const voter_schema_1 = require("./voter.schema");
const user_schema_1 = require("../users/user.schema");
const dlt_sms_service_1 = require("../../common/services/dlt-sms.service");
let VotersService = class VotersService {
    constructor(voterModel, userModel, dltSmsService) {
        this.voterModel = voterModel;
        this.userModel = userModel;
        this.dltSmsService = dltSmsService;
    }
    toObjectId(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.BadRequestException('Invalid ID format');
        }
        return new mongoose_2.Types.ObjectId(id);
    }
    async bulkUploadForTenant(tenantId, dto) {
        const tId = this.toObjectId(tenantId);
        const constituency = dto.constituency.trim();
        if (dto.voters?.some(item => item.dob && new Date(item.dob).getTime() > Date.now())) {
            throw new common_1.BadRequestException('DOB cannot be in the future');
        }
        if (dto.replaceConstituency) {
            await this.voterModel.deleteMany({ tenantId: tId, constituency });
        }
        if (!dto.voters?.length) {
            return { inserted: 0, updated: 0, total: 0, constituency };
        }
        const ops = dto.voters.map((item) => {
            const epic = item.epicNumber.trim().toUpperCase();
            return {
                updateOne: {
                    filter: { tenantId: tId, epicNumber: epic },
                    update: {
                        $set: {
                            constituency,
                            epicNumber: epic,
                            name: item.name.trim(),
                            fatherOrHusbandName: item.fatherOrHusbandName?.trim() || '',
                            ...(item.dob ? { dob: new Date(item.dob) } : {}),
                            age: item.age ?? null,
                            gender: item.gender?.trim() || '',
                            boothNumber: item.boothNumber?.trim() || '',
                            ward: item.ward?.trim() || '',
                            partNumber: item.partNumber?.trim() || '',
                            serialNumber: item.serialNumber?.trim() || '',
                            mobile: item.mobile?.trim() || '',
                            address: item.address?.trim() || '',
                        },
                        $setOnInsert: {
                            tenantId: tId,
                            workHistory: [],
                        },
                    },
                    upsert: true,
                },
            };
        });
        const result = await this.voterModel.bulkWrite(ops, { ordered: false });
        return {
            constituency,
            inserted: result.upsertedCount || 0,
            updated: result.modifiedCount || 0,
            total: dto.voters.length,
        };
    }
    async listForTenant(tenantId, query) {
        const tId = typeof tenantId === 'string' ? this.toObjectId(tenantId) : tenantId;
        const filter = { tenantId: tId };
        if (query.constituency) {
            filter.constituency = query.constituency.trim();
        }
        if (query.boothNumber) {
            filter.boothNumber = query.boothNumber.trim();
        }
        if (query.search && query.search.trim()) {
            const q = query.search.trim();
            const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [
                { epicNumber: regex },
                { name: regex },
                { fatherOrHusbandName: regex },
                { mobile: regex },
                { boothNumber: regex },
                { ward: regex },
            ];
        }
        const page = Math.max(1, Number(query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(query.limit) || 25));
        const skip = (page - 1) * limit;
        const citizenMatch = [
            { $match: { tenantId: tId } },
            {
                $addFields: {
                    voterId: { $toUpper: { $ifNull: ['$voterId', { $ifNull: ['$customFields.voter_id', '$customFields.voterId'] }] } },
                },
            },
            { $match: { $expr: { $and: [{ $ne: ['$voterId', null] }, { $ne: ['$voterId', ''] }] } } },
        ];
        if (query.search?.trim()) {
            const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(escaped, 'i');
            citizenMatch.push({
                $match: {
                    $or: [
                        { voterId: regex },
                        { name: regex },
                        { mobile: regex },
                        { 'customFields.voter_id': regex },
                        { 'customFields.voterId': regex },
                        { 'customFields.voterBoothNumber': regex },
                        { 'customFields.voterConstituency': regex },
                    ],
                },
            });
        }
        if (query.constituency?.trim()) {
            citizenMatch.push({ $match: { 'customFields.voterConstituency': query.constituency.trim() } });
        }
        citizenMatch.push({
            $lookup: {
                from: this.voterModel.collection.name,
                let: { tenantId: '$tenantId', epicNumber: '$voterId' },
                pipeline: [{
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: ['$tenantId', '$$tenantId'] },
                                    { $eq: ['$epicNumber', '$$epicNumber'] },
                                ],
                            },
                        },
                    }, { $project: { _id: 1 } }],
                as: 'uploadedRecord',
            },
        }, { $match: { 'uploadedRecord.0': { $exists: false } } });
        const [uploadedTotal, newCitizenCount, constituencies] = await Promise.all([
            this.voterModel.countDocuments(filter),
            this.userModel.aggregate([...citizenMatch, { $count: 'total' }]).then((rows) => rows[0]?.total || 0),
            this.voterModel.distinct('constituency', { tenantId: tId }),
        ]);
        const total = uploadedTotal + newCitizenCount;
        const uploadedSkip = Math.min(skip, uploadedTotal);
        const uploadedLimit = skip < uploadedTotal ? Math.min(limit, uploadedTotal - skip) : 0;
        const uploadedItems = uploadedLimit > 0
            ? await this.voterModel.find(filter).sort({ updatedAt: -1, name: 1 }).skip(uploadedSkip).limit(uploadedLimit).lean()
            : [];
        if (query.admin && uploadedItems.length) {
            const profiles = await this.userModel.aggregate([
                ...citizenMatch.slice(0, 2),
                { $match: { voterId: { $in: uploadedItems.map(v => v.epicNumber) } } },
                { $project: { voterId: 1, dob: 1, mobile: 1, address: 1 } },
            ]);
            const byEpic = new Map(profiles.map(p => [p.voterId, p]));
            for (const voter of uploadedItems) {
                const profile = byEpic.get(voter.epicNumber);
                if (!profile)
                    continue;
                voter.dob = profile.dob || voter.dob;
                voter.mobile ||= profile.mobile;
                voter.address ||= profile.address;
            }
        }
        const newCitizenLimit = limit - uploadedItems.length;
        const newCitizenSkip = Math.max(0, skip - uploadedTotal);
        const registeredItems = newCitizenLimit > 0
            ? await this.userModel.aggregate([
                ...citizenMatch,
                { $sort: { updatedAt: -1, name: 1 } },
                { $skip: newCitizenSkip },
                { $limit: newCitizenLimit },
                { $lookup: { from: 'areas', localField: 'areaId', foreignField: '_id', as: 'registeredArea' } },
                {
                    $addFields: {
                        areaId: { $ifNull: [{ $arrayElemAt: ['$registeredArea', 0] }, '$areaId'] },
                        epicNumber: '$voterId',
                        constituency: { $ifNull: ['$customFields.voterConstituency', '—'] },
                        boothNumber: { $ifNull: ['$customFields.voterBoothNumber', ''] },
                        fatherOrHusbandName: { $ifNull: ['$customFields.fatherOrHusbandName', ''] },
                        address: { $ifNull: ['$address', '$customFields.voterAddress'] },
                        workHistory: { $ifNull: ['$workHistory', []] },
                        isNewlyRegistered: true,
                    },
                },
                { $project: { registeredArea: 0, uploadedRecord: 0 } },
            ])
            : [];
        const items = [
            ...uploadedItems.map((voter) => ({ ...voter, isNewlyRegistered: false })),
            ...registeredItems,
        ];
        if (!query.admin) {
            for (const item of items) {
                delete item.dob;
                delete item.customFields;
            }
        }
        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit) || 1,
            constituencies,
        };
    }
    async suggest(tenantId, value) {
        const prefix = String(value || '').trim().toUpperCase();
        if (!/^[A-Z]{3}\d{1,6}$/.test(prefix))
            return [];
        const rows = await this.voterModel.find({ tenantId, epicNumber: new RegExp('^' + prefix + '\\d{' + (10 - prefix.length) + '}$') })
            .select('epicNumber -_id').sort({ epicNumber: 1 }).limit(6).lean();
        return rows.map(row => row.epicNumber);
    }
    async lookupByEpic(tenantId, epicNumber) {
        const tId = typeof tenantId === 'string' ? this.toObjectId(tenantId) : tenantId;
        const epic = epicNumber.trim().toUpperCase();
        const voter = await this.voterModel.findOne({ tenantId: tId, epicNumber: epic }).select('-dob').lean();
        if (!voter) {
            throw new common_1.NotFoundException(`No voter found with EPIC number "${epic}"`);
        }
        return voter;
    }
    async logWork(tenantId, voterId, dto, staffName = 'Office Staff') {
        const tId = typeof tenantId === 'string' ? this.toObjectId(tenantId) : tenantId;
        const vId = this.toObjectId(voterId);
        const updateDoc = {
            $push: {
                workHistory: {
                    title: dto.title.trim(),
                    description: dto.description?.trim() || '',
                    department: dto.department?.trim() || '',
                    status: dto.status?.trim() || 'completed',
                    loggedBy: staffName,
                    loggedAt: new Date(),
                },
            },
            $set: {
                lastContactedAt: new Date(),
            },
        };
        if (dto.mobile !== undefined && dto.mobile.trim()) {
            updateDoc.$set.mobile = dto.mobile.trim();
        }
        if (dto.outreachNotes !== undefined) {
            updateDoc.$set.outreachNotes = dto.outreachNotes.trim();
        }
        const updated = await this.voterModel
            .findOneAndUpdate({ _id: vId, tenantId: tId }, updateDoc, { new: true })
            .lean();
        if (!updated) {
            throw new common_1.NotFoundException('Voter record not found');
        }
        return updated;
    }
    async deleteConstituencyForTenant(tenantId, constituency) {
        const tId = this.toObjectId(tenantId);
        const res = await this.voterModel.deleteMany({
            tenantId: tId,
            constituency: constituency.trim(),
        });
        return { deletedCount: res.deletedCount || 0 };
    }
    async sendBulkSmsForTenant(tenantId, dto) {
        const tId = this.toObjectId(tenantId);
        if (!dto.message || !dto.message.trim()) {
            throw new common_1.BadRequestException('SMS message is required');
        }
        const mobiles = [];
        if (dto.sendToAll) {
            const [voters, users] = await Promise.all([
                this.voterModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
                this.userModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
            ]);
            for (const v of voters)
                if (v.mobile)
                    mobiles.push(v.mobile);
            for (const u of users)
                if (u.mobile)
                    mobiles.push(u.mobile);
        }
        else if (dto.voterIds?.length) {
            const objectIds = dto.voterIds.filter((id) => mongoose_2.Types.ObjectId.isValid(id)).map((id) => new mongoose_2.Types.ObjectId(id));
            const voters = await this.voterModel
                .find({ _id: { $in: objectIds }, tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 })
                .lean();
            for (const v of voters)
                if (v.mobile)
                    mobiles.push(v.mobile);
        }
        else {
            throw new common_1.BadRequestException('Select at least one voter or enable sendToAll');
        }
        return this.dltSmsService.sendBulkSms(mobiles, dto.message, dto.dltTeId);
    }
    async sendLiveNewsSms(tenantId, headline, areaName) {
        const tId = this.toObjectId(tenantId);
        const [voters, users] = await Promise.all([
            this.voterModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
            this.userModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
        ]);
        const mobiles = [];
        for (const v of voters)
            if (v.mobile)
                mobiles.push(v.mobile);
        for (const u of users)
            if (u.mobile)
                mobiles.push(u.mobile);
        if (!mobiles.length)
            return null;
        const prefix = areaName ? `[${areaName}] ` : '';
        const msg = `${prefix}${headline}`.slice(0, 320);
        return this.dltSmsService.sendBulkSms(mobiles, msg);
    }
};
exports.VotersService = VotersService;
exports.VotersService = VotersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(voter_schema_1.Voter.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        dlt_sms_service_1.DltSmsService])
], VotersService);
//# sourceMappingURL=voters.service.js.map