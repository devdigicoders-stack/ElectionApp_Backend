import {
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  Param,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { pipeline } from 'node:stream/promises';
import { SocialMediaService } from './social-media.service';
import { QuerySocialPostsDto } from './social-media.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';
import { UserRole } from '../../shared/types';
import { TenantRequest } from '../../common/middleware/tenant.middleware';

@Controller('api/social-media')
export class SocialMediaController {
  constructor(private readonly socialMediaService: SocialMediaService) {}

  @Get('live')
  live(@Req() req: TenantRequest) {
    return this.socialMediaService.getLiveBroadcast(req.tenant);
  }

  @Get('posts')
  getPosts(@Req() req: TenantRequest, @Query() query: QuerySocialPostsDto) {
    return this.socialMediaService.getPosts(req.tenant, query);
  }

  @Get('media/:postId')
  async getMedia(
    @Req() req: TenantRequest,
    @Param('postId') postId: string,
    @Res() res: Response,
    @Query('slot') slot: 'media' | 'thumbnail' = 'media',
    @Query('carouselIndex') carouselIndex?: string,
  ) {
    const media = await this.socialMediaService.getMediaStream(
      req.tenant,
      postId,
      slot,
      carouselIndex,
      req.headers.range,
    );

    res.status(media.status);
    res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
    res.setHeader('Accept-Ranges', media.acceptRanges || 'bytes');
    if (media.contentType) res.setHeader('Content-Type', media.contentType);
    if (media.contentLength) res.setHeader('Content-Length', media.contentLength);
    if (media.contentRange) res.setHeader('Content-Range', media.contentRange);
    await pipeline(media.stream, res);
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
