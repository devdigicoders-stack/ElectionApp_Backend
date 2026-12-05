import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PublicConfigService } from './public-config.service';
import { PublicConfigController } from './public-config.controller';
import { TenantFeature, TenantFeatureSchema } from '../features/tenant-feature.schema';
import { AreaLevel, AreaLevelSchema } from '../areas/area.schema';
import { Banner, BannerSchema } from '../banners/banner.schema';
import { GalleryItem, GalleryItemSchema } from '../gallery/gallery.schema';
import { Work, WorkSchema } from '../works/work.schema';
import { AboutLeader, AboutLeaderSchema } from '../about-leader/about-leader.schema';
import { News, NewsSchema } from '../news/news.schema';
import { Event, EventSchema } from '../events/event.schema';
import { Manifesto, ManifestoSchema } from '../manifesto/manifesto.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TenantFeature.name, schema: TenantFeatureSchema },
      { name: AreaLevel.name, schema: AreaLevelSchema },
      { name: Banner.name, schema: BannerSchema },
      { name: GalleryItem.name, schema: GalleryItemSchema },
      { name: Work.name, schema: WorkSchema },
      { name: AboutLeader.name, schema: AboutLeaderSchema },
      { name: News.name, schema: NewsSchema },
      { name: Event.name, schema: EventSchema },
      { name: Manifesto.name, schema: ManifestoSchema },
    ]),
  ],
  controllers: [PublicConfigController],
  providers: [PublicConfigService],
})
export class PublicConfigModule {}
