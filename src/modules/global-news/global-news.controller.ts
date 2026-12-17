import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { TenantEditorGuard } from '../../common/guards/tenant-editor.guard';
import { Body, ParseBoolPipe, Patch, UseGuards, Controller, Get, Param, Query, Req, Header } from '@nestjs/common';
import { GlobalNewsService } from './global-news.service';

@Controller('api/news')
export class GlobalNewsController {
  protected readonly includePaused: boolean = false;
  constructor(protected readonly news: GlobalNewsService) {}

  @Get()
  @Header('Cache-Control', 'private, no-store')
  list(@Req() req: any, @Query() query: any) {
    return this.news.findAll(req.tenant, query, false, this.includePaused);
  }

  @Get('categories')
  categories() { return ['Local News']; }

  @Get(':id')
  @Header('Cache-Control', 'private, no-store')
  detail(@Req() req: any, @Param('id') id: string) {
    return this.news.findOne(req.tenant, id, this.includePaused);
  }
}

@Controller('admin/rss')
@UseGuards(JwtAuthGuard, TenantEditorGuard)
export class AdminLocalNewsController extends GlobalNewsController {
  protected override readonly includePaused = true;
  constructor(news: GlobalNewsService) { super(news); }

  @Patch(':id/pause')
  pause(@Req() req: any, @Param('id') id: string, @Body('paused', ParseBoolPipe) paused: boolean) {
    return this.news.setPaused(req.tenant, id, paused);
  }
}
