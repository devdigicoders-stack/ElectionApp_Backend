import {
  Injectable,
  Logger,
  BadGatewayException,
  BadRequestException,
  ForbiddenException,
  NotFoundException,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Readable } from 'node:stream';
import {
  SocialCarouselItem,
  SocialMediaPost,
  SocialMediaPostDocument,
  SocialMediaType,
  SocialPlatform,
} from './social-media-post.schema';
import {
  PlatformSyncMetrics,
  SocialSyncState,
  SocialSyncStateDocument,
} from './social-sync-state.schema';
import { QuerySocialPostsDto } from './social-media.dto';
import { Tenant, TenantDocument } from '../tenants/tenant.schema';
import {
  decryptSocialToken,
  sanitizeSocialIntegration,
} from './social-token.crypto';
import { NotificationsService } from '../notifications/notifications.service';

interface NormalizedSocialPost {
  platform: SocialPlatform;
  originalPostId: string;
  mediaType: SocialMediaType;
  caption: string;
  mediaUrl: string | null;
  thumbnailUrl: string | null;
  carouselItems: SocialCarouselItem[];
  permalink: string;
  publishedAt: Date;
}

interface MetaGraphErrorPayload {
  error?: {
    message?: string;
    type?: string;
    code?: number;
    error_subcode?: number;
  };
}

const TOKEN_ERROR_CODES = new Set([190]);
const RATE_LIMIT_ERROR_CODES = new Set([4, 17, 32, 613]);
const MAX_PAGES_PER_SYNC = 4;
const PAGE_FETCH_LIMIT = 25;
const REQUEST_TIMEOUT_MS = 12000;
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;
const SCHEDULER_TICK_MS = 15000;

