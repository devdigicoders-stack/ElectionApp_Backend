import { Model, Types } from 'mongoose';
import { Voter, VoterDocument } from './voter.schema';
import { UserDocument } from '../users/user.schema';
import { BulkUploadVotersDto, LogVoterWorkDto } from './voters.dto';
import { DltSmsService } from '../../common/services/dlt-sms.service';
export declare class VotersService {
    private voterModel;
    private userModel;
    private readonly dltSmsService;
    constructor(voterModel: Model<VoterDocument>, userModel: Model<UserDocument>, dltSmsService: DltSmsService);
    private toObjectId;
    bulkUploadForTenant(tenantId: string, dto: BulkUploadVotersDto): Promise<{
        inserted: number;
        updated: number;
        total: number;
        constituency: string;
    }>;
    listForTenant(tenantId: string | Types.ObjectId, query: {
        search?: string;
        constituency?: string;
        boothNumber?: string;
        page?: number;
        limit?: number;
        admin?: boolean;
    }): Promise<{
        items: any[];
        total: any;
        page: number;
        limit: number;
        totalPages: number;
        constituencies: string[];
    }>;
    suggest(tenantId: string | Types.ObjectId, value: string): Promise<string[]>;
    lookupByEpic(tenantId: string | Types.ObjectId, epicNumber: string): Promise<Voter & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    logWork(tenantId: string | Types.ObjectId, voterId: string, dto: LogVoterWorkDto, staffName?: string): Promise<Voter & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    deleteConstituencyForTenant(tenantId: string, constituency: string): Promise<{
        deletedCount: number;
    }>;
    sendBulkSmsForTenant(tenantId: string, dto: {
        voterIds?: string[];
        sendToAll?: boolean;
        message: string;
        dltTeId?: string;
    }): Promise<import("../../common/services/dlt-sms.service").SmsSendResult>;
    sendLiveNewsSms(tenantId: string, headline: string, areaName?: string): Promise<import("../../common/services/dlt-sms.service").SmsSendResult | null>;
}
