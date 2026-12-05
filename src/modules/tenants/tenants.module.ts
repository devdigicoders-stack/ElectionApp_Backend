import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TenantsService } from './tenants.service';
import { TenantsController } from './tenants.controller';
import { SuperAdminDomainsController } from './super-admin-domains.controller';
import { TenantDomainController } from './tenant-domain.controller';
import { TenantBrandingController } from './tenant-branding.controller';
import { SuperAdminWebsiteController } from './super-admin-website.controller';
import { CustomDomainsService } from './custom-domains.service';
import { Tenant, TenantSchema } from './tenant.schema';
import { TenantFeature, TenantFeatureSchema } from '../features/tenant-feature.schema';
import { AdminUser, AdminUserSchema } from '../admin-users/admin-user.schema';
import { Area, AreaSchema, AreaLevel, AreaLevelSchema } from '../areas/area.schema';
import { User, UserSchema } from '../users/user.schema';
import { Complaint, ComplaintSchema } from '../complaints/complaint.schema';
import { Volunteer, VolunteerSchema } from '../volunteers/volunteer.schema';
import { Event, EventSchema } from '../events/event.schema';
import { Poll, PollSchema } from '../polls/poll.schema';
import { Subscription, SubscriptionSchema } from '../subscriptions/subscription.schema';
import { Plan, PlanSchema } from '../plans/plan.schema';
import { Banner, BannerSchema } from '../banners/banner.schema';
import { GalleryItem, GalleryItemSchema } from '../gallery/gallery.schema';
import { Work, WorkSchema } from '../works/work.schema';
import { AboutLeader, AboutLeaderSchema } from '../about-leader/about-leader.schema';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { SocialMediaModule } from '../social-media/social-media.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Tenant.name, schema: TenantSchema },
      { name: TenantFeature.name, schema: TenantFeatureSchema },
      { name: AdminUser.name, schema: AdminUserSchema },
      { name: AreaLevel.name, schema: AreaLevelSchema },
      { name: Area.name, schema: AreaSchema },
      { name: User.name, schema: UserSchema },
      { name: Complaint.name, schema: ComplaintSchema },
      { name: Volunteer.name, schema: VolunteerSchema },
      { name: Event.name, schema: EventSchema },
      { name: Poll.name, schema: PollSchema },
      { name: Subscription.name, schema: SubscriptionSchema },
      { name: Plan.name, schema: PlanSchema },
      { name: Banner.name, schema: BannerSchema },
      { name: GalleryItem.name, schema: GalleryItemSchema },
      { name: Work.name, schema: WorkSchema },
      { name: AboutLeader.name, schema: AboutLeaderSchema },
    ]),
    AuditLogsModule,
    NotificationsModule,
    SocialMediaModule,
  ],
  controllers: [
    TenantsController,
    SuperAdminDomainsController,
    TenantDomainController,
    TenantBrandingController,
    SuperAdminWebsiteController,
  ],
  providers: [TenantsService, CustomDomainsService],
  exports: [TenantsService, CustomDomainsService, MongooseModule],
})
export class TenantsModule {}

