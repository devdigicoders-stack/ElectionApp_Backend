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
import { Tenant, TenantSchema } from '../tenants/tenant.schema';
import { SocialMediaController } from './social-media.controller';
import { SocialMediaService } from './social-media.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SocialMediaPost.name, schema: SocialMediaPostSchema },
      { name: SocialSyncState.name, schema: SocialSyncStateSchema },
      { name: Tenant.name, schema: TenantSchema },
    ]),
  ],
  controllers: [SocialMediaController],
  providers: [SocialMediaService],
  exports: [SocialMediaService],
})
export class SocialMediaModule {}
