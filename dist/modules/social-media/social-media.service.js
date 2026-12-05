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
var SocialMediaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocialMediaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const social_media_post_schema_1 = require("./social-media-post.schema");
const social_sync_state_schema_1 = require("./social-sync-state.schema");
const TOKEN_ERROR_CODES = new Set([190]);
const RATE_LIMIT_ERROR_CODES = new Set([4, 17, 32, 613]);
const MAX_PAGES_PER_SYNC = 4;
const PAGE_FETCH_LIMIT = 25;
const REQUEST_TIMEOUT_MS = 12000;
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;
let SocialMediaService = SocialMediaService_1 = class SocialMediaService {
    constructor(postModel, syncStateModel, configService) {
        this.postModel = postModel;
        this.syncStateModel = syncStateModel;
        this.configService = configService;
        this.logger = new common_1.Logger(SocialMediaService_1.name);
        this.syncTimer = null;
        this.isSyncing = false;
        this.rateLimitUntil = null;
    }
    onModuleInit() {
        const isTestEnv = process.env.NODE_ENV === 'test' || Boolean(process.env.VITEST);
        if (isTestEnv)
            return;
        const intervalMs = this.getSyncIntervalMs();
        void this.syncAll({ trigger: 'startup' }).catch((err) => {
            this.logger.warn(`Initial social media sync skipped/failed: ${this.sanitizeErrorMessage(err)}`);
        });
        this.syncTimer = setInterval(() => {
            void this.syncAll({ trigger: 'interval' }).catch((err) => {
                this.logger.warn(`Scheduled social media sync failed: ${this.sanitizeErrorMessage(err)}`);
            });
        }, intervalMs);
        if (typeof this.syncTimer.unref === 'function') {
            this.syncTimer.unref();
        }
        this.logger.log(`Social media auto-sync initialized (interval: ${intervalMs}ms)`);
    }
    onModuleDestroy() {
        if (this.syncTimer) {
            clearInterval(this.syncTimer);
            this.syncTimer = null;
        }
    }
    getGraphVersion() {
        return (this.configService.get('META_GRAPH_VERSION')?.trim() || 'v27.0');
    }
    getFacebookPageId() {
        return (this.configService.get('FACEBOOK_PAGE_ID')?.trim() || '');
    }
    getInstagramBusinessId() {
        return (this.configService.get('INSTAGRAM_BUSINESS_ID')?.trim() || '');
    }
    getAccessToken() {
        return (this.configService.get('META_ACCESS_TOKEN')?.trim() || '');
    }
    getSyncIntervalMs() {
        const raw = Number(this.configService.get('SOCIAL_SYNC_INTERVAL') || 60000);
        if (!Number.isFinite(raw) || raw < 15000)
            return 60000;
        return Math.floor(raw);
    }
    sanitizeErrorMessage(input) {
        const raw = input instanceof Error
            ? input.message
            : typeof input === 'string'
                ? input
                : 'Unknown Meta Graph API error';
        return raw
            .replace(/access_token=[^&\s]+/gi, 'access_token=[REDACTED]')
            .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [REDACTED]')
            .replace(/EAA[A-Za-z0-9]{12,}/g, '[REDACTED_META_TOKEN]');
    }
    async fetchGraphPage(url, accessToken) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
                signal: controller.signal,
            });
            const body = (await response.json().catch(() => ({})));
            if (!response.ok || body?.error) {
                const graphErr = body?.error;
                const code = graphErr?.code;
                const subcode = graphErr?.error_subcode;
                const rawMsg = graphErr?.message || `Meta Graph API HTTP ${response.status}`;
                const error = new Error(this.sanitizeErrorMessage(rawMsg));
                error.metaCode = code;
                error.metaSubcode = subcode;
                error.httpStatus = response.status;
                error.isTokenError =
                    Boolean(code && TOKEN_ERROR_CODES.has(code)) ||
                        response.status === 401;
                error.isRateLimit =
                    Boolean(code && RATE_LIMIT_ERROR_CODES.has(code)) ||
                        response.status === 429;
                throw error;
            }
            return body;
        }
        finally {
            clearTimeout(timeout);
        }
    }
    normalizeFacebookPost(raw) {
        if (!raw?.id || !raw?.permalink_url)
            return null;
        const attachments = Array.isArray(raw.attachments?.data)
            ? raw.attachments.data
            : [];
        const primaryAttachment = attachments[0] || {};
        const subAttachments = Array.isArray(primaryAttachment?.subattachments?.data)
            ? primaryAttachment.subattachments.data
            : [];
        const carouselItems = [];
        for (let idx = 0; idx < subAttachments.length; idx += 1) {
            const sub = subAttachments[idx];
            const isVideo = Boolean(sub?.media?.source) ||
                String(sub?.type || '')
                    .toLowerCase()
                    .includes('video');
            const itemUrl = isVideo
                ? sub?.media?.source || sub?.media?.image?.src
                : sub?.media?.image?.src;
            if (itemUrl) {
                carouselItems.push({
                    id: String(sub?.target?.id || `${raw.id}-sub-${idx}`),
                    mediaType: isVideo ? 'VIDEO' : 'IMAGE',
                    mediaUrl: itemUrl,
                    thumbnailUrl: sub?.media?.image?.src || null,
                });
            }
        }
        let mediaType = social_media_post_schema_1.SocialMediaType.TEXT;
        let mediaUrl = null;
        let thumbnailUrl = null;
        const attachmentType = String(primaryAttachment?.type || '').toLowerCase();
        const attachmentVideoSrc = primaryAttachment?.media?.source || null;
        const attachmentImageSrc = primaryAttachment?.media?.image?.src || null;
        if (carouselItems.length > 1) {
            mediaType = social_media_post_schema_1.SocialMediaType.CAROUSEL_ALBUM;
            mediaUrl = carouselItems[0].mediaUrl;
            thumbnailUrl = carouselItems[0].thumbnailUrl || raw.full_picture || null;
        }
        else if (attachmentVideoSrc || attachmentType.includes('video')) {
            mediaType = social_media_post_schema_1.SocialMediaType.VIDEO;
            mediaUrl = attachmentVideoSrc || raw.full_picture || null;
            thumbnailUrl = attachmentImageSrc || raw.full_picture || null;
        }
        else if (raw.full_picture || attachmentImageSrc) {
            mediaType = social_media_post_schema_1.SocialMediaType.IMAGE;
            mediaUrl = raw.full_picture || attachmentImageSrc || null;
            thumbnailUrl = mediaUrl;
        }
        else if (primaryAttachment?.url) {
            mediaType = social_media_post_schema_1.SocialMediaType.LINK;
            mediaUrl = null;
        }
        const caption = String(raw.message ||
            primaryAttachment?.description ||
            primaryAttachment?.title ||
            '').trim();
        const parsedDate = raw.created_time ? new Date(raw.created_time) : new Date();
        const publishedAt = Number.isNaN(parsedDate.getTime())
            ? new Date()
            : parsedDate;
        return {
            platform: social_media_post_schema_1.SocialPlatform.FACEBOOK,
            originalPostId: String(raw.id),
            mediaType,
            caption,
            mediaUrl,
            thumbnailUrl,
            carouselItems,
            permalink: String(raw.permalink_url),
            publishedAt,
        };
    }
    normalizeInstagramPost(raw) {
        if (!raw?.id || !raw?.permalink)
            return null;
        const rawMediaType = String(raw.media_type || 'IMAGE').toUpperCase();
        const children = Array.isArray(raw.children?.data)
            ? raw.children.data
            : [];
        const carouselItems = children
            .map((child, idx) => {
            const childType = String(child?.media_type || '').toUpperCase() === 'VIDEO'
                ? 'VIDEO'
                : 'IMAGE';
            const url = child?.media_url || child?.thumbnail_url || '';
            if (!url)
                return null;
            return {
                id: String(child?.id || `${raw.id}-child-${idx}`),
                mediaType: childType,
                mediaUrl: url,
                thumbnailUrl: child?.thumbnail_url || null,
            };
        })
            .filter((c) => c !== null);
        let mediaType = social_media_post_schema_1.SocialMediaType.IMAGE;
        if (rawMediaType === 'CAROUSEL_ALBUM' && carouselItems.length > 0) {
            mediaType = social_media_post_schema_1.SocialMediaType.CAROUSEL_ALBUM;
        }
        else if (rawMediaType === 'VIDEO') {
            mediaType = String(raw.permalink).includes('/reel/')
                ? social_media_post_schema_1.SocialMediaType.REEL
                : social_media_post_schema_1.SocialMediaType.VIDEO;
        }
        const mediaUrl = mediaType === social_media_post_schema_1.SocialMediaType.CAROUSEL_ALBUM
            ? carouselItems[0]?.mediaUrl || raw.media_url || null
            : raw.media_url || raw.thumbnail_url || null;
        const thumbnailUrl = mediaType === social_media_post_schema_1.SocialMediaType.CAROUSEL_ALBUM
            ? carouselItems[0]?.thumbnailUrl || raw.thumbnail_url || mediaUrl
            : raw.thumbnail_url ||
                (mediaType === social_media_post_schema_1.SocialMediaType.IMAGE ? mediaUrl : null);
        const parsedDate = raw.timestamp ? new Date(raw.timestamp) : new Date();
        const publishedAt = Number.isNaN(parsedDate.getTime())
            ? new Date()
            : parsedDate;
        return {
            platform: social_media_post_schema_1.SocialPlatform.INSTAGRAM,
            originalPostId: String(raw.id),
            mediaType,
            caption: String(raw.caption || '').trim(),
            mediaUrl,
            thumbnailUrl,
            carouselItems,
            permalink: String(raw.permalink),
            publishedAt,
        };
    }
    async fetchFacebookPosts(accessToken) {
        const version = this.getGraphVersion();
        const pageId = this.getFacebookPageId();
        if (!pageId) {
            throw new Error('FACEBOOK_PAGE_ID is not configured');
        }
        const fields = 'id,message,created_time,full_picture,permalink_url,attachments';
        let nextUrl = `https://graph.facebook.com/${encodeURIComponent(version)}/${encodeURIComponent(pageId)}/posts?fields=${fields}&limit=${PAGE_FETCH_LIMIT}`;
        const collected = [];
        let pageCount = 0;
        while (nextUrl && pageCount < MAX_PAGES_PER_SYNC) {
            const payload = await this.fetchGraphPage(nextUrl, accessToken);
            const rows = Array.isArray(payload?.data) ? payload.data : [];
            for (const row of rows) {
                const normalized = this.normalizeFacebookPost(row);
                if (normalized)
                    collected.push(normalized);
            }
            nextUrl =
                typeof payload?.paging?.next === 'string' ? payload.paging.next : null;
            pageCount += 1;
        }
        return collected;
    }
    async fetchInstagramPosts(accessToken) {
        const version = this.getGraphVersion();
        const igId = this.getInstagramBusinessId();
        if (!igId) {
            throw new Error('INSTAGRAM_BUSINESS_ID is not configured');
        }
        const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}';
        let nextUrl = `https://graph.facebook.com/${encodeURIComponent(version)}/${encodeURIComponent(igId)}/media?fields=${fields}&limit=${PAGE_FETCH_LIMIT}`;
        const collected = [];
        let pageCount = 0;
        while (nextUrl && pageCount < MAX_PAGES_PER_SYNC) {
            const payload = await this.fetchGraphPage(nextUrl, accessToken);
            const rows = Array.isArray(payload?.data) ? payload.data : [];
            for (const row of rows) {
                const normalized = this.normalizeInstagramPost(row);
                if (normalized)
                    collected.push(normalized);
            }
            nextUrl =
                typeof payload?.paging?.next === 'string' ? payload.paging.next : null;
            pageCount += 1;
        }
        return collected;
    }
    async upsertPosts(posts) {
        if (!posts.length)
            return 0;
        const syncedAt = new Date();
        const ops = posts.map((post) => ({
            updateOne: {
                filter: {
                    platform: post.platform,
                    originalPostId: post.originalPostId,
                },
                update: {
                    $set: {
                        mediaType: post.mediaType,
                        caption: post.caption,
                        mediaUrl: post.mediaUrl,
                        thumbnailUrl: post.thumbnailUrl,
                        carouselItems: post.carouselItems,
                        permalink: post.permalink,
                        publishedAt: post.publishedAt,
                        lastSyncedAt: syncedAt,
                        isActive: true,
                    },
                    $setOnInsert: {
                        platform: post.platform,
                        originalPostId: post.originalPostId,
                    },
                },
                upsert: true,
            },
        }));
        await this.postModel.bulkWrite(ops, { ordered: false });
        return posts.length;
    }
    async syncAll(options = {}) {
        const trigger = options.trigger || 'manual';
        if (this.isSyncing) {
            return {
                skipped: true,
                reason: 'Synchronization is already in progress',
            };
        }
        if (trigger === 'interval' &&
            this.rateLimitUntil &&
            Date.now() < this.rateLimitUntil.getTime()) {
            return {
                skipped: true,
                reason: 'Rate limit backoff active; retaining cached posts',
                rateLimitUntil: this.rateLimitUntil,
            };
        }
        const accessToken = this.getAccessToken();
        if (!accessToken) {
            const msg = 'META_ACCESS_TOKEN is not configured in backend .env';
            await this.syncStateModel.findOneAndUpdate({ key: 'default' }, {
                $set: {
                    lastSyncCompletedAt: new Date(),
                    lastError: msg,
                },
            }, { upsert: true });
            return { skipped: true, reason: msg };
        }
        this.isSyncing = true;
        const startedAt = new Date();
        try {
            await this.syncStateModel.findOneAndUpdate({ key: 'default' }, { $set: { lastSyncStartedAt: startedAt } }, { upsert: true });
            const [fbResult, igResult] = await Promise.allSettled([
                this.fetchFacebookPosts(accessToken),
                this.fetchInstagramPosts(accessToken),
            ]);
            const now = new Date();
            let fbCount = 0;
            let igCount = 0;
            let hitRateLimit = false;
            const errors = [];
            const facebookMetrics = {
                lastSuccessAt: null,
                lastError: null,
                fetchedCount: 0,
                tokenValid: true,
            };
            const instagramMetrics = {
                lastSuccessAt: null,
                lastError: null,
                fetchedCount: 0,
                tokenValid: true,
            };
            if (fbResult.status === 'fulfilled') {
                fbCount = await this.upsertPosts(fbResult.value);
                facebookMetrics.lastSuccessAt = now;
                facebookMetrics.fetchedCount = fbCount;
            }
            else {
                const err = fbResult.reason;
                const msg = err?.isTokenError
                    ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update META_ACCESS_TOKEN.'
                    : this.sanitizeErrorMessage(err);
                facebookMetrics.lastError = msg;
                facebookMetrics.tokenValid = !err?.isTokenError;
                if (err?.isRateLimit)
                    hitRateLimit = true;
                errors.push(`Facebook: ${msg}`);
            }
            if (igResult.status === 'fulfilled') {
                igCount = await this.upsertPosts(igResult.value);
                instagramMetrics.lastSuccessAt = now;
                instagramMetrics.fetchedCount = igCount;
            }
            else {
                const err = igResult.reason;
                const msg = err?.isTokenError
                    ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update META_ACCESS_TOKEN.'
                    : this.sanitizeErrorMessage(err);
                instagramMetrics.lastError = msg;
                instagramMetrics.tokenValid = !err?.isTokenError;
                if (err?.isRateLimit)
                    hitRateLimit = true;
                errors.push(`Instagram: ${msg}`);
            }
            if (hitRateLimit) {
                this.rateLimitUntil = new Date(Date.now() + RATE_LIMIT_COOLDOWN_MS);
            }
            else if (fbResult.status === 'fulfilled' || igResult.status === 'fulfilled') {
                this.rateLimitUntil = null;
            }
            const existingState = await this.syncStateModel.findOne({ key: 'default' });
            const anySuccess = fbResult.status === 'fulfilled' || igResult.status === 'fulfilled';
            await this.syncStateModel.findOneAndUpdate({ key: 'default' }, {
                $set: {
                    lastSyncCompletedAt: now,
                    lastSyncSuccessAt: anySuccess
                        ? now
                        : existingState?.lastSyncSuccessAt || null,
                    lastError: errors.length > 0 ? errors.join(' | ') : null,
                    rateLimitUntil: this.rateLimitUntil,
                    facebook: {
                        lastSuccessAt: facebookMetrics.lastSuccessAt ||
                            existingState?.facebook?.lastSuccessAt ||
                            null,
                        lastError: facebookMetrics.lastError,
                        fetchedCount: fbResult.status === 'fulfilled'
                            ? fbCount
                            : existingState?.facebook?.fetchedCount || 0,
                        tokenValid: facebookMetrics.tokenValid,
                    },
                    instagram: {
                        lastSuccessAt: instagramMetrics.lastSuccessAt ||
                            existingState?.instagram?.lastSuccessAt ||
                            null,
                        lastError: instagramMetrics.lastError,
                        fetchedCount: igResult.status === 'fulfilled'
                            ? igCount
                            : existingState?.instagram?.fetchedCount || 0,
                        tokenValid: instagramMetrics.tokenValid,
                    },
                },
            }, { upsert: true });
            if (errors.length > 0) {
                this.logger.warn(`Social sync (${trigger}) partial/failed — FB: ${fbCount}, IG: ${igCount}. Errors: ${errors.join(' | ')}`);
            }
            else {
                this.logger.log(`Social sync (${trigger}) succeeded — FB: ${fbCount}, IG: ${igCount}`);
            }
            return {
                skipped: false,
                trigger,
                syncedAt: now,
                facebookCount: fbCount,
                instagramCount: igCount,
                errors,
            };
        }
        finally {
            this.isSyncing = false;
        }
    }
    async getPosts(query) {
        const page = Math.max(1, Number(query.page || 1));
        const limit = Math.min(50, Math.max(1, Number(query.limit || 12)));
        const skip = (page - 1) * limit;
        const filter = { isActive: true };
        if (query.platform === 'facebook' || query.platform === 'instagram') {
            filter.platform = query.platform;
        }
        const [items, total, syncState] = await Promise.all([
            this.postModel
                .find(filter)
                .sort({ publishedAt: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .select('-__v')
                .lean(),
            this.postModel.countDocuments(filter),
            this.syncStateModel.findOne({ key: 'default' }).lean(),
        ]);
        return {
            items,
            total,
            page,
            limit,
            hasMore: skip + items.length < total,
            lastSyncedAt: syncState?.lastSyncSuccessAt || null,
        };
    }
    async getStatus() {
        const [syncState, totalCount, fbCount, igCount] = await Promise.all([
            this.syncStateModel.findOne({ key: 'default' }).lean(),
            this.postModel.countDocuments({ isActive: true }),
            this.postModel.countDocuments({
                isActive: true,
                platform: social_media_post_schema_1.SocialPlatform.FACEBOOK,
            }),
            this.postModel.countDocuments({
                isActive: true,
                platform: social_media_post_schema_1.SocialPlatform.INSTAGRAM,
            }),
        ]);
        return {
            configured: {
                graphVersion: this.getGraphVersion(),
                facebookPageConfigured: Boolean(this.getFacebookPageId()),
                instagramAccountConfigured: Boolean(this.getInstagramBusinessId()),
                accessTokenConfigured: Boolean(this.getAccessToken()),
            },
            syncIntervalMs: this.getSyncIntervalMs(),
            isSyncing: this.isSyncing,
            rateLimitUntil: this.rateLimitUntil || syncState?.rateLimitUntil || null,
            counts: {
                total: totalCount,
                facebook: fbCount,
                instagram: igCount,
            },
            lastSyncStartedAt: syncState?.lastSyncStartedAt || null,
            lastSyncCompletedAt: syncState?.lastSyncCompletedAt || null,
            lastSyncSuccessAt: syncState?.lastSyncSuccessAt || null,
            lastError: syncState?.lastError || null,
            facebook: syncState?.facebook || null,
            instagram: syncState?.instagram || null,
        };
    }
};
exports.SocialMediaService = SocialMediaService;
exports.SocialMediaService = SocialMediaService = SocialMediaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(social_media_post_schema_1.SocialMediaPost.name)),
    __param(1, (0, mongoose_1.InjectModel)(social_sync_state_schema_1.SocialSyncState.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        config_1.ConfigService])
], SocialMediaService);
//# sourceMappingURL=social-media.service.js.map