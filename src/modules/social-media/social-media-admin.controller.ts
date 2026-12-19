import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';
import { UserRole } from '../../shared/types';
import { TenantRequest } from '../../common/middleware/tenant.middleware';
import { SocialMediaService } from './social-media.service';

@Controller('api/admin/social-media')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
export class TenantSocialMediaController {
  constructor(private readonly socialMediaService: SocialMediaService) {}

  @Get('dashboard')
  getDashboard(@Req() req: TenantRequest) {
    return this.socialMediaService.getAdminDashboard(String(req.tenant._id));
  }

  @Get('config')
  getConfig(@Req() req: TenantRequest) {
    return this.socialMediaService.getSanitizedConfig(String(req.tenant._id));
  }

  @Put('config')
  updateConfig(
    @Req() req: TenantRequest & { user?: { sub?: string } },
    @Body() body: any,
  ) {
    return this.socialMediaService.upsertTenantConfig(String(req.tenant._id), body, req.user?.sub);
  }

  @Post('connect')
  connect(
    @Req() req: TenantRequest & { user?: { sub?: string } },
    @Body() body: any,
  ) {
    return this.socialMediaService.connectTenantAccounts(String(req.tenant._id), body, req.user?.sub);
  }

  @Post('disconnect')
  disconnect(@Req() req: TenantRequest, @Body() body: { platform?: 'facebook' | 'instagram' | 'all' }) {
    return this.socialMediaService.disconnectTenantAccounts(String(req.tenant._id), body?.platform || 'all');
  }

  @Post('test-connection')
  testConnection(@Req() req: TenantRequest) {
    return this.socialMediaService.testTenantConnection(String(req.tenant._id));
  }

  @Post('verify-token')
  verifyToken(@Req() req: TenantRequest) {
    return this.socialMediaService.verifyTenantToken(String(req.tenant._id));
  }

  @Post('update-token')
  updateToken(
    @Req() req: TenantRequest & { user?: { sub?: string } },
    @Body() body: { facebookAccessToken: string },
  ) {
    return this.socialMediaService.updateTenantToken(
      String(req.tenant._id),
      body.facebookAccessToken,
      req.user?.sub,
    );
  }

  @Post('sync')
  syncNow(@Req() req: TenantRequest, @Body() body: { platform?: 'facebook' | 'instagram' | 'all' }) {
    return this.socialMediaService.triggerTenantSync(String(req.tenant._id), body?.platform || 'all');
  }

  @Get('sync-logs')
  getSyncLogs(@Req() req: TenantRequest, @Query('limit') limit?: string) {
    return this.socialMediaService.getSyncLogs(String(req.tenant._id), Number(limit) || 30);
  }

  @Get('posts')
  getPosts(@Req() req: TenantRequest, @Query() query: any) {
    return this.socialMediaService.getAdminPosts(String(req.tenant._id), query);
  }

  @Patch('posts/:id/status')
  setPostStatus(
    @Req() req: TenantRequest,
    @Param('id') id: string,
    @Body() body: { isPublished: boolean },
  ) {
    return this.socialMediaService.setPostPublishStatus(String(req.tenant._id), id, Boolean(body.isPublished));
  }

  @Patch('posts/:id/pin')
  setPostPin(
    @Req() req: TenantRequest,
    @Param('id') id: string,
    @Body() body: { isPinned: boolean },
  ) {
    return this.socialMediaService.setPostPinStatus(String(req.tenant._id), id, Boolean(body.isPinned));
  }

  @Post('posts/:id/notify')
  notifyPost(@Req() req: TenantRequest, @Param('id') id: string) {
    return this.socialMediaService.sendPostNotificationManually(String(req.tenant._id), id);
  }

  @Get('live')
  getLiveSessions(@Req() req: TenantRequest) {
    return this.socialMediaService.getLiveSessions(String(req.tenant._id));
  }

  @Post('live/manual')
  startManualLive(@Req() req: TenantRequest, @Body() body: any) {
    return this.socialMediaService.startManualInstagramLive(String(req.tenant._id), body);
  }

  @Patch('live/:id/end')
  endLive(@Req() req: TenantRequest, @Param('id') id: string) {
    return this.socialMediaService.endLiveSession(String(req.tenant._id), id);
  }
}

@Controller('api/super-admin/social-media')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
export class SuperAdminSocialMediaController {
  constructor(private readonly socialMediaService: SocialMediaService) {}

  @Get('overview')
  getOverview() {
    return this.socialMediaService.getSuperAdminOverview();
  }

  @Get('configs')
  listConfigs() {
    return this.socialMediaService.listAllTenantConfigs();
  }

  @Get('tenants/:tenantId/config')
  getTenantConfig(@Param('tenantId') tenantId: string) {
    return this.socialMediaService.getSanitizedConfig(tenantId);
  }

  @Post('tenants/:tenantId/connect')
  connectTenant(
    @Param('tenantId') tenantId: string,
    @Req() req: { user?: { sub?: string } },
    @Body() body: any,
  ) {
    return this.socialMediaService.connectTenantAccounts(tenantId, body, req.user?.sub);
  }

  @Post('tenants/:tenantId/verify-token')
  verifyTenantToken(@Param('tenantId') tenantId: string) {
    return this.socialMediaService.verifyTenantToken(tenantId);
  }

  @Post('tenants/:tenantId/sync')
  syncTenant(
    @Param('tenantId') tenantId: string,
    @Body() body: { platform?: 'facebook' | 'instagram' | 'all' },
  ) {
    return this.socialMediaService.triggerTenantSync(tenantId, body?.platform || 'all');
  }

  @Post('tenants/:tenantId/disconnect')
  disconnectTenant(
    @Param('tenantId') tenantId: string,
    @Body() body: { platform?: 'facebook' | 'instagram' | 'all' },
  ) {
    return this.socialMediaService.disconnectTenantAccounts(tenantId, body?.platform || 'all');
  }

  @Get('posts')
  getGlobalPosts(@Query() query: any) {
    return this.socialMediaService.getGlobalPostsForSuperAdmin(query);
  }

  @Get('sync-logs')
  getGlobalSyncLogs(@Query('tenantId') tenantId?: string, @Query('limit') limit?: string) {
    return this.socialMediaService.getSyncLogs(tenantId || null, Number(limit) || 50);
  }
}
