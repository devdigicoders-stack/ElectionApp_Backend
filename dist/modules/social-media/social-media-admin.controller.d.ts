import { TenantRequest } from '../../common/middleware/tenant.middleware';
import { SocialMediaService } from './social-media.service';
export declare class TenantSocialMediaController {
    private readonly socialMediaService;
    constructor(socialMediaService: SocialMediaService);
    getDashboard(req: TenantRequest): Promise<{
        stats: {
            total: number;
            facebook: number;
            instagram: number;
            videos: number;
            reels: number;
            published: number;
            hidden: number;
        };
        config: any;
    }>;
    getConfig(req: TenantRequest): Promise<any>;
    updateConfig(req: TenantRequest & {
        user?: {
            sub?: string;
        };
    }, body: any): Promise<any>;
    connect(req: TenantRequest & {
        user?: {
            sub?: string;
        };
    }, body: any): Promise<any>;
    disconnect(req: TenantRequest, body: {
        platform?: 'facebook' | 'instagram' | 'all';
    }): Promise<any>;
    testConnection(req: TenantRequest): Promise<any>;
    verifyToken(req: TenantRequest): Promise<{
        valid: boolean;
        warning: string;
        type?: undefined;
        expiresAt?: undefined;
        dataAccessExpiresAt?: undefined;
        scopes?: undefined;
    } | {
        valid: boolean;
        type: any;
        expiresAt: Date | null;
        dataAccessExpiresAt: Date | null;
        scopes: any;
        warning?: undefined;
    }>;
    updateToken(req: TenantRequest & {
        user?: {
            sub?: string;
        };
    }, body: {
        facebookAccessToken: string;
    }): Promise<any>;
    syncNow(req: TenantRequest, body: {
        platform?: 'facebook' | 'instagram' | 'all';
    }): Promise<{
        success: boolean;
        result: any;
    }>;
    getSyncLogs(req: TenantRequest, limit?: string): Promise<(import("./schemas/social-media-sync-log.schema").SocialMediaSyncLog & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getPosts(req: TenantRequest, query: any): Promise<{
        items: (import("./social-media-post.schema").SocialMediaPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    setPostStatus(req: TenantRequest, id: string, body: {
        isPublished: boolean;
    }): Promise<import("mongoose").Document<unknown, {}, import("./social-media-post.schema").SocialMediaPostDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./social-media-post.schema").SocialMediaPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    setPostPin(req: TenantRequest, id: string, body: {
        isPinned: boolean;
    }): Promise<import("mongoose").Document<unknown, {}, import("./social-media-post.schema").SocialMediaPostDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./social-media-post.schema").SocialMediaPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    notifyPost(req: TenantRequest, id: string): Promise<{
        alreadySent: boolean;
        sentAt: Date | null;
        sent?: undefined;
    } | {
        sent: boolean;
        sentAt: Date;
        alreadySent?: undefined;
    }>;
    getLiveSessions(req: TenantRequest): Promise<(import("./schemas/social-media-live-session.schema").SocialMediaLiveSession & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    startManualLive(req: TenantRequest, body: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/social-media-live-session.schema").SocialMediaLiveSessionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/social-media-live-session.schema").SocialMediaLiveSession & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    endLive(req: TenantRequest, id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/social-media-live-session.schema").SocialMediaLiveSessionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/social-media-live-session.schema").SocialMediaLiveSession & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
export declare class SuperAdminSocialMediaController {
    private readonly socialMediaService;
    constructor(socialMediaService: SocialMediaService);
    getOverview(): Promise<{
        totalTenantsConnected: number;
        connectedFacebookPages: number;
        connectedInstagramAccounts: number;
        totalPosts: number;
        activeLiveSessions: number;
        failedSyncCount: number;
        invalidTokens: number;
    }>;
    listConfigs(): Promise<{
        tenantId: string;
        name: string;
        slug: string;
        leaderName: any;
        config: any;
    }[]>;
    getTenantConfig(tenantId: string): Promise<any>;
    connectTenant(tenantId: string, req: {
        user?: {
            sub?: string;
        };
    }, body: any): Promise<any>;
    verifyTenantToken(tenantId: string): Promise<{
        valid: boolean;
        warning: string;
        type?: undefined;
        expiresAt?: undefined;
        dataAccessExpiresAt?: undefined;
        scopes?: undefined;
    } | {
        valid: boolean;
        type: any;
        expiresAt: Date | null;
        dataAccessExpiresAt: Date | null;
        scopes: any;
        warning?: undefined;
    }>;
    syncTenant(tenantId: string, body: {
        platform?: 'facebook' | 'instagram' | 'all';
    }): Promise<{
        success: boolean;
        result: any;
    }>;
    disconnectTenant(tenantId: string, body: {
        platform?: 'facebook' | 'instagram' | 'all';
    }): Promise<any>;
    getGlobalPosts(query: any): Promise<(import("./social-media-post.schema").SocialMediaPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getGlobalSyncLogs(tenantId?: string, limit?: string): Promise<(import("./schemas/social-media-sync-log.schema").SocialMediaSyncLog & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
}
