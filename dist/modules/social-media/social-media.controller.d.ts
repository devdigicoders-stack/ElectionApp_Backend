import { SocialMediaService } from './social-media.service';
import { QuerySocialPostsDto } from './social-media.dto';
export declare class SocialMediaController {
    private readonly socialMediaService;
    constructor(socialMediaService: SocialMediaService);
    getPosts(query: QuerySocialPostsDto): Promise<{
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
    }>;
    getStatus(): Promise<{
        configured: {
            graphVersion: string;
            facebookPageConfigured: boolean;
            instagramAccountConfigured: boolean;
            accessTokenConfigured: boolean;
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
    triggerSync(): Promise<{
        skipped: boolean;
        reason: string;
        rateLimitUntil?: undefined;
        trigger?: undefined;
        syncedAt?: undefined;
        facebookCount?: undefined;
        instagramCount?: undefined;
        errors?: undefined;
    } | {
        skipped: boolean;
        reason: string;
        rateLimitUntil: Date;
        trigger?: undefined;
        syncedAt?: undefined;
        facebookCount?: undefined;
        instagramCount?: undefined;
        errors?: undefined;
    } | {
        skipped: boolean;
        trigger: "startup" | "interval" | "manual";
        syncedAt: Date;
        facebookCount: number;
        instagramCount: number;
        errors: string[];
        reason?: undefined;
        rateLimitUntil?: undefined;
    }>;
}
