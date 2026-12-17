"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicConfigService = void 0;
const global_news_service_1 = require("../global-news/global-news.service");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_feature_schema_1 = require("../features/tenant-feature.schema");
const area_schema_1 = require("../areas/area.schema");
const banner_schema_1 = require("../banners/banner.schema");
const gallery_schema_1 = require("../gallery/gallery.schema");
const work_schema_1 = require("../works/work.schema");
const about_leader_schema_1 = require("../about-leader/about-leader.schema");
const news_schema_1 = require("../news/news.schema");
const event_schema_1 = require("../events/event.schema");
const manifesto_schema_1 = require("../manifesto/manifesto.schema");
const website_cms_defaults_1 = require("../tenants/website-cms.defaults");
const social_token_crypto_1 = require("../social-media/social-token.crypto");
let PublicConfigService = class PublicConfigService {
    constructor(localNews, featureModel, areaLevelModel, bannerModel, galleryModel, workModel, aboutLeaderModel, newsModel, eventModel, manifestoModel) {
        this.localNews = localNews;
        this.featureModel = featureModel;
        this.areaLevelModel = areaLevelModel;
        this.bannerModel = bannerModel;
        this.galleryModel = galleryModel;
        this.workModel = workModel;
        this.aboutLeaderModel = aboutLeaderModel;
        this.newsModel = newsModel;
        this.eventModel = eventModel;
        this.manifestoModel = manifestoModel;
    }
    async getConfig(tenant) {
        const scope = {
            $or: [
                { tenantId: tenant._id },
                { tenantId: tenant._id?.toString() },
            ],
        };
        const [features, areaLevels, aboutLeader, banners, gallery, works, news, events, manifesto,] = await Promise.all([
            this.featureModel.find({ tenantId: tenant._id, isEnabled: true }).select('featureKey config'),
            this.areaLevelModel.find({ tenantId: tenant._id }).sort({ levelOrder: 1 }).select('levelOrder name isRequired'),
            this.aboutLeaderModel.findOne(scope).select('-__v').lean(),
            this.bannerModel.find({ ...scope, isActive: true }).sort({ sortOrder: 1, createdAt: -1 }).select('-__v').lean(),
            this.galleryModel.find({ ...scope, isPublished: true }).sort({ sortOrder: 1, createdAt: -1 }).select('-__v').lean(),
            this.workModel.find({ ...scope, isPublished: true }).sort({ createdAt: -1 }).limit(30).select('-__v').lean(),
            this.localNews.preview(tenant, 24),
            this.eventModel.find({ ...scope, isPublished: true, isActive: { $ne: false } }).sort({ startDate: -1 }).limit(24).select('-__v').lean(),
            this.manifestoModel.find({ ...scope, isPublished: true }).sort({ sortOrder: 1, createdAt: -1 }).limit(30).select('-__v').lean(),
        ]);
        const rawBranding = tenant.branding || {};
        const branding = { ...rawBranding };
        for (const key of ['logoUrl', 'logo', 'faviconUrl', 'pwaIconUrl', 'leaderPhotoUrl', 'loginBgUrl', 'splashScreenUrl']) {
            if (branding[key] && typeof branding[key] === 'string' && branding[key].startsWith('data:image/')) {
                branding[key] = '';
            }
        }
        const title = branding.title || branding.platformName || tenant.title || tenant.name;
        const logo = branding.logoUrl || branding.logo || null;
        const normalizedBranding = {
            ...branding,
            title: title || null,
            platformName: title || null,
            logo: logo,
            logoUrl: logo,
        };
        const safeSocial = (0, social_token_crypto_1.sanitizeSocialIntegration)(tenant.socialIntegration);
        const websiteConfig = (0, website_cms_defaults_1.buildWebsiteConfigForTenant)({
            tenant: tenant.toObject ? tenant.toObject() : tenant,
            branding: normalizedBranding,
            about: aboutLeader,
        });
        return {
            tenant: {
                id: tenant._id,
                slug: tenant.slug,
                name: tenant.name,
                title: tenant.title || title || tenant.name,
                status: tenant.status,
                customDomain: tenant.customDomain || null,
            },
            branding: normalizedBranding,
            websiteConfig,
            aboutLeader: aboutLeader || null,
            banners,
            gallery,
            works,
            news,
            events,
            manifesto,
            socialIntegration: {
                enabled: safeSocial.enabled,
                accessTokenConfigured: safeSocial.accessTokenConfigured,
                facebookConfigured: Boolean(safeSocial.facebookPageId),
                instagramConfigured: Boolean(safeSocial.instagramBusinessId),
            },
            registrationFields: tenant.settings?.registrationFields ?? [],
            enabledFeatures: features.map((f) => ({ key: f.featureKey, config: f.config })),
            areaLevels,
        };
    }
};
exports.PublicConfigService = PublicConfigService;
exports.PublicConfigService = PublicConfigService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(tenant_feature_schema_1.TenantFeature.name)),
    __param(2, (0, mongoose_1.InjectModel)(area_schema_1.AreaLevel.name)),
    __param(3, (0, mongoose_1.InjectModel)(banner_schema_1.Banner.name)),
    __param(4, (0, mongoose_1.InjectModel)(gallery_schema_1.GalleryItem.name)),
    __param(5, (0, mongoose_1.InjectModel)(work_schema_1.Work.name)),
    __param(6, (0, mongoose_1.InjectModel)(about_leader_schema_1.AboutLeader.name)),
    __param(7, (0, mongoose_1.InjectModel)(news_schema_1.News.name)),
    __param(8, (0, mongoose_1.InjectModel)(event_schema_1.Event.name)),
    __param(9, (0, mongoose_1.InjectModel)(manifesto_schema_1.Manifesto.name)),
    __metadata("design:paramtypes", [global_news_service_1.GlobalNewsService,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], PublicConfigService);
//# sourceMappingURL=public-config.service.js.map