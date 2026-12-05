import { SystemSettingsService } from './system-settings.service';
export declare class SystemSettingsController {
    private readonly settingsService;
    constructor(settingsService: SystemSettingsService);
    getSettings(): Promise<{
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
    updateCategory(category: string, body: any, req: any, ipAddress?: string, userAgent?: string): Promise<{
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
    testConnection(body: {
        provider: string;
        credentials: any;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
}
