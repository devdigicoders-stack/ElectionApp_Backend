import { Types } from 'mongoose';
import { NotificationsService } from './notifications.service';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
export declare class NotificationsController {
    private notificationsService;
    constructor(notificationsService: NotificationsService);
    create(req: TenantRequest, body: any): Promise<import("mongoose").Document<unknown, {}, import("./notification.schema").NotificationDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./notification.schema").Notification & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    send(req: TenantRequest, id: string): Promise<{
        message: string;
        recipientCount: number;
        pushTokensDispatched: number;
        pushFailureCount: number;
    }>;
    findAll(req: TenantRequest, page?: number, limit?: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./notification.schema").NotificationDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./notification.schema").Notification & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getPlatformBroadcasts(req: TenantRequest, page?: number, limit?: number): Promise<{
        data: (import("./platform-broadcast.schema").PlatformBroadcast & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getMyNotifications(req: TenantRequest & {
        user: any;
    }, page?: number, limit?: number): Promise<(import("mongoose").Document<unknown, {}, import("./notification.schema").NotificationReadDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./notification.schema").NotificationRead & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[] | {
        notificationId: any;
        isRead: boolean;
        createdAt: any;
    }[]>;
    getUnreadCount(req: any): Promise<number>;
    markRead(req: any, id: string): Promise<(import("mongoose").Document<unknown, {}, import("./notification.schema").NotificationReadDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./notification.schema").NotificationRead & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    markAllRead(req: TenantRequest & {
        user: any;
    }): Promise<{
        success: boolean;
        markedCount: number;
    }>;
    deleteAllForUser(req: TenantRequest & {
        user: any;
    }): Promise<{
        success: boolean;
        deletedCount: number;
    }>;
    remove(req: TenantRequest, id: string): Promise<{
        success: boolean;
        message: string;
        deletedId: string;
    }>;
    registerToken(req: any, token: string): Promise<{
        success: boolean;
        message: string;
        tokenCount?: undefined;
    } | {
        success: boolean;
        message: string;
        tokenCount: number;
    }>;
    registerDeviceToken(req: TenantRequest, token: string, platform?: string, firebaseProjectId?: string): Promise<{
        success: boolean;
        message: string;
        refreshToken?: undefined;
    } | {
        success: boolean;
        refreshToken: boolean;
        message: string;
    }>;
    debugTokens(req: any): Promise<{
        userId: any;
        userTokens: string[];
        adminTokens: string[];
        deviceTokenCount: number;
        hasTokens: boolean;
    }>;
    testPush(req: any, token?: string): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    } | {
        success: boolean;
        message: string;
    }>;
}
