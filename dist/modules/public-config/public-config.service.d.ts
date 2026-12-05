import { Model } from 'mongoose';
import { TenantDocument } from '../tenants/tenant.schema';
import { TenantFeatureDocument } from '../features/tenant-feature.schema';
import { AreaLevel, AreaLevelDocument } from '../areas/area.schema';
import { Banner, BannerDocument } from '../banners/banner.schema';
import { GalleryItem, GalleryItemDocument } from '../gallery/gallery.schema';
import { Work, WorkDocument } from '../works/work.schema';
import { AboutLeader, AboutLeaderDocument } from '../about-leader/about-leader.schema';
import { News, NewsDocument } from '../news/news.schema';
import { Event, EventDocument } from '../events/event.schema';
import { Manifesto, ManifestoDocument } from '../manifesto/manifesto.schema';
export declare class PublicConfigService {
    private featureModel;
    private areaLevelModel;
    private bannerModel;
    private galleryModel;
    private workModel;
    private aboutLeaderModel;
    private newsModel;
    private eventModel;
    private manifestoModel;
    constructor(featureModel: Model<TenantFeatureDocument>, areaLevelModel: Model<AreaLevelDocument>, bannerModel: Model<BannerDocument>, galleryModel: Model<GalleryItemDocument>, workModel: Model<WorkDocument>, aboutLeaderModel: Model<AboutLeaderDocument>, newsModel: Model<NewsDocument>, eventModel: Model<EventDocument>, manifestoModel: Model<ManifestoDocument>);
    getConfig(tenant: TenantDocument): Promise<{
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
        aboutLeader: (AboutLeader & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
        banners: (Banner & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        gallery: (GalleryItem & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        works: (Work & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        news: (News & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        events: (Event & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        manifesto: (Manifesto & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
        areaLevels: (import("mongoose").Document<unknown, {}, AreaLevelDocument, {}, import("mongoose").DefaultSchemaOptions> & AreaLevel & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
}
