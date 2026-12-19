import { VotersService } from './voters.service';
import { BulkUploadVotersDto, LogVoterWorkDto } from './voters.dto';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
export declare class SuperAdminVotersController {
    private readonly votersService;
    constructor(votersService: VotersService);
    bulkUpload(tenantId: string, dto: BulkUploadVotersDto): Promise<{
        inserted: number;
        updated: number;
        total: number;
        constituency: string;
    }>;
    listForTenant(tenantId: string, search?: string, constituency?: string, boothNumber?: string, page?: number, limit?: number): Promise<{
        items: any[];
        total: any;
        page: number;
        limit: number;
        totalPages: number;
        constituencies: string[];
    }>;
    deleteConstituency(tenantId: string, constituency: string): Promise<{
        deletedCount: number;
    }>;
}
export declare class AdminVotersController {
    private readonly votersService;
    constructor(votersService: VotersService);
    listVoters(req: TenantRequest, search?: string, constituency?: string, boothNumber?: string, page?: number, limit?: number): Promise<{
        items: any[];
        total: any;
        page: number;
        limit: number;
        totalPages: number;
        constituencies: string[];
    }>;
    lookupByEpic(req: TenantRequest, epicNumber: string): Promise<import("./voter.schema").Voter & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    logWork(req: TenantRequest & {
        user?: {
            name?: string;
            email?: string;
        };
    }, id: string, dto: LogVoterWorkDto): Promise<import("./voter.schema").Voter & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    sendBulkSms(req: TenantRequest, body: {
        voterIds?: string[];
        sendToAll?: boolean;
        message: string;
        dltTeId?: string;
    }): Promise<import("../../common/services/dlt-sms.service").SmsSendResult>;
}
export declare class CitizenVotersController {
    private readonly votersService;
    suggestions(req: TenantRequest, prefix: string): Promise<string[]>;
    constructor(votersService: VotersService);
    listVoters(req: TenantRequest, search?: string, constituency?: string, boothNumber?: string, page?: number, limit?: number): Promise<{
        items: any[];
        total: any;
        page: number;
        limit: number;
        totalPages: number;
        constituencies: string[];
    }>;
    lookupByEpic(req: TenantRequest, epicNumber: string): Promise<import("./voter.schema").Voter & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
