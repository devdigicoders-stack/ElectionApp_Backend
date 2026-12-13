import { Model, Types } from 'mongoose';
import { Voter, VoterDocument } from './voter.schema';
import { User, UserDocument } from '../users/user.schema';
import { BulkUploadVotersDto, LogVoterWorkDto } from './voters.dto';
export declare class VotersService {
    private voterModel;
    private userModel;
    constructor(voterModel: Model<VoterDocument>, userModel: Model<UserDocument>);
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
    }): Promise<{
        items: (Voter & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        constituencies: string[];
    }>;
    listRegisteredCitizens(tenantId: string | Types.ObjectId, query: {
        search?: string;
        page?: number;
        limit?: number;
    }): Promise<{
        items: (User & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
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
}
