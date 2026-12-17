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
exports.MasterAreasService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const master_area_schema_1 = require("./master-area.schema");
const area_schema_1 = require("./area.schema");
const tenant_schema_1 = require("../tenants/tenant.schema");
const seed_master_areas_1 = require("./seed-master-areas");
let MasterAreasService = class MasterAreasService {
    constructor(masterAreaModel, areaLevelModel, areaModel, tenantModel) {
        this.masterAreaModel = masterAreaModel;
        this.areaLevelModel = areaLevelModel;
        this.areaModel = areaModel;
        this.tenantModel = tenantModel;
    }
    async getStates() {
        return this.masterAreaModel
            .find({ levelType: 'state', isActive: true })
            .sort({ sortOrder: 1, name: 1 })
            .lean();
    }
    async getLokSabhas(stateId) {
        const filter = { levelType: 'lok_sabha', isActive: true };
        if (stateId)
            filter.stateId = new mongoose_2.Types.ObjectId(stateId);
        return this.masterAreaModel
            .find(filter)
            .populate('stateId', 'name code')
            .sort({ name: 1 })
            .lean();
    }
    async getDistricts(stateId) {
        const filter = { levelType: 'district', isActive: true };
        if (stateId)
            filter.stateId = new mongoose_2.Types.ObjectId(stateId);
        return this.masterAreaModel
            .find(filter)
            .populate('stateId', 'name code')
            .sort({ name: 1 })
            .lean();
    }
    async getVidhanSabhas(filters) {
        const query = { levelType: 'vidhan_sabha', isActive: true };
        if (filters.stateId)
            query.stateId = new mongoose_2.Types.ObjectId(filters.stateId);
        if (filters.lokSabhaId)
            query.lokSabhaId = new mongoose_2.Types.ObjectId(filters.lokSabhaId);
        if (filters.districtId)
            query.districtId = new mongoose_2.Types.ObjectId(filters.districtId);
        return this.masterAreaModel
            .find(query)
            .populate('stateId', 'name code')
            .populate('lokSabhaId', 'name code')
            .populate('districtId', 'name')
            .sort({ name: 1 })
            .lean();
    }
    async getBlocks(filters) {
        const query = { levelType: 'block', isActive: true };
        if (filters.stateId)
            query.stateId = new mongoose_2.Types.ObjectId(filters.stateId);
        if (filters.lokSabhaId)
            query.lokSabhaId = new mongoose_2.Types.ObjectId(filters.lokSabhaId);
        if (filters.districtId)
            query.districtId = new mongoose_2.Types.ObjectId(filters.districtId);
        if (filters.vidhanSabhaId)
            query.vidhanSabhaId = new mongoose_2.Types.ObjectId(filters.vidhanSabhaId);
        return this.masterAreaModel
            .find(query)
            .populate('stateId', 'name code')
            .populate('lokSabhaId', 'name code')
            .populate('districtId', 'name')
            .populate('vidhanSabhaId', 'name code')
            .sort({ name: 1 })
            .lean();
    }
    async getPanchayats(filters) {
        const query = { levelType: 'panchayat', isActive: true };
        if (filters.stateId)
            query.stateId = new mongoose_2.Types.ObjectId(filters.stateId);
        if (filters.vidhanSabhaId)
            query.vidhanSabhaId = new mongoose_2.Types.ObjectId(filters.vidhanSabhaId);
        if (filters.blockId) {
            const bId = new mongoose_2.Types.ObjectId(filters.blockId);
            query.$or = [{ blockId: bId }, { parentId: bId }];
        }
        return this.masterAreaModel
            .find(query)
            .populate('stateId', 'name code')
            .populate('vidhanSabhaId', 'name code')
            .populate('blockId', 'name code')
            .sort({ name: 1 })
            .lean();
    }
    async getGrams(filters) {
        const query = { levelType: 'gram', isActive: true };
        if (filters.panchayatId) {
            const pId = new mongoose_2.Types.ObjectId(filters.panchayatId);
            query.$or = [{ panchayatId: pId }, { parentId: pId }];
        }
        if (filters.blockId) {
            const bId = new mongoose_2.Types.ObjectId(filters.blockId);
            query.$or = [{ blockId: bId }, { parentId: bId }];
        }
        return this.masterAreaModel
            .find(query)
            .populate('panchayatId', 'name code')
            .populate('blockId', 'name code')
            .sort({ name: 1 })
            .lean();
    }
    async getWards(filters) {
        const query = { levelType: 'ward', isActive: true };
        if (filters.gramId) {
            const gId = new mongoose_2.Types.ObjectId(filters.gramId);
            query.$or = [{ gramId: gId }, { parentId: gId }];
        }
        else if (filters.panchayatId) {
            const pId = new mongoose_2.Types.ObjectId(filters.panchayatId);
            query.$or = [{ panchayatId: pId }, { parentId: pId }];
        }
        else if (filters.blockId) {
            const bId = new mongoose_2.Types.ObjectId(filters.blockId);
            query.$or = [{ blockId: bId }, { parentId: bId }];
        }
        return this.masterAreaModel
            .find(query)
            .populate('gramId', 'name code')
            .populate('panchayatId', 'name code')
            .sort({ name: 1 })
            .lean();
    }
    async getSummaryCounts() {
        const [states, lokSabhas, districts, vidhanSabhas, blocks, panchayats, grams, wards] = await Promise.all([
            this.masterAreaModel.countDocuments({ levelType: 'state', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'lok_sabha', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'district', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'vidhan_sabha', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'block', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'panchayat', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'gram', isActive: true }),
            this.masterAreaModel.countDocuments({ levelType: 'ward', isActive: true }),
        ]);
        return {
            states,
            lokSabhas,
            districts,
            vidhanSabhas,
            blocks,
            panchayats,
            grams,
            wards,
            total: states + lokSabhas + districts + vidhanSabhas + blocks + panchayats + grams + wards,
        };
    }
    async getHierarchyTree(stateId) {
        const stateQuery = { levelType: 'state', isActive: true };
        if (stateId)
            stateQuery._id = new mongoose_2.Types.ObjectId(stateId);
        const states = await this.masterAreaModel.find(stateQuery).lean();
        const results = await Promise.all(states.map(async (st) => {
            const [lokSabhas, districts] = await Promise.all([
                this.masterAreaModel.find({ levelType: 'lok_sabha', stateId: st._id, isActive: true }).lean(),
                this.masterAreaModel.find({ levelType: 'district', stateId: st._id, isActive: true }).lean(),
            ]);
            const lokSabhaTrees = await Promise.all(lokSabhas.map(async (ls) => {
                const vidhanSabhas = await this.masterAreaModel
                    .find({ levelType: 'vidhan_sabha', lokSabhaId: ls._id, isActive: true })
                    .populate('districtId', 'name')
                    .lean();
                const vsTrees = await Promise.all(vidhanSabhas.map(async (vs) => {
                    const blocks = await this.masterAreaModel
                        .find({ levelType: 'block', vidhanSabhaId: vs._id, isActive: true })
                        .lean();
                    const blockTrees = await Promise.all(blocks.map(async (blk) => {
                        const panchayats = await this.masterAreaModel
                            .find({ levelType: 'panchayat', blockId: blk._id, isActive: true })
                            .lean();
                        const panchayatTrees = await Promise.all(panchayats.map(async (gp) => {
                            const grams = await this.masterAreaModel
                                .find({ levelType: 'gram', panchayatId: gp._id, isActive: true })
                                .lean();
                            const gramTrees = await Promise.all(grams.map(async (g) => {
                                const wards = await this.masterAreaModel
                                    .find({ levelType: 'ward', gramId: g._id, isActive: true })
                                    .lean();
                                return { ...g, wards };
                            }));
                            return { ...gp, grams: gramTrees };
                        }));
                        return { ...blk, panchayats: panchayatTrees };
                    }));
                    return { ...vs, blocks: blockTrees };
                }));
                return { ...ls, vidhanSabhas: vsTrees };
            }));
            return {
                ...st,
                districts,
                lokSabhas: lokSabhaTrees,
            };
        }));
        return results;
    }
    async createMasterArea(data) {
        const trimmedName = data.name.trim();
        const payload = {
            name: trimmedName,
            code: data.code?.trim() || null,
            levelType: data.levelType,
            sortOrder: data.sortOrder || 0,
        };
        if (data.stateId)
            payload.stateId = new mongoose_2.Types.ObjectId(data.stateId);
        if (data.lokSabhaId)
            payload.lokSabhaId = new mongoose_2.Types.ObjectId(data.lokSabhaId);
        if (data.districtId)
            payload.districtId = new mongoose_2.Types.ObjectId(data.districtId);
        if (data.vidhanSabhaId)
            payload.vidhanSabhaId = new mongoose_2.Types.ObjectId(data.vidhanSabhaId);
        if (data.blockId)
            payload.blockId = new mongoose_2.Types.ObjectId(data.blockId);
        if (data.panchayatId)
            payload.panchayatId = new mongoose_2.Types.ObjectId(data.panchayatId);
        if (data.gramId)
            payload.gramId = new mongoose_2.Types.ObjectId(data.gramId);
        if (data.parentId)
            payload.parentId = new mongoose_2.Types.ObjectId(data.parentId);
        const baseName = trimmedName.split('(')[0].trim();
        const query = {
            levelType: data.levelType,
            $or: [
                { name: { $regex: new RegExp(`^${trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') } },
                { name: { $regex: new RegExp(`^${baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') } },
                { name: { $regex: new RegExp(`^${trimmedName.replace(/\s+/g, '\\s*')}$`, 'i') } },
            ],
        };
        if (payload.code) {
            query.$or.push({ code: payload.code });
        }
        if (payload.stateId)
            query.stateId = payload.stateId;
        const existing = await this.masterAreaModel.findOne(query);
        if (existing) {
            let updated = false;
            if (payload.code && !existing.code) {
                existing.code = payload.code;
                updated = true;
            }
            if (existing.name !== trimmedName && trimmedName.includes('(') && !existing.name.includes('(')) {
                existing.name = trimmedName;
                updated = true;
            }
            if (updated)
                await existing.save();
            return existing;
        }
        return this.masterAreaModel.create(payload);
    }
    async createMasterAreaBulk(items) {
        if (!Array.isArray(items) || items.length === 0) {
            throw new common_1.BadRequestException('Items array must be non-empty');
        }
        const created = [];
        for (const item of items) {
            if (!item.name || !item.levelType)
                continue;
            const doc = await this.createMasterArea(item);
            created.push(doc);
        }
        return {
            success: true,
            count: created.length,
            data: created,
        };
    }
    async getByParent(parentId) {
        const parentObjId = new mongoose_2.Types.ObjectId(parentId);
        return this.masterAreaModel
            .find({
            $or: [
                { parentId: parentObjId },
                { stateId: parentObjId },
                { lokSabhaId: parentObjId },
                { districtId: parentObjId },
                { vidhanSabhaId: parentObjId },
                { blockId: parentObjId },
                { panchayatId: parentObjId },
                { gramId: parentObjId },
            ],
            isActive: true,
        })
            .sort({ sortOrder: 1, name: 1 })
            .lean();
    }
    async getById(id) {
        const doc = await this.masterAreaModel
            .findById(id)
            .populate('stateId', 'name code')
            .populate('lokSabhaId', 'name code')
            .populate('districtId', 'name')
            .populate('vidhanSabhaId', 'name code')
            .populate('blockId', 'name code')
            .populate('panchayatId', 'name code')
            .populate('parentId', 'name code levelType')
            .lean();
        if (!doc)
            throw new common_1.NotFoundException('Master area not found');
        return doc;
    }
    async updateMasterArea(id, data) {
        const updates = {};
        if (data.name !== undefined)
            updates.name = data.name.trim();
        if (data.code !== undefined)
            updates.code = data.code?.trim() || null;
        if (data.sortOrder !== undefined)
            updates.sortOrder = data.sortOrder;
        if (data.isActive !== undefined)
            updates.isActive = data.isActive;
        if (data.stateId !== undefined)
            updates.stateId = data.stateId ? new mongoose_2.Types.ObjectId(data.stateId) : null;
        if (data.lokSabhaId !== undefined)
            updates.lokSabhaId = data.lokSabhaId ? new mongoose_2.Types.ObjectId(data.lokSabhaId) : null;
        if (data.districtId !== undefined)
            updates.districtId = data.districtId ? new mongoose_2.Types.ObjectId(data.districtId) : null;
        if (data.vidhanSabhaId !== undefined)
            updates.vidhanSabhaId = data.vidhanSabhaId ? new mongoose_2.Types.ObjectId(data.vidhanSabhaId) : null;
        if (data.blockId !== undefined)
            updates.blockId = data.blockId ? new mongoose_2.Types.ObjectId(data.blockId) : null;
        if (data.panchayatId !== undefined)
            updates.panchayatId = data.panchayatId ? new mongoose_2.Types.ObjectId(data.panchayatId) : null;
        if (data.gramId !== undefined)
            updates.gramId = data.gramId ? new mongoose_2.Types.ObjectId(data.gramId) : null;
        if (data.parentId !== undefined)
            updates.parentId = data.parentId ? new mongoose_2.Types.ObjectId(data.parentId) : null;
        const updated = await this.masterAreaModel.findByIdAndUpdate(id, { $set: updates }, { new: true });
        if (!updated)
            throw new common_1.NotFoundException('Master area not found');
        return updated;
    }
    async deleteMasterArea(id) {
        const objectId = new mongoose_2.Types.ObjectId(id);
        const [childrenLs, childrenDist, childrenVs, childrenBlk] = await Promise.all([
            this.masterAreaModel.countDocuments({ stateId: objectId }),
            this.masterAreaModel.countDocuments({ districtId: objectId }),
            this.masterAreaModel.countDocuments({ vidhanSabhaId: objectId }),
            this.masterAreaModel.countDocuments({ lokSabhaId: objectId }),
        ]);
        const totalChildren = childrenLs + childrenDist + childrenVs + childrenBlk;
        if (totalChildren > 0) {
            throw new common_1.BadRequestException(`Cannot delete this area — ${totalChildren} child area(s) are linked to it. Please reassign or delete sub-areas first.`);
        }
        return this.masterAreaModel.findByIdAndDelete(id);
    }
    async seedUttarPradesh() {
        const seed = seed_master_areas_1.UTTAR_PRADESH_SEED;
        let stateDoc = await this.masterAreaModel.findOne({ levelType: 'state', name: seed.name });
        if (!stateDoc) {
            stateDoc = await this.masterAreaModel.create({
                name: seed.name,
                code: seed.code,
                levelType: 'state',
            });
        }
        const districtMap = new Map();
        for (const distName of seed.districts) {
            let distDoc = await this.masterAreaModel.findOne({
                levelType: 'district',
                name: distName,
                stateId: stateDoc._id,
            });
            if (!distDoc) {
                distDoc = await this.masterAreaModel.create({
                    name: distName,
                    levelType: 'district',
                    stateId: stateDoc._id,
                });
            }
            districtMap.set(distName.toLowerCase(), distDoc._id);
        }
        let totalVsCount = 0;
        let totalBlkCount = 0;
        for (const lsItem of seed.lokSabhas) {
            let lsDoc = await this.masterAreaModel.findOne({
                levelType: 'lok_sabha',
                name: lsItem.name,
                stateId: stateDoc._id,
            });
            if (!lsDoc) {
                lsDoc = await this.masterAreaModel.create({
                    name: lsItem.name,
                    code: lsItem.code,
                    levelType: 'lok_sabha',
                    stateId: stateDoc._id,
                });
            }
            for (const vsItem of lsItem.vidhanSabhas) {
                const distId = districtMap.get(vsItem.districtName.toLowerCase());
                let vsDoc = await this.masterAreaModel.findOne({
                    levelType: 'vidhan_sabha',
                    name: vsItem.name,
                    lokSabhaId: lsDoc._id,
                });
                if (!vsDoc) {
                    vsDoc = await this.masterAreaModel.create({
                        name: vsItem.name,
                        code: vsItem.code,
                        levelType: 'vidhan_sabha',
                        stateId: stateDoc._id,
                        lokSabhaId: lsDoc._id,
                        districtId: distId ?? undefined,
                    });
                    totalVsCount++;
                }
                for (const blkItem of vsItem.blocks) {
                    let blkDoc = await this.masterAreaModel.findOne({
                        levelType: 'block',
                        name: blkItem.name,
                        vidhanSabhaId: vsDoc._id,
                    });
                    if (!blkDoc) {
                        blkDoc = await this.masterAreaModel.create({
                            name: blkItem.name,
                            code: blkItem.code,
                            levelType: 'block',
                            stateId: stateDoc._id,
                            lokSabhaId: lsDoc._id,
                            districtId: distId ?? undefined,
                            vidhanSabhaId: vsDoc._id,
                            parentId: vsDoc._id,
                        });
                        totalBlkCount++;
                    }
                    if (blkItem.panchayats && blkItem.panchayats.length > 0) {
                        for (const gpItem of blkItem.panchayats) {
                            let gpDoc = await this.masterAreaModel.findOne({
                                levelType: 'panchayat',
                                name: gpItem.name,
                                blockId: blkDoc._id,
                            });
                            if (!gpDoc) {
                                gpDoc = await this.masterAreaModel.create({
                                    name: gpItem.name,
                                    code: gpItem.code,
                                    levelType: 'panchayat',
                                    stateId: stateDoc._id,
                                    lokSabhaId: lsDoc._id,
                                    districtId: distId ?? undefined,
                                    vidhanSabhaId: vsDoc._id,
                                    blockId: blkDoc._id,
                                    parentId: blkDoc._id,
                                });
                            }
                            if (gpItem.wards && gpItem.wards.length > 0) {
                                for (const wItem of gpItem.wards) {
                                    let wDoc = await this.masterAreaModel.findOne({
                                        levelType: 'ward',
                                        name: wItem.name,
                                        panchayatId: gpDoc._id,
                                    });
                                    if (!wDoc) {
                                        await this.masterAreaModel.create({
                                            name: wItem.name,
                                            code: wItem.code,
                                            levelType: 'ward',
                                            stateId: stateDoc._id,
                                            lokSabhaId: lsDoc._id,
                                            districtId: distId ?? undefined,
                                            vidhanSabhaId: vsDoc._id,
                                            blockId: blkDoc._id,
                                            panchayatId: gpDoc._id,
                                            parentId: gpDoc._id,
                                        });
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        const counts = await this.getSummaryCounts();
        return {
            success: true,
            message: 'Uttar Pradesh electoral and administrative master data seeded successfully.',
            counts,
        };
    }
    async provisionTenantFromMaster(tenantId, options) {
        const tenant = await this.tenantModel.findById(tenantId);
        if (!tenant)
            throw new common_1.NotFoundException('Tenant not found');
        if (!mongoose_2.Types.ObjectId.isValid(options.stateId) || !mongoose_2.Types.ObjectId.isValid(options.scopeId)) {
            throw new common_1.BadRequestException('Choose a valid master area');
        }
        const stateObjId = new mongoose_2.Types.ObjectId(options.stateId);
        const scopeObjId = new mongoose_2.Types.ObjectId(options.scopeId);
        const selected = await this.masterAreaModel.findOne({
            _id: scopeObjId, isActive: true, levelType: options.scopeType,
        });
        if (!selected || (selected.levelType === 'state' ? !scopeObjId.equals(stateObjId) :
            !stateObjId.equals(selected.stateId)))
            throw new common_1.BadRequestException('Area does not match the selected state');
        const electedLevel = tenant.electionType?.toLowerCase();
        if (electedLevel && ['vidhan_sabha', 'lok_sabha', 'block'].includes(electedLevel)
            && selected.levelType !== electedLevel) {
            throw new common_1.BadRequestException('Choose the registered election area: ' + electedLevel);
        }
        await this.tenantModel.updateOne({ _id: tenant._id }, { $set: { newsAreaId: scopeObjId } });
        if (!['state', 'district', 'lok_sabha', 'vidhan_sabha'].includes(selected.levelType)) {
            const name = selected.levelType.replace(/_/g, ' ');
            let level = await this.areaLevelModel.findOne({ tenantId: tenant._id, name: new RegExp('^' + name + '$', 'i') });
            if (!level) {
                const last = await this.areaLevelModel.findOne({ tenantId: tenant._id }).sort({ levelOrder: -1 });
                level = await this.areaLevelModel.create({ tenantId: tenant._id, levelOrder: (last?.levelOrder || 0) + 1, name });
            }
            await this.areaModel.updateOne({ tenantId: tenant._id, levelId: level._id, name: selected.name }, { $set: { isActive: true, code: selected.code } }, { upsert: true });
            return { success: true, scope: selected.name };
        }
        const levelNames = ['District', 'Vidhan Sabha', 'Block', 'Gram Panchayat', 'Ward'];
        const createdLevels = [];
        const lastLevel = await this.areaLevelModel.findOne({ tenantId: tenant._id }).sort({ levelOrder: -1 });
        let lastOrder = lastLevel?.levelOrder || 0;
        for (let i = 0; i < levelNames.length; i++) {
            let lvl = await this.areaLevelModel.findOne({
                tenantId: tenant._id,
                name: levelNames[i],
            });
            if (!lvl) {
                lvl = await this.areaLevelModel.create({
                    tenantId: tenant._id,
                    levelOrder: ++lastOrder,
                    name: levelNames[i],
                    isRequired: true,
                });
            }
            createdLevels.push(lvl);
        }
        const districtLvl = createdLevels[0];
        const vsLvl = createdLevels[1];
        const blockLvl = createdLevels[2];
        const gpLvl = createdLevels[3];
        const wardLvl = createdLevels[4];
        let targetVidhanSabhas = [];
        if (options.scopeType === 'lok_sabha') {
            targetVidhanSabhas = await this.masterAreaModel
                .find({ levelType: 'vidhan_sabha', lokSabhaId: scopeObjId, isActive: true })
                .populate('districtId')
                .exec();
        }
        else if (options.scopeType === 'vidhan_sabha') {
            targetVidhanSabhas = await this.masterAreaModel
                .find({ _id: scopeObjId, levelType: 'vidhan_sabha', isActive: true })
                .populate('districtId')
                .exec();
        }
        else if (options.scopeType === 'district') {
            targetVidhanSabhas = await this.masterAreaModel
                .find({ levelType: 'vidhan_sabha', districtId: scopeObjId, isActive: true })
                .populate('districtId')
                .exec();
        }
        else {
            targetVidhanSabhas = await this.masterAreaModel
                .find({ levelType: 'vidhan_sabha', stateId: stateObjId, isActive: true })
                .populate('districtId')
                .exec();
        }
        const createdDistrictsMap = new Map();
        let createdCount = 0;
        for (const vs of targetVidhanSabhas) {
            const distName = vs.districtId?.name || 'Central District';
            let tenantDistId = createdDistrictsMap.get(distName.toLowerCase());
            if (!tenantDistId) {
                let existingDist = await this.areaModel.findOne({
                    tenantId: tenant._id,
                    levelId: districtLvl._id,
                    name: distName,
                });
                if (!existingDist) {
                    existingDist = await this.areaModel.create({
                        tenantId: tenant._id,
                        levelId: districtLvl._id,
                        name: distName,
                        isActive: true,
                    });
                    createdCount++;
                }
                tenantDistId = existingDist._id;
                createdDistrictsMap.set(distName.toLowerCase(), tenantDistId);
            }
            let tenantVs = await this.areaModel.findOne({
                tenantId: tenant._id,
                levelId: vsLvl._id,
                name: vs.name,
            });
            if (!tenantVs) {
                tenantVs = await this.areaModel.create({
                    tenantId: tenant._id,
                    levelId: vsLvl._id,
                    parentId: tenantDistId,
                    name: vs.name,
                    code: vs.code || undefined,
                    isActive: true,
                });
                createdCount++;
            }
            const masterBlocks = await this.masterAreaModel
                .find({ levelType: 'block', vidhanSabhaId: vs._id, isActive: true })
                .exec();
            for (const blk of masterBlocks) {
                let existingBlk = await this.areaModel.findOne({
                    tenantId: tenant._id,
                    levelId: blockLvl._id,
                    parentId: tenantVs._id,
                    name: blk.name,
                });
                if (!existingBlk) {
                    existingBlk = await this.areaModel.create({
                        tenantId: tenant._id,
                        levelId: blockLvl._id,
                        parentId: tenantVs._id,
                        name: blk.name,
                        code: blk.code || undefined,
                        isActive: true,
                    });
                    createdCount++;
                }
                const masterPanchayats = await this.masterAreaModel
                    .find({
                    levelType: 'panchayat',
                    $or: [{ blockId: blk._id }, { parentId: blk._id }],
                    isActive: true,
                })
                    .exec();
                for (const gp of masterPanchayats) {
                    let existingGp = await this.areaModel.findOne({
                        tenantId: tenant._id,
                        levelId: gpLvl._id,
                        parentId: existingBlk._id,
                        name: gp.name,
                    });
                    if (!existingGp) {
                        existingGp = await this.areaModel.create({
                            tenantId: tenant._id,
                            levelId: gpLvl._id,
                            parentId: existingBlk._id,
                            name: gp.name,
                            code: gp.code || undefined,
                            isActive: true,
                        });
                        createdCount++;
                    }
                    const masterWards = await this.masterAreaModel
                        .find({
                        levelType: 'ward',
                        $or: [{ panchayatId: gp._id }, { parentId: gp._id }],
                        isActive: true,
                    })
                        .exec();
                    for (const w of masterWards) {
                        const existingWard = await this.areaModel.findOne({
                            tenantId: tenant._id,
                            levelId: wardLvl._id,
                            parentId: existingGp._id,
                            name: w.name,
                        });
                        if (!existingWard) {
                            await this.areaModel.create({
                                tenantId: tenant._id,
                                levelId: wardLvl._id,
                                parentId: existingGp._id,
                                name: w.name,
                                code: w.code || undefined,
                                isActive: true,
                            });
                            createdCount++;
                        }
                    }
                }
            }
        }
        await this.tenantModel.findByIdAndUpdate(tenant._id, {
            $set: {
                'settings.areaLevels': levelNames,
            },
        });
        return {
            success: true,
            message: `Successfully provisioned ${createdCount} area entities from Master Database for tenant ${tenant.name}.`,
            levelsConfigured: levelNames,
            areasCreated: createdCount,
        };
    }
};
exports.MasterAreasService = MasterAreasService;
exports.MasterAreasService = MasterAreasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(master_area_schema_1.MasterArea.name)),
    __param(1, (0, mongoose_1.InjectModel)(area_schema_1.AreaLevel.name)),
    __param(2, (0, mongoose_1.InjectModel)(area_schema_1.Area.name)),
    __param(3, (0, mongoose_1.InjectModel)(tenant_schema_1.Tenant.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], MasterAreasService);
//# sourceMappingURL=master-areas.service.js.map