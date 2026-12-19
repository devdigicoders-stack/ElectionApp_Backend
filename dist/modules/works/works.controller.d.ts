import { WorksService } from './works.service';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
import { WorkStatus } from '../../shared/types';
export declare class WorksController {
    private worksService;
    constructor(worksService: WorksService);
    private requireStaff;
    create(req: TenantRequest, body: any): Promise<import("mongoose").Document<unknown, {}, import("./work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(req: TenantRequest, status?: WorkStatus, areaId?: string, category?: string, page?: number, limit?: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    logPdfDownload(req: TenantRequest, body: any): Promise<import("mongoose").Document<unknown, {}, import("./work-pdf-download.schema").WorkPdfDownloadDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./work-pdf-download.schema").WorkPdfDownload & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getPdfDownloads(req: TenantRequest): Promise<(import("./work-pdf-download.schema").WorkPdfDownload & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getStats(req: TenantRequest, category?: string): Promise<any[]>;
    linkedComplaint(req: TenantRequest, id: string): Promise<(import("../complaints/complaint.schema").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    findOne(req: TenantRequest, id: string): Promise<import("mongoose").Document<unknown, {}, import("./work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(req: TenantRequest, id: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("./work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(req: TenantRequest, id: string): Promise<(import("mongoose").Document<unknown, {}, import("./work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
