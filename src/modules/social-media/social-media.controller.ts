import { Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { SocialMediaService } from './social-media.service';
import { QuerySocialPostsDto } from './social-media.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';
import { UserRole } from '../../shared/types';

@Controller('api/social-media')
export class SocialMediaController {
  constructor(private readonly socialMediaService: SocialMediaService) {}

  @Get('posts')
  getPosts(@Query() query: QuerySocialPostsDto) {
    return this.socialMediaService.getPosts(query);
  }

  @Get('status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.LEADER,
    UserRole.ADMIN,
    UserRole.CONTENT_MANAGER,
  )
  getStatus() {
    return this.socialMediaService.getStatus();
  }

  @Post('sync')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.LEADER,
    UserRole.ADMIN,
    UserRole.CONTENT_MANAGER,
  )
  triggerSync() {
    return this.socialMediaService.syncAll({ trigger: 'manual' });
  }
}
