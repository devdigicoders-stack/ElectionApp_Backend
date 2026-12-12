import { NotificationsService } from './notifications.service';
import { FirebaseService } from './firebase.service';
export declare class SuperAdminNotificationsController {
    private readonly notificationsService;
    private readonly firebaseService;
    constructor(notificationsService: NotificationsService, firebaseService: FirebaseService);
    getInbox(page?: string, limit?: string, search?: string, type?: string, category?: string): Promise<{
        data: (import("./system-alert.schema").SystemAlert & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            unreadCount: number;
        };
    }>;
    markRead(id: string): Promise<import("mongoose").Document<unknown, {}, import("./system-alert.schema").SystemAlertDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./system-alert.schema").SystemAlert & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    markAllRead(): Promise<{
        success: boolean;
        message: string;
    }>;
    deleteAlert(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
    getBroadcasts(page?: string, limit?: string): Promise<{
        data: (import("./platform-broadcast.schema").PlatformBroadcast & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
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
    sendBroadcast(body: any, req: any): Promise<{
        success: boolean;
        message: string;
        broadcast: import("mongoose").Document<unknown, {}, import("./platform-broadcast.schema").PlatformBroadcastDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./platform-broadcast.schema").PlatformBroadcast & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        recipientCount: number;
        pushStats: {
            tokensTargeted: number;
            success: number;
            failure: number;
        };
    }>;
    registerFcmToken(body: {
        token: string;
    }, req: any): Promise<{
        success: boolean;
        message: string;
        tokenCount?: undefined;
    } | {
        success: boolean;
        message: string;
        tokenCount: number;
    }>;
    testFcm(body: {
        token?: string;
    }): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    } | {
        success: boolean;
        message: string;
    }>;
    getFirebaseStatus(): Promise<{
        success: boolean;
        message: string;
        projectId?: string;
    }>;
}
