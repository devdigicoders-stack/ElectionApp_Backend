import { Injectable, Logger, OnModuleInit, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import Parser from 'rss-parser';
import * as cron from 'node-cron';
import { GlobalNews, GlobalNewsDocument, RssSource, RssSourceDocument } from './global-news.schema';

export const NEWS_CATEGORIES = [
  'All News', 'Latest News', 'Breaking News', 'World News', 'National News',
  'Politics', 'Sports', 'Business', 'Finance', 'Technology', 'Entertainment',
  'Health', 'Education', 'Science', 'Crime', 'Environment', 'Lifestyle',
  'Agriculture', 'Automobile', 'State News', 'District News', 'Local News',
];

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
export class GlobalNewsService implements OnModuleInit {
  private readonly logger = new Logger(GlobalNewsService.name);
  private readonly parser = new Parser({ timeout: 10000 });
  private isSyncing = false;
  private lastSyncAt: Date | null = null;

  constructor(
    @InjectModel(GlobalNews.name) private newsModel: Model<GlobalNewsDocument>,
    @InjectModel(RssSource.name) private sourceModel: Model<RssSourceDocument>,
  ) {}

  onModuleInit() {
    // Immediate non-blocking sync on startup
    this.syncAllSources().catch((err) => this.logger.warn(`Initial RSS sync warning: ${err?.message}`));

    // 60-second background cron job with overlap guard
    cron.schedule('*/1 * * * *', () => {
      if (!this.isSyncing) {
        this.syncAllSources().catch((err) => this.logger.warn(`Cron RSS sync warning: ${err?.message}`));
      }
    });
  }

  private buildGoogleNewsUrl(opts: { category?: string; query?: string; language?: string; country?: string }) {
    const lang = opts.language || 'en';
    const country = (opts.country || 'IN').toUpperCase();
    const ceid = `${country}:${lang}`;
    const hl = `${lang}-${country}`;

    if (opts.query) {
      return `https://news.google.com/rss/search?q=${encodeURIComponent(opts.query)}&hl=${hl}&gl=${country}&ceid=${ceid}`;
    }
    const topic = opts.category ? GOOGLE_NEWS_TOPIC_MAP[opts.category] : null;
    if (topic) {
      return `https://news.google.com/rss/headlines/section/topic/${topic}?hl=${hl}&gl=${country}&ceid=${ceid}`;
    }
    if (opts.category && opts.category !== 'All News' && opts.category !== 'Latest News') {
      return `https://news.google.com/rss/search?q=${encodeURIComponent(opts.category)}&hl=${hl}&gl=${country}&ceid=${ceid}`;
    }
    return `https://news.google.com/rss?hl=${hl}&gl=${country}&ceid=${ceid}`;
  }

  private normalizeUrl(url: string): string {
    try {
      const u = new URL(url);
      u.searchParams.delete('utm_source');
      u.searchParams.delete('utm_medium');
      u.searchParams.delete('utm_campaign');
      return u.toString();
    } catch {
      return (url || '').trim();
    }
  }

  async fetchAndSaveFeed(
    feedUrl: string,
    meta: { category: string; country: string; language: string; state?: string; district?: string; city?: string },
  ) {
    const feed = await this.parser.parseURL(feedUrl);
    const items = feed?.items || [];
    let inserted = 0;

    for (const item of items.slice(0, 25)) {
      const title = (item.title || '').trim();
      const articleUrl = this.normalizeUrl(item.link || '');
      const guid = (item.guid || articleUrl || title).trim();
      if (!title || !articleUrl || !guid) continue;

      const exists = await this.newsModel.exists({ $or: [{ guid }, { articleUrl }] });
      if (exists) continue;

      const sourceName = (item as any)?.source?._ || (item as any)?.creator || feed.title || 'Google News';
      const rawContent = item.content || '';
      const rawDesc = (item.contentSnippet || rawContent).replace(/<[^>]*>/g, '').trim();
      const imgMatch = rawContent.match(/<img[^>]+src=["']([^"']+)["']/i);
      const imageUrl =
        (item as any)?.enclosure?.url ||
        (item as any)?.['media:content']?.$?.url ||
        (item as any)?.['media:thumbnail']?.$?.url ||
        (imgMatch ? imgMatch[1] : '') ||
        '';

      await this.newsModel.create({
        title,
        description: rawDesc.slice(0, 500),
        imageUrl,
        articleUrl,
        sourceName,
        sourceUrl: feed.link || 'https://news.google.com',
        category: meta.category,
        country: meta.country,
        state: meta.state || '',
        district: meta.district || '',
        city: meta.city || '',
        language: meta.language,
        publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
        fetchedAt: new Date(),
        guid,
        isBreaking: meta.category === 'Breaking News',
        isFeatured: false,
      });
      inserted += 1;
    }
    return inserted;
  }

  async syncAllSources() {
    if (this.isSyncing) return { skipped: true, message: 'Sync already in progress' };
    this.isSyncing = true;
    let totalInserted = 0;

    try {
      const priorityFeeds = [
        { category: 'Latest News', country: 'IN', language: 'hi' },
        { category: 'Latest News', country: 'IN', language: 'en' },
        { category: 'Breaking News', country: 'IN', language: 'hi', query: 'Breaking News India' },
        { category: 'Politics', country: 'IN', language: 'hi' },
        { category: 'National News', country: 'IN', language: 'en' },
        { category: 'World News', country: 'US', language: 'en' },
        { category: 'Sports', country: 'IN', language: 'en' },
        { category: 'Business', country: 'IN', language: 'en' },
        { category: 'Technology', country: 'IN', language: 'en' },
      ];

      for (const feed of priorityFeeds) {
        try {
          const url = this.buildGoogleNewsUrl(feed);
          totalInserted += await this.fetchAndSaveFeed(url, feed);
        } catch (err: any) {
          this.logger.warn(`Feed failed (${feed.category}/${feed.language}): ${err?.message}`);
        }
      }

      const customSources = await this.sourceModel.find({ isEnabled: true });
      for (const src of customSources) {
        try {
          totalInserted += await this.fetchAndSaveFeed(src.url, {
            category: src.category,
            country: src.country,
            language: src.language,
          });
          src.lastSyncedAt = new Date();
          src.lastError = '';
          await src.save();
        } catch (err: any) {
          src.lastError = err?.message || 'Sync failed';
          await src.save();
        }
      }

      this.lastSyncAt = new Date();
      return { success: true, totalInserted, lastSyncAt: this.lastSyncAt };
    } finally {
      this.isSyncing = false;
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
    const filter: any = { isHidden: { $ne: true } };

    if (query.category && query.category !== 'All News') filter.category = query.category;
    if (query.language) filter.language = query.language;
    if (query.country && query.country !== 'Worldwide') filter.country = query.country.toUpperCase();
    if (query.state) filter.state = new RegExp(query.state, 'i');
    if (query.district) filter.district = new RegExp(query.district, 'i');
    if (query.city) filter.city = new RegExp(query.city, 'i');
    if (query.isBreaking) filter.isBreaking = true;
    if (query.q) {
      filter.$or = [
        { title: new RegExp(query.q, 'i') },
        { description: new RegExp(query.q, 'i') },
      ];
    }

    const [items, total] = await Promise.all([
      this.newsModel.find(filter).sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      this.newsModel.countDocuments(filter),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string) {
    const doc = await this.newsModel.findById(id).lean();
    if (!doc) throw new NotFoundException('News article not found');
    return doc;
  }

  getCategories() {
    return NEWS_CATEGORIES;
  }

  async getStats() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const [totalNews, todaysNews, breakingNews, sources] = await Promise.all([
      this.newsModel.countDocuments({ isHidden: { $ne: true } }),
      this.newsModel.countDocuments({ isHidden: { $ne: true }, createdAt: { $gte: startOfDay } }),
      this.newsModel.countDocuments({ isHidden: { $ne: true }, isBreaking: true }),
      this.sourceModel.find().lean(),
    ]);
    return { totalNews, todaysNews, breakingNews, lastSyncAt: this.lastSyncAt, sources };
  }
}
