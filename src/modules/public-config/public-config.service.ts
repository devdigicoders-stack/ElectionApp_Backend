import { GlobalNewsService } from '../global-news/global-news.service';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TenantDocument } from '../tenants/tenant.schema';
import { TenantFeature, TenantFeatureDocument } from '../features/tenant-feature.schema';
import { AreaLevel, AreaLevelDocument } from '../areas/area.schema';
import { Banner, BannerDocument } from '../banners/banner.schema';
import { GalleryItem, GalleryItemDocument } from '../gallery/gallery.schema';
import { Work, WorkDocument } from '../works/work.schema';
import { AboutLeader, AboutLeaderDocument } from '../about-leader/about-leader.schema';
import { News, NewsDocument } from '../news/news.schema';
import { Event, EventDocument } from '../events/event.schema';
import { Manifesto, ManifestoDocument } from '../manifesto/manifesto.schema';
import { NewsStatus } from '../../shared/types';
import { buildWebsiteConfigForTenant } from '../tenants/website-cms.defaults';

import { sanitizeSocialIntegration } from '../social-media/social-token.crypto';

@Injectable()
export class PublicConfigService {
  constructor(
    private readonly localNews: GlobalNewsService,
    @InjectModel(TenantFeature.name) private featureModel: Model<TenantFeatureDocument>,
    @InjectModel(AreaLevel.name) private areaLevelModel: Model<AreaLevelDocument>,
    @InjectModel(Banner.name) private bannerModel: Model<BannerDocument>,
    @InjectModel(GalleryItem.name) private galleryModel: Model<GalleryItemDocument>,
    @InjectModel(Work.name) private workModel: Model<WorkDocument>,
    @InjectModel(AboutLeader.name) private aboutLeaderModel: Model<AboutLeaderDocument>,
    @InjectModel(News.name) private newsModel: Model<NewsDocument>,
    @InjectModel(Event.name) private eventModel: Model<EventDocument>,
    @InjectModel(Manifesto.name) private manifestoModel: Model<ManifestoDocument>,
  ) {}

  async getConfig(tenant: TenantDocument) {
    const scope = {
      $or: [
        { tenantId: tenant._id },
        { tenantId: tenant._id?.toString() as any },
      ],
    };

    const [
      features,
      areaLevels,
      aboutLeader,
      banners,
      gallery,
      works,
      news,
      events,
      manifesto,
    ] = await Promise.all([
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
    const branding: Record<string, any> = { ...rawBranding };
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

    const safeSocial = sanitizeSocialIntegration(tenant.socialIntegration);

    const websiteConfig = buildWebsiteConfigForTenant({
      tenant: tenant.toObject ? tenant.toObject() : (tenant as any),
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
      // registration form config from tenant settings
      registrationFields: tenant.settings?.registrationFields ?? [],
      // which features are ON for this tenant
      enabledFeatures: features.map((f) => ({ key: f.featureKey, config: f.config })),
      // area hierarchy levels for this tenant
      areaLevels,
    };
  }
}
