import { ModuleRef } from '@nestjs/core';
import { Model } from 'mongoose';
import { SystemSettingsDocument } from './system-settings.schema';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class SystemSettingsService {
    private systemSettingsModel;
    private auditLogsService;
    private moduleRef;
    constructor(systemSettingsModel: Model<SystemSettingsDocument>, auditLogsService: AuditLogsService, moduleRef: ModuleRef);
    private getOrCreateDoc;
    getMaskedSettings(): Promise<{
        success: boolean;
        data: {
            sms: any;
            whatsapp: any;
            storage: any;
            payment: any;
            aiPoster: any;
            general: any;
            updatedAt: any;
        };
    }>;
    updateCategory(category: string, data: any, user?: any, ipAddress?: string, userAgent?: string): Promise<{
        success: boolean;
        data: {
            sms: any;
            whatsapp: any;
            storage: any;
            payment: any;
            aiPoster: any;
            general: any;
            updatedAt: any;
        };
    }>;
    testConnection(provider: string, credentials: any): Promise<{
        success: boolean;
        message: string;
    }>;
    getRawSettingsInternal(): Promise<SystemSettingsDocument>;
}
