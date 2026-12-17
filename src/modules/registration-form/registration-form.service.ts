import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Tenant, TenantDocument } from '../tenants/tenant.schema';
import { User, UserDocument } from '../users/user.schema';
import { AreaLevel, AreaLevelDocument, Area, AreaDocument } from '../areas/area.schema';
import { Voter, VoterDocument } from '../voters/voter.schema';
import {
  DEFAULT_REGISTRATION_FIELDS,
  IRegistrationField,
  RegistrationFieldType,
} from './registration-form.types';
import {
  BulkUpdateRegistrationFieldsDto,
  CreateRegistrationFieldDto,
  UpdateRegistrationFieldDto,
} from './registration-form.dto';

import { JwtService } from '@nestjs/jwt';

@Injectable()
export class RegistrationFormService {
  constructor(
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(AreaLevel.name) private areaLevelModel: Model<AreaLevelDocument>,
    @InjectModel(Area.name) private areaModel: Model<AreaDocument>,
    @InjectModel(Voter.name) private voterModel: Model<VoterDocument>,
    private jwtService: JwtService,
  ) {}

  /**
   * Helper: Get current fields from tenant settings, or fallback to default
   */
  private getTenantFields(tenant: TenantDocument): IRegistrationField[] {
    const fields = tenant.settings?.registrationFields;
    const resolved: IRegistrationField[] = Array.isArray(fields) && fields.length > 0
      ? JSON.parse(JSON.stringify(fields))
      : JSON.parse(JSON.stringify(DEFAULT_REGISTRATION_FIELDS));
    const voterField = resolved.find((field) => ['voter_id', 'voterid'].includes(field.key.toLowerCase()));
    if (voterField) {
      voterField.required = true;
      voterField.isActive = true;
    } else {
      resolved.push({
        key: 'voter_id',
        label: 'Voter ID / EPIC number',
        type: RegistrationFieldType.TEXT,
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

  /**
   * 1. Public Endpoint: Get active registration form fields & area levels for citizens
   */
  async getPublicForm(tenant: TenantDocument) {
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

  /**
   * 2. Admin Endpoint: Get full form builder schema (including inactive & system fields)
   */
  async getAdminForm(tenant: TenantDocument) {
    const fields = this.getTenantFields(tenant).sort(
      (a, b) => (a.sortOrder || 0) - (b.sortOrder || 0),
    );

    const activeFieldsCount = fields.filter((f) => f.isActive !== false).length;
    const customFieldsCount = fields.filter((f) => !f.isSystem).length;

    return {
      fields,
      supportedFieldTypes: Object.values(RegistrationFieldType),
      stats: {
        totalFields: fields.length,
        activeFieldsCount,
        customFieldsCount,
      },
    };
  }

  /**
   * 3. Admin: Bulk save / re-order all registration fields
   */
  async bulkUpdateFields(tenant: TenantDocument, dto: BulkUpdateRegistrationFieldsDto) {
    // Ensure unique keys
    const keys = new Set<string>();
    for (const f of dto.fields) {
      if (keys.has(f.key)) {
        throw new BadRequestException(`Duplicate field key: "${f.key}" is not allowed.`);
      }
      keys.add(f.key);
    }

    // Ensure vital system fields are not completely missing
    if (!keys.has('mobile')) {
      throw new BadRequestException('The "mobile" field is required by the platform and cannot be removed.');
    }

    const currentFields = this.getTenantFields(tenant);
    const systemMap = new Map(currentFields.map((f) => [f.key, f.isSystem]));

    const fieldsToSave: IRegistrationField[] = dto.fields.map((f, index) => ({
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

    await this.tenantModel.updateOne(
      { _id: tenant._id },
      {
        $set: {
          'settings.registrationFields': fieldsToSave,
          updatedAt: new Date(),
        },
      },
    );

    return {
      message: 'Registration form fields updated successfully',
      fields: fieldsToSave,
    };
  }

  /**
   * 4. Admin: Add a single custom field
   */
  async addField(tenant: TenantDocument, dto: CreateRegistrationFieldDto) {
    const fields = this.getTenantFields(tenant);

    const exists = fields.some((f) => f.key.toLowerCase() === dto.key.toLowerCase());
    if (exists) {
      throw new ConflictException(`A registration field with key "${dto.key}" already exists.`);
    }

    const newField: IRegistrationField = {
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

    await this.tenantModel.updateOne(
      { _id: tenant._id },
      {
        $set: {
          'settings.registrationFields': fields,
          updatedAt: new Date(),
        },
      },
    );

    return {
      message: `Field "${newField.label}" added successfully`,
      field: newField,
      totalFields: fields.length,
    };
  }

  /**
   * 5. Admin: Update a field's configuration
   */
  async updateField(tenant: TenantDocument, key: string, dto: UpdateRegistrationFieldDto) {
    const fields = this.getTenantFields(tenant);
    const fieldIndex = fields.findIndex((f) => f.key.toLowerCase() === key.toLowerCase());

    if (fieldIndex === -1) {
      throw new NotFoundException(`Field with key "${key}" not found in registration form.`);
    }

    const current = fields[fieldIndex];

    if (current.key === 'mobile' && dto.required === false) {
      throw new BadRequestException('The "mobile" field must remain mandatory for authentication.');
    }

    if (dto.label !== undefined) current.label = dto.label;
    if (dto.type !== undefined) current.type = dto.type;
    if (dto.required !== undefined) current.required = dto.required;
    if (dto.options !== undefined) current.options = dto.options;
    if (dto.placeholder !== undefined) current.placeholder = dto.placeholder;
    if (dto.helpText !== undefined) current.helpText = dto.helpText;
    if (dto.sortOrder !== undefined) current.sortOrder = dto.sortOrder;
    if (dto.isActive !== undefined) current.isActive = dto.isActive;

    fields.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

    await this.tenantModel.updateOne(
      { _id: tenant._id },
      {
        $set: {
          'settings.registrationFields': fields,
          updatedAt: new Date(),
        },
      },
    );

    return {
      message: `Field "${key}" updated successfully`,
      field: current,
    };
  }

  /**
   * 6. Admin: Delete a custom field
   */
  async deleteField(tenant: TenantDocument, key: string) {
    const fields = this.getTenantFields(tenant);
    const field = fields.find((f) => f.key.toLowerCase() === key.toLowerCase());

    if (!field) {
      throw new NotFoundException(`Field with key "${key}" not found.`);
    }

    if (field.isSystem) {
      throw new BadRequestException(
        `Cannot delete system field "${key}". You can deactivate it by setting isActive: false instead.`,
      );
    }

    const filtered = fields.filter((f) => f.key.toLowerCase() !== key.toLowerCase());

    await this.tenantModel.updateOne(
      { _id: tenant._id },
      {
        $set: {
          'settings.registrationFields': filtered,
          updatedAt: new Date(),
        },
      },
    );

    return {
      message: `Custom field "${key}" deleted successfully`,
      remainingFieldsCount: filtered.length,
    };
  }

  /**
   * 7. Admin: Reset form to platform default template
   */
  async resetToDefault(tenant: TenantDocument) {
    await this.tenantModel.updateOne(
      { _id: tenant._id },
      {
        $set: {
          'settings.registrationFields': DEFAULT_REGISTRATION_FIELDS,
          updatedAt: new Date(),
        },
      },
    );

    return {
      message: 'Registration form reset to default template successfully',
      fields: DEFAULT_REGISTRATION_FIELDS,
    };
  }

  /**
   * 8. Citizen: Complete Profile with Dynamic Custom Fields validation
   */
  async completeCitizenProfile(tenant: TenantDocument, userId: string, submissionData: any) {
    const targetUserId = submissionData.userId || userId;
    let user: UserDocument | null = null;

    if (targetUserId && Types.ObjectId.isValid(targetUserId)) {
      user = await this.userModel.findOne({
        _id: new Types.ObjectId(targetUserId),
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
        // Create new citizen user directly
        user = await this.userModel.create({
          tenantId: tenant._id,
          mobile: submissionData.mobile,
          name: submissionData.name?.trim() || '',
        });
      } else {
        throw new BadRequestException('Mobile number is required to register citizen profile.');
      }
    }

    const fields = this.getTenantFields(tenant).filter((f) => f.isActive !== false);

    // Dynamic field validation
    const missingRequired: string[] = [];
    const customFields: Record<string, any> = { ...user.customFields };

    // Extract input from body or nested customFields
    const inputPayload = {
      ...submissionData,
      ...(submissionData.customFields || {}),
    };
    const submittedVoterId = String(inputPayload.voterId ?? inputPayload.voter_id ?? '').trim().toUpperCase();
    if (!submittedVoterId) {
      throw new BadRequestException('Voter ID / EPIC is required to complete citizen registration.');
    }
    if (!/^[A-Z]{3}[0-9]{7}$/.test(submittedVoterId)) {
      throw new BadRequestException('Voter ID / EPIC must contain 3 letters followed by 7 digits (for example, ABC1234567).');
    }
    user.voterId = submittedVoterId;

    // Keep the selected locality labels visible in the citizen record even if a
    // tenant has customized its registration form and omitted these fields.
    for (const key of ['block', 'panchayat', 'village']) {
      const value = inputPayload[key];
      if (typeof value === 'string' && value.trim()) {
        customFields[key] = value.trim();
      }
    }

    for (const field of fields) {
      // Mobile is already verified or supplied
      if (field.key === 'mobile') continue;

      let val = inputPayload[field.key] ?? inputPayload[field.key?.toLowerCase()];
      if (['voter_id', 'voterid'].includes(field.key.toLowerCase())) {
        val = inputPayload.voterId ?? inputPayload.voter_id ?? val;
      }

      // Special handling for area field if passed as areaId or area
      if (field.type === 'area_selector' || field.key === 'areaId' || field.key === 'area') {
        if (!val || val === '') {
          val = inputPayload.areaId || inputPayload.area;
        }
      }

      if (field.required && (val === undefined || val === null || val === '')) {
        // Fallback for area fields
        if (field.type === 'area_selector' || field.key === 'areaId' || field.key === 'area') {
          const areaVal = inputPayload.areaId || inputPayload.area;
          if (!areaVal) {
            missingRequired.push(`${field.label} (${field.key})`);
          }
        } else {
          missingRequired.push(`${field.label} (${field.key})`);
        }
      }

      // Map core fields directly to user document
      if (val !== undefined && val !== null && val !== '') {
        if (field.key === 'name') {
          user.name = String(val).trim();
        } else if (field.key === 'gender') {
          user.gender = String(val).trim();
        } else if (field.key === 'dob') {
          user.dob = new Date(val);
        } else if (field.key === 'address') {
          user.address = String(val).trim();
        } else if (field.key === 'email') {
          user.email = String(val).trim();
        } else if (['voter_id', 'voterid'].includes(field.key.toLowerCase())) {
          user.voterId = String(val).trim().toUpperCase();
        } else if (field.key === 'areaId' || field.key === 'area' || field.type === 'area_selector') {
          if (Types.ObjectId.isValid(val)) {
            user.areaId = new Types.ObjectId(val);
          }
        } else {
          // Dynamic custom field
          customFields[field.key] = val;
        }
      }
    }

    // Direct fallback check for address, email & areaId from top-level submissionData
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
      if (Types.ObjectId.isValid(aVal)) {
        user.areaId = new Types.ObjectId(aVal);
      }
    }

    if (missingRequired.length > 0) {
      throw new BadRequestException(
        missingRequired.map((f) => `Missing required field: ${f}`),
      );
    }

    user.customFields = customFields;
    const voterId = String(user.voterId || customFields.voter_id || customFields.voterId || '').trim().toUpperCase();
    if (voterId) {
      const linkedUser = await this.userModel
        .findOne({ tenantId: tenant._id, voterId, _id: { $ne: user._id } })
        .select('_id')
        .lean();
      if (linkedUser) {
        throw new ConflictException('This voter ID is already linked to another citizen account.');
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
      } else {
        // The user appears as a new voter in listForTenant until an electoral record is uploaded.
        for (const key of ['voterBoothNumber', 'voterPartNumber', 'voterSerialNumber', 'voterConstituency', 'voterMobile', 'voterAddress', 'voterAge', 'voterGender']) delete customFields[key];
      }
    }
    user.customFields = customFields;
    user.isProfileComplete = true;
    await user.save();

    // Resolve area breadcrumbs
    let areaInfo: any = {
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
        const chain: any[] = [primaryArea];
        let curr: any = primaryArea;

        while (curr.parentId) {
          const parent: any = await this.areaModel
            .findOne({ _id: curr.parentId, tenantId: tenant._id })
            .populate('levelId', 'name levelOrder')
            .lean();
          if (!parent) break;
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
            levelName: (primaryArea.levelId as any)?.name || 'Area',
          },
          breadcrumbs,
          breadcrumbText: breadcrumbs.map((b) => b.name).join(' ➔ '),
        };
      }
    }

    // Generate JWT token for seamless citizen session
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
}
