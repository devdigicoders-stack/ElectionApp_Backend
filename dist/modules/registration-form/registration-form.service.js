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
exports.RegistrationFormService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_schema_1 = require("../tenants/tenant.schema");
const user_schema_1 = require("../users/user.schema");
const area_schema_1 = require("../areas/area.schema");
const voter_schema_1 = require("../voters/voter.schema");
const registration_form_types_1 = require("./registration-form.types");
const jwt_1 = require("@nestjs/jwt");
let RegistrationFormService = class RegistrationFormService {
    constructor(tenantModel, userModel, areaLevelModel, areaModel, voterModel, jwtService) {
        this.tenantModel = tenantModel;
        this.userModel = userModel;
        this.areaLevelModel = areaLevelModel;
        this.areaModel = areaModel;
        this.voterModel = voterModel;
        this.jwtService = jwtService;
    }
    getTenantFields(tenant) {
        const fields = tenant.settings?.registrationFields;
        const resolved = Array.isArray(fields) && fields.length > 0
            ? JSON.parse(JSON.stringify(fields))
            : JSON.parse(JSON.stringify(registration_form_types_1.DEFAULT_REGISTRATION_FIELDS));
        const voterField = resolved.find((field) => ['voter_id', 'voterid'].includes(field.key.toLowerCase()));
        if (voterField) {
            voterField.required = true;
            voterField.isActive = true;
        }
        else {
            resolved.push({
                key: 'voter_id',
                label: 'Voter ID / EPIC number',
                type: registration_form_types_1.RegistrationFieldType.TEXT,
                required: true,
                sortOrder: resolved.length + 1,
                isSystem: true,
                isActive: true,
                placeholder: 'Enter voter ID / EPIC number',
                helpText: 'Enter your voter ID to fetch your voter-list details.',
            });
        }
        return resolved;
    }
    async getPublicForm(tenant) {
        const rawFields = this.getTenantFields(tenant);
        const activeFields = rawFields
            .filter((f) => f.isActive !== false)
            .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
        const areaLevels = await this.areaLevelModel
            .find({ tenantId: tenant._id })
            .sort({ levelOrder: 1 })
            .select('levelOrder name isRequired');
        return {
            tenant: {
                id: tenant._id,
                name: tenant.name,
                slug: tenant.slug,
                branding: tenant.branding,
            },
            fields: activeFields,
            areaLevels,
            totalFields: activeFields.length,
        };
    }
    async getAdminForm(tenant) {
        const fields = this.getTenantFields(tenant).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
        const activeFieldsCount = fields.filter((f) => f.isActive !== false).length;
        const customFieldsCount = fields.filter((f) => !f.isSystem).length;
        return {
            fields,
            supportedFieldTypes: Object.values(registration_form_types_1.RegistrationFieldType),
            stats: {
                totalFields: fields.length,
                activeFieldsCount,
                customFieldsCount,
            },
        };
    }
    async bulkUpdateFields(tenant, dto) {
        const keys = new Set();
        for (const f of dto.fields) {
            if (keys.has(f.key)) {
                throw new common_1.BadRequestException(`Duplicate field key: "${f.key}" is not allowed.`);
            }
            keys.add(f.key);
        }
        if (!keys.has('mobile')) {
            throw new common_1.BadRequestException('The "mobile" field is required by the platform and cannot be removed.');
        }
        const currentFields = this.getTenantFields(tenant);
        const systemMap = new Map(currentFields.map((f) => [f.key, f.isSystem]));
        const fieldsToSave = dto.fields.map((f, index) => ({
            key: f.key,
            label: f.label,
            type: f.type,
            required: !!f.required,
            options: f.options || [],
            placeholder: f.placeholder || '',
            helpText: f.helpText || '',
            sortOrder: f.sortOrder ?? index + 1,
            isActive: f.isActive !== false,
            isSystem: systemMap.get(f.key) ?? false,
        }));
        await this.tenantModel.updateOne({ _id: tenant._id }, {
            $set: {
                'settings.registrationFields': fieldsToSave,
                updatedAt: new Date(),
            },
        });
        return {
            message: 'Registration form fields updated successfully',
            fields: fieldsToSave,
        };
    }
    async addField(tenant, dto) {
        const fields = this.getTenantFields(tenant);
        const exists = fields.some((f) => f.key.toLowerCase() === dto.key.toLowerCase());
        if (exists) {
            throw new common_1.ConflictException(`A registration field with key "${dto.key}" already exists.`);
        }
        const newField = {
            key: dto.key.trim(),
            label: dto.label,
            type: dto.type,
            required: !!dto.required,
            options: dto.options || [],
            placeholder: dto.placeholder || '',
            helpText: dto.helpText || '',
            sortOrder: dto.sortOrder ?? fields.length + 1,
            isActive: dto.isActive !== false,
            isSystem: false,
        };
        fields.push(newField);
        fields.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
        await this.tenantModel.updateOne({ _id: tenant._id }, {
            $set: {
                'settings.registrationFields': fields,
                updatedAt: new Date(),
            },
        });
        return {
            message: `Field "${newField.label}" added successfully`,
            field: newField,
            totalFields: fields.length,
        };
    }
    async updateField(tenant, key, dto) {
        const fields = this.getTenantFields(tenant);
        const fieldIndex = fields.findIndex((f) => f.key.toLowerCase() === key.toLowerCase());
        if (fieldIndex === -1) {
            throw new common_1.NotFoundException(`Field with key "${key}" not found in registration form.`);
        }
        const current = fields[fieldIndex];
        if (current.key === 'mobile' && dto.required === false) {
            throw new common_1.BadRequestException('The "mobile" field must remain mandatory for authentication.');
        }
        if (dto.label !== undefined)
            current.label = dto.label;
        if (dto.type !== undefined)
            current.type = dto.type;
        if (dto.required !== undefined)
            current.required = dto.required;
        if (dto.options !== undefined)
            current.options = dto.options;
        if (dto.placeholder !== undefined)
            current.placeholder = dto.placeholder;
        if (dto.helpText !== undefined)
            current.helpText = dto.helpText;
        if (dto.sortOrder !== undefined)
            current.sortOrder = dto.sortOrder;
        if (dto.isActive !== undefined)
            current.isActive = dto.isActive;
        fields.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
        await this.tenantModel.updateOne({ _id: tenant._id }, {
            $set: {
                'settings.registrationFields': fields,
                updatedAt: new Date(),
            },
        });
        return {
            message: `Field "${key}" updated successfully`,
            field: current,
        };
    }
    async deleteField(tenant, key) {
        const fields = this.getTenantFields(tenant);
        const field = fields.find((f) => f.key.toLowerCase() === key.toLowerCase());
        if (!field) {
            throw new common_1.NotFoundException(`Field with key "${key}" not found.`);
        }
        if (field.isSystem) {
            throw new common_1.BadRequestException(`Cannot delete system field "${key}". You can deactivate it by setting isActive: false instead.`);
        }
        const filtered = fields.filter((f) => f.key.toLowerCase() !== key.toLowerCase());
        await this.tenantModel.updateOne({ _id: tenant._id }, {
            $set: {
                'settings.registrationFields': filtered,
                updatedAt: new Date(),
            },
        });
        return {
            message: `Custom field "${key}" deleted successfully`,
            remainingFieldsCount: filtered.length,
        };
    }
    async resetToDefault(tenant) {
        await this.tenantModel.updateOne({ _id: tenant._id }, {
            $set: {
                'settings.registrationFields': registration_form_types_1.DEFAULT_REGISTRATION_FIELDS,
                updatedAt: new Date(),
            },
        });
        return {
            message: 'Registration form reset to default template successfully',
            fields: registration_form_types_1.DEFAULT_REGISTRATION_FIELDS,
        };
    }
    async completeCitizenProfile(tenant, userId, submissionData) {
        const targetUserId = submissionData.userId || userId;
        let user = null;
        if (targetUserId && mongoose_2.Types.ObjectId.isValid(targetUserId)) {
            user = await this.userModel.findOne({
                _id: new mongoose_2.Types.ObjectId(targetUserId),
                tenantId: tenant._id,
            });
        }
        if (!user && submissionData.mobile) {
            user = await this.userModel.findOne({
                mobile: submissionData.mobile,
                tenantId: tenant._id,
            });
        }
        if (!user) {
            if (submissionData.mobile) {
                user = await this.userModel.create({
                    tenantId: tenant._id,
                    mobile: submissionData.mobile,
                    name: submissionData.name?.trim() || '',
                });
            }
            else {
                throw new common_1.BadRequestException('Mobile number is required to register citizen profile.');
            }
        }
        const fields = this.getTenantFields(tenant).filter((f) => f.isActive !== false);
        const missingRequired = [];
        const customFields = { ...user.customFields };
        const inputPayload = {
            ...submissionData,
            ...(submissionData.customFields || {}),
        };
        const submittedVoterId = String(inputPayload.voterId ?? inputPayload.voter_id ?? '').trim().toUpperCase();
        if (!submittedVoterId) {
            throw new common_1.BadRequestException('Voter ID / EPIC is required to complete citizen registration.');
        }
        if (!/^[A-Z]{3}[0-9]{7}$/.test(submittedVoterId)) {
            throw new common_1.BadRequestException('Voter ID / EPIC must contain 3 letters followed by 7 digits (for example, ABC1234567).');
        }
        user.voterId = submittedVoterId;
        for (const key of ['block', 'panchayat', 'village']) {
            const value = inputPayload[key];
            if (typeof value === 'string' && value.trim()) {
                customFields[key] = value.trim();
            }
        }
        for (const field of fields) {
            if (field.key === 'mobile')
                continue;
            let val = inputPayload[field.key] ?? inputPayload[field.key?.toLowerCase()];
            if (['voter_id', 'voterid'].includes(field.key.toLowerCase())) {
                val = inputPayload.voterId ?? inputPayload.voter_id ?? val;
            }
            if (field.type === 'area_selector' || field.key === 'areaId' || field.key === 'area') {
                if (!val || val === '') {
                    val = inputPayload.areaId || inputPayload.area;
                }
            }
            if (field.required && (val === undefined || val === null || val === '')) {
                if (field.type === 'area_selector' || field.key === 'areaId' || field.key === 'area') {
                    const areaVal = inputPayload.areaId || inputPayload.area;
                    if (!areaVal) {
                        missingRequired.push(`${field.label} (${field.key})`);
                    }
                }
                else {
                    missingRequired.push(`${field.label} (${field.key})`);
                }
            }
            if (val !== undefined && val !== null && val !== '') {
                if (field.key === 'name') {
                    user.name = String(val).trim();
                }
                else if (field.key === 'gender') {
                    user.gender = String(val).trim();
                }
                else if (field.key === 'dob') {
                    user.dob = new Date(val);
                }
                else if (field.key === 'address') {
                    user.address = String(val).trim();
                }
                else if (field.key === 'email') {
                    user.email = String(val).trim();
                }
                else if (['voter_id', 'voterid'].includes(field.key.toLowerCase())) {
                    user.voterId = String(val).trim().toUpperCase();
                }
                else if (field.key === 'areaId' || field.key === 'area' || field.type === 'area_selector') {
                    if (mongoose_2.Types.ObjectId.isValid(val)) {
                        user.areaId = new mongoose_2.Types.ObjectId(val);
                    }
                }
                else {
                    customFields[field.key] = val;
                }
            }
        }
        if (submissionData.name && !user.name) {
            user.name = String(submissionData.name).trim();
        }
        if (submissionData.gender && !user.gender) {
            user.gender = String(submissionData.gender).trim();
        }
        if (submissionData.dob && !user.dob) {
            user.dob = new Date(submissionData.dob);
        }
        if (submissionData.address) {
            user.address = String(submissionData.address).trim();
        }
        if (submissionData.email) {
            user.email = String(submissionData.email).trim();
        }
        if (submissionData.areaId || submissionData.area) {
            const aVal = submissionData.areaId || submissionData.area;
            if (mongoose_2.Types.ObjectId.isValid(aVal)) {
                user.areaId = new mongoose_2.Types.ObjectId(aVal);
            }
        }
        if (missingRequired.length > 0) {
            throw new common_1.BadRequestException(missingRequired.map((f) => `Missing required field: ${f}`));
        }
        user.customFields = customFields;
        const voterId = String(user.voterId || customFields.voter_id || customFields.voterId || '').trim().toUpperCase();
        if (voterId) {
            const linkedUser = await this.userModel
                .findOne({ tenantId: tenant._id, voterId, _id: { $ne: user._id } })
                .select('_id')
                .lean();
            if (linkedUser) {
                throw new common_1.ConflictException('This voter ID is already linked to another citizen account.');
            }
            user.voterId = voterId;
            const voterRecord = await this.voterModel.findOne({ tenantId: tenant._id, epicNumber: voterId }).lean();
            user.voterRecordId = voterRecord?._id || undefined;
            if (voterRecord) {
                user.name = voterRecord.name || user.name;
                customFields.fatherOrHusbandName = voterRecord.fatherOrHusbandName || '';
                customFields.voterAge = voterRecord.age ?? null;
                customFields.voterGender = voterRecord.gender || '';
                customFields.voterAddress = voterRecord.address || '';
                customFields.voterConstituency = voterRecord.constituency || '';
                customFields.voterBoothNumber = voterRecord.boothNumber || '';
                customFields.voterPartNumber = voterRecord.partNumber || '';
                customFields.voterSerialNumber = voterRecord.serialNumber || '';
                customFields.voterMobile = voterRecord.mobile || '';
            }
            else {
                for (const key of ['voterBoothNumber', 'voterPartNumber', 'voterSerialNumber', 'voterConstituency', 'voterMobile', 'voterAddress', 'voterAge', 'voterGender'])
                    delete customFields[key];
            }
        }
        user.customFields = customFields;
        user.isProfileComplete = true;
        await user.save();
        let areaInfo = {
            hasArea: false,
            primaryArea: null,
            breadcrumbs: [],
            breadcrumbText: 'No area registered yet',
        };
        if (user.areaId) {
            const primaryArea = await this.areaModel
                .findOne({ _id: user.areaId, tenantId: tenant._id })
                .populate('levelId', 'name levelOrder')
                .lean();
            if (primaryArea) {
                const chain = [primaryArea];
                let curr = primaryArea;
                while (curr.parentId) {
                    const parent = await this.areaModel
                        .findOne({ _id: curr.parentId, tenantId: tenant._id })
                        .populate('levelId', 'name levelOrder')
                        .lean();
                    if (!parent)
                        break;
                    chain.push(parent);
                    curr = parent;
                }
                const breadcrumbs = chain.reverse().map((a) => ({
                    _id: a._id,
                    name: a.name,
                    code: a.code || null,
                    levelOrder: a.levelId?.levelOrder || null,
                    levelName: a.levelId?.name || (a.type || 'Area'),
                }));
                areaInfo = {
                    hasArea: true,
                    primaryArea: {
                        _id: primaryArea._id,
                        name: primaryArea.name,
                        code: primaryArea.code || null,
                        levelName: primaryArea.levelId?.name || 'Area',
                    },
                    breadcrumbs,
                    breadcrumbText: breadcrumbs.map((b) => b.name).join(' ➔ '),
                };
            }
        }
        const token = this.jwtService.sign({
            sub: user._id,
            tenantId: tenant._id,
            role: 'citizen',
            mobile: user.mobile,
        });
        const userProfile = {
            id: user._id,
            _id: user._id,
            name: user.name,
            mobile: user.mobile,
            voterId: user.voterId || null,
            email: user.email || null,
            gender: user.gender || null,
            dob: user.dob || null,
            address: user.address || null,
            areaId: user.areaId || null,
            customFields: user.customFields,
            isProfileComplete: user.isProfileComplete,
            isRegistered: true,
        };
        return {
            message: 'Citizen profile completed successfully',
            token,
            user: userProfile,
            profile: userProfile,
            area: areaInfo,
        };
    }
};
exports.RegistrationFormService = RegistrationFormService;
exports.RegistrationFormService = RegistrationFormService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tenant_schema_1.Tenant.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(area_schema_1.AreaLevel.name)),
    __param(3, (0, mongoose_1.InjectModel)(area_schema_1.Area.name)),
    __param(4, (0, mongoose_1.InjectModel)(voter_schema_1.Voter.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        jwt_1.JwtService])
], RegistrationFormService);
//# sourceMappingURL=registration-form.service.js.map