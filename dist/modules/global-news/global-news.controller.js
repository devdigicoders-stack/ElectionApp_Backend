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
exports.AdminLocalNewsController = exports.GlobalNewsController = void 0;
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const tenant_editor_guard_1 = require("../../common/guards/tenant-editor.guard");
const common_1 = require("@nestjs/common");
const global_news_service_1 = require("./global-news.service");
let GlobalNewsController = class GlobalNewsController {
    constructor(news) {
        this.news = news;
        this.includePaused = false;
    }
    list(req, query) {
        return this.news.findAll(req.tenant, query, false, this.includePaused);
    }
    categories() { return ['Local News']; }
    detail(req, id) {
        return this.news.findOne(req.tenant, id, this.includePaused);
    }
};
exports.GlobalNewsController = GlobalNewsController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Header)('Cache-Control', 'private, no-store'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('categories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "categories", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.Header)('Cache-Control', 'private, no-store'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], GlobalNewsController.prototype, "detail", null);
exports.GlobalNewsController = GlobalNewsController = __decorate([
    (0, common_1.Controller)('api/news'),
    __metadata("design:paramtypes", [global_news_service_1.GlobalNewsService])
], GlobalNewsController);
let AdminLocalNewsController = class AdminLocalNewsController extends GlobalNewsController {
    constructor(news) {
        super(news);
        this.includePaused = true;
    }
    pause(req, id, paused) {
        return this.news.setPaused(req.tenant, id, paused);
    }
};
exports.AdminLocalNewsController = AdminLocalNewsController;
__decorate([
    (0, common_1.Patch)(':id/pause'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)('paused', common_1.ParseBoolPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Boolean]),
    __metadata("design:returntype", void 0)
], AdminLocalNewsController.prototype, "pause", null);
exports.AdminLocalNewsController = AdminLocalNewsController = __decorate([
    (0, common_1.Controller)('admin/rss'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, tenant_editor_guard_1.TenantEditorGuard),
    __metadata("design:paramtypes", [global_news_service_1.GlobalNewsService])
], AdminLocalNewsController);
//# sourceMappingURL=global-news.controller.js.map