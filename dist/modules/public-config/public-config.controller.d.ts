import { PublicConfigService } from './public-config.service';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
export declare class PublicConfigController {
    private publicConfigService;
    constructor(publicConfigService: PublicConfigService);
    getConfig(req: TenantRequest): Promise<{
        tenant: {
            id: import("mongoose").Types.ObjectId;
            slug: string;
            name: string;
            title: any;
            status: import("../../shared/types").TenantStatus;
            customDomain: string | null;
        };
        branding: {
            title: any;
            platformName: any;
            logo: any;
            logoUrl: any;
        };
        websiteConfig: import("../tenants/website-cms.defaults").WebsiteConfigData;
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
        news: (import("../news/news.schema").News & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        events: (import("../events/event.schema").Event & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        manifesto: (import("../manifesto/manifesto.schema").Manifesto & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        socialIntegration: {
            enabled: boolean;
            accessTokenConfigured: boolean;
            facebookConfigured: boolean;
            instagramConfigured: boolean;
        };
        registrationFields: any[];
        enabledFeatures: {
            key: import("../../shared/types").FeatureKey;
            config: Record<string, any>;
        }[];
        areaLevels: (import("mongoose").Document<unknown, {}, import("../areas/area.schema").AreaLevelDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../areas/area.schema").AreaLevel & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
}
