import { SocialMediaService } from './social-media.service';
import { QuerySocialPostsDto } from './social-media.dto';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
export declare class SocialMediaController {
    private readonly socialMediaService;
    constructor(socialMediaService: SocialMediaService);
    getPosts(req: TenantRequest, query: QuerySocialPostsDto): Promise<{
        items: (import("./social-media-post.schema").SocialMediaPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        hasMore: boolean;
        lastSyncedAt: Date | null;
        tenantSlug: string;
        configured: boolean;
        enabled: boolean;
    }>;
    getStatus(req: TenantRequest): Promise<{
        tenantId: string;
        tenantSlug: string;
        configured: {
            enabled: boolean;
            graphVersion: string;
            facebookPageId: string;
            instagramBusinessId: string;
            facebookPageConfigured: boolean;
            instagramAccountConfigured: boolean;
            accessTokenConfigured: boolean;
            tokenHint: string | null;
        };
        syncIntervalMs: number;
        isSyncing: boolean;
        rateLimitUntil: Date | null;
        counts: {
            total: number;
            facebook: number;
            instagram: number;
        };
        lastSyncStartedAt: Date | null;
        lastSyncCompletedAt: Date | null;
        lastSyncSuccessAt: Date | null;
        lastError: string | null;
        facebook: import("./social-sync-state.schema").PlatformSyncMetrics | null;
        instagram: import("./social-sync-state.schema").PlatformSyncMetrics | null;
    }>;
    triggerSync(req: TenantRequest): Promise<{
        skipped: boolean;
        tenantSlug: string;
        reason: string;
        rateLimitUntil?: undefined;
        tenantId?: undefined;
        trigger?: undefined;
        syncedAt?: undefined;
        facebookCount?: undefined;
        instagramCount?: undefined;
        errors?: undefined;
    } | {
        skipped: boolean;
        tenantSlug: string;
        reason: string;
        rateLimitUntil: Date;
        tenantId?: undefined;
        trigger?: undefined;
        syncedAt?: undefined;
        facebookCount?: undefined;
        instagramCount?: undefined;
        errors?: undefined;
    } | {
        skipped: boolean;
        tenantId: string;
        tenantSlug: string;
        trigger: "startup" | "interval" | "manual";
        syncedAt: Date;
        facebookCount: number;
        instagramCount: number;
        errors: string[];
        reason?: undefined;
        rateLimitUntil?: undefined;
    }>;
}