@Injectable()
export class SocialMediaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(SocialMediaService.name);
  private syncTimer: NodeJS.Timeout | null = null;
  private readonly syncingTenants = new Set<string>();
  private readonly lastTickByTenant = new Map<string, number>();
  private readonly rateLimitUntilByTenant = new Map<string, Date>();
  private readonly refreshingPosts = new Map<string, Promise<any>>();

  constructor(
    @InjectModel(SocialMediaPost.name)
    private readonly postModel: Model<SocialMediaPostDocument>,
    @InjectModel(SocialSyncState.name)
    private readonly syncStateModel: Model<SocialSyncStateDocument>,
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,
    private readonly configService: ConfigService,
    private readonly notificationsService: NotificationsService,
  ) {}

  onModuleInit(): void {
    const isTestEnv =
      process.env.NODE_ENV === 'test' || Boolean(process.env.VITEST);
    if (isTestEnv) return;

    void this.bootstrapAndStartScheduler().catch((err) => {
      this.logger.warn(
        `Social media scheduler initialization warning: ${this.sanitizeErrorMessage(err)}`,
      );
    });
  }

  onModuleDestroy(): void {
    if (this.syncTimer) {
      clearInterval(this.syncTimer);
      this.syncTimer = null;
    }
  }

  private getCryptoSeed(): string {
    return (
      this.configService.get<string>('META_TOKEN_ENCRYPTION_KEY')?.trim() ||
      this.configService.get<string>('JWT_SECRET')?.trim() ||
      ''
    );
  }

  private getDefaultGraphVersion(): string {
    return (
      this.configService.get<string>('META_GRAPH_VERSION')?.trim() || 'v27.0'
    );
  }

  private getDefaultSyncIntervalMs(): number {
    const raw = Number(
      this.configService.get<string>('SOCIAL_SYNC_INTERVAL') || 60000,
    );
    if (!Number.isFinite(raw) || raw < 15000) return 60000;
    return Math.floor(raw);
  }

  private async bootstrapAndStartScheduler(): Promise<void> {
    // Drop legacy global unique index if upgrading from single-tenant schema
    await this.postModel.collection
      .dropIndex('platform_1_originalPostId_1')
      .catch(() => {});
    await this.postModel.syncIndexes().catch(() => {});

    // Remove any legacy unscoped posts (without tenantId) so they can never leak to another tenant.
    // Social media credentials must be configured per-tenant exclusively via Superadmin (never seeded from .env).
    await this.postModel
      .deleteMany({
        $or: [{ tenantId: { $exists: false } }, { tenantId: null }],
      } as any)
      .catch(() => {});

    await this.syncAllDueTenants({ trigger: 'startup' });

    this.syncTimer = setInterval(() => {
      void this.syncAllDueTenants({ trigger: 'interval' }).catch((err) => {
        this.logger.warn(
          `Scheduled social media sync tick failed: ${this.sanitizeErrorMessage(err)}`,
        );
      });
    }, SCHEDULER_TICK_MS);

    if (typeof this.syncTimer.unref === 'function') {
      this.syncTimer.unref();
    }

    this.logger.log(
      `Multi-tenant social media auto-sync initialized (tick: ${SCHEDULER_TICK_MS}ms)`,
    );
  }

  sanitizeErrorMessage(input: unknown): string {
    const raw =
      input instanceof Error
        ? input.message
        : typeof input === 'string'
          ? input
          : 'Unknown Meta Graph API error';
    return raw
      .replace(/access_token=[^&\s]+/gi, 'access_token=[REDACTED]')
      .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [REDACTED]')
      .replace(/EAA[A-Za-z0-9]{12,}/g, '[REDACTED_META_TOKEN]');
  }

  private async fetchGraphPage(url: string, accessToken: string): Promise<any> {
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

      const body = (await response.json().catch(() => ({}))) as any;

      if (!response.ok || body?.error) {
        const graphErr = (body as MetaGraphErrorPayload)?.error;
        const code = graphErr?.code;
        const subcode = graphErr?.error_subcode;
        const rawMsg =
          graphErr?.message || `Meta Graph API HTTP ${response.status}`;

        const error = new Error(this.sanitizeErrorMessage(rawMsg)) as Error & {
          metaCode?: number;
          metaSubcode?: number;
          httpStatus?: number;
          isTokenError?: boolean;
          isRateLimit?: boolean;
        };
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
    } finally {
      clearTimeout(timeout);
    }
  }

  private async fetchMediaUrl(
    url: string,
    platform: SocialPlatform,
    range?: string,
  ): Promise<Response> {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      throw new BadGatewayException('Invalid social media asset URL');
    }

    const host = parsedUrl.hostname.toLowerCase();
    const isAllowedHost =
      host.endsWith('.cdninstagram.com') ||
      host === 'cdninstagram.com' ||
      host.endsWith('.fbcdn.net') ||
      host === 'fbcdn.net' ||
      host.endsWith('.fbcdn.com') ||
      host === 'fbcdn.com';
    if (parsedUrl.protocol !== 'https:' || !isAllowedHost) {
      throw new BadGatewayException('Unsupported social media asset host');
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const headers: Record<string, string> = {
      Accept: '*/*',
      'User-Agent': 'Mozilla/5.0 (compatible; ElectionDemoMediaProxy/1.0)',
      Referer:
        platform === SocialPlatform.INSTAGRAM
          ? 'https://www.instagram.com/'
          : 'https://www.facebook.com/',
    };
    if (range) headers.Range = range;

    try {
      return await fetch(url, {
        method: 'GET',
        headers,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }
  }

  private mediaUrlForPost(
    post: any,
    slot: 'media' | 'thumbnail',
    carouselIndex?: number,
  ): string | null {
    if (carouselIndex !== undefined) {
      const item = post.carouselItems?.[carouselIndex];
      if (!item) return null;
      return slot === 'thumbnail'
        ? item.thumbnailUrl ||
            (item.mediaType === 'IMAGE' ? item.mediaUrl : null)
        : item.mediaUrl || null;
    }

    if (slot === 'thumbnail') {
      return (
        post.thumbnailUrl ||
        (post.mediaType === SocialMediaType.IMAGE ? post.mediaUrl : null)
      );
    }
    return post.mediaUrl || null;
  }

  private async refreshPostMedia(
    tenant: TenantDocument,
    post: any,
  ): Promise<any> {
    const refreshKey = `${tenant._id}:${post._id}`;
    const pending = this.refreshingPosts.get(refreshKey);
    if (pending) return pending;

    const refresh = this.fetchAndStoreFreshPostMedia(tenant, post).finally(() => {
      this.refreshingPosts.delete(refreshKey);
    });
    this.refreshingPosts.set(refreshKey, refresh);
    return refresh;
  }

  private async fetchAndStoreFreshPostMedia(
    tenant: TenantDocument,
    post: any,
  ): Promise<any> {
    const rawSocial = (tenant.socialIntegration || {}) as Record<string, any>;
    const safeSocial = sanitizeSocialIntegration(rawSocial);
    const accessToken = decryptSocialToken(
      rawSocial.metaAccessTokenEncrypted,
      this.getCryptoSeed(),
    );
    if (!safeSocial.enabled || !accessToken) {
      throw new ForbiddenException('Social media integration is not configured');
    }

    const fields =
      post.platform === SocialPlatform.INSTAGRAM
        ? 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}'
        : 'id,message,created_time,full_picture,permalink_url,attachments{media,type,url,description,title,target,subattachments{media,type,url,target}}';
    const graphUrl = new URL(
      `https://graph.facebook.com/${encodeURIComponent(safeSocial.graphVersion)}/${encodeURIComponent(post.originalPostId)}`,
    );
    graphUrl.searchParams.set('fields', fields);

    const rawPost = await this.fetchGraphPage(graphUrl.toString(), accessToken);
    const normalized =
      post.platform === SocialPlatform.INSTAGRAM
        ? this.normalizeInstagramPost(rawPost)
        : this.normalizeFacebookPost(rawPost);
    if (!normalized) {
      throw new BadGatewayException('Meta did not return refreshed post media');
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

  async getMediaStream(
    tenant: TenantDocument,
    postId: string,
    slot: 'media' | 'thumbnail',
    carouselIndexValue?: string,
    range?: string,
  ): Promise<{
    stream: Readable;
    status: number;
    contentType?: string;
    contentLength?: string;
    contentRange?: string;
    acceptRanges?: string;
  }> {
    if (!Types.ObjectId.isValid(postId)) {
      throw new BadRequestException('Invalid social post ID');
    }
    if (slot !== 'media' && slot !== 'thumbnail') {
      throw new BadRequestException('Invalid media variant');
    }

    const postFilter = {
      _id: new Types.ObjectId(postId),
      tenantId: tenant._id,
      isActive: true,
    };
    let post = await this.postModel.findOne(postFilter).lean();
    if (!post) throw new NotFoundException('Social post not found');

    const parsedCarouselIndex =
      carouselIndexValue && /^\d+$/.test(carouselIndexValue)
        ? Number(carouselIndexValue)
        : undefined;
    let mediaUrl = this.mediaUrlForPost(post, slot, parsedCarouselIndex);
    if (!mediaUrl) throw new NotFoundException('Social media asset not found');

    let response = await this.fetchMediaUrl(mediaUrl, post.platform, range);
    if (response.status === 403 || response.status === 404) {
      await response.body?.cancel();
      const refreshedPost = await this.refreshPostMedia(tenant, post);
      if (!refreshedPost) {
        throw new NotFoundException('Refreshed social post is unavailable');
      }
      const refreshedMediaUrl = this.mediaUrlForPost(
        refreshedPost,
        slot,
        parsedCarouselIndex,
      );
      if (!refreshedMediaUrl) {
        throw new NotFoundException('Refreshed media is unavailable');
      }
      response = await this.fetchMediaUrl(
        refreshedMediaUrl,
        refreshedPost.platform,
        range,
      );
    }

    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new BadGatewayException(
        `Social media provider returned HTTP ${response.status}`,
      );
    }

    return {
      stream: Readable.fromWeb(response.body as any),
      status: response.status,
      contentType: response.headers.get('content-type') || undefined,
      contentLength: response.headers.get('content-length') || undefined,
      contentRange: response.headers.get('content-range') || undefined,
      acceptRanges: response.headers.get('accept-ranges') || undefined,
    };
  }

  normalizeFacebookPost(raw: any): NormalizedSocialPost | null {
    if (!raw?.id || !raw?.permalink_url) return null;

    const attachments: any[] = Array.isArray(raw.attachments?.data)
      ? raw.attachments.data
      : [];
    const primaryAttachment = attachments[0] || {};
    const subAttachments: any[] = Array.isArray(
      primaryAttachment?.subattachments?.data,
    )
      ? primaryAttachment.subattachments.data
      : [];

    const carouselItems: SocialCarouselItem[] = [];
    for (let idx = 0; idx < subAttachments.length; idx += 1) {
      const sub = subAttachments[idx];
      const isVideo =
        Boolean(sub?.media?.source) ||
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

    let mediaType = SocialMediaType.TEXT;
    let mediaUrl: string | null = null;
    let thumbnailUrl: string | null = null;

    const attachmentType = String(primaryAttachment?.type || '').toLowerCase();
    const attachmentVideoSrc = primaryAttachment?.media?.source || null;
    const attachmentImageSrc = primaryAttachment?.media?.image?.src || null;

    if (carouselItems.length > 0) {
      mediaType =
        carouselItems.length > 1
          ? SocialMediaType.CAROUSEL_ALBUM
          : carouselItems[0].mediaType === 'VIDEO'
            ? SocialMediaType.VIDEO
            : SocialMediaType.IMAGE;
      mediaUrl = carouselItems[0].mediaUrl;
      thumbnailUrl = carouselItems[0].thumbnailUrl || raw.full_picture || null;
    } else if (attachmentVideoSrc || attachmentType.includes('video')) {
      mediaType = SocialMediaType.VIDEO;
      mediaUrl = attachmentVideoSrc || raw.full_picture || null;
      thumbnailUrl = attachmentImageSrc || raw.full_picture || null;
    } else if (raw.full_picture || attachmentImageSrc) {
      mediaType = SocialMediaType.IMAGE;
      mediaUrl = raw.full_picture || attachmentImageSrc || null;
      thumbnailUrl = mediaUrl;
    } else if (primaryAttachment?.url) {
      mediaType = SocialMediaType.LINK;
      mediaUrl = null;
    }

    const caption = String(
      raw.message ||
        primaryAttachment?.description ||
        primaryAttachment?.title ||
        '',
    ).trim();

    const parsedDate = raw.created_time
      ? new Date(raw.created_time)
      : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date()
      : parsedDate;

    return {
      platform: SocialPlatform.FACEBOOK,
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

  normalizeInstagramPost(raw: any): NormalizedSocialPost | null {
    if (!raw?.id || !raw?.permalink) return null;

    const rawMediaType = String(raw.media_type || 'IMAGE').toUpperCase();
    const children: any[] = Array.isArray(raw.children?.data)
      ? raw.children.data
      : [];

    const carouselItems: SocialCarouselItem[] = children
      .map((child, idx) => {
        const childType =
          String(child?.media_type || '').toUpperCase() === 'VIDEO'
            ? 'VIDEO'
            : 'IMAGE';
        const url = child?.media_url || child?.thumbnail_url || '';
        if (!url) return null;
        return {
          id: String(child?.id || `${raw.id}-child-${idx}`),
          mediaType: childType,
          mediaUrl: url,
          thumbnailUrl: child?.thumbnail_url || null,
        } as SocialCarouselItem;
      })
      .filter((c): c is SocialCarouselItem => c !== null);

    let mediaType = SocialMediaType.IMAGE;
    if (rawMediaType === 'CAROUSEL_ALBUM' && carouselItems.length > 0) {
      mediaType = SocialMediaType.CAROUSEL_ALBUM;
    } else if (rawMediaType === 'VIDEO') {
      mediaType = String(raw.permalink).includes('/reel/')
        ? SocialMediaType.REEL
        : SocialMediaType.VIDEO;
    }

    const mediaUrl =
      mediaType === SocialMediaType.CAROUSEL_ALBUM
        ? carouselItems[0]?.mediaUrl || raw.media_url || null
        : raw.media_url || raw.thumbnail_url || null;

    const thumbnailUrl =
      mediaType === SocialMediaType.CAROUSEL_ALBUM
        ? carouselItems[0]?.thumbnailUrl || raw.thumbnail_url || mediaUrl
        : raw.thumbnail_url ||
          (mediaType === SocialMediaType.IMAGE ? mediaUrl : null);

    const parsedDate = raw.timestamp ? new Date(raw.timestamp) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date()
      : parsedDate;

    return {
      platform: SocialPlatform.INSTAGRAM,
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

  private async fetchFacebookPosts(
    graphVersion: string,
    pageId: string,
    accessToken: string,
  ): Promise<NormalizedSocialPost[]> {
    const fields =
      'id,message,created_time,full_picture,permalink_url,attachments{media,type,url,description,title,target,subattachments{media,type,url,target}}';
    let nextUrl: string | null =
      `https://graph.facebook.com/${encodeURIComponent(graphVersion)}/${encodeURIComponent(pageId)}/posts?${new URLSearchParams(
        { fields, limit: String(PAGE_FETCH_LIMIT) },
      )}`;

    const collected: NormalizedSocialPost[] = [];
    let pageCount = 0;

    while (nextUrl && pageCount < MAX_PAGES_PER_SYNC) {
      const payload = await this.fetchGraphPage(nextUrl, accessToken);
      const rows = Array.isArray(payload?.data) ? payload.data : [];

      for (const row of rows) {
        const normalized = this.normalizeFacebookPost(row);
        if (normalized) collected.push(normalized);
      }

      nextUrl =
        typeof payload?.paging?.next === 'string' ? payload.paging.next : null;
      pageCount += 1;
    }

    return collected;
  }

  private async fetchInstagramPosts(
    graphVersion: string,
    igId: string,
    accessToken: string,
  ): Promise<NormalizedSocialPost[]> {
    const fields =
      'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}';
    let nextUrl: string | null =
      `https://graph.facebook.com/${encodeURIComponent(graphVersion)}/${encodeURIComponent(igId)}/media?fields=${fields}&limit=${PAGE_FETCH_LIMIT}`;

    const collected: NormalizedSocialPost[] = [];
    let pageCount = 0;

    while (nextUrl && pageCount < MAX_PAGES_PER_SYNC) {
      const payload = await this.fetchGraphPage(nextUrl, accessToken);
      const rows = Array.isArray(payload?.data) ? payload.data : [];

      for (const row of rows) {
        const normalized = this.normalizeInstagramPost(row);
        if (normalized) collected.push(normalized);
      }

      nextUrl =
        typeof payload?.paging?.next === 'string' ? payload.paging.next : null;
      pageCount += 1;
    }

    return collected;
  }

  private async upsertPosts(
    tenantId: Types.ObjectId,
    posts: NormalizedSocialPost[],
  ): Promise<number> {
    if (!posts.length) return 0;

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

  private getStateKey(tenantId: Types.ObjectId | string): string {
    return `tenant:${tenantId.toString()}`;
  }

  async syncAllDueTenants(
    options: { trigger?: 'startup' | 'interval' | 'manual' } = {},
  ) {
    const trigger = options.trigger || 'interval';
    const tenants = await this.tenantModel.find({
      status: { $ne: 'suspended' },
      'socialIntegration.enabled': true,
    } as any);

    const nowMs = Date.now();
    const results: any[] = [];

    for (const tenant of tenants) {
      const tenantKey = tenant._id.toString();
      const safe = sanitizeSocialIntegration(tenant.socialIntegration);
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

  async syncTenantById(
    tenantId: string,
    options: { trigger?: 'startup' | 'interval' | 'manual'; ignoreDisabled?: boolean } = {},
  ) {
    const tenant = await this.tenantModel.findById(tenantId);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return this.syncTenant(tenant, {
      trigger: options.trigger || 'manual',
      ignoreDisabled: options.ignoreDisabled ?? true,
    });
  }

  async syncTenant(
    tenant: TenantDocument,
    options: {
      trigger?: 'startup' | 'interval' | 'manual';
      ignoreDisabled?: boolean;
    } = {},
  ) {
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
    if (
      trigger === 'interval' &&
      rateLimitUntil &&
      Date.now() < rateLimitUntil.getTime()
    ) {
      return {
        skipped: true,
        tenantSlug: tenant.slug,
        reason: 'Rate limit backoff active; retaining cached posts',
        rateLimitUntil,
      };
    }

    const rawSocial = (tenant.socialIntegration || {}) as Record<string, any>;
    const safeSocial = sanitizeSocialIntegration(rawSocial);

    if (!options.ignoreDisabled && !safeSocial.enabled) {
      return {
        skipped: true,
        tenantSlug: tenant.slug,
        reason: 'Social media sync is disabled for this tenant',
      };
    }

    const accessToken = decryptSocialToken(
      rawSocial.metaAccessTokenEncrypted,
      this.getCryptoSeed(),
    );

    if (!accessToken) {
      const msg =
        'Meta Page Access Token is not configured for this tenant.';
      await this.syncStateModel.findOneAndUpdate(
        { key: stateKey },
        {
          $set: {
            tenantId: tenant._id,
            lastSyncCompletedAt: new Date(),
            lastError: msg,
          },
        },
        { upsert: true },
      );
      return { skipped: true, tenantSlug: tenant.slug, reason: msg };
    }

    if (!safeSocial.facebookPageId && !safeSocial.instagramBusinessId) {
      const msg =
        'Neither Facebook Page ID nor Instagram Business ID is configured for this tenant.';
      await this.syncStateModel.findOneAndUpdate(
        { key: stateKey },
        {
          $set: {
            tenantId: tenant._id,
            lastSyncCompletedAt: new Date(),
            lastError: msg,
          },
        },
        { upsert: true },
      );
      return { skipped: true, tenantSlug: tenant.slug, reason: msg };
    }

    this.syncingTenants.add(tenantIdStr);
    const startedAt = new Date();
    this.lastTickByTenant.set(tenantIdStr, startedAt.getTime());

    try {
      await this.syncStateModel.findOneAndUpdate(
        { key: stateKey },
        { $set: { tenantId: tenant._id, lastSyncStartedAt: startedAt } },
        { upsert: true },
      );

      const fbPromise = safeSocial.facebookPageId
        ? this.fetchFacebookPosts(
            safeSocial.graphVersion,
            safeSocial.facebookPageId,
            accessToken,
          )
        : Promise.resolve(null);

      const igPromise = safeSocial.instagramBusinessId
        ? this.fetchInstagramPosts(
            safeSocial.graphVersion,
            safeSocial.instagramBusinessId,
            accessToken,
          )
        : Promise.resolve(null);

      const [fbResult, igResult] = await Promise.allSettled([
        fbPromise,
        igPromise,
      ]);

      const now = new Date();
      let fbCount = 0;
      let igCount = 0;
      let hitRateLimit = false;
      const errors: string[] = [];

      const facebookMetrics: PlatformSyncMetrics = {
        lastSuccessAt: null,
        lastError: null,
        fetchedCount: 0,
        tokenValid: true,
      };

      const instagramMetrics: PlatformSyncMetrics = {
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

          // Send FCM notification for new Facebook posts
          if (fbCount > 0) {
            try {
              const newPosts = await this.postModel
                .find({
                  tenantId: tenant._id,
                  platform: SocialPlatform.FACEBOOK,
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
            } catch (err) {
              this.logger.warn('FCM notification for new Facebook posts failed', err);
            }
          }
        }
      } else {
        const err: any = fbResult.reason;
        const msg = err?.isTokenError
          ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update this tenant token.'
          : this.sanitizeErrorMessage(err);
        facebookMetrics.lastError = msg;
        facebookMetrics.tokenValid = !err?.isTokenError;
        if (err?.isRateLimit) hitRateLimit = true;
        errors.push(`Facebook: ${msg}`);
      }

      if (igResult.status === 'fulfilled') {
        if (Array.isArray(igResult.value)) {
          igCount = await this.upsertPosts(tenant._id, igResult.value);
          instagramMetrics.lastSuccessAt = now;
          instagramMetrics.fetchedCount = igCount;

          // Send FCM notification for new Instagram posts
          if (igCount > 0) {
            try {
              const newPosts = await this.postModel
                .find({
                  tenantId: tenant._id,
                  platform: SocialPlatform.INSTAGRAM,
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
            } catch (err) {
              this.logger.warn('FCM notification for new Instagram posts failed', err);
            }
          }
        }
      } else {
        const err: any = igResult.reason;
        const msg = err?.isTokenError
          ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update this tenant token.'
          : this.sanitizeErrorMessage(err);
        instagramMetrics.lastError = msg;
        instagramMetrics.tokenValid = !err?.isTokenError;
        if (err?.isRateLimit) hitRateLimit = true;
        errors.push(`Instagram: ${msg}`);
      }

      let nextRateLimitUntil: Date | null = null;
      if (hitRateLimit) {
        nextRateLimitUntil = new Date(Date.now() + RATE_LIMIT_COOLDOWN_MS);
        this.rateLimitUntilByTenant.set(tenantIdStr, nextRateLimitUntil);
      } else if (
        (fbResult.status === 'fulfilled' && fbResult.value !== null) ||
        (igResult.status === 'fulfilled' && igResult.value !== null)
      ) {
        this.rateLimitUntilByTenant.delete(tenantIdStr);
      }

      const existingState = await this.syncStateModel.findOne({ key: stateKey });
      const anySuccess =
        (fbResult.status === 'fulfilled' && fbResult.value !== null) ||
        (igResult.status === 'fulfilled' && igResult.value !== null);

      await this.syncStateModel.findOneAndUpdate(
        { key: stateKey },
        {
          $set: {
            tenantId: tenant._id,
            lastSyncCompletedAt: now,
            lastSyncSuccessAt: anySuccess
              ? now
              : existingState?.lastSyncSuccessAt || null,
            lastError: errors.length > 0 ? errors.join(' | ') : null,
            rateLimitUntil: nextRateLimitUntil,
            facebook: {
              lastSuccessAt:
                facebookMetrics.lastSuccessAt ||
                existingState?.facebook?.lastSuccessAt ||
                null,
              lastError: facebookMetrics.lastError,
              fetchedCount:
                fbResult.status === 'fulfilled' && fbResult.value !== null
                  ? fbCount
                  : existingState?.facebook?.fetchedCount || 0,
              tokenValid: facebookMetrics.tokenValid,
            },
            instagram: {
              lastSuccessAt:
                instagramMetrics.lastSuccessAt ||
                existingState?.instagram?.lastSuccessAt ||
                null,
              lastError: instagramMetrics.lastError,
              fetchedCount:
                igResult.status === 'fulfilled' && igResult.value !== null
                  ? igCount
                  : existingState?.instagram?.fetchedCount || 0,
              tokenValid: instagramMetrics.tokenValid,
            },
          },
        },
        { upsert: true },
      );

      if (errors.length > 0) {
        this.logger.warn(
          `Social sync [${tenant.slug}] (${trigger}) partial/failed — FB: ${fbCount}, IG: ${igCount}. Errors: ${errors.join(' | ')}`,
        );
      } else {
        this.logger.log(
          `Social sync [${tenant.slug}] (${trigger}) succeeded — FB: ${fbCount}, IG: ${igCount}`,
        );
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
    } finally {
      this.syncingTenants.delete(tenantIdStr);
    }
  }

  async purgeTenantPosts(
    tenantId: Types.ObjectId | string,
    platforms?: SocialPlatform[],
  ): Promise<number> {
    const objId =
      typeof tenantId === 'string' && Types.ObjectId.isValid(tenantId)
        ? new Types.ObjectId(tenantId)
        : tenantId;
    const filter: Record<string, any> = {
      $or: [{ tenantId: objId }, { tenantId: String(tenantId) }],
    };
    if (Array.isArray(platforms) && platforms.length > 0) {
      filter.platform = { $in: platforms };
    }
    const res = await this.postModel.deleteMany(filter as any);

    const stateKey = this.getStateKey(objId as Types.ObjectId);
    if (!platforms || platforms.length === 0 || platforms.length >= 2) {
      await this.syncStateModel
        .updateOne(
          { key: stateKey },
          {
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
          },
        )
        .catch(() => {});
    } else {
      const stateUpdate: Record<string, any> = {};
      if (platforms.includes(SocialPlatform.FACEBOOK)) {
        stateUpdate.facebook = {
          lastSuccessAt: null,
          lastError: null,
          fetchedCount: 0,
          tokenValid: true,
        };
      }
      if (platforms.includes(SocialPlatform.INSTAGRAM)) {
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
          .catch(() => {});
      }
    }

    return res?.deletedCount || 0;
  }

  private liveCache = new Map<string, { expires: number; result: Promise<{ url: string }> }>();

  async getLiveBroadcast(tenant: TenantDocument) {
    const { liveUrl, liveUntil } = tenant.branding || {};
    if (liveUrl && liveUntil && Date.parse(liveUntil) > Date.now() &&
        /^https:\/\/(?:[a-z0-9-]+\.)*(?:facebook\.com|fb\.watch|instagram\.com|youtube\.com|youtu\.be)\//i.test(liveUrl)) {
      return { url: liveUrl };
    }
    const config = sanitizeSocialIntegration(tenant.socialIntegration);
    if (!config.enabled || !config.facebookPageId || !config.accessTokenConfigured) return { url: '' };
    const key = String(tenant._id) + ':' + config.facebookPageId;
    const cached = this.liveCache.get(key);
    if (cached && cached.expires > Date.now()) return cached.result;
    const result = this.facebookLive(tenant, config.graphVersion, config.facebookPageId)
      .catch(() => ({ url: '' }));
    this.liveCache.set(key, { expires: Date.now() + 45000, result });
    return result;
  }

  private async facebookLive(tenant: TenantDocument, version: string, pageId: string) {
    const token = decryptSocialToken(tenant.socialIntegration?.metaAccessTokenEncrypted, this.getCryptoSeed());
    if (!token) return { url: '' };
    const params = new URLSearchParams({ fields: 'id,status,permalink_url', broadcast_status: '["LIVE"]', limit: '5' });
    const endpoint = 'https://graph.facebook.com/' + encodeURIComponent(version) + '/' + encodeURIComponent(pageId) + '/live_videos?' + params;
    const feed = await this.fetchGraphPage(endpoint, token);
    const live = feed.data?.find((row: any) => row.status === 'LIVE');
    if (!live) return { url: '' };
    const url = new URL(live.permalink_url || '/watch/?v=' + encodeURIComponent(live.id), 'https://www.facebook.com');
    return { url: url.protocol === 'https:' && /(^|\.)facebook\.com$/.test(url.hostname) ? url.href : '' };
  }

  async getPosts(tenant: TenantDocument, query: QuerySocialPostsDto) {
    const page = Math.max(1, Number(query.page || 1));
    const limit = Math.min(50, Math.max(1, Number(query.limit || 12)));
    const skip = (page - 1) * limit;

    const safeSocial = sanitizeSocialIntegration(tenant.socialIntegration);
    const hasFb = Boolean(safeSocial.facebookPageId);
    const hasIg = Boolean(safeSocial.instagramBusinessId);
    const hasCredentials =
      safeSocial.accessTokenConfigured && (hasFb || hasIg);

    // If disabled or unconfigured for this tenant, NEVER serve stale cached posts.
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

    if (
      (query.platform === 'facebook' && !hasFb) ||
      (query.platform === 'instagram' && !hasIg)
    ) {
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

    const activePlatforms: SocialPlatform[] = [];
    if (hasFb) activePlatforms.push(SocialPlatform.FACEBOOK);
    if (hasIg) activePlatforms.push(SocialPlatform.INSTAGRAM);

    const filter: Record<string, unknown> = {
      tenantId: tenant._id,
      isActive: true,
    };
    if (query.platform === 'facebook' || query.platform === 'instagram') {
      filter.platform = query.platform;
    } else if (activePlatforms.length > 0 && activePlatforms.length < 2) {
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

    const mediaProxyUrl = (
      postId: string,
      slot: 'media' | 'thumbnail',
      carouselIndex?: number,
    ) => {
      const params = new URLSearchParams({
        tenant: tenant.slug,
        slot,
      });
      if (carouselIndex !== undefined) {
        params.set('carouselIndex', String(carouselIndex));
      }
      return `/api/social-media/media/${encodeURIComponent(postId)}?${params.toString()}`;
    };
    const postsWithProxyMedia = items.map((post: any) => {
      const postId = post._id.toString();
      return {
        ...post,
        mediaUrl: post.mediaUrl ? mediaProxyUrl(postId, 'media') : null,
        thumbnailUrl: post.thumbnailUrl
          ? mediaProxyUrl(postId, 'thumbnail')
          : null,
        carouselItems: (post.carouselItems || []).map(
          (item: SocialCarouselItem, index: number) => ({
            ...item,
            mediaUrl: item.mediaUrl
              ? mediaProxyUrl(postId, 'media', index)
              : null,
            thumbnailUrl: item.thumbnailUrl
              ? mediaProxyUrl(postId, 'thumbnail', index)
              : null,
          }),
        ),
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

  async getStatusForTenantId(tenantId: string) {
    const tenant = await this.tenantModel.findById(tenantId);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return this.getStatusForTenant(tenant);
  }

  async getStatusForTenant(tenant: TenantDocument) {
    const tenantIdStr = tenant._id.toString();
    const stateKey = this.getStateKey(tenant._id);
    const safeSocial = sanitizeSocialIntegration(tenant.socialIntegration);

    const [syncState, totalCount, fbCount, igCount] = await Promise.all([
      this.syncStateModel.findOne({ key: stateKey }).lean(),
      this.postModel.countDocuments({ tenantId: tenant._id, isActive: true }),
      this.postModel.countDocuments({
        tenantId: tenant._id,
        isActive: true,
        platform: SocialPlatform.FACEBOOK,
      }),
      this.postModel.countDocuments({
        tenantId: tenant._id,
        isActive: true,
        platform: SocialPlatform.INSTAGRAM,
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
      rateLimitUntil:
        this.rateLimitUntilByTenant.get(tenantIdStr) ||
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
}
