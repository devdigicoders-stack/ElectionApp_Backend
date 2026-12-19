export interface SmsSendResult {
    totalTargeted: number;
    sentCount: number;
    failedCount: number;
    skippedCount: number;
    errors: string[];
}
export declare class DltSmsService {
    private readonly logger;
    static normalizeIndianMobile(raw?: string | null): string | null;
    sendBulkSms(mobiles: string[], message: string, dltTeId?: string): Promise<SmsSendResult>;
}
