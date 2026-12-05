import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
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

@Injectable()
export class SocialMediaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(SocialMediaService.name);
  private syncTimer: NodeJS.Timeout | null = null;
  private isSyncing = false;
  private rateLimitUntil: Date | null = null;

  constructor(
    @InjectModel(SocialMediaPost.name)
    private readonly postModel: Model<SocialMediaPostDocument>,
    @InjectModel(SocialSyncState.name)
    private readonly syncStateModel: Model<SocialSyncStateDocument>,
    private readonly configService: ConfigService,
  ) {}

  onModuleInit(): void {
    const isTestEnv =
      process.env.NODE_ENV === 'test' || Boolean(process.env.VITEST);
    if (isTestEnv) return;

    const intervalMs = this.getSyncIntervalMs();

    // Perform initial non-blocking sync on startup
    void this.syncAll({ trigger: 'startup' }).catch((err) => {
      this.logger.warn(
        `Initial social media sync skipped/failed: ${this.sanitizeErrorMessage(err)}`,
      );
    });

    this.syncTimer = setInterval(() => {
      void this.syncAll({ trigger: 'interval' }).catch((err) => {
        this.logger.warn(
          `Scheduled social media sync failed: ${this.sanitizeErrorMessage(err)}`,
        );
      });
    }, intervalMs);

    if (typeof this.syncTimer.unref === 'function') {
      this.syncTimer.unref();
    }

    this.logger.log(
      `Social media auto-sync initialized (interval: ${intervalMs}ms)`,
    );
  }

  onModuleDestroy(): void {
    if (this.syncTimer) {
      clearInterval(this.syncTimer);
      this.syncTimer = null;
    }
  }

  private getGraphVersion(): string {
    return (
      this.configService.get<string>('META_GRAPH_VERSION')?.trim() || 'v27.0'
    );
  }

  private getFacebookPageId(): string {
    return (
      this.configService.get<string>('FACEBOOK_PAGE_ID')?.trim() || ''
    );
  }

  private getInstagramBusinessId(): string {
    return (
      this.configService.get<string>('INSTAGRAM_BUSINESS_ID')?.trim() || ''
    );
  }

  private getAccessToken(): string {
    return (
      this.configService.get<string>('META_ACCESS_TOKEN')?.trim() || ''
    );
  }

  private getSyncIntervalMs(): number {
    const raw = Number(
      this.configService.get<string>('SOCIAL_SYNC_INTERVAL') || 60000,
    );
    if (!Number.isFinite(raw) || raw < 15000) return 60000;
    return Math.floor(raw);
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

    if (carouselItems.length > 1) {
      mediaType = SocialMediaType.CAROUSEL_ALBUM;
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

    const parsedDate = raw.created_time ? new Date(raw.created_time) : new Date();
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
    accessToken: string,
  ): Promise<NormalizedSocialPost[]> {
    const version = this.getGraphVersion();
    const pageId = this.getFacebookPageId();
    if (!pageId) {
      throw new Error('FACEBOOK_PAGE_ID is not configured');
    }

    const fields =
      'id,message,created_time,full_picture,permalink_url,attachments';
    let nextUrl: string | null =
      `https://graph.facebook.com/${encodeURIComponent(version)}/${encodeURIComponent(pageId)}/posts?fields=${fields}&limit=${PAGE_FETCH_LIMIT}`;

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
    accessToken: string,
  ): Promise<NormalizedSocialPost[]> {
    const version = this.getGraphVersion();
    const igId = this.getInstagramBusinessId();
    if (!igId) {
      throw new Error('INSTAGRAM_BUSINESS_ID is not configured');
    }

    const fields =
      'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}';
    let nextUrl: string | null =
      `https://graph.facebook.com/${encodeURIComponent(version)}/${encodeURIComponent(igId)}/media?fields=${fields}&limit=${PAGE_FETCH_LIMIT}`;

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

  private async upsertPosts(posts: NormalizedSocialPost[]): Promise<number> {
    if (!posts.length) return 0;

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

  async syncAll(options: { trigger?: 'startup' | 'interval' | 'manual' } = {}) {
    const trigger = options.trigger || 'manual';

    if (this.isSyncing) {
      return {
        skipped: true,
        reason: 'Synchronization is already in progress',
      };
    }

    if (
      trigger === 'interval' &&
      this.rateLimitUntil &&
      Date.now() < this.rateLimitUntil.getTime()
    ) {
      return {
        skipped: true,
        reason: 'Rate limit backoff active; retaining cached posts',
        rateLimitUntil: this.rateLimitUntil,
      };
    }

    const accessToken = this.getAccessToken();
    if (!accessToken) {
      const msg = 'META_ACCESS_TOKEN is not configured in backend .env';
      await this.syncStateModel.findOneAndUpdate(
        { key: 'default' },
        {
          $set: {
            lastSyncCompletedAt: new Date(),
            lastError: msg,
          },
        },
        { upsert: true },
      );
      return { skipped: true, reason: msg };
    }

    this.isSyncing = true;
    const startedAt = new Date();

    try {
      await this.syncStateModel.findOneAndUpdate(
        { key: 'default' },
        { $set: { lastSyncStartedAt: startedAt } },
        { upsert: true },
      );

      const [fbResult, igResult] = await Promise.allSettled([
        this.fetchFacebookPosts(accessToken),
        this.fetchInstagramPosts(accessToken),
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
        fbCount = await this.upsertPosts(fbResult.value);
        facebookMetrics.lastSuccessAt = now;
        facebookMetrics.fetchedCount = fbCount;
      } else {
        const err: any = fbResult.reason;
        const msg = err?.isTokenError
          ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update META_ACCESS_TOKEN.'
          : this.sanitizeErrorMessage(err);
        facebookMetrics.lastError = msg;
        facebookMetrics.tokenValid = !err?.isTokenError;
        if (err?.isRateLimit) hitRateLimit = true;
        errors.push(`Facebook: ${msg}`);
      }

      if (igResult.status === 'fulfilled') {
        igCount = await this.upsertPosts(igResult.value);
        instagramMetrics.lastSuccessAt = now;
        instagramMetrics.fetchedCount = igCount;
      } else {
        const err: any = igResult.reason;
        const msg = err?.isTokenError
          ? 'Meta Page Access Token expired, invalid, or revoked (OAuth 190). Please update META_ACCESS_TOKEN.'
          : this.sanitizeErrorMessage(err);
        instagramMetrics.lastError = msg;
        instagramMetrics.tokenValid = !err?.isTokenError;
        if (err?.isRateLimit) hitRateLimit = true;
        errors.push(`Instagram: ${msg}`);
      }

      if (hitRateLimit) {
        this.rateLimitUntil = new Date(Date.now() + RATE_LIMIT_COOLDOWN_MS);
      } else if (fbResult.status === 'fulfilled' || igResult.status === 'fulfilled') {
        this.rateLimitUntil = null;
      }

      const existingState = await this.syncStateModel.findOne({ key: 'default' });
      const anySuccess =
        fbResult.status === 'fulfilled' || igResult.status === 'fulfilled';

      await this.syncStateModel.findOneAndUpdate(
        { key: 'default' },
        {
          $set: {
            lastSyncCompletedAt: now,
            lastSyncSuccessAt: anySuccess
              ? now
              : existingState?.lastSyncSuccessAt || null,
            lastError: errors.length > 0 ? errors.join(' | ') : null,
            rateLimitUntil: this.rateLimitUntil,
            facebook: {
              lastSuccessAt:
                facebookMetrics.lastSuccessAt ||
                existingState?.facebook?.lastSuccessAt ||
                null,
              lastError: facebookMetrics.lastError,
              fetchedCount:
                fbResult.status === 'fulfilled'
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
                igResult.status === 'fulfilled'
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
          `Social sync (${trigger}) partial/failed — FB: ${fbCount}, IG: ${igCount}. Errors: ${errors.join(' | ')}`,
        );
      } else {
        this.logger.log(
          `Social sync (${trigger}) succeeded — FB: ${fbCount}, IG: ${igCount}`,
        );
      }

      return {
        skipped: false,
        trigger,
        syncedAt: now,
        facebookCount: fbCount,
        instagramCount: igCount,
        errors,
      };
    } finally {
      this.isSyncing = false;
    }
  }

  async getPosts(query: QuerySocialPostsDto) {
    const page = Math.max(1, Number(query.page || 1));
    const limit = Math.min(50, Math.max(1, Number(query.limit || 12)));
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = { isActive: true };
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
        platform: SocialPlatform.FACEBOOK,
      }),
      this.postModel.countDocuments({
        isActive: true,
        platform: SocialPlatform.INSTAGRAM,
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
}
