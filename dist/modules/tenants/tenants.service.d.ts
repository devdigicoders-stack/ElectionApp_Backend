import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Model, Types } from 'mongoose';
import { Tenant, TenantDocument } from './tenant.schema';
import { TenantFeature, TenantFeatureDocument } from '../features/tenant-feature.schema';
import { AdminUser, AdminUserDocument } from '../admin-users/admin-user.schema';
import { Area, AreaDocument, AreaLevel, AreaLevelDocument } from '../areas/area.schema';
import { UserDocument } from '../users/user.schema';
import { ComplaintDocument } from '../complaints/complaint.schema';
import { VolunteerDocument } from '../volunteers/volunteer.schema';
import { EventDocument } from '../events/event.schema';
import { PollDocument } from '../polls/poll.schema';
import { Subscription, SubscriptionDocument } from '../subscriptions/subscription.schema';
import { Plan, PlanDocument } from '../plans/plan.schema';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { NotificationsService } from '../notifications/notifications.service';
import { Banner, BannerDocument } from '../banners/banner.schema';
import { GalleryItem, GalleryItemDocument } from '../gallery/gallery.schema';
import { Work, WorkDocument } from '../works/work.schema';
import { AboutLeader, AboutLeaderDocument } from '../about-leader/about-leader.schema';
import { UpdateWebsiteCmsDto, CreateTenantDto, UpdateTenantDto, ImpersonateTenantDto, ExitImpersonationDto, UpdateSocialIntegrationDto, OnboardFullTenantDto } from './tenant.dto';
import { FeatureKey, UserRole, TenantStatus } from '../../shared/types';
import { SocialMediaService } from '../social-media/social-media.service';
export declare class TenantsService implements OnModuleInit {
    private tenantModel;
    private featureModel;
    private adminUserModel;
    private areaLevelModel;
    private areaModel;
    private userModel;
    private complaintModel;
    private volunteerModel;
    private eventModel;
    private pollModel;
    private subscriptionModel;
    private planModel;
    private bannerModel;
    private galleryModel;
    private workModel;
    private aboutLeaderModel;
    private configService;
    private auditLogsService;
    private notificationsService;
    private socialMediaService?;
    constructor(tenantModel: Model<TenantDocument>, featureModel: Model<TenantFeatureDocument>, adminUserModel: Model<AdminUserDocument>, areaLevelModel: Model<AreaLevelDocument>, areaModel: Model<AreaDocument>, userModel: Model<UserDocument>, complaintModel: Model<ComplaintDocument>, volunteerModel: Model<VolunteerDocument>, eventModel: Model<EventDocument>, pollModel: Model<PollDocument>, subscriptionModel: Model<SubscriptionDocument>, planModel: Model<PlanDocument>, bannerModel: Model<BannerDocument>, galleryModel: Model<GalleryItemDocument>, workModel: Model<WorkDocument>, aboutLeaderModel: Model<AboutLeaderDocument>, configService: ConfigService, auditLogsService: AuditLogsService, notificationsService: NotificationsService, socialMediaService?: SocialMediaService | undefined);
    private getChangedSocialPlatforms;
    private getSocialCryptoSeed;
    onModuleInit(): Promise<void>;
    create(dto: CreateTenantDto): Promise<TenantDocument>;
    onboardFull(dto: OnboardFullTenantDto, user?: any, ip?: string, userAgent?: string): Promise<{
        message: string;
        tenant: TenantDocument;
        adminUser: {
            id: any;
            name: any;
            email: any;
            role: any;
        } | null;
        onboardingStatus: {
            tenantId: Types.ObjectId;
            slug: string;
            name: string;
            title: string;
            status: TenantStatus;
            isPublished: boolean;
            completionPercentage: number;
            isReadyToPublish: boolean;
            steps: {
                step1_tenantProfile: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        name: string;
                        title: string;
                        slug: string;
                        leaderName: string | null;
                        electionType: string;
                        contactPerson: string | null;
                        mobileNumber: string | null;
                        email: string | null;
                        gstin: string | null;
                        billingState: string | null;
                        billingAddress: string | null;
                    };
                };
                step2_branding: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        title: string | null;
                        platformName: string | null;
                        logo: string | null;
                        logoUrl: string | null;
                        leaderName: string | null;
                        leaderPhotoUrl: string | null;
                        faviconUrl: string | null;
                        pwaIconUrl: string | null;
                        loginBgUrl: string | null;
                        splashScreenUrl: string | null;
                        splashScreens: {
                            title?: string;
                            subtitle?: string;
                            mediaType?: "image" | "video";
                            mediaUrl: string;
                            order?: number;
                        }[];
                        primaryColor: string | null;
                        secondaryColor: string | null;
                        accentColor: string | null;
                        tagline: string | null;
                        footerText: string | null;
                        privacyPolicyUrl: string | null;
                        termsUrl: string | null;
                        privacyPolicyContent: string | null;
                        termsContent: string | null;
                    };
                };
                step3_domain: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        subdomain: string;
                        customDomain: string | null;
                        isCustomDomainVerified: boolean;
                    };
                };
                step4_modulesAndPlan: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        plan: Types.ObjectId | null;
                        subscriptionStatus: string;
                        enabledModulesCount: number;
                        enabledModules: FeatureKey[];
                    };
                };
                step5_areaHierarchy: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        configuredLevelCount: number;
                        levels: string[];
                    };
                };
                step6_registrationForm: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        fieldCount: number;
                        fields: any[];
                    };
                };
                step7_adminAccount: {
                    step: number;
                    name: string;
                    completed: boolean;
                    data: {
                        adminCount: number;
                        admins: {
                            name: string;
                            email: string;
                            role: string;
                        }[];
                    };
                };
            };
        };
    }>;
    getOnboardingStatus(id: string): Promise<{
        tenantId: Types.ObjectId;
        slug: string;
        name: string;
        title: string;
        status: TenantStatus;
        isPublished: boolean;
        completionPercentage: number;
        isReadyToPublish: boolean;
        steps: {
            step1_tenantProfile: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    name: string;
                    title: string;
                    slug: string;
                    leaderName: string | null;
                    electionType: string;
                    contactPerson: string | null;
                    mobileNumber: string | null;
                    email: string | null;
                    gstin: string | null;
                    billingState: string | null;
                    billingAddress: string | null;
                };
            };
            step2_branding: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    title: string | null;
                    platformName: string | null;
                    logo: string | null;
                    logoUrl: string | null;
                    leaderName: string | null;
                    leaderPhotoUrl: string | null;
                    faviconUrl: string | null;
                    pwaIconUrl: string | null;
                    loginBgUrl: string | null;
                    splashScreenUrl: string | null;
                    splashScreens: {
                        title?: string;
                        subtitle?: string;
                        mediaType?: "image" | "video";
                        mediaUrl: string;
                        order?: number;
                    }[];
                    primaryColor: string | null;
                    secondaryColor: string | null;
                    accentColor: string | null;
                    tagline: string | null;
                    footerText: string | null;
                    privacyPolicyUrl: string | null;
                    termsUrl: string | null;
                    privacyPolicyContent: string | null;
                    termsContent: string | null;
                };
            };
            step3_domain: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    subdomain: string;
                    customDomain: string | null;
                    isCustomDomainVerified: boolean;
                };
            };
            step4_modulesAndPlan: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    plan: Types.ObjectId | null;
                    subscriptionStatus: string;
                    enabledModulesCount: number;
                    enabledModules: FeatureKey[];
                };
            };
            step5_areaHierarchy: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    configuredLevelCount: number;
                    levels: string[];
                };
            };
            step6_registrationForm: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    fieldCount: number;
                    fields: any[];
                };
            };
            step7_adminAccount: {
                step: number;
                name: string;
                completed: boolean;
                data: {
                    adminCount: number;
                    admins: {
                        name: string;
                        email: string;
                        role: string;
                    }[];
                };
            };
        };
    }>;
    publishTenant(id: string, user?: any, ip?: string, userAgent?: string): Promise<{
        message: string;
        tenant: {
            id: Types.ObjectId;
            slug: string;
            name: string;
            status: TenantStatus.ACTIVE;
            isPublished: boolean;
        };
    }>;
    findAll(): Promise<(Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getFullProfile(id: string): Promise<{
        _admins: (AdminUser & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _features: (TenantFeature & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _areaLevels: (AreaLevel & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _areas: (Area & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _areaTree: any[];
        _subscription: (Subscription & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        _plan: (Plan & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        _registrationFields: any[];
        _stats: {
            totalCitizens: number;
            totalVolunteers: number;
            totalComplaints: number;
            totalEvents: number;
            totalPolls: number;
            totalAreas: number;
            totalLevels: number;
            totalStaff: number;
        };
        newsAreaId?: Types.ObjectId;
        slug: string;
        name: string;
        title?: string;
        customDomain?: string;
        isCustomDomainVerified?: boolean;
        customDomainVerifiedAt?: Date;
        customDomainVerification?: {
            domain?: string | null;
            status?: "unconfigured" | "pending" | "verified" | "failed";
            verificationToken?: string | null;
            targetCname?: string | null;
            dnsRecords?: Array<{
                type: "TXT" | "CNAME" | "A";
                name: string;
                value: string;
                purpose: string;
                ttl?: string;
            }>;
            lastCheckedAt?: Date | null;
            failureReason?: string | null;
        };
        contactPerson?: string | null;
        mobileNumber?: string | null;
        email?: string | null;
        gstin?: string | null;
        billingState?: string | null;
        billingAddress?: string | null;
        electionType?: string;
        isPublished: boolean;
        status: TenantStatus;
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
        socialIntegration?: {
            enabled?: boolean;
            graphVersion?: string;
            facebookPageId?: string;
            instagramBusinessId?: string;
            syncIntervalMs?: number;
            metaAccessTokenEncrypted?: string | null;
            accessTokenConfigured?: boolean;
            tokenHint?: string | null;
        };
        websiteConfig?: Record<string, any>;
        settings: {
            registrationFields?: any[];
            areaLevels?: string[];
            timezone?: string;
        };
        planId?: Types.ObjectId;
        trialEndsAt?: Date;
        subscriptionStartsAt?: Date;
        subscriptionEndsAt?: Date;
        _id: Types.ObjectId;
        $locals: Record<string, unknown>;
        $op: "save" | "validate" | "remove" | null;
        $where: Record<string, unknown>;
        baseModelName?: string;
        collection: import("mongoose").Collection;
        db: import("mongoose").Connection;
        errors?: import("mongoose").Error.ValidationError;
        isNew: boolean;
        schema: import("mongoose").Schema;
        __v: number;
    }>;
    update(id: string, dto: UpdateTenantDto): Promise<(import("mongoose").Document<unknown, {}, TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateSocialIntegration(id: string, dto: UpdateSocialIntegrationDto): Promise<{
        tenant: import("mongoose").Document<unknown, {}, TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        syncResult: any;
    }>;
    updateBranding(id: any, branding: Record<string, any>): Promise<(import("mongoose").Document<unknown, {}, TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    toggleFeature(tenantId: string, featureKey: FeatureKey, isEnabled: boolean): Promise<import("mongoose").Document<unknown, {}, TenantFeatureDocument, {}, import("mongoose").DefaultSchemaOptions> & TenantFeature & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getFeatures(tenantId: string): Promise<(import("mongoose").Document<unknown, {}, TenantFeatureDocument, {}, import("mongoose").DefaultSchemaOptions> & TenantFeature & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createAdminUser(tenantId: string, data: {
        name: string;
        email: string;
        password: string;
        role: UserRole;
    }): Promise<any>;
    suspend(id: string): Promise<(import("mongoose").Document<unknown, {}, TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    activate(id: string): Promise<(import("mongoose").Document<unknown, {}, TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & Tenant & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    impersonateTenant(tenantId: string, dto: ImpersonateTenantDto, superAdminUser: any, ipAddress?: string, userAgent?: string): Promise<{
        token: string;
        expiresIn: number;
        tenant: {
            id: Types.ObjectId;
            name: string;
            slug: string;
            customDomain: string | null;
            status: TenantStatus;
        };
        adminUser: {
            id: Types.ObjectId;
            name: string;
            email: string;
            role: string;
        };
        impersonation: {
            isImpersonated: boolean;
            impersonatedBy: {
                id: any;
                email: any;
                name: any;
            };
            reason: string;
            startedAt: Date;
            expiresAt: Date;
        };
        message: string;
    }>;
    exitImpersonation(tenantId: string, dto: ExitImpersonationDto, user: any, ipAddress?: string, userAgent?: string): Promise<{
        message: string;
        tenantId: Types.ObjectId;
        endedAt: Date;
    }>;
    getImpersonationHistory(tenantId: string): Promise<{
        items: (import("../audit-logs/audit-log.schema").AuditLog & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getAdminUsers(tenantId: string): Promise<(AdminUser & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    resetAdminPassword(tenantId: string, adminUserId: string, newPassword?: string): Promise<{
        message: string;
        admin: {
            id: Types.ObjectId;
            name: string;
            email: string;
            role: string;
        };
    }>;
    deleteAdminUser(tenantId: string, adminUserId: string): Promise<{
        message: string;
    }>;
    private getTenantScopeFilter;
    private getTenantDocOrThrow;
    getWebsiteSnapshot(id: string): Promise<{
        tenant: TenantDocument;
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
        aboutLeader: (AboutLeader & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (Banner & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    updateWebsiteCms(id: string, dto: UpdateWebsiteCmsDto): Promise<{
        tenant: TenantDocument;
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
        aboutLeader: (AboutLeader & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (Banner & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    seedWebsiteDefaultsForAdmin(id: string): Promise<{
        tenant: TenantDocument;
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
        aboutLeader: (AboutLeader & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (Banner & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    getWebsiteBanners(id: string): Promise<(Banner & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createWebsiteBanner(id: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, BannerDocument, {}, import("mongoose").DefaultSchemaOptions> & Banner & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateWebsiteBanner(id: string, bannerId: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, BannerDocument, {}, import("mongoose").DefaultSchemaOptions> & Banner & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteWebsiteBanner(id: string, bannerId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    upsertWebsiteAbout(id: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, AboutLeaderDocument, {}, import("mongoose").DefaultSchemaOptions> & AboutLeader & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getWebsiteGallery(id: string): Promise<(GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createWebsiteGallery(id: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateWebsiteGallery(id: string, itemId: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, GalleryItemDocument, {}, import("mongoose").DefaultSchemaOptions> & GalleryItem & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteWebsiteGallery(id: string, itemId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    getWebsiteWorks(id: string): Promise<(Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createWebsiteWork(id: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateWebsiteWork(id: string, workId: string, data: Record<string, any>): Promise<import("mongoose").Document<unknown, {}, WorkDocument, {}, import("mongoose").DefaultSchemaOptions> & Work & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteWebsiteWork(id: string, workId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
}
