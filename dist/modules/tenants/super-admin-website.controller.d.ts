import { TenantsService } from './tenants.service';
import { UpdateWebsiteCmsDto } from './tenant.dto';
export declare class SuperAdminWebsiteController {
    private readonly tenantsService;
    constructor(tenantsService: TenantsService);
    getWebsiteSnapshot(id: string): Promise<{
        tenant: import("./tenant.schema").TenantDocument;
        branding: {
            platformName?: string;
            title?: string;
            logoUrl?: string;
            partyLogoUrl?: string;
            liveUrl?: string;
            liveUntil?: string;
            logo?: string;
            faviconUrl?: string;
            pwaIconUrl?: string;
            leaderPhotoUrl?: string;
            loginBgUrl?: string;
            splashScreenUrl?: string;
            splashScreens?: Array<{
                title?: string;
                subtitle?: string;
                mediaType?: "image" | "video";
                mediaUrl: string;
                order?: number;
            }>;
            primaryColor?: string;
            secondaryColor?: string;
            accentColor?: string;
            leaderName?: string;
            tagline?: string;
            footerText?: string;
            privacyPolicyUrl?: string;
            termsUrl?: string;
            privacyPolicyContent?: string;
            termsContent?: string;
            socialLinks?: Record<string, string>;
            heroTitle?: string;
            heroHighlight?: string;
            heroDescription?: string;
            impactStats?: Array<{
                label: string;
                value: number;
                prefix?: string;
                suffix?: string;
            }>;
            schemes?: Array<{
                id?: string;
                title: string;
                category?: string;
                status?: string;
                imageUrl?: string;
                summary: string;
                benefitsAndFees?: string;
                officialUrl?: string;
                eligibility?: string[];
                documents?: string[];
                process?: string[];
            }>;
        };
        websiteConfig: import("./website-cms.defaults").WebsiteConfigData;
        aboutLeader: (import("../about-leader/about-leader.schema").AboutLeader & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (import("../banners/banner.schema").Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (import("../gallery/gallery.schema").GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (import("../works/work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        socialStatus: {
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
            facebook: import("../social-media/social-sync-state.schema").PlatformSyncMetrics | null;
            instagram: import("../social-media/social-sync-state.schema").PlatformSyncMetrics | null;
        } | null;
    }>;
    updateWebsiteConfig(id: string, dto: UpdateWebsiteCmsDto): Promise<{
        tenant: import("./tenant.schema").TenantDocument;
        branding: {
            platformName?: string;
            title?: string;
            logoUrl?: string;
            partyLogoUrl?: string;
            liveUrl?: string;
            liveUntil?: string;
            logo?: string;
            faviconUrl?: string;
            pwaIconUrl?: string;
            leaderPhotoUrl?: string;
            loginBgUrl?: string;
            splashScreenUrl?: string;
            splashScreens?: Array<{
                title?: string;
                subtitle?: string;
                mediaType?: "image" | "video";
                mediaUrl: string;
                order?: number;
            }>;
            primaryColor?: string;
            secondaryColor?: string;
            accentColor?: string;
            leaderName?: string;
            tagline?: string;
            footerText?: string;
            privacyPolicyUrl?: string;
            termsUrl?: string;
            privacyPolicyContent?: string;
            termsContent?: string;
            socialLinks?: Record<string, string>;
            heroTitle?: string;
            heroHighlight?: string;
            heroDescription?: string;
            impactStats?: Array<{
                label: string;
                value: number;
                prefix?: string;
                suffix?: string;
            }>;
            schemes?: Array<{
                id?: string;
                title: string;
                category?: string;
                status?: string;
                imageUrl?: string;
                summary: string;
                benefitsAndFees?: string;
                officialUrl?: string;
                eligibility?: string[];
                documents?: string[];
                process?: string[];
            }>;
        };
        websiteConfig: import("./website-cms.defaults").WebsiteConfigData;
        aboutLeader: (import("../about-leader/about-leader.schema").AboutLeader & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (import("../banners/banner.schema").Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (import("../gallery/gallery.schema").GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (import("../works/work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        socialStatus: {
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
            facebook: import("../social-media/social-sync-state.schema").PlatformSyncMetrics | null;
            instagram: import("../social-media/social-sync-state.schema").PlatformSyncMetrics | null;
        } | null;
    }>;
    seedDefaults(id: string): Promise<{
        tenant: import("./tenant.schema").TenantDocument;
        branding: {
            platformName?: string;
            title?: string;
            logoUrl?: string;
            partyLogoUrl?: string;
            liveUrl?: string;
            liveUntil?: string;
            logo?: string;
            faviconUrl?: string;
            pwaIconUrl?: string;
            leaderPhotoUrl?: string;
            loginBgUrl?: string;
            splashScreenUrl?: string;
            splashScreens?: Array<{
                title?: string;
                subtitle?: string;
                mediaType?: "image" | "video";
                mediaUrl: string;
                order?: number;
            }>;
            primaryColor?: string;
            secondaryColor?: string;
            accentColor?: string;
            leaderName?: string;
            tagline?: string;
            footerText?: string;
            privacyPolicyUrl?: string;
            termsUrl?: string;
            privacyPolicyContent?: string;
            termsContent?: string;
            socialLinks?: Record<string, string>;
            heroTitle?: string;
            heroHighlight?: string;
            heroDescription?: string;
            impactStats?: Array<{
                label: string;
                value: number;
                prefix?: string;
                suffix?: string;
            }>;
            schemes?: Array<{
                id?: string;
                title: string;
                category?: string;
                status?: string;
                imageUrl?: string;
                summary: string;
                benefitsAndFees?: string;
                officialUrl?: string;
                eligibility?: string[];
                documents?: string[];
                process?: string[];
            }>;
        };
        websiteConfig: import("./website-cms.defaults").WebsiteConfigData;
        aboutLeader: (import("../about-leader/about-leader.schema").AboutLeader & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (import("../banners/banner.schema").Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (import("../gallery/gallery.schema").GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (import("../works/work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        socialStatus: {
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
            facebook: import("../social-media/social-sync-state.schema").PlatformSyncMetrics | null;
            instagram: import("../social-media/social-sync-state.schema").PlatformSyncMetrics | null;
        } | null;
    }>;
    uploadWebsiteFiles(id: string, files: Express.Multer.File[]): {
        urls: string[];
    };
    getBanners(id: string): Promise<(import("../banners/banner.schema").Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createBanner(id: string, body: any, files?: {
        image?: Express.Multer.File[];
        mobileImage?: Express.Multer.File[];
    }): Promise<import("mongoose").Document<unknown, {}, import("../banners/banner.schema").BannerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../banners/banner.schema").Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateBanner(id: string, bannerId: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("../banners/banner.schema").BannerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../banners/banner.schema").Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteBanner(id: string, bannerId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    upsertAbout(id: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("../about-leader/about-leader.schema").AboutLeaderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../about-leader/about-leader.schema").AboutLeader & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getGallery(id: string): Promise<(import("../gallery/gallery.schema").GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createGalleryItem(id: string, body: any, files?: {
        file?: Express.Multer.File[];
        image?: Express.Multer.File[];
        thumbnail?: Express.Multer.File[];
    }): Promise<import("mongoose").Document<unknown, {}, import("../gallery/gallery.schema").GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../gallery/gallery.schema").GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateGalleryItem(id: string, itemId: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("../gallery/gallery.schema").GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../gallery/gallery.schema").GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteGalleryItem(id: string, itemId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    getWorks(id: string): Promise<(import("../works/work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createWork(id: string, body: any, files?: {
        image?: Express.Multer.File[];
    }): Promise<import("mongoose").Document<unknown, {}, import("../works/work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../works/work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateWork(id: string, workId: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("../works/work.schema").WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../works/work.schema").Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteWork(id: string, workId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
}
