import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Voter, VoterDocument } from './voter.schema';
import { User, UserDocument } from '../users/user.schema';
import { BulkUploadVotersDto, LogVoterWorkDto } from './voters.dto';
import { DltSmsService } from '../../common/services/dlt-sms.service';

@Injectable()
export class VotersService {
  constructor(
    @InjectModel(Voter.name) private voterModel: Model<VoterDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly dltSmsService: DltSmsService,
  ) {}

  private toObjectId(id: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    return new Types.ObjectId(id);
  }

  async bulkUploadForTenant(tenantId: string, dto: BulkUploadVotersDto) {
    const tId = this.toObjectId(tenantId);
    const constituency = dto.constituency.trim();

    if (dto.voters?.some(item => item.dob && new Date(item.dob).getTime() > Date.now())) {
      throw new BadRequestException('DOB cannot be in the future');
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

  async listForTenant(
    tenantId: string | Types.ObjectId,
    query: {
      search?: string;
      constituency?: string;
      boothNumber?: string;
      page?: number;
      limit?: number;
      admin?: boolean;
    },
  ) {
    const tId = typeof tenantId === 'string' ? this.toObjectId(tenantId) : tenantId;
    const filter: Record<string, any> = { tenantId: tId };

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

    const citizenMatch: any[] = [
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
    citizenMatch.push(
      {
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
      },
      { $match: { 'uploadedRecord.0': { $exists: false } } },
    );

    const [uploadedTotal, newCitizenCount, constituencies] = await Promise.all([
      this.voterModel.countDocuments(filter),
      this.userModel.aggregate([...citizenMatch, { $count: 'total' }]).then((rows: any[]) => rows[0]?.total || 0),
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
        if (!profile) continue;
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
      ...uploadedItems.map((voter: any) => ({ ...voter, isNewlyRegistered: false })),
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

  async suggest(tenantId: string | Types.ObjectId, value: string) {
    const prefix = String(value || '').trim().toUpperCase();
    // Indian EPIC numbers have three letters followed by seven digits. Allow
    // suggestions from the first digit so the picker stays useful while typing.
    if (!/^[A-Z]{3}\d{1,6}$/.test(prefix)) return [];
    const rows = await this.voterModel.find({ tenantId, epicNumber: new RegExp('^' + prefix + '\\d{' + (10 - prefix.length) + '}$') })
      .select('epicNumber -_id').sort({ epicNumber: 1 }).limit(6).lean();
    return rows.map(row => row.epicNumber);
  }

  async lookupByEpic(tenantId: string | Types.ObjectId, epicNumber: string) {
    const tId = typeof tenantId === 'string' ? this.toObjectId(tenantId) : tenantId;
    const epic = epicNumber.trim().toUpperCase();
    const voter = await this.voterModel.findOne({ tenantId: tId, epicNumber: epic }).select('-dob').lean();
    if (!voter) {
      throw new NotFoundException(`No voter found with EPIC number "${epic}"`);
    }
    return voter;
  }

  async logWork(
    tenantId: string | Types.ObjectId,
    voterId: string,
    dto: LogVoterWorkDto,
    staffName = 'Office Staff',
  ) {
    const tId = typeof tenantId === 'string' ? this.toObjectId(tenantId) : tenantId;
    const vId = this.toObjectId(voterId);

    const updateDoc: Record<string, any> = {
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
      throw new NotFoundException('Voter record not found');
    }

    return updated;
  }

  async deleteConstituencyForTenant(tenantId: string, constituency: string) {
    const tId = this.toObjectId(tenantId);
    const res = await this.voterModel.deleteMany({
      tenantId: tId,
      constituency: constituency.trim(),
    });
    return { deletedCount: res.deletedCount || 0 };
  }

  async sendBulkSmsForTenant(
    tenantId: string,
    dto: { voterIds?: string[]; sendToAll?: boolean; message: string; dltTeId?: string },
  ) {
    const tId = this.toObjectId(tenantId);
    if (!dto.message || !dto.message.trim()) {
      throw new BadRequestException('SMS message is required');
    }

    const mobiles: string[] = [];
    if (dto.sendToAll) {
      const [voters, users] = await Promise.all([
        this.voterModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
        this.userModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
      ]);
      for (const v of voters) if (v.mobile) mobiles.push(v.mobile);
      for (const u of users) if (u.mobile) mobiles.push(u.mobile);
    } else if (dto.voterIds?.length) {
      const objectIds = dto.voterIds.filter((id) => Types.ObjectId.isValid(id)).map((id) => new Types.ObjectId(id));
      const voters = await this.voterModel
        .find({ _id: { $in: objectIds }, tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 })
        .lean();
      for (const v of voters) if (v.mobile) mobiles.push(v.mobile);
    } else {
      throw new BadRequestException('Select at least one voter or enable sendToAll');
    }

    return this.dltSmsService.sendBulkSms(mobiles, dto.message, dto.dltTeId);
  }

  async sendLiveNewsSms(tenantId: string, headline: string, areaName?: string) {
    const tId = this.toObjectId(tenantId);
    const [voters, users] = await Promise.all([
      this.voterModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
      this.userModel.find({ tenantId: tId, mobile: { $exists: true, $ne: '' } }, { mobile: 1 }).lean(),
    ]);
    const mobiles: string[] = [];
    for (const v of voters) if (v.mobile) mobiles.push(v.mobile);
    for (const u of users) if (u.mobile) mobiles.push(u.mobile);
    if (!mobiles.length) return null;

    const prefix = areaName ? `[${areaName}] ` : '';
    const msg = `${prefix}${headline}`.slice(0, 320);
    return this.dltSmsService.sendBulkSms(mobiles, msg);
  }
}
