import { TenantsService } from './tenants.service';
import { CreateTenantDto, UpdateTenantDto, ImpersonateTenantDto, ExitImpersonationDto, UpdateBrandingDto, UpdateSocialIntegrationDto, OnboardFullTenantDto } from './tenant.dto';
import { FeatureKey, UserRole } from '../../shared/types';
import { SocialMediaService } from '../social-media/social-media.service';
export declare class TenantsController {
    private tenantsService;
    private socialMediaService;
    constructor(tenantsService: TenantsService, socialMediaService: SocialMediaService);
    create(dto: CreateTenantDto): Promise<import("./tenant.schema").TenantDocument>;
    onboardFull(dto: OnboardFullTenantDto, req: any): Promise<{
        message: string;
        tenant: import("./tenant.schema").TenantDocument;
        adminUser: {
            id: any;
            name: any;
            email: any;
            role: any;
        } | null;
        onboardingStatus: {
            tenantId: import("mongoose").Types.ObjectId;
            slug: string;
            name: string;
            title: string;
            status: import("../../shared/types").TenantStatus;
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
                        plan: import("mongoose").Types.ObjectId | null;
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
    findAll(): Promise<(import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getOnboardingStatus(id: string): Promise<{
        tenantId: import("mongoose").Types.ObjectId;
        slug: string;
        name: string;
        title: string;
        status: import("../../shared/types").TenantStatus;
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
                    plan: import("mongoose").Types.ObjectId | null;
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
    publish(id: string, req: any): Promise<{
        message: string;
        tenant: {
            id: import("mongoose").Types.ObjectId;
            slug: string;
            name: string;
            status: import("../../shared/types").TenantStatus.ACTIVE;
            isPublished: boolean;
        };
    }>;
    getFullProfile(id: string): Promise<{
        _admins: (import("../admin-users/admin-user.schema").AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _features: (import("../features/tenant-feature.schema").TenantFeature & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _areaLevels: (import("../areas/area.schema").AreaLevel & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _areas: (import("../areas/area.schema").Area & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        _areaTree: any[];
        _subscription: (import("../subscriptions/subscription.schema").Subscription & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        _plan: (import("../plans/plan.schema").Plan & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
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
        newsAreaId?: import("mongoose").Types.ObjectId;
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
        status: import("../../shared/types").TenantStatus;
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
        planId?: import("mongoose").Types.ObjectId;
        trialEndsAt?: Date;
        subscriptionStartsAt?: Date;
        subscriptionEndsAt?: Date;
        _id: import("mongoose").Types.ObjectId;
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
    findOne(id: string): Promise<import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, dto: UpdateTenantDto): Promise<(import("mongoose").Document<unknown, {}, import("./tenant.schema").TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateBranding(id: string, branding: UpdateBrandingDto): Promise<(import("mongoose").Document<unknown, {}, import("./tenant.schema").TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateSocialIntegration(id: string, dto: UpdateSocialIntegrationDto): Promise<{
        tenant: import("mongoose").Document<unknown, {}, import("./tenant.schema").TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        syncResult: any;
    }>;
    getSocialStatus(id: string): Promise<{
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
    }>;
    triggerSocialSync(id: string): Promise<{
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
    getFeatures(id: string): Promise<(import("mongoose").Document<unknown, {}, import("../features/tenant-feature.schema").TenantFeatureDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../features/tenant-feature.schema").TenantFeature & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    toggleFeature(id: string, featureKey: FeatureKey, isEnabled: boolean): Promise<import("mongoose").Document<unknown, {}, import("../features/tenant-feature.schema").TenantFeatureDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../features/tenant-feature.schema").TenantFeature & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getAdminUsers(tenantId: string): Promise<(import("../admin-users/admin-user.schema").AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createAdminUser(tenantId: string, body: {
        name: string;
        email: string;
        password: string;
        role: UserRole;
    }): Promise<any>;
    resetAdminPassword(tenantId: string, adminUserId: string, body: {
        newPassword?: string;
        password?: string;
    }): Promise<{
        message: string;
        admin: {
            id: import("mongoose").Types.ObjectId;
            name: string;
            email: string;
            role: string;
        };
    }>;
    deleteAdminUser(tenantId: string, adminUserId: string): Promise<{
        message: string;
    }>;
    suspend(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./tenant.schema").TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    activate(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./tenant.schema").TenantDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./tenant.schema").Tenant & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    impersonate(id: string, dto: ImpersonateTenantDto, req: any): Promise<{
        token: string;
        expiresIn: number;
        tenant: {
            id: import("mongoose").Types.ObjectId;
            name: string;
            slug: string;
            customDomain: string | null;
            status: import("../../shared/types").TenantStatus;
        };
        adminUser: {
            id: import("mongoose").Types.ObjectId;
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
    exitImpersonation(id: string, dto: ExitImpersonationDto, req: any): Promise<{
        message: string;
        tenantId: import("mongoose").Types.ObjectId;
        endedAt: Date;
    }>;
    getImpersonationHistory(id: string): Promise<{
        items: (import("../audit-logs/audit-log.schema").AuditLog & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
}
