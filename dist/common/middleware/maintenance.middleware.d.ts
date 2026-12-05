import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { Model } from 'mongoose';
import { SystemSettingsDocument } from '../../modules/system-settings/system-settings.schema';
export declare class MaintenanceMiddleware implements NestMiddleware {
    private systemSettingsModel;
    constructor(systemSettingsModel: Model<SystemSettingsDocument>);
    private cache;
    private readonly CACHE_TTL_MS;
    private readonly BYPASS_PREFIXES;
    private isBypassed;
    private getMaintenanceStatus;
    use(req: Request, res: Response, next: NextFunction): Promise<void>;
    invalidateCache(): void;
}
