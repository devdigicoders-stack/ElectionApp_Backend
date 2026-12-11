import { Controller, Get, Post, Patch, Delete, Param, Query, Body, UseGuards } from '@nestjs/common';
import { GlobalNewsService } from './global-news.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('api/news')
export class GlobalNewsController {
  constructor(private readonly globalNewsService: GlobalNewsService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.globalNewsService.findAll(query);
  }

  @Get('latest')
  findLatest(@Query() query: any) {
    return this.globalNewsService.findAll({ ...query, category: 'Latest News' });
  }

  @Get('breaking')
  findBreaking(@Query() query: any) {
    return this.globalNewsService.findAll({ ...query, isBreaking: true });
  }

  @Get('categories')
  getCategories() {
    return this.globalNewsService.getCategories();
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  getStats() {
    return this.globalNewsService.getStats();
  }

  @Get('category/:category')
  findByCategory(@Param('category') category: string, @Query() query: any) {
    return this.globalNewsService.findAll({ ...query, category });
  }

  @Get('country/:country')
  findByCountry(@Param('country') country: string, @Query() query: any) {
    return this.globalNewsService.findAll({ ...query, country });
  }

  @Get('state/:state')
  findByState(@Param('state') state: string, @Query() query: any) {
    return this.globalNewsService.findAll({ ...query, state });
  }

  @Get('district/:district')
  findByDistrict(@Param('district') district: string, @Query() query: any) {
    return this.globalNewsService.findAll({ ...query, district });
  }

  @Get('city/:city')
  findByCity(@Param('city') city: string, @Query() query: any) {
    return this.globalNewsService.findAll({ ...query, city });
  }

  @Get('search')
  search(@Query('q') q: string, @Query() query: any) {
    return this.globalNewsService.findAll({ ...query, q });
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.globalNewsService.findById(id);
  }

  @Post('sync')
  @UseGuards(JwtAuthGuard)
  sync() {
    return this.globalNewsService.syncAllSources();
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  async updateStatus(@Param('id') id: string, @Body() body: { status?: string; isHidden?: boolean; isBreaking?: boolean; isFeatured?: boolean }) {
    const isHidden = body.isHidden ?? (body.status === 'archived' || body.status === 'hidden');
    return { success: true, id, isHidden };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string) {
    return { success: true, id, deleted: true };
  }
}
