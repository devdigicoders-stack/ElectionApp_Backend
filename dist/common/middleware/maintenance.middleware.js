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
exports.MaintenanceMiddleware = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const system_settings_schema_1 = require("../../modules/system-settings/system-settings.schema");
let MaintenanceMiddleware = class MaintenanceMiddleware {
    constructor(systemSettingsModel) {
        this.systemSettingsModel = systemSettingsModel;
        this.cache = null;
        this.CACHE_TTL_MS = 30_000;
        this.BYPASS_PREFIXES = [
            '/super-admin',
            '/auth/super-admin',
            '/health',
            '/uploads',
            '/payments/webhook',
        ];
    }
    isBypassed(path) {
        const normalised = path.toLowerCase();
        return this.BYPASS_PREFIXES.some((prefix) => normalised.startsWith(prefix));
    }
    async getMaintenanceStatus() {
        const now = Date.now();
        if (this.cache && now - this.cache.fetchedAt < this.CACHE_TTL_MS) {
            return {
                maintenanceMode: this.cache.maintenanceMode,
                maintenanceMessage: this.cache.maintenanceMessage,
            };
        }
        try {
            const doc = await this.systemSettingsModel
                .findOne({ key: 'platform_singleton' })
                .select('general')
                .lean();
            const maintenanceMode = doc?.general?.maintenanceMode ?? false;
            const maintenanceMessage = doc?.general?.maintenanceMessage ||
                'System maintenance in progress. Please try again later.';
            this.cache = { maintenanceMode, maintenanceMessage, fetchedAt: now };
            return { maintenanceMode, maintenanceMessage };
        }
        catch {
            return { maintenanceMode: false, maintenanceMessage: '' };
        }
    }
    async use(req, res, next) {
        if (this.isBypassed(req.path)) {
            return next();
        }
        const { maintenanceMode, maintenanceMessage } = await this.getMaintenanceStatus();
        if (!maintenanceMode) {
            return next();
        }
        res.setHeader('Retry-After', '1800');
        res.setHeader('Content-Type', 'application/json');
        res.status(common_1.HttpStatus.SERVICE_UNAVAILABLE).json({
            statusCode: 503,
            error: 'Service Unavailable',
            message: maintenanceMessage,
            maintenanceMode: true,
            retryAfter: 1800,
            timestamp: new Date().toISOString(),
        });
    }
    invalidateCache() {
        this.cache = null;
    }
};
exports.MaintenanceMiddleware = MaintenanceMiddleware;
exports.MaintenanceMiddleware = MaintenanceMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(system_settings_schema_1.SystemSettings.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], MaintenanceMiddleware);
//# sourceMappingURL=maintenance.middleware.js.map