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
const node_stream_1 = require("node:stream");
const social_media_post_schema_1 = require("./social-media-post.schema");
const social_sync_state_schema_1 = require("./social-sync-state.schema");
const tenant_schema_1 = require("../tenants/tenant.schema");
const social_token_crypto_1 = require("./social-token.crypto");
const notifications_service_1 = require("../notifications/notifications.service");
const TOKEN_ERROR_CODES = new Set([190]);
const RATE_LIMIT_ERROR_CODES = new Set([4, 17, 32, 613]);
const MAX_PAGES_PER_SYNC = 4;
const PAGE_FETCH_LIMIT = 25;
const REQUEST_TIMEOUT_MS = 12000;
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;
const SCHEDULER_TICK_MS = 15000;
let SocialMediaService = SocialMediaService_1 = class SocialMediaService {
    constructor(postModel, syncStateModel, tenantModel, configService, notificationsService) {
        this.postModel = postModel;
        this.syncStateModel = syncStateModel;
        this.tenantModel = tenantModel;
        this.configService = configService;
        this.notificationsService = notificationsService;
        this.logger = new common_1.Logger(SocialMediaService_1.name);
        this.syncTimer = null;
        this.syncingTenants = new Set();
        this.lastTickByTenant = new Map();
        this.rateLimitUntilByTenant = new Map();
        this.refreshingPosts = new Map();
        this.liveCache = new Map();
    }
    onModuleInit() {
        const isTestEnv = process.env.NODE_ENV === 'test' || Boolean(process.env.VITEST);
        if (isTestEnv)
            return;
        void this.bootstrapAndStartScheduler().catch((err) => {
            this.logger.warn(`Social media scheduler initialization warning: ${this.sanitizeErrorMessage(err)}`);
        });
    }
    onModuleDestroy() {
        if (this.syncTimer) {
            clearInterval(this.syncTimer);
            this.syncTimer = null;
        }
    }
    getCryptoSeed() {
        return (this.configService.get('META_TOKEN_ENCRYPTION_KEY')?.trim() ||
            this.configService.get('JWT_SECRET')?.trim() ||
            '');
    }
    getDefaultGraphVersion() {
        return (this.configService.get('META_GRAPH_VERSION')?.trim() || 'v27.0');
    }
    getDefaultSyncIntervalMs() {
        const raw = Number(this.configService.get('SOCIAL_SYNC_INTERVAL') || 60000);
        if (!Number.isFinite(raw) || raw < 15000)
            return 60000;
        return Math.floor(raw);
    }
    async bootstrapAndStartScheduler() {
        await this.postModel.collection
            .dropIndex('platform_1_originalPostId_1')
            .catch(() => { });
        await this.postModel.syncIndexes().catch(() => { });
        await this.postModel
            .deleteMany({
            $or: [{ tenantId: { $exists: false } }, { tenantId: null }],
        })
            .catch(() => { });
        await this.syncAllDueTenants({ trigger: 'startup' });
        this.syncTimer = setInterval(() => {
            void this.syncAllDueTenants({ trigger: 'interval' }).catch((err) => {
                this.logger.warn(`Scheduled social media sync tick failed: ${this.sanitizeErrorMessage(err)}`);
            });
        }, SCHEDULER_TICK_MS);
        if (typeof this.syncTimer.unref === 'function') {
            this.syncTimer.unref();
        }
        this.logger.log(`Multi-tenant social media auto-sync initialized (tick: ${SCHEDULER_TICK_MS}ms)`);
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
    async fetchMediaUrl(url, platform, range) {
        let parsedUrl;
        try {
            parsedUrl = new URL(url);
        }
        catch {
            throw new common_1.BadGatewayException('Invalid social media asset URL');
        }
        const host = parsedUrl.hostname.toLowerCase();
        const isAllowedHost = host.endsWith('.cdninstagram.com') ||
            host === 'cdninstagram.com' ||
            host.endsWith('.fbcdn.net') ||
            host === 'fbcdn.net' ||
            host.endsWith('.fbcdn.com') ||
            host === 'fbcdn.com';
        if (parsedUrl.protocol !== 'https:' || !isAllowedHost) {
            throw new common_1.BadGatewayException('Unsupported social media asset host');
        }
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
        const headers = {
            Accept: '*/*',
            'User-Agent': 'Mozilla/5.0 (compatible; ElectionDemoMediaProxy/1.0)',
            Referer: platform === social_media_post_schema_1.SocialPlatform.INSTAGRAM
                ? 'https://www.instagram.com/'
                : 'https://www.facebook.com/',
        };
        if (range)
            headers.Range = range;
        try {
            return await fetch(url, {
                method: 'GET',
                headers,
                signal: controller.signal,
            });
        }
        finally {
            clearTimeout(timeout);
        }
    }
    mediaUrlForPost(post, slot, carouselIndex) {
        if (carouselIndex !== undefined) {
            const item = post.carouselItems?.[carouselIndex];
            if (!item)
                return null;
            return slot === 'thumbnail'
                ? item.thumbnailUrl ||
                    (item.mediaType === 'IMAGE' ? item.mediaUrl : null)
                : item.mediaUrl || null;
        }
        if (slot === 'thumbnail') {
            return (post.thumbnailUrl ||
                (post.mediaType === social_media_post_schema_1.SocialMediaType.IMAGE ? post.mediaUrl : null));
        }
        return post.mediaUrl || null;
    }
    async refreshPostMedia(tenant, post) {
        const refreshKey = `${tenant._id}:${post._id}`;
        const pending = this.refreshingPosts.get(refreshKey);
        if (pending)
            return pending;
        const refresh = this.fetchAndStoreFreshPostMedia(tenant, post).finally(() => {
            this.refreshingPosts.delete(refreshKey);
        });
        this.refreshingPosts.set(refreshKey, refresh);
        return refresh;
    }
    async fetchAndStoreFreshPostMedia(tenant, post) {
        const rawSocial = (tenant.socialIntegration || {});
        const safeSocial = (0, social_token_crypto_1.sanitizeSocialIntegration)(rawSocial);
        const accessToken = (0, social_token_crypto_1.decryptSocialToken)(rawSocial.metaAccessTokenEncrypted, this.getCryptoSeed());
        if (!safeSocial.enabled || !accessToken) {
            throw new common_1.ForbiddenException('Social media integration is not configured');
        }
        const fields = post.platform === social_media_post_schema_1.SocialPlatform.INSTAGRAM
            ? 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}'
            : 'id,message,created_time,full_picture,permalink_url,attachments{media,type,url,description,title,target,subattachments{media,type,url,target}}';
        const graphUrl = new URL(`https://graph.facebook.com/${encodeURIComponent(safeSocial.graphVersion)}/${encodeURIComponent(post.originalPostId)}`);
        graphUrl.searchParams.set('fields', fields);
        const rawPost = await this.fetchGraphPage(graphUrl.toString(), accessToken);
        const normalized = post.platform === social_media_post_schema_1.SocialPlatform.INSTAGRAM
            ? this.normalizeInstagramPost(rawPost)
            : this.normalizeFacebookPost(rawPost);
        if (!normalized) {
            throw new common_1.BadGatewayException('Meta did not return refreshed post media');
        }
        await this.upsertPosts(tenant._id, [normalized]);
        return this.postModel
            .findOne({
            tenantId: tenant._id,
            platform: post.platform,
            originalPostId: post.originalPostId,
            isActive: true,
        })
            .lean();
    }
    async getMediaStream(tenant, postId, slot, carouselIndexValue, range) {
        if (!mongoose_2.Types.ObjectId.isValid(postId)) {
            throw new common_1.BadRequestException('Invalid social post ID');
        }
        if (slot !== 'media' && slot !== 'thumbnail') {
            throw new common_1.BadRequestException('Invalid media variant');
        }
        const postFilter = {
            _id: new mongoose_2.Types.ObjectId(postId),
            tenantId: tenant._id,
            isActive: true,
        };
        let post = await this.postModel.findOne(postFilter).lean();
        if (!post)
            throw new common_1.NotFoundException('Social post not found');
        const parsedCarouselIndex = carouselIndexValue && /^\d+$/.test(carouselIndexValue)
            ? Number(carouselIndexValue)
            : undefined;
        let mediaUrl = this.mediaUrlForPost(post, slot, parsedCarouselIndex);
        if (!mediaUrl)
            throw new common_1.NotFoundException('Social media asset not found');
        let response = await this.fetchMediaUrl(mediaUrl, post.platform, range);
        if (response.status === 403 || response.status === 404) {
            await response.body?.cancel();
            const refreshedPost = await this.refreshPostMedia(tenant, post);
            if (!refreshedPost) {
                throw new common_1.NotFoundException('Refreshed social post is unavailable');
            }
            const refreshedMediaUrl = this.mediaUrlForPost(refreshedPost, slot, parsedCarouselIndex);
            if (!refreshedMediaUrl) {
                throw new common_1.NotFoundException('Refreshed media is unavailable');
            }
            response = await this.fetchMediaUrl(refreshedMediaUrl, refreshedPost.platform, range);
        }
        if (!response.ok || !response.body) {
            await response.body?.cancel();
            throw new common_1.BadGatewayException(`Social media provider returned HTTP ${response.status}`);
        }
        return {
            stream: node_stream_1.Readable.fromWeb(response.body),
            status: response.status,
            contentType: response.headers.get('content-type') || undefined,
            contentLength: response.headers.get('content-length') || undefined,
            contentRange: response.headers.get('content-range') || undefined,
            acceptRanges: response.headers.get('accept-ranges') || undefined,
        };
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
        if (carouselItems.length > 0) {
            mediaType =
                carouselItems.length > 1
                    ? social_media_post_schema_1.SocialMediaType.CAROUSEL_ALBUM
                    : carouselItems[0].mediaType === 'VIDEO'
                        ? social_media_post_schema_1.SocialMediaType.VIDEO
                        : social_media_post_schema_1.SocialMediaType.IMAGE;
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
        const parsedDate = raw.created_time
            ? new Date(raw.created_time)
            : new Date();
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
    async fetchFacebookPosts(graphVersion, pageId, accessToken) {
        const fields = 'id,message,created_time,full_picture,permalink_url,attachments{media,type,url,description,title,target,subattachments{media,type,url,target}}';
        let nextUrl = `https://graph.facebook.com/${encodeURIComponent(graphVersion)}/${encodeURIComponent(pageId)}/posts?${new URLSearchParams({ fields, limit: String(PAGE_FETCH_LIMIT) })}`;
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
    async fetchInstagramPosts(graphVersion, igId, accessToken) {
        const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}';
        let nextUrl = `https://graph.facebook.com/${encodeURIComponent(graphVersion)}/${encodeURIComponent(igId)}/media?fields=${fields}&limit=${PAGE_FETCH_LIMIT}`;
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
    async upsertPosts(tenantId, posts) {
        if (!posts.length)
            return 0;
        const syncedAt = new Date();
        const ops = posts.map((post) => ({
            updateOne: {
                filter: {
                    tenantId,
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
                        tenantId,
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
    getStateKey(tenantId) {
        return `tenant:${tenantId.toString()}`;
    }
    async syncAllDueTenants(options = {}) {
        const trigger = options.trigger || 'interval';
        const tenants = await this.tenantModel.find({
            status: { $ne: 'suspended' },
            'socialIntegration.enabled': true,
        });
        const nowMs = Date.now();
        const results = [];
        for (const tenant of tenants) {
            const tenantKey = tenant._id.toString();
            const safe = (0, social_token_crypto_1.sanitizeSocialIntegration)(tenant.socialIntegration);
            if (!safe.accessTokenConfigured || (!safe.facebookPageId && !safe.instagramBusinessId)) {
                continue;
            }
            const lastTick = this.lastTickByTenant.get(tenantKey) || 0;
            if (trigger === 'interval' && nowMs - lastTick < safe.syncIntervalMs) {
                continue;
            }
            this.lastTickByTenant.set(tenantKey, nowMs);
            const summary = await this.syncTenant(tenant, { trigger });
            results.push(summary);
        }
        return results;
    }
    async syncTenantById(tenantId, options = {}) {
        const tenant = await this.tenantModel.findById(tenantId);
        if (!tenant) {
            throw new common_1.NotFoundException('Tenant not found');
        }
        return this.syncTenant(tenant, {
            trigger: options.trigger || 'manual',
            ignoreDisabled: options.ignoreDisabled ?? true,
        });
    }
    async syncTenant(tenant, options = {}) {
        const trigger = options.trigger || 'manual';
        const tenantIdStr = tenant._id.toString();
        const stateKey = this.getStateKey(tenant._id);
        if (this.syncingTenants.has(tenantIdStr)) {
            return {
                skipped: true,
                tenantSlug: tenant.slug,
                reason: 'Synchronization is already in progress',
            };
        }
        const rateLimitUntil = this.rateLimitUntilByTenant.get(tenantIdStr) || null;
        if (trigger === 'interval' &&
            rateLimitUntil &&
            Date.now() < rateLimitUntil.getTime()) {
            return {
                skipped: true,
                tenantSlug: tenant.slug,
                reason: 'Rate limit backoff active; retaining cached posts',
                rateLimitUntil,
            };
        }
        const rawSocial = (tenant.socialIntegration || {});
        const safeSocial = (0, social_token_crypto_1.sanitizeSocialIntegration)(rawSocial);
        if (!options.ignoreDisabled && !safeSocial.enabled) {
            return {
                skipped: true,
                tenantSlug: tenant.slug,
                reason: 'Social media sync is disabled for this tenant',
            };
        }
        const accessToken = (0, social_token_crypto_1.decryptSocialToken)(rawSocial.metaAccessTokenEncrypted, this.getCryptoSeed());
        if (!accessToken) {
            const msg = 'Meta Page Access Token is not configured for this tenant.';
            await this.syncStateModel.findOneAndUpdate({ key: stateKey }, {
                $set: {
                    tenantId: tenant._id,
                    lastSyncCompletedAt: new Date(),
                    lastError: msg,
                },
            }, { upsert: true });
            return { skipped: true, tenantSlug: tenant.slug, reason: msg };
        }
        if (!safeSocial.facebookPageId && !safeSocial.instagramBusinessId) {
            const msg = 'Neither Facebook Page ID nor Instagram Business ID is configured for this tenant.';
            await this.syncStateModel.findOneAndUpdate({ key: stateKey }, {
                $set: {
                    tenantId: tenant._id,
                    lastSyncCompletedAt: new Date(),
                    lastError: msg,
                },
            }, { upsert: true });
            return { skipped: true, tenantSlug: tenant.slug, reason: msg };
        }
        this.syncingTenants.add(tenantIdStr);
        const startedAt = new Date();
        this.lastTickByTenant.set(tenantIdStr, startedAt.getTime());
        try {
            await this.syncStateModel.findOneAndUpdate({ key: stateKey }, { $set: { tenantId: tenant._id, lastSyncStartedAt: startedAt } }, { upsert: true });
            const fbPromise = safeSocial.facebookPageId
                ? this.fetchFacebookPosts(safeSocial.graphVersion, safeSocial.facebookPageId, accessToken)
                : Promise.resolve(null);
            const igPromise = safeSocial.instagramBusinessId
                ? this.fetchInstagramPosts(safeSocial.graphVersion, safeSocial.instagramBusinessId, accessToken)
                : Promise.resolve(null);
            const [fbResult, igResult] = await Promise.allSettled([
                fbPromise,
                igPromise,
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
                if (Array.isArray(fbResult.value)) {
                    fbCount = await this.upsertPosts(tenant._id, fbResult.value);
                    facebookMetrics.lastSuccessAt = now;
                    facebookMetrics.fetchedCount = fbCount;
                    if (fbCount > 0) {
                        try {
                            const newPosts = await this.postModel
                                .find({
                                tenantId: tenant._id,
                                platform: social_media_post_schema_1.SocialPlatform.FACEBOOK,
                                isActive: true,
                                lastSyncedAt: { $gte: now },
                            })
                                .sort({ publishedAt: -1 })
                                .limit(fbCount)
                                .lean();
                            for (const post of newPosts) {
                                await this.notificationsService.sendQuickPush(tenant, {
                                    title: 'New Facebook Post',
                                    body: post.caption || 'New post from Facebook page',
                                    data: {
                                        type: 'social_media',
                                        platform: 'facebook',
                                        postId: post._id.toString(),
                                        actionUrl: `/social-media/posts/${post._id}`,
                                    },
                                });
                            }
                        }
                        catch (err) {
                            this.logger.warn('FCM notification for new Facebook posts failed', err);
                        }
                    }
                }
            }
            else {
                const err = fbResult.reason;
                const msg = err?.isTokenError
                    ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update this tenant token.'
                    : this.sanitizeErrorMessage(err);
                facebookMetrics.lastError = msg;
                facebookMetrics.tokenValid = !err?.isTokenError;
                if (err?.isRateLimit)
                    hitRateLimit = true;
                errors.push(`Facebook: ${msg}`);
            }
            if (igResult.status === 'fulfilled') {
                if (Array.isArray(igResult.value)) {
                    igCount = await this.upsertPosts(tenant._id, igResult.value);
                    instagramMetrics.lastSuccessAt = now;
                    instagramMetrics.fetchedCount = igCount;
                    if (igCount > 0) {
                        try {
                            const newPosts = await this.postModel
                                .find({
                                tenantId: tenant._id,
                                platform: social_media_post_schema_1.SocialPlatform.INSTAGRAM,
                                isActive: true,
                                lastSyncedAt: { $gte: now },
                            })
                                .sort({ publishedAt: -1 })
                                .limit(igCount)
                                .lean();
                            for (const post of newPosts) {
                                await this.notificationsService.sendQuickPush(tenant, {
                                    title: 'New Instagram Post',
                                    body: post.caption || 'New post from Instagram',
                                    data: {
                                        type: 'social_media',
                                        platform: 'instagram',
                                        postId: post._id.toString(),
                                        actionUrl: `/social-media/posts/${post._id}`,
                                    },
                                });
                            }
                        }
                        catch (err) {
                            this.logger.warn('FCM notification for new Instagram posts failed', err);
                        }
                    }
                }
            }
            else {
                const err = igResult.reason;
                const msg = err?.isTokenError
                    ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update this tenant token.'
                    : this.sanitizeErrorMessage(err);
                instagramMetrics.lastError = msg;
                instagramMetrics.tokenValid = !err?.isTokenError;
                if (err?.isRateLimit)
                    hitRateLimit = true;
                errors.push(`Instagram: ${msg}`);
            }
            let nextRateLimitUntil = null;
            if (hitRateLimit) {
                nextRateLimitUntil = new Date(Date.now() + RATE_LIMIT_COOLDOWN_MS);
                this.rateLimitUntilByTenant.set(tenantIdStr, nextRateLimitUntil);
            }
            else if ((fbResult.status === 'fulfilled' && fbResult.value !== null) ||
                (igResult.status === 'fulfilled' && igResult.value !== null)) {
                this.rateLimitUntilByTenant.delete(tenantIdStr);
            }
            const existingState = await this.syncStateModel.findOne({ key: stateKey });
            const anySuccess = (fbResult.status === 'fulfilled' && fbResult.value !== null) ||
                (igResult.status === 'fulfilled' && igResult.value !== null);
            await this.syncStateModel.findOneAndUpdate({ key: stateKey }, {
                $set: {
                    tenantId: tenant._id,
                    lastSyncCompletedAt: now,
                    lastSyncSuccessAt: anySuccess
                        ? now
                        : existingState?.lastSyncSuccessAt || null,
                    lastError: errors.length > 0 ? errors.join(' | ') : null,
                    rateLimitUntil: nextRateLimitUntil,
                    facebook: {
                        lastSuccessAt: facebookMetrics.lastSuccessAt ||
                            existingState?.facebook?.lastSuccessAt ||
                            null,
                        lastError: facebookMetrics.lastError,
                        fetchedCount: fbResult.status === 'fulfilled' && fbResult.value !== null
                            ? fbCount
                            : existingState?.facebook?.fetchedCount || 0,
                        tokenValid: facebookMetrics.tokenValid,
                    },
                    instagram: {
                        lastSuccessAt: instagramMetrics.lastSuccessAt ||
                            existingState?.instagram?.lastSuccessAt ||
                            null,
                        lastError: instagramMetrics.lastError,
                        fetchedCount: igResult.status === 'fulfilled' && igResult.value !== null
                            ? igCount
                            : existingState?.instagram?.fetchedCount || 0,
                        tokenValid: instagramMetrics.tokenValid,
                    },
                },
            }, { upsert: true });
            if (errors.length > 0) {
                this.logger.warn(`Social sync [${tenant.slug}] (${trigger}) partial/failed — FB: ${fbCount}, IG: ${igCount}. Errors: ${errors.join(' | ')}`);
            }
            else {
                this.logger.log(`Social sync [${tenant.slug}] (${trigger}) succeeded — FB: ${fbCount}, IG: ${igCount}`);
            }
            return {
                skipped: false,
                tenantId: tenantIdStr,
                tenantSlug: tenant.slug,
                trigger,
                syncedAt: now,
                facebookCount: fbCount,
                instagramCount: igCount,
                errors,
            };
        }
        finally {
            this.syncingTenants.delete(tenantIdStr);
        }
    }
    async purgeTenantPosts(tenantId, platforms) {
        const objId = typeof tenantId === 'string' && mongoose_2.Types.ObjectId.isValid(tenantId)
            ? new mongoose_2.Types.ObjectId(tenantId)
            : tenantId;
        const filter = {
            $or: [{ tenantId: objId }, { tenantId: String(tenantId) }],
        };
        if (Array.isArray(platforms) && platforms.length > 0) {
            filter.platform = { $in: platforms };
        }
        const res = await this.postModel.deleteMany(filter);
        const stateKey = this.getStateKey(objId);
        if (!platforms || platforms.length === 0 || platforms.length >= 2) {
            await this.syncStateModel
                .updateOne({ key: stateKey }, {
                $set: {
                    lastError: null,
                    facebook: {
                        lastSuccessAt: null,
                        lastError: null,
                        fetchedCount: 0,
                        tokenValid: true,
                    },
                    instagram: {
                        lastSuccessAt: null,
                        lastError: null,
                        fetchedCount: 0,
                        tokenValid: true,
                    },
                },
            })
                .catch(() => { });
        }
        else {
            const stateUpdate = {};
            if (platforms.includes(social_media_post_schema_1.SocialPlatform.FACEBOOK)) {
                stateUpdate.facebook = {
                    lastSuccessAt: null,
                    lastError: null,
                    fetchedCount: 0,
                    tokenValid: true,
                };
            }
            if (platforms.includes(social_media_post_schema_1.SocialPlatform.INSTAGRAM)) {
                stateUpdate.instagram = {
                    lastSuccessAt: null,
                    lastError: null,
                    fetchedCount: 0,
                    tokenValid: true,
                };
            }
            if (Object.keys(stateUpdate).length > 0) {
                await this.syncStateModel
                    .updateOne({ key: stateKey }, { $set: stateUpdate })
                    .catch(() => { });
            }
        }
        return res?.deletedCount || 0;
    }
    async getLiveBroadcast(tenant) {
        const { liveUrl, liveUntil } = tenant.branding || {};
        if (liveUrl && liveUntil && Date.parse(liveUntil) > Date.now() &&
            /^https:\/\/(?:[a-z0-9-]+\.)*(?:facebook\.com|fb\.watch|instagram\.com|youtube\.com|youtu\.be)\//i.test(liveUrl)) {
            return { url: liveUrl };
        }
        const config = (0, social_token_crypto_1.sanitizeSocialIntegration)(tenant.socialIntegration);
        if (!config.enabled || !config.facebookPageId || !config.accessTokenConfigured)
            return { url: '' };
        const key = String(tenant._id) + ':' + config.facebookPageId;
        const cached = this.liveCache.get(key);
        if (cached && cached.expires > Date.now())
            return cached.result;
        const result = this.facebookLive(tenant, config.graphVersion, config.facebookPageId)
            .catch(() => ({ url: '' }));
        this.liveCache.set(key, { expires: Date.now() + 45000, result });
        return result;
    }
    async facebookLive(tenant, version, pageId) {
        const token = (0, social_token_crypto_1.decryptSocialToken)(tenant.socialIntegration?.metaAccessTokenEncrypted, this.getCryptoSeed());
        if (!token)
            return { url: '' };
        const params = new URLSearchParams({ fields: 'id,status,permalink_url', broadcast_status: '["LIVE"]', limit: '5' });
        const endpoint = 'https://graph.facebook.com/' + encodeURIComponent(version) + '/' + encodeURIComponent(pageId) + '/live_videos?' + params;
        const feed = await this.fetchGraphPage(endpoint, token);
        const live = feed.data?.find((row) => row.status === 'LIVE');
        if (!live)
            return { url: '' };
        const url = new URL(live.permalink_url || '/watch/?v=' + encodeURIComponent(live.id), 'https://www.facebook.com');
        return { url: url.protocol === 'https:' && /(^|\.)facebook\.com$/.test(url.hostname) ? url.href : '' };
    }
    async getPosts(tenant, query) {
        const page = Math.max(1, Number(query.page || 1));
        const limit = Math.min(50, Math.max(1, Number(query.limit || 12)));
        const skip = (page - 1) * limit;
        const safeSocial = (0, social_token_crypto_1.sanitizeSocialIntegration)(tenant.socialIntegration);
        const hasFb = Boolean(safeSocial.facebookPageId);
        const hasIg = Boolean(safeSocial.instagramBusinessId);
        const hasCredentials = safeSocial.accessTokenConfigured && (hasFb || hasIg);
        if (!safeSocial.enabled || !hasCredentials) {
            return {
                items: [],
                total: 0,
                page,
                limit,
                hasMore: false,
                lastSyncedAt: null,
                tenantSlug: tenant.slug,
                configured: false,
                enabled: safeSocial.enabled,
            };
        }
        if ((query.platform === 'facebook' && !hasFb) ||
            (query.platform === 'instagram' && !hasIg)) {
            return {
                items: [],
                total: 0,
                page,
                limit,
                hasMore: false,
                lastSyncedAt: null,
                tenantSlug: tenant.slug,
                configured: false,
                enabled: safeSocial.enabled,
            };
        }
        const activePlatforms = [];
        if (hasFb)
            activePlatforms.push(social_media_post_schema_1.SocialPlatform.FACEBOOK);
        if (hasIg)
            activePlatforms.push(social_media_post_schema_1.SocialPlatform.INSTAGRAM);
        const filter = {
            tenantId: tenant._id,
            isActive: true,
        };
        if (query.platform === 'facebook' || query.platform === 'instagram') {
            filter.platform = query.platform;
        }
        else if (activePlatforms.length > 0 && activePlatforms.length < 2) {
            filter.platform = { $in: activePlatforms };
        }
        const stateKey = this.getStateKey(tenant._id);
        const [items, total, syncState] = await Promise.all([
            this.postModel
                .find(filter)
                .sort({ publishedAt: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .select('-__v')
                .lean(),
            this.postModel.countDocuments(filter),
            this.syncStateModel.findOne({ key: stateKey }).lean(),
        ]);
        const mediaProxyUrl = (postId, slot, carouselIndex) => {
            const params = new URLSearchParams({
                tenant: tenant.slug,
                slot,
            });
            if (carouselIndex !== undefined) {
                params.set('carouselIndex', String(carouselIndex));
            }
            return `/api/social-media/media/${encodeURIComponent(postId)}?${params.toString()}`;
        };
        const postsWithProxyMedia = items.map((post) => {
            const postId = post._id.toString();
            return {
                ...post,
                mediaUrl: post.mediaUrl ? mediaProxyUrl(postId, 'media') : null,
                thumbnailUrl: post.thumbnailUrl
                    ? mediaProxyUrl(postId, 'thumbnail')
                    : null,
                carouselItems: (post.carouselItems || []).map((item, index) => ({
                    ...item,
                    mediaUrl: item.mediaUrl
                        ? mediaProxyUrl(postId, 'media', index)
                        : null,
                    thumbnailUrl: item.thumbnailUrl
                        ? mediaProxyUrl(postId, 'thumbnail', index)
                        : null,
                })),
            };
        });
        return {
            items: postsWithProxyMedia,
            total,
            page,
            limit,
            hasMore: skip + items.length < total,
            lastSyncedAt: syncState?.lastSyncSuccessAt || null,
            tenantSlug: tenant.slug,
            configured: true,
            enabled: true,
        };
    }
    async getStatusForTenantId(tenantId) {
        const tenant = await this.tenantModel.findById(tenantId);
        if (!tenant) {
            throw new common_1.NotFoundException('Tenant not found');
        }
        return this.getStatusForTenant(tenant);
    }
    async getStatusForTenant(tenant) {
        const tenantIdStr = tenant._id.toString();
        const stateKey = this.getStateKey(tenant._id);
        const safeSocial = (0, social_token_crypto_1.sanitizeSocialIntegration)(tenant.socialIntegration);
        const [syncState, totalCount, fbCount, igCount] = await Promise.all([
            this.syncStateModel.findOne({ key: stateKey }).lean(),
            this.postModel.countDocuments({ tenantId: tenant._id, isActive: true }),
            this.postModel.countDocuments({
                tenantId: tenant._id,
                isActive: true,
                platform: social_media_post_schema_1.SocialPlatform.FACEBOOK,
            }),
            this.postModel.countDocuments({
                tenantId: tenant._id,
                isActive: true,
                platform: social_media_post_schema_1.SocialPlatform.INSTAGRAM,
            }),
        ]);
        return {
            tenantId: tenantIdStr,
            tenantSlug: tenant.slug,
            configured: {
                enabled: safeSocial.enabled,
                graphVersion: safeSocial.graphVersion,
                facebookPageId: safeSocial.facebookPageId,
                instagramBusinessId: safeSocial.instagramBusinessId,
                facebookPageConfigured: Boolean(safeSocial.facebookPageId),
                instagramAccountConfigured: Boolean(safeSocial.instagramBusinessId),
                accessTokenConfigured: safeSocial.accessTokenConfigured,
                tokenHint: safeSocial.tokenHint,
            },
            syncIntervalMs: safeSocial.syncIntervalMs,
            isSyncing: this.syncingTenants.has(tenantIdStr),
            rateLimitUntil: this.rateLimitUntilByTenant.get(tenantIdStr) ||
                syncState?.rateLimitUntil ||
                null,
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
    __param(2, (0, mongoose_1.InjectModel)(tenant_schema_1.Tenant.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        config_1.ConfigService,
        notifications_service_1.NotificationsService])
], SocialMediaService);
//# sourceMappingURL=social-media.service.js.map