"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var DltSmsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DltSmsService = void 0;
const common_1 = require("@nestjs/common");
let DltSmsService = DltSmsService_1 = class DltSmsService {
    constructor() {
        this.logger = new common_1.Logger(DltSmsService_1.name);
    }
    static normalizeIndianMobile(raw) {
        if (!raw)
            return null;
        const digits = String(raw).replace(/\D/g, '');
        if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits))
            return digits;
        if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
            return digits.slice(2);
        }
        if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
            return digits.slice(1);
        }
        return null;
    }
    async sendBulkSms(mobiles, message, dltTeId) {
        const apiUrl = (process.env.SMS_API_URL || 'https://api.msg91.com/api/sendhttp.php').trim();
        const authkey = (process.env.SMS_API_AUTHKEY || '').trim();
        const sender = (process.env.SMS_SENDER_ID || 'DIGICD').trim();
        const route = (process.env.SMS_ROUTE || '4').trim();
        const templateId = (dltTeId || process.env.DLT_TE_ID || '').trim();
        const unique = Array.from(new Set(mobiles
            .map((m) => DltSmsService_1.normalizeIndianMobile(m))
            .filter((m) => Boolean(m))));
        const skippedCount = mobiles.length - unique.length;
        if (!unique.length || !message.trim()) {
            return {
                totalTargeted: unique.length,
                sentCount: 0,
                failedCount: 0,
                skippedCount,
                errors: unique.length ? ['Empty message'] : ['No valid 10-digit mobile numbers'],
            };
        }
        if (!authkey) {
            this.logger.warn('SMS_API_AUTHKEY not configured; skipping DLT SMS send');
            return {
                totalTargeted: unique.length,
                sentCount: 0,
                failedCount: unique.length,
                skippedCount,
                errors: ['SMS_API_AUTHKEY not configured'],
            };
        }
        let sentCount = 0;
        let failedCount = 0;
        const errors = [];
        const batchSize = 50;
        for (let i = 0; i < unique.length; i += batchSize) {
            const batch = unique.slice(i, i + batchSize);
            try {
                const params = new URLSearchParams({
                    authkey,
                    mobiles: batch.join(','),
                    message: message.trim(),
                    sender,
                    route,
                    country: '91',
                });
                if (templateId)
                    params.set('DLT_TE_ID', templateId);
                const res = await fetch(`${apiUrl}?${params.toString()}`, { method: 'GET' });
                const body = await res.text();
                this.logger.log(`MSG91 response (${res.status}) for ${batch.length} numbers: ${body.slice(0, 200)}`);
                if (res.ok && !/error|invalid|failed/i.test(body)) {
                    sentCount += batch.length;
                }
                else {
                    failedCount += batch.length;
                    errors.push(`HTTP ${res.status}: ${body.slice(0, 120)}`);
                }
            }
            catch (err) {
                failedCount += batch.length;
                errors.push(err?.message || 'SMS request failed');
            }
        }
        return {
            totalTargeted: unique.length,
            sentCount,
            failedCount,
            skippedCount,
            errors,
        };
    }
};
exports.DltSmsService = DltSmsService;
exports.DltSmsService = DltSmsService = DltSmsService_1 = __decorate([
    (0, common_1.Injectable)()
], DltSmsService);
//# sourceMappingURL=dlt-sms.service.js.map