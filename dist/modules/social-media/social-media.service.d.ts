import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Model, Types } from 'mongoose';
import { Readable } from 'node:stream';
import { SocialCarouselItem, SocialMediaPostDocument, SocialMediaType, SocialPlatform } from './social-media-post.schema';
import { PlatformSyncMetrics, SocialSyncStateDocument } from './social-sync-state.schema';
import { QuerySocialPostsDto } from './social-media.dto';
import { TenantDocument } from '../tenants/tenant.schema';
import { NotificationsService } from '../notifications/notifications.service';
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
    private readonly tenantModel;
    private readonly configService;
    private readonly notificationsService;
    private readonly logger;
    private syncTimer;
    private readonly syncingTenants;
    private readonly lastTickByTenant;
    private readonly rateLimitUntilByTenant;
    private readonly refreshingPosts;
    constructor(postModel: Model<SocialMediaPostDocument>, syncStateModel: Model<SocialSyncStateDocument>, tenantModel: Model<TenantDocument>, configService: ConfigService, notificationsService: NotificationsService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private getCryptoSeed;
    private getDefaultGraphVersion;
    private getDefaultSyncIntervalMs;
    private bootstrapAndStartScheduler;
    sanitizeErrorMessage(input: unknown): string;
    private fetchGraphPage;
    private fetchMediaUrl;
    private mediaUrlForPost;
    private refreshPostMedia;
    private fetchAndStoreFreshPostMedia;
    getMediaStream(tenant: TenantDocument, postId: string, slot: 'media' | 'thumbnail', carouselIndexValue?: string, range?: string): Promise<{
        stream: Readable;
        status: number;
        contentType?: string;
        contentLength?: string;
        contentRange?: string;
        acceptRanges?: string;
    }>;
    normalizeFacebookPost(raw: any): NormalizedSocialPost | null;
    normalizeInstagramPost(raw: any): NormalizedSocialPost | null;
    private fetchFacebookPosts;
    private fetchInstagramPosts;
    private upsertPosts;
    private getStateKey;
    syncAllDueTenants(options?: {
        trigger?: 'startup' | 'interval' | 'manual';
    }): Promise<any[]>;
    syncTenantById(tenantId: string, options?: {
        trigger?: 'startup' | 'interval' | 'manual';
        ignoreDisabled?: boolean;
    }): Promise<{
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
    syncTenant(tenant: TenantDocument, options?: {
        trigger?: 'startup' | 'interval' | 'manual';
        ignoreDisabled?: boolean;
    }): Promise<{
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
    purgeTenantPosts(tenantId: Types.ObjectId | string, platforms?: SocialPlatform[]): Promise<number>;
    private liveCache;
    getLiveBroadcast(tenant: TenantDocument): Promise<{
        url: string;
    }>;
    private facebookLive;
    getPosts(tenant: TenantDocument, query: QuerySocialPostsDto): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        hasMore: boolean;
        lastSyncedAt: Date | null;
        tenantSlug: string;
        configured: boolean;
        enabled: boolean;
    }>;
    getStatusForTenantId(tenantId: string): Promise<{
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
        facebook: PlatformSyncMetrics | null;
        instagram: PlatformSyncMetrics | null;
    }>;
    getStatusForTenant(tenant: TenantDocument): Promise<{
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
        facebook: PlatformSyncMetrics | null;
        instagram: PlatformSyncMetrics | null;
    }>;
}
export {};
