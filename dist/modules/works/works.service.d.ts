import { Complaint } from '../complaints/complaint.schema';
import { Model, Types } from 'mongoose';
import { Work, WorkDocument } from './work.schema';
import { WorkPdfDownload, WorkPdfDownloadDocument } from './work-pdf-download.schema';
import { TenantDocument } from '../tenants/tenant.schema';
import { WorkStatus } from '../../shared/types';
import { NotificationsService } from '../notifications/notifications.service';
export declare class WorksService {
    private workModel;
    private pdfDownloadModel;
    private notificationsService;
    private complaints;
    private readonly logger;
    constructor(workModel: Model<WorkDocument>, pdfDownloadModel: Model<WorkPdfDownloadDocument>, notificationsService: NotificationsService, complaints: Model<Complaint>);
    private toObjectId;
    private workFields;
    logPdfDownload(tenant: TenantDocument, data: any): Promise<import("mongoose").Document<unknown, {}, WorkPdfDownloadDocument, {}, import("mongoose").DefaultSchemaOptions> & WorkPdfDownload & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getPdfDownloads(tenant: TenantDocument): Promise<(WorkPdfDownload & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    create(tenant: TenantDocument, input: any): Promise<import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(tenant: TenantDocument, filters: {
        status?: WorkStatus;
        areaId?: string;
        category?: string;
        page?: number;
        limit?: number;
    }): Promise<{
        data: (import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    linkedComplaint(tenant: TenantDocument, id: string): Promise<(Complaint & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    findOne(tenant: TenantDocument, id: string): Promise<import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(tenant: TenantDocument, id: string, input: any): Promise<import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(tenant: TenantDocument, id: string): Promise<(import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    getStatsByStatus(tenant: TenantDocument, category?: string): Promise<any[]>;
}
