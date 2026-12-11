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
exports.GlobalNewsController = void 0;
const common_1 = require("@nestjs/common");
const global_news_service_1 = require("./global-news.service");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
let GlobalNewsController = class GlobalNewsController {
    constructor(globalNewsService) {
        this.globalNewsService = globalNewsService;
    }
    findAll(query) {
        return this.globalNewsService.findAll(query);
    }
    findLatest(query) {
        return this.globalNewsService.findAll({ ...query, category: 'Latest News' });
    }
    findBreaking(query) {
        return this.globalNewsService.findAll({ ...query, isBreaking: true });
    }
    getCategories() {
        return this.globalNewsService.getCategories();
    }
    getStats() {
        return this.globalNewsService.getStats();
    }
    findByCategory(category, query) {
        return this.globalNewsService.findAll({ ...query, category });
    }
    findByCountry(country, query) {
        return this.globalNewsService.findAll({ ...query, country });
    }
    findByState(state, query) {
        return this.globalNewsService.findAll({ ...query, state });
    }
    findByDistrict(district, query) {
        return this.globalNewsService.findAll({ ...query, district });
    }
    findByCity(city, query) {
        return this.globalNewsService.findAll({ ...query, city });
    }
    search(q, query) {
        return this.globalNewsService.findAll({ ...query, q });
    }
    findById(id) {
        return this.globalNewsService.findById(id);
    }
    sync() {
        return this.globalNewsService.syncAllSources();
    }
    async updateStatus(id, body) {
        const isHidden = body.isHidden ?? (body.status === 'archived' || body.status === 'hidden');
        return { success: true, id, isHidden };
    }
    async remove(id) {
        return { success: true, id, deleted: true };
    }
};
exports.GlobalNewsController = GlobalNewsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('latest'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findLatest", null);
__decorate([
    (0, common_1.Get)('breaking'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findBreaking", null);
__decorate([
    (0, common_1.Get)('categories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "getCategories", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('category/:category'),
    __param(0, (0, common_1.Param)('category')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findByCategory", null);
__decorate([
    (0, common_1.Get)('country/:country'),
    __param(0, (0, common_1.Param)('country')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findByCountry", null);
__decorate([
    (0, common_1.Get)('state/:state'),
    __param(0, (0, common_1.Param)('state')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findByState", null);
__decorate([
    (0, common_1.Get)('district/:district'),
    __param(0, (0, common_1.Param)('district')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findByDistrict", null);
__decorate([
    (0, common_1.Get)('city/:city'),
    __param(0, (0, common_1.Param)('city')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findByCity", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)('sync'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "sync", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], GlobalNewsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GlobalNewsController.prototype, "remove", null);
exports.GlobalNewsController = GlobalNewsController = __decorate([
    (0, common_1.Controller)('api/news'),
    __metadata("design:paramtypes", [global_news_service_1.GlobalNewsService])
], GlobalNewsController);
//# sourceMappingURL=global-news.controller.js.map