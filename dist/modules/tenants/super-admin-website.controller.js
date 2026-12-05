"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperAdminWebsiteController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const fs_1 = require("fs");
const tenants_service_1 = require("./tenants.service");
const tenant_dto_1 = require("./tenant.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const types_1 = require("../../shared/types");
function makeDiskStorage(subfolder) {
    return (0, multer_1.diskStorage)({
        destination: (req, _file, cb) => {
            const tenantId = req.params?.id || 'general';
            const dir = (0, path_1.join)(process.cwd(), 'uploads', `tenant-${tenantId}`, subfolder);
            if (!(0, fs_1.existsSync)(dir))
                (0, fs_1.mkdirSync)(dir, { recursive: true });
            cb(null, dir);
        },
        filename: (_req, file, cb) => {
            const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
            cb(null, `${unique}${(0, path_1.extname)(file.originalname)}`);
        },
    });
}
let SuperAdminWebsiteController = class SuperAdminWebsiteController {
    constructor(tenantsService) {
        this.tenantsService = tenantsService;
    }
    getWebsiteSnapshot(id) {
        return this.tenantsService.getWebsiteSnapshot(id);
    }
    updateWebsiteConfig(id, dto) {
        return this.tenantsService.updateWebsiteCms(id, dto);
    }
    seedDefaults(id) {
        return this.tenantsService.seedWebsiteDefaultsForAdmin(id);
    }
    uploadWebsiteFiles(id, files) {
        if (!files || files.length === 0) {
            throw new common_1.BadRequestException('Please attach at least one valid file.');
        }
        const urls = files.map((f) => `/uploads/tenant-${id}/website/${f.filename}`);
        return { urls };
    }
    getBanners(id) {
        return this.tenantsService.getWebsiteBanners(id);
    }
    createBanner(id, body, files) {
        const payload = { ...(body || {}) };
        if (files?.image?.[0]) {
            payload.imageUrl = `/uploads/tenant-${id}/banners/${files.image[0].filename}`;
        }
        if (files?.mobileImage?.[0]) {
            payload.mobileImageUrl = `/uploads/tenant-${id}/banners/${files.mobileImage[0].filename}`;
        }
        return this.tenantsService.createWebsiteBanner(id, payload);
    }
    updateBanner(id, bannerId, body) {
        return this.tenantsService.updateWebsiteBanner(id, bannerId, body);
    }
    deleteBanner(id, bannerId) {
        return this.tenantsService.deleteWebsiteBanner(id, bannerId);
    }
    upsertAbout(id, body) {
        return this.tenantsService.upsertWebsiteAbout(id, body);
    }
    getGallery(id) {
        return this.tenantsService.getWebsiteGallery(id);
    }
    createGalleryItem(id, body, files) {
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
    updateGalleryItem(id, itemId, body) {
        return this.tenantsService.updateWebsiteGallery(id, itemId, body);
    }
    deleteGalleryItem(id, itemId) {
        return this.tenantsService.deleteWebsiteGallery(id, itemId);
    }
    getWorks(id) {
        return this.tenantsService.getWebsiteWorks(id);
    }
    createWork(id, body, files) {
        const payload = { ...(body || {}) };
        if (files?.image?.length) {
            payload.images = files.image.map((f) => `/uploads/tenant-${id}/works/${f.filename}`);
        }
        return this.tenantsService.createWebsiteWork(id, payload);
    }
    updateWork(id, workId, body) {
        return this.tenantsService.updateWebsiteWork(id, workId, body);
    }
    deleteWork(id, workId) {
        return this.tenantsService.deleteWebsiteWork(id, workId);
    }
};
exports.SuperAdminWebsiteController = SuperAdminWebsiteController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "getWebsiteSnapshot", null);
__decorate([
    (0, common_1.Put)('config'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, tenant_dto_1.UpdateWebsiteCmsDto]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "updateWebsiteConfig", null);
__decorate([
    (0, common_1.Post)('seed-defaults'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "seedDefaults", null);
__decorate([
    (0, common_1.Post)('upload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, {
        storage: makeDiskStorage('website'),
        limits: { fileSize: 50 * 1024 * 1024 },
        fileFilter: (_req, file, cb) => {
            const allowed = /jpeg|jpg|png|gif|webp|mp4|webm|mov|m4v|mkv|svg|ico/i;
            cb(null, allowed.test((0, path_1.extname)(file.originalname).toLowerCase()));
        },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "uploadWebsiteFiles", null);
__decorate([
    (0, common_1.Get)('banners'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "getBanners", null);
__decorate([
    (0, common_1.Post)('banners'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([
        { name: 'image', maxCount: 1 },
        { name: 'mobileImage', maxCount: 1 },
    ], {
        storage: makeDiskStorage('banners'),
        limits: { fileSize: 15 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "createBanner", null);
__decorate([
    (0, common_1.Patch)('banners/:bannerId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('bannerId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "updateBanner", null);
__decorate([
    (0, common_1.Delete)('banners/:bannerId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('bannerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "deleteBanner", null);
__decorate([
    (0, common_1.Put)('about'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "upsertAbout", null);
__decorate([
    (0, common_1.Get)('gallery'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "getGallery", null);
__decorate([
    (0, common_1.Post)('gallery'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([
        { name: 'file', maxCount: 1 },
        { name: 'image', maxCount: 1 },
        { name: 'thumbnail', maxCount: 1 },
    ], {
        storage: makeDiskStorage('gallery'),
        limits: { fileSize: 50 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "createGalleryItem", null);
__decorate([
    (0, common_1.Patch)('gallery/:itemId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('itemId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "updateGalleryItem", null);
__decorate([
    (0, common_1.Delete)('gallery/:itemId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('itemId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "deleteGalleryItem", null);
__decorate([
    (0, common_1.Get)('works'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "getWorks", null);
__decorate([
    (0, common_1.Post)('works'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([{ name: 'image', maxCount: 3 }], {
        storage: makeDiskStorage('works'),
        limits: { fileSize: 15 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "createWork", null);
__decorate([
    (0, common_1.Patch)('works/:workId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('workId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "updateWork", null);
__decorate([
    (0, common_1.Delete)('works/:workId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('workId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SuperAdminWebsiteController.prototype, "deleteWork", null);
exports.SuperAdminWebsiteController = SuperAdminWebsiteController = __decorate([
    (0, common_1.Controller)('super-admin/tenants/:id/website'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)(types_1.UserRole.SUPER_ADMIN),
    __metadata("design:paramtypes", [tenants_service_1.TenantsService])
], SuperAdminWebsiteController);
//# sourceMappingURL=super-admin-website.controller.js.map