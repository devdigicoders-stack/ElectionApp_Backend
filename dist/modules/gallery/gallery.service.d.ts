import { Model, Types } from 'mongoose';
import { GalleryItem, GalleryItemDocument } from './gallery.schema';
import { TenantDocument } from '../tenants/tenant.schema';
import { GalleryType } from '../../shared/types';
import { NotificationsService } from '../notifications/notifications.service';
export declare class GalleryService {
    private galleryModel;
    private notificationsService;
    private readonly logger;
    constructor(galleryModel: Model<GalleryItemDocument>, notificationsService: NotificationsService);
    create(tenant: TenantDocument, data: any): Promise<import("mongoose").Document<unknown, {}, GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(tenant: TenantDocument, filters: {
        type?: GalleryType;
        category?: string;
        tag?: string;
        search?: string;
        all?: boolean;
        page?: number;
        limit?: number;
    }): Promise<{
        data: (import("mongoose").Document<unknown, {}, GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    findOne(tenant: TenantDocument, id: string): Promise<any>;
    update(tenant: TenantDocument, id: string, data: any): Promise<import("mongoose").Document<unknown, {}, GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(tenant: TenantDocument, id: string): Promise<import("mongoose").Document<unknown, {}, GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
