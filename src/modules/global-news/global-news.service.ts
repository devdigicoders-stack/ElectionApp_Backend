import { Injectable, Logger, NotFoundException, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import Parser from 'rss-parser';
import { NotificationsService } from '../notifications/notifications.service';
import { GlobalNews, GlobalNewsDocument } from './global-news.schema';

export const NEWS_CATEGORIES = [
  'All News', 'Latest News', 'Breaking News', 'World News', 'National News',
  'Politics', 'Sports', 'Business', 'Finance', 'Technology', 'Entertainment',
  'Health', 'Education', 'Science', 'Crime', 'Environment', 'Lifestyle',
  'Agriculture', 'Automobile', 'State News', 'District News', 'Local News',
];

const RSS_FEED_REQUEST_SIZE = 100;

const GOOGLE_NEWS_TOPIC_MAP: Record<string, string> = {
  'World News': 'WORLD',
  'National News': 'NATION',
  'Business': 'BUSINESS',
  'Technology': 'TECHNOLOGY',
  'Entertainment': 'ENTERTAINMENT',
  'Sports': 'SPORTS',
  'Science': 'SCIENCE',
  'Health': 'HEALTH',
};

@Injectable()
export class GlobalNewsService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(GlobalNewsService.name);
  private readonly parser = new Parser({
    timeout: 10000,
    customFields: { item: ['media:content', 'media:thumbnail', 'content:encoded'] },
  });
  private cache = new Map<string, { ts: number; items: any[] }>();
  private articleMediaCache = new Map<string, { ts: number; media: { imageUrl: string; videoUrl: string } }>();
  private readonly CACHE_TTL_MS = 30 * 1000;
  private readonly POLL_INTERVAL_MS = 60 * 1000;
  private syncTimer: NodeJS.Timeout | null = null;
  private syncInProgress = false;

  constructor(
    @InjectModel(GlobalNews.name)
    private readonly globalNewsModel: Model<GlobalNewsDocument>,
    private readonly notificationsService: NotificationsService,
  ) {}

  onModuleInit(): void {
    if (process.env.NODE_ENV === 'test') return;

    void this.syncLatestNews();
    this.syncTimer = setInterval(() => {
      void this.syncLatestNews();
    }, this.POLL_INTERVAL_MS);
    this.syncTimer.unref();
  }

  onModuleDestroy(): void {
    if (this.syncTimer) {
      clearInterval(this.syncTimer);
      this.syncTimer = null;
    }
  }

  private buildGoogleNewsUrl(opts: { category?: string; query?: string; language?: string; country?: string }) {
    const lang = opts.language || 'en';
    const country = (opts.country || 'IN').toUpperCase();
    const ceid = `${country}:${lang}`;
    const hl = `${lang}-${country}`;
    const params = new URLSearchParams({
      hl,
      gl: country,
      ceid,
      num: String(RSS_FEED_REQUEST_SIZE),
    });

    if (opts.query) {
      params.set('q', opts.query);
      return `https://news.google.com/rss/search?${params.toString()}`;
    }
    const topic = opts.category ? GOOGLE_NEWS_TOPIC_MAP[opts.category] : null;
    if (topic) {
      return `https://news.google.com/rss/headlines/section/topic/${topic}?${params.toString()}`;
    }
    if (opts.category && opts.category !== 'All News' && opts.category !== 'Latest News') {
      params.set('q', opts.category);
      return `https://news.google.com/rss/search?${params.toString()}`;
    }
    return `https://news.google.com/rss?${params.toString()}`;
  }

  private mediaFieldUrl(value: any): string {
    if (typeof value === 'string') return value.trim();
    if (Array.isArray(value)) {
      for (const entry of value) {
        const found = this.mediaFieldUrl(entry);
        if (found) return found;
      }
      return '';
    }
    if (!value || typeof value !== 'object') return '';
    const attrs = value.$ || value;
    return [attrs.url, attrs.href, attrs.src, value.url, value.href]
      .find((candidate) => typeof candidate === 'string' && candidate.trim())?.trim() || '';
  }

  private resolveWebUrl(value: string, baseUrl: string): string {
    try {
      const url = new URL(value.replace(/&amp;/g, '&'), baseUrl);
      return ['http:', 'https:'].includes(url.protocol) ? url.toString() : '';
    } catch {
      return '';
    }
  }

  private readHtmlAttributes(tag: string): Record<string, string> {
    const attrs: Record<string, string> = {};
    const pattern = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(tag))) {
      attrs[match[1].toLowerCase()] = (match[2] || match[3] || match[4] || '').replace(/&amp;/g, '&');
    }
    return attrs;
  }

  private extractPageMedia(html: string, pageUrl: string) {
    let imageUrl = '';
    let videoUrl = '';
    const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
    for (const tag of metaTags) {
      const attrs = this.readHtmlAttributes(tag);
      const key = (attrs.property || attrs.name || attrs.itemprop || '').toLowerCase();
      const content = attrs.content || '';
      if (!content) continue;
      if (!imageUrl && ['og:image', 'og:image:url', 'twitter:image', 'twitter:image:src', 'image'].includes(key)) {
        imageUrl = this.resolveWebUrl(content, pageUrl);
      }
      if (!videoUrl && ['og:video', 'og:video:url', 'og:video:secure_url', 'twitter:player:stream', 'video'].includes(key)) {
        videoUrl = this.resolveWebUrl(content, pageUrl);
      }
    }
    if (!imageUrl) {
      const imageTag = (html.match(/<link\b[^>]*\brel\s*=\s*["']?image_src["']?[^>]*>/i) || [])[0];
      if (imageTag) imageUrl = this.resolveWebUrl(this.readHtmlAttributes(imageTag).href || '', pageUrl);
    }
    if (!imageUrl) {
      const imageTag = (html.match(/<img\b[^>]*\bsrc\s*=\s*(?:"[^"]+"|'[^']+'|[^\s>]+)/i) || [])[0];
      if (imageTag) imageUrl = this.resolveWebUrl(this.readHtmlAttributes(imageTag).src || '', pageUrl);
    }
    if (!videoUrl) {
      const videoTag = (html.match(/<(?:video|source)\b[^>]*\bsrc\s*=\s*(?:"[^"]+"|'[^']+'|[^\s>]+)/i) || [])[0];
      if (videoTag) videoUrl = this.resolveWebUrl(this.readHtmlAttributes(videoTag).src || '', pageUrl);
    }
    return { imageUrl, videoUrl };
  }

  private async fetchGoogleArticleMedia(articleUrl: string) {
    const cached = this.articleMediaCache.get(articleUrl);
    if (cached && Date.now() - cached.ts < 24 * 60 * 60 * 1000) return cached.media;

    try {
      const response = await fetch(articleUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; NewsMetadataBot/1.0)',
          Accept: 'text/html,application/xhtml+xml',
        },
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) {
        return { imageUrl: '', videoUrl: '' };
      }
      const media = this.extractPageMedia(await response.text(), response.url || articleUrl);
      if (this.articleMediaCache.size >= 500) {
        const oldestUrl = this.articleMediaCache.keys().next().value;
        if (oldestUrl) this.articleMediaCache.delete(oldestUrl);
      }
      this.articleMediaCache.set(articleUrl, { ts: Date.now(), media });
      return media;
    } catch {
      return { imageUrl: '', videoUrl: '' };
    }
  }

  private async enrichGoogleArticleMedia(items: any[]) {
    let nextIndex = 0;
    const worker = async () => {
      while (nextIndex < items.length) {
        const item = items[nextIndex++];
        if (item.imageUrl && item.videoUrl) continue;
        if (!/^https:\/\/news\.google\.com\/rss\/articles\//i.test(item.articleUrl)) continue;
        const media = await this.fetchGoogleArticleMedia(item.articleUrl);
        item.imageUrl ||= media.imageUrl;
        item.videoUrl ||= media.videoUrl;
        item.mediaType = item.videoUrl ? 'video' : item.imageUrl ? 'image' : '';
      }
    };
    await Promise.all(Array.from({ length: Math.min(5, items.length) }, worker));
  }

  private async fetchLiveFeed(opts: { category?: string; query?: string; language?: string; country?: string }) {
    const url = this.buildGoogleNewsUrl(opts);
    const cached = this.cache.get(url);
    if (cached && Date.now() - cached.ts < this.CACHE_TTL_MS) {
      return cached.items;
    }

    const feed = await this.parser.parseURL(url);
    const items = (feed?.items || []).map((item, idx) => {
        const rawContent = (item as any)['content:encoded'] || item.content || item.summary || '';
        const rawDesc = (item.contentSnippet || rawContent).replace(/<[^>]*>/g, '').trim();
        const imgMatch = rawContent.match(/<img[^>]+src=["']([^"']+)["']/i);
        const articleUrl = (item.link || '').trim();
        const enclosure = (item as any)?.enclosure;
        const enclosureUrl = enclosure?.url || '';
        const enclosureIsVideo =
          String(enclosure?.type || '').startsWith('video/') ||
          /\.(mp4|m3u8|webm)(?:$|\?)/i.test(enclosureUrl);
        const mediaContent = (item as any)?.['media:content'];
        const firstMediaContent = Array.isArray(mediaContent) ? mediaContent[0] : mediaContent;
        const mediaContentType = String(firstMediaContent?.$?.type || '');
        const mediaVideo = this.mediaFieldUrl(mediaContent);
        const rawImageUrl = (!enclosureIsVideo && enclosureUrl) ||
          this.mediaFieldUrl((item as any)?.['media:thumbnail']) ||
          (!mediaContentType.startsWith('video/') && mediaVideo) ||
          (imgMatch ? imgMatch[1] : '');
        const rawVideoUrl = (enclosureIsVideo ? enclosureUrl : '') ||
          (mediaContentType.startsWith('video/') ? mediaVideo : '');
        const imageUrl = rawImageUrl ? this.resolveWebUrl(rawImageUrl, articleUrl || url) : '';
        const videoUrl = rawVideoUrl ? this.resolveWebUrl(rawVideoUrl, articleUrl || url) : '';
        const guid = (item.guid || articleUrl || `${idx}-${item.title}`).toString().trim();
        return {
          _id: Buffer.from(guid).toString('base64url').slice(0, 24),
          guid,
          title: (item.title || '').trim(),
          description: rawDesc.slice(0, 500),
          imageUrl,
          coverImageUrl: imageUrl,
          videoUrl,
          mediaType: videoUrl ? 'video' : imageUrl ? 'image' : '',
          articleUrl,
          sourceName: (item as any)?.source?._ || (item as any)?.creator || feed.title || 'Google News',
          sourceUrl: feed.link || 'https://news.google.com',
          category: opts.category || 'Latest News',
          country: (opts.country || 'IN').toUpperCase(),
          language: opts.language || 'en',
          publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
          isBreaking: opts.category === 'Breaking News',
          isFeatured: idx === 0,
          status: 'published',
        };
      });

    await this.enrichGoogleArticleMedia(items.slice(0, 25));

    this.cache.set(url, { ts: Date.now(), items });
    return items;
  }

  private async persistItems(
    items: any[],
    location: { state?: string; district?: string; city?: string } = {},
  ) {
    if (!items.length) return;

    const fetchedAt = new Date();
    await this.globalNewsModel.bulkWrite(
      items
        .filter((item) => item.title && item.articleUrl && item.guid)
        .map((item) => ({
          updateOne: {
            filter: { guid: item.guid },
            update: {
              $set: {
                title: item.title,
                description: item.description,
                ...(item.imageUrl ? { imageUrl: item.imageUrl } : {}),
                ...(item.videoUrl ? { videoUrl: item.videoUrl } : {}),
                ...(item.mediaType ? { mediaType: item.mediaType } : {}),
                articleUrl: item.articleUrl,
                sourceName: item.sourceName,
                sourceUrl: item.sourceUrl,
                country: item.country,
                language: item.language,
                state: location.state || item.state || '',
                district: location.district || item.district || '',
                city: location.city || item.city || '',
                publishedAt: item.publishedAt,
                fetchedAt,
                guid: item.guid,
                isBreaking: item.isBreaking,
                isFeatured: item.isFeatured,
              },
              $setOnInsert: {
                category: item.category || 'Latest News',
              },
              $addToSet: {
                categories: item.category || 'Latest News',
              },
            },
            upsert: true,
          },
        })),
      { ordered: false },
    );
  }

  async syncAllSources() {
    this.cache.clear();
    const result = await this.syncLatestNews(true);
    return { success: true, ...result, mode: 'live-direct-rss' };
  }

  private async syncLatestNews(throwOnError = false) {
    if (this.syncInProgress) {
      return { totalFetched: 0, newArticles: 0, pushSuccessCount: 0 };
    }

    this.syncInProgress = true;
    try {
      const items = await this.fetchLiveFeed({
        category: 'Latest News',
        country: 'IN',
        language: 'en',
      });
      const validItems = items.filter((item) => item.title && item.articleUrl && item.guid);
      if (!validItems.length) {
        return { totalFetched: items.length, newArticles: 0, pushSuccessCount: 0 };
      }

      const hadBaseline = Boolean(await this.globalNewsModel.exists({}));
      const guids = validItems.map((item) => item.guid);
      const existing = await this.globalNewsModel
        .find({ guid: { $in: guids } })
        .select('guid')
        .lean();
      const existingGuids = new Set(existing.map((item: any) => item.guid));
      const newItems = validItems.filter((item) => !existingGuids.has(item.guid));
      await this.persistItems(validItems);

      let pushSuccessCount = 0;
      if (hadBaseline && newItems.length) {
        const pushResults = await Promise.all(
          newItems.slice(0, 5).map((item) =>
            this.notificationsService.sendGlobalNewsPush({
              id: item._id,
              title: item.title,
              description: item.description,
              imageUrl: item.imageUrl,
              articleUrl: item.articleUrl,
              category: item.category,
            }),
          ),
        );
        pushSuccessCount = pushResults.reduce(
          (total, result) => total + result.successCount,
          0,
        );
        this.logger.log(
          `Global RSS sync found ${newItems.length} new articles; delivered ${pushSuccessCount} push notifications.`,
        );
      }

      return {
        totalFetched: items.length,
        newArticles: newItems.length,
        pushSuccessCount,
      };
    } catch (err: any) {
      this.logger.warn(`Global RSS sync warning: ${err?.message}`);
      if (throwOnError) throw err;
      return { totalFetched: 0, newArticles: 0, pushSuccessCount: 0 };
    } finally {
      this.syncInProgress = false;
    }
  }

  async findAll(query: {
    category?: string;
    language?: string;
    country?: string;
    state?: string;
    district?: string;
    city?: string;
    q?: string;
    isBreaking?: boolean;
    page?: number;
    limit?: number;
  }) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(query.limit) || 20));
    const locationQuery = [query.city, query.district, query.state].filter(Boolean).join(' ');
    const searchQuery = [query.q, locationQuery].filter(Boolean).join(' ').trim() || undefined;

    let liveItems: any[] = [];
    try {
      liveItems = await this.fetchLiveFeed({
        category: query.isBreaking ? 'Breaking News' : query.category,
        query: searchQuery,
        language: query.language || 'en',
        country: query.country === 'Worldwide' ? 'US' : query.country || 'IN',
      });
      await this.persistItems(liveItems, {
        state: query.state,
        district: query.district,
        city: query.city,
      });
    } catch (err: any) {
      this.logger.warn(`Live RSS fetch warning: ${err?.message}`);
    }

    const filter: Record<string, any> = { isHidden: { $ne: true } };
    if (query.category && query.category !== 'All') {
      filter.$or = [
        { category: query.category },
        { categories: query.category },
      ];
    }
    filter.country = query.country === 'Worldwide'
      ? 'US'
      : (query.country || 'IN').toUpperCase();
    filter.language = query.language || 'en';
    if (query.state) filter.state = query.state;
    if (query.district) filter.district = query.district;
    if (query.city) filter.city = query.city;
    if (query.isBreaking) filter.isBreaking = true;
    if (searchQuery) filter.$text = { $search: searchQuery };

    const [items, total] = await Promise.all([
      this.globalNewsModel
        .find(filter)
        .sort({ publishedAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this.globalNewsModel.countDocuments(filter),
    ]);
    const totalPages = Math.ceil(total / limit) || 1;
    const selectedCategory = query.isBreaking
      ? 'Breaking News'
      : query.category;
    const responseItems =
      selectedCategory && selectedCategory !== 'All'
        ? items.map((item: any) => ({ ...item, category: selectedCategory }))
        : items;
    return {
      items: responseItems,
      total,
      page,
      limit,
      totalPages,
      hasMore: page < totalPages,
    };
  }

  async findById(id: string) {
    for (const entry of this.cache.values()) {
      const found = entry.items.find((i) => i._id === id);
      if (found) return found;
    }

    const filter = Types.ObjectId.isValid(id)
      ? { _id: new Types.ObjectId(id) }
      : { guid: id };
    const found = await this.globalNewsModel.findOne(filter).lean();
    if (found) return found;

    throw new NotFoundException('News article not found');
  }

  getCategories() {
    return NEWS_CATEGORIES;
  }

  async getStats() {
    return { totalNews: 0, todaysNews: 0, breakingNews: 0, mode: 'live-direct-rss', sources: [] };
  }
}
