import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import Parser from 'rss-parser';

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

const DEFAULT_NEWS_IMAGE = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop&q=80';

@Injectable()
export class GlobalNewsService {
  private readonly logger = new Logger(GlobalNewsService.name);
  private readonly parser = new Parser({ timeout: 10000 });
  private cache = new Map<string, { ts: number; items: any[] }>();
  private readonly CACHE_TTL_MS = 60 * 1000;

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

  private async fetchLiveFeed(opts: { category?: string; query?: string; language?: string; country?: string }) {
    const url = this.buildGoogleNewsUrl(opts);
    const cached = this.cache.get(url);
    if (cached && Date.now() - cached.ts < this.CACHE_TTL_MS) {
      return cached.items;
    }

    const feed = await this.parser.parseURL(url);
    const items = (feed?.items || []).slice(0, 30).map((item, idx) => {
      const rawContent = item.content || '';
      const rawDesc = (item.contentSnippet || rawContent).replace(/<[^>]*>/g, '').trim();
      const imgMatch = rawContent.match(/<img[^>]+src=["']([^"']+)["']/i);
      const imageUrl =
        (item as any)?.enclosure?.url ||
        (item as any)?.['media:content']?.$?.url ||
        (item as any)?.['media:thumbnail']?.$?.url ||
        (imgMatch ? imgMatch[1] : '') ||
        DEFAULT_NEWS_IMAGE;

      const articleUrl = (item.link || '').trim();
      return {
        _id: Buffer.from(item.guid || articleUrl || `${idx}-${item.title}`).toString('base64url').slice(0, 24),
        title: (item.title || '').trim(),
        description: rawDesc.slice(0, 500),
        imageUrl,
        coverImageUrl: imageUrl,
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

    this.cache.set(url, { ts: Date.now(), items });
    return items;
  }

  async syncAllSources() {
    this.cache.clear();
    const items = await this.fetchLiveFeed({ category: 'Latest News', country: 'IN', language: 'en' });
    return { success: true, totalFetched: items.length, mode: 'live-direct-rss' };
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

    let items: any[] = [];
    try {
      items = await this.fetchLiveFeed({
        category: query.isBreaking ? 'Breaking News' : query.category,
        query: searchQuery,
        language: query.language || 'en',
        country: query.country === 'Worldwide' ? 'US' : query.country || 'IN',
      });
    } catch (err: any) {
      this.logger.warn(`Live RSS fetch warning: ${err?.message}`);
    }

    const total = items.length;
    const paged = items.slice((page - 1) * limit, page * limit);
    return { items: paged, total, page, limit, totalPages: Math.ceil(total / limit) || 1 };
  }

  async findById(id: string) {
    for (const entry of this.cache.values()) {
      const found = entry.items.find((i) => i._id === id);
      if (found) return found;
    }
    throw new NotFoundException('News article not found');
  }

  getCategories() {
    return NEWS_CATEGORIES;
  }

  async getStats() {
    return { totalNews: 0, todaysNews: 0, breakingNews: 0, mode: 'live-direct-rss', sources: [] };
  }
}
