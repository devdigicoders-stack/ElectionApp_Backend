import { TenantsService } from './tenants.service';
import { UpdateBrandingDto } from './tenant.dto';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
export declare class TenantBrandingController {
    private readonly tenantsService;
    constructor(tenantsService: TenantsService);
    getMyBranding(req: TenantRequest): {
        platformName?: string;
        title?: string;
        logoUrl?: string;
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
    updateMyBranding(req: TenantRequest, dto: UpdateBrandingDto): Promise<{
        platformName?: string;
        title?: string;
        logoUrl?: string;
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
    }>;
}
