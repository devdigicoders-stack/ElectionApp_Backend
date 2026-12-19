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
var MetaWebhooksController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetaWebhooksController = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const social_media_service_1 = require("./social-media.service");
let MetaWebhooksController = MetaWebhooksController_1 = class MetaWebhooksController {
    constructor(socialMediaService) {
        this.socialMediaService = socialMediaService;
        this.logger = new common_1.Logger(MetaWebhooksController_1.name);
        this.seenDeliveries = new Map();
    }
    verifyWebhook(mode, verifyToken, challenge, res) {
        const expected = (process.env.META_WEBHOOK_VERIFY_TOKEN || '').trim();
        if (mode === 'subscribe' && expected && verifyToken === expected) {
            return res.status(200).send(challenge || '');
        }
        return res.status(403).send('Verification failed');
    }
    async handleWebhook(req, signature256) {
        const appSecret = (process.env.META_APP_SECRET || '').trim();
        if (appSecret) {
            if (!signature256 || !signature256.startsWith('sha256=')) {
                throw new common_1.UnauthorizedException('Missing X-Hub-Signature-256');
            }
            const raw = req.rawBody || Buffer.from(JSON.stringify(req.body || {}));
            const expectedSig = 'sha256=' + (0, node_crypto_1.createHmac)('sha256', appSecret).update(raw).digest('hex');
            const a = Buffer.from(signature256);
            const b = Buffer.from(expectedSig);
            if (a.length !== b.length || !(0, node_crypto_1.timingSafeEqual)(a, b)) {
                throw new common_1.UnauthorizedException('Invalid webhook signature');
            }
        }
        const body = req.body || {};
        const entries = Array.isArray(body.entry) ? body.entry : [];
        for (const entry of entries) {
            const pageId = String(entry?.id || '').trim();
            const time = String(entry?.time || '');
            const dedupeKey = `${pageId}:${time}:${JSON.stringify(entry?.changes || []).slice(0, 120)}`;
            const now = Date.now();
            if (this.seenDeliveries.has(dedupeKey))
                continue;
            this.seenDeliveries.set(dedupeKey, now);
            if (this.seenDeliveries.size > 500) {
                for (const [k, ts] of this.seenDeliveries.entries()) {
                    if (now - ts > 600_000)
                        this.seenDeliveries.delete(k);
                }
            }
            if (pageId) {
                this.socialMediaService
                    .handleMetaWebhookPageEvent(pageId, entry)
                    .catch((err) => this.logger.warn(`Webhook sync failed for page ${pageId}: ${err?.message || err}`));
            }
        }
        return { received: true };
    }
};
exports.MetaWebhooksController = MetaWebhooksController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('hub.mode')),
    __param(1, (0, common_1.Query)('hub.verify_token')),
    __param(2, (0, common_1.Query)('hub.challenge')),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", void 0)
], MetaWebhooksController.prototype, "verifyWebhook", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('x-hub-signature-256')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MetaWebhooksController.prototype, "handleWebhook", null);
exports.MetaWebhooksController = MetaWebhooksController = MetaWebhooksController_1 = __decorate([
    (0, common_1.Controller)('api/webhooks/meta'),
    __metadata("design:paramtypes", [social_media_service_1.SocialMediaService])
], MetaWebhooksController);
//# sourceMappingURL=meta-webhooks.controller.js.map