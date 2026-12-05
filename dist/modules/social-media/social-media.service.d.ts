import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Model } from 'mongoose';
import { SocialCarouselItem, SocialMediaPost, SocialMediaPostDocument, SocialMediaType, SocialPlatform } from './social-media-post.schema';
import { PlatformSyncMetrics, SocialSyncStateDocument } from './social-sync-state.schema';
import { QuerySocialPostsDto } from './social-media.dto';
interface NormalizedSocialPost {
    platform: SocialPlatform;
    originalPostId: string;
    mediaType: SocialMediaType;
    caption: string;
    mediaUrl: string | null;
    thumbnailUrl: string | null;
    carouselItems: SocialCarouselItem[];
    permalink: string;
    publishedAt: Date;
}
export declare class SocialMediaService implements OnModuleInit, OnModuleDestroy {
    private readonly postModel;
    private readonly syncStateModel;
    private readonly configService;
    private readonly logger;
    private syncTimer;
    private isSyncing;
    private rateLimitUntil;
    constructor(postModel: Model<SocialMediaPostDocument>, syncStateModel: Model<SocialSyncStateDocument>, configService: ConfigService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private getGraphVersion;
    private getFacebookPageId;
    private getInstagramBusinessId;
    private getAccessToken;
    private getSyncIntervalMs;
    sanitizeErrorMessage(input: unknown): string;
    private fetchGraphPage;
    normalizeFacebookPost(raw: any): NormalizedSocialPost | null;
    normalizeInstagramPost(raw: any): NormalizedSocialPost | null;
    private fetchFacebookPosts;
    private fetchInstagramPosts;
    private upsertPosts;
    syncAll(options?: {
        trigger?: 'startup' | 'interval' | 'manual';
    }): Promise<{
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
    getPosts(query: QuerySocialPostsDto): Promise<{
        items: (SocialMediaPost & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
        facebook: PlatformSyncMetrics | null;
        instagram: PlatformSyncMetrics | null;
    }>;
}
export {};
