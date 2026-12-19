import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { VotersService } from './voters.service';
import { BulkUploadVotersDto, LogVoterWorkDto } from './voters.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';
import { UserRole } from '../../shared/types';
import { TenantRequest } from '../../common/middleware/tenant.middleware';

@Controller('super-admin/voters')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
export class SuperAdminVotersController {
  constructor(private readonly votersService: VotersService) {}

  @Post('upload/:tenantId')
  bulkUpload(@Param('tenantId') tenantId: string, @Body() dto: BulkUploadVotersDto) {
    return this.votersService.bulkUploadForTenant(tenantId, dto);
  }

  @Get('tenant/:tenantId')
  listForTenant(
    @Param('tenantId') tenantId: string,
    @Query('search') search?: string,
    @Query('constituency') constituency?: string,
    @Query('boothNumber') boothNumber?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.votersService.listForTenant(tenantId, { admin: true,
      search,
      constituency,
      boothNumber,
      page,
      limit,
    });
  }

  @Delete('tenant/:tenantId/constituency')
  deleteConstituency(
    @Param('tenantId') tenantId: string,
    @Query('constituency') constituency: string,
  ) {
    return this.votersService.deleteConstituencyForTenant(tenantId, constituency);
  }
}

@Controller('admin/voters')
@UseGuards(JwtAuthGuard)
export class AdminVotersController {
  constructor(private readonly votersService: VotersService) {}

  @Get()
  listVoters(
    @Req() req: TenantRequest,
    @Query('search') search?: string,
    @Query('constituency') constituency?: string,
    @Query('boothNumber') boothNumber?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.votersService.listForTenant(req.tenant._id, { admin: true,
      search,
      constituency,
      boothNumber,
      page,
      limit,
    });
  }

  @Get('epic/:epicNumber')
  lookupByEpic(@Req() req: TenantRequest, @Param('epicNumber') epicNumber: string) {
    return this.votersService.lookupByEpic(req.tenant._id, epicNumber);
  }

  @Post(':id/work')
  logWork(
    @Req() req: TenantRequest & { user?: { name?: string; email?: string } },
    @Param('id') id: string,
    @Body() dto: LogVoterWorkDto,
  ) {
    const staffName = req.user?.name || req.user?.email || 'Office Staff';
    return this.votersService.logWork(req.tenant._id, id, dto, staffName);
  }

  @Post('send-sms')
  sendBulkSms(
    @Req() req: TenantRequest,
    @Body() body: { voterIds?: string[]; sendToAll?: boolean; message: string; dltTeId?: string },
  ) {
    return this.votersService.sendBulkSmsForTenant(String(req.tenant._id), body);
  }
}

@Controller('voters')
export class CitizenVotersController {
  @Get('suggestions')
  suggestions(@Req() req: TenantRequest, @Query('prefix') prefix: string) {
    return this.votersService.suggest(req.tenant._id, prefix);
  }

  constructor(private readonly votersService: VotersService) {}

  @Get()
  listVoters(
    @Req() req: TenantRequest,
    @Query('search') search?: string,
    @Query('constituency') constituency?: string,
    @Query('boothNumber') boothNumber?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.votersService.listForTenant(req.tenant._id, {
      search,
      constituency,
      boothNumber,
      page,
      limit,
    });
  }

  @Get('epic/:epicNumber')
  lookupByEpic(@Req() req: TenantRequest, @Param('epicNumber') epicNumber: string) {
    return this.votersService.lookupByEpic(req.tenant._id, epicNumber);
  }
}
