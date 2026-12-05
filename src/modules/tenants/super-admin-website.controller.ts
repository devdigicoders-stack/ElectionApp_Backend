import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { TenantsService } from './tenants.service';
import { UpdateWebsiteCmsDto } from './tenant.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles, RolesGuard } from '../../common/guards/roles.guard';
import { UserRole } from '../../shared/types';

function makeDiskStorage(subfolder: string) {
  return diskStorage({
    destination: (req: any, _file, cb) => {
      const tenantId = req.params?.id || 'general';
      const dir = join(process.cwd(), 'uploads', `tenant-${tenantId}`, subfolder);
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (_req, file, cb) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
      cb(null, `${unique}${extname(file.originalname)}`);
    },
  });
}

@Controller('super-admin/tenants/:id/website')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
export class SuperAdminWebsiteController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Get()
  getWebsiteSnapshot(@Param('id') id: string) {
    return this.tenantsService.getWebsiteSnapshot(id);
  }

  @Put('config')
  updateWebsiteConfig(
    @Param('id') id: string,
    @Body() dto: UpdateWebsiteCmsDto,
  ) {
    return this.tenantsService.updateWebsiteCms(id, dto);
  }

  @Post('seed-defaults')
  seedDefaults(@Param('id') id: string) {
    return this.tenantsService.seedWebsiteDefaultsForAdmin(id);
  }

  @Post('upload')
  @UseInterceptors(
    FilesInterceptor('files', 10, {
      storage: makeDiskStorage('website'),
      limits: { fileSize: 50 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|webp|mp4|webm|mov|m4v|mkv|svg|ico/i;
        cb(null, allowed.test(extname(file.originalname).toLowerCase()));
      },
    }),
  )
  uploadWebsiteFiles(
    @Param('id') id: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('Please attach at least one valid file.');
    }
    const urls = files.map((f) => `/uploads/tenant-${id}/website/${f.filename}`);
    return { urls };
  }

  @Get('banners')
  getBanners(@Param('id') id: string) {
    return this.tenantsService.getWebsiteBanners(id);
  }

  @Post('banners')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'image', maxCount: 1 },
        { name: 'mobileImage', maxCount: 1 },
      ],
      {
        storage: makeDiskStorage('banners'),
        limits: { fileSize: 15 * 1024 * 1024 },
      },
    ),
  )
  createBanner(
    @Param('id') id: string,
    @Body() body: any,
    @UploadedFiles()
    files?: {
      image?: Express.Multer.File[];
      mobileImage?: Express.Multer.File[];
    },
  ) {
    const payload = { ...(body || {}) };
    if (files?.image?.[0]) {
      payload.imageUrl = `/uploads/tenant-${id}/banners/${files.image[0].filename}`;
    }
    if (files?.mobileImage?.[0]) {
      payload.mobileImageUrl = `/uploads/tenant-${id}/banners/${files.mobileImage[0].filename}`;
    }
    return this.tenantsService.createWebsiteBanner(id, payload);
  }

  @Patch('banners/:bannerId')
  updateBanner(
    @Param('id') id: string,
    @Param('bannerId') bannerId: string,
    @Body() body: any,
  ) {
    return this.tenantsService.updateWebsiteBanner(id, bannerId, body);
  }

  @Delete('banners/:bannerId')
  deleteBanner(
    @Param('id') id: string,
    @Param('bannerId') bannerId: string,
  ) {
    return this.tenantsService.deleteWebsiteBanner(id, bannerId);
  }

  @Put('about')
  upsertAbout(@Param('id') id: string, @Body() body: any) {
    return this.tenantsService.upsertWebsiteAbout(id, body);
  }

  @Get('gallery')
  getGallery(@Param('id') id: string) {
    return this.tenantsService.getWebsiteGallery(id);
  }

  @Post('gallery')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'file', maxCount: 1 },
        { name: 'image', maxCount: 1 },
        { name: 'thumbnail', maxCount: 1 },
      ],
      {
        storage: makeDiskStorage('gallery'),
        limits: { fileSize: 50 * 1024 * 1024 },
      },
    ),
  )
  createGalleryItem(
    @Param('id') id: string,
    @Body() body: any,
    @UploadedFiles()
    files?: {
      file?: Express.Multer.File[];
      image?: Express.Multer.File[];
      thumbnail?: Express.Multer.File[];
    },
  ) {
    const payload = { ...(body || {}) };
    const mediaFile = files?.file?.[0] || files?.image?.[0];
    if (mediaFile) {
      payload.url = `/uploads/tenant-${id}/gallery/${mediaFile.filename}`;
    }
    if (files?.thumbnail?.[0]) {
      payload.thumbnailUrl = `/uploads/tenant-${id}/gallery/${files.thumbnail[0].filename}`;
    }
    return this.tenantsService.createWebsiteGallery(id, payload);
  }

  @Patch('gallery/:itemId')
  updateGalleryItem(
    @Param('id') id: string,
    @Param('itemId') itemId: string,
    @Body() body: any,
  ) {
    return this.tenantsService.updateWebsiteGallery(id, itemId, body);
  }

  @Delete('gallery/:itemId')
  deleteGalleryItem(
    @Param('id') id: string,
    @Param('itemId') itemId: string,
  ) {
    return this.tenantsService.deleteWebsiteGallery(id, itemId);
  }

  @Get('works')
  getWorks(@Param('id') id: string) {
    return this.tenantsService.getWebsiteWorks(id);
  }

  @Post('works')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'image', maxCount: 3 }], {
      storage: makeDiskStorage('works'),
      limits: { fileSize: 15 * 1024 * 1024 },
    }),
  )
  createWork(
    @Param('id') id: string,
    @Body() body: any,
    @UploadedFiles() files?: { image?: Express.Multer.File[] },
  ) {
    const payload = { ...(body || {}) };
    if (files?.image?.length) {
      payload.images = files.image.map(
        (f) => `/uploads/tenant-${id}/works/${f.filename}`,
      );
    }
    return this.tenantsService.createWebsiteWork(id, payload);
  }

  @Patch('works/:workId')
  updateWork(
    @Param('id') id: string,
    @Param('workId') workId: string,
    @Body() body: any,
  ) {
    return this.tenantsService.updateWebsiteWork(id, workId, body);
  }

  @Delete('works/:workId')
  deleteWork(@Param('id') id: string, @Param('workId') workId: string) {
    return this.tenantsService.deleteWebsiteWork(id, workId);
  }
}
