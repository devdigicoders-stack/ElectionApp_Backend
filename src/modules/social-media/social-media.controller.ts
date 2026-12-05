import { Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { SocialMediaService } from './social-media.service';
import { QuerySocialPostsDto } from './social-media.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';
import { UserRole } from '../../shared/types';
import { TenantRequest } from '../../common/middleware/tenant.middleware';

@Controller('api/social-media')
export class SocialMediaController {
  constructor(private readonly socialMediaService: SocialMediaService) {}

  @Get('posts')
  getPosts(@Req() req: TenantRequest, @Query() query: QuerySocialPostsDto) {
    return this.socialMediaService.getPosts(req.tenant, query);
  }

  @Get('status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.LEADER,
    UserRole.ADMIN,
    UserRole.CONTENT_MANAGER,
  )
  getStatus(@Req() req: TenantRequest) {
    return this.socialMediaService.getStatusForTenant(req.tenant);
  }

  @Post('sync')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.LEADER,
    UserRole.ADMIN,
    UserRole.CONTENT_MANAGER,
  )
  triggerSync(@Req() req: TenantRequest) {
    return this.socialMediaService.syncTenant(req.tenant, {
      trigger: 'manual',
      ignoreDisabled: true,
    });
  }
}
