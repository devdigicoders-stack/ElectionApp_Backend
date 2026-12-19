import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  SocialMediaPost,
  SocialMediaPostSchema,
} from './social-media-post.schema';
import {
  SocialSyncState,
  SocialSyncStateSchema,
} from './social-sync-state.schema';
import {
  SocialMediaConfig,
  SocialMediaConfigSchema,
} from './schemas/social-media-config.schema';
import {
  SocialMediaSyncLog,
  SocialMediaSyncLogSchema,
} from './schemas/social-media-sync-log.schema';
import {
  SocialMediaLiveSession,
  SocialMediaLiveSessionSchema,
} from './schemas/social-media-live-session.schema';
import {
  SocialMediaNotificationEvent,
  SocialMediaNotificationEventSchema,
} from './schemas/social-media-notification-event.schema';
import { NotificationsModule } from '../notifications/notifications.module';
import { Tenant, TenantSchema } from '../tenants/tenant.schema';
import { SocialMediaController } from './social-media.controller';
import {
  TenantSocialMediaController,
  SuperAdminSocialMediaController,
} from './social-media-admin.controller';
import { MetaWebhooksController } from './meta-webhooks.controller';
import { SocialMediaService } from './social-media.service';

@Module({
  imports: [
    NotificationsModule,
    MongooseModule.forFeature([
      { name: SocialMediaPost.name, schema: SocialMediaPostSchema },
      { name: SocialSyncState.name, schema: SocialSyncStateSchema },
      { name: SocialMediaConfig.name, schema: SocialMediaConfigSchema },
      { name: SocialMediaSyncLog.name, schema: SocialMediaSyncLogSchema },
      { name: SocialMediaLiveSession.name, schema: SocialMediaLiveSessionSchema },
      { name: SocialMediaNotificationEvent.name, schema: SocialMediaNotificationEventSchema },
      { name: Tenant.name, schema: TenantSchema },
    ]),
  ],
  controllers: [
    SocialMediaController,
    TenantSocialMediaController,
    SuperAdminSocialMediaController,
    MetaWebhooksController,
  ],
  providers: [SocialMediaService],
  exports: [SocialMediaService],
})
export class SocialMediaModule {}
