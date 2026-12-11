"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var GlobalNewsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalNewsService = exports.NEWS_CATEGORIES = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rss_parser_1 = __importDefault(require("rss-parser"));
const cron = __importStar(require("node-cron"));
const global_news_schema_1 = require("./global-news.schema");
exports.NEWS_CATEGORIES = [
    'All News', 'Latest News', 'Breaking News', 'World News', 'National News',
    'Politics', 'Sports', 'Business', 'Finance', 'Technology', 'Entertainment',
    'Health', 'Education', 'Science', 'Crime', 'Environment', 'Lifestyle',
    'Agriculture', 'Automobile', 'State News', 'District News', 'Local News',
];
const GOOGLE_NEWS_TOPIC_MAP = {
    'World News': 'WORLD',
    'National News': 'NATION',
    'Business': 'BUSINESS',
    'Technology': 'TECHNOLOGY',
    'Entertainment': 'ENTERTAINMENT',
    'Sports': 'SPORTS',
    'Science': 'SCIENCE',
    'Health': 'HEALTH',
};
let GlobalNewsService = GlobalNewsService_1 = class GlobalNewsService {
    constructor(newsModel, sourceModel) {
        this.newsModel = newsModel;
        this.sourceModel = sourceModel;
        this.logger = new common_1.Logger(GlobalNewsService_1.name);
        this.parser = new rss_parser_1.default({ timeout: 10000 });
        this.isSyncing = false;
        this.lastSyncAt = null;
    }
    onModuleInit() {
        this.syncAllSources().catch((err) => this.logger.warn(`Initial RSS sync warning: ${err?.message}`));
        cron.schedule('*/1 * * * *', () => {
            if (!this.isSyncing) {
                this.syncAllSources().catch((err) => this.logger.warn(`Cron RSS sync warning: ${err?.message}`));
            }
        });
    }
    buildGoogleNewsUrl(opts) {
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
    normalizeUrl(url) {
        try {
            const u = new URL(url);
            u.searchParams.delete('utm_source');
            u.searchParams.delete('utm_medium');
            u.searchParams.delete('utm_campaign');
            return u.toString();
        }
        catch {
            return (url || '').trim();
        }
    }
    async fetchAndSaveFeed(feedUrl, meta) {
        const feed = await this.parser.parseURL(feedUrl);
        const items = feed?.items || [];
        let inserted = 0;
        for (const item of items.slice(0, 25)) {
            const title = (item.title || '').trim();
            const articleUrl = this.normalizeUrl(item.link || '');
            const guid = (item.guid || articleUrl || title).trim();
            if (!title || !articleUrl || !guid)
                continue;
            const exists = await this.newsModel.exists({ $or: [{ guid }, { articleUrl }] });
            if (exists)
                continue;
            const sourceName = item?.source?._ || item?.creator || feed.title || 'Google News';
            const rawContent = item.content || '';
            const rawDesc = (item.contentSnippet || rawContent).replace(/<[^>]*>/g, '').trim();
            const imgMatch = rawContent.match(/<img[^>]+src=["']([^"']+)["']/i);
            const imageUrl = item?.enclosure?.url ||
                item?.['media:content']?.$?.url ||
                item?.['media:thumbnail']?.$?.url ||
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
        if (this.isSyncing)
            return { skipped: true, message: 'Sync already in progress' };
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
                }
                catch (err) {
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
                }
                catch (err) {
                    src.lastError = err?.message || 'Sync failed';
                    await src.save();
                }
            }
            this.lastSyncAt = new Date();
            return { success: true, totalInserted, lastSyncAt: this.lastSyncAt };
        }
        finally {
            this.isSyncing = false;
        }
    }
    async findAll(query) {
        const page = Math.max(1, Number(query.page) || 1);
        const limit = Math.min(50, Math.max(1, Number(query.limit) || 20));
        const filter = { isHidden: { $ne: true } };
        if (query.category && query.category !== 'All News')
            filter.category = query.category;
        if (query.language)
            filter.language = query.language;
        if (query.country && query.country !== 'Worldwide')
            filter.country = query.country.toUpperCase();
        if (query.state)
            filter.state = new RegExp(query.state, 'i');
        if (query.district)
            filter.district = new RegExp(query.district, 'i');
        if (query.city)
            filter.city = new RegExp(query.city, 'i');
        if (query.isBreaking)
            filter.isBreaking = true;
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
    async findById(id) {
        const doc = await this.newsModel.findById(id).lean();
        if (!doc)
            throw new common_1.NotFoundException('News article not found');
        return doc;
    }
    getCategories() {
        return exports.NEWS_CATEGORIES;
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
};
exports.GlobalNewsService = GlobalNewsService;
exports.GlobalNewsService = GlobalNewsService = GlobalNewsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(global_news_schema_1.GlobalNews.name)),
    __param(1, (0, mongoose_1.InjectModel)(global_news_schema_1.RssSource.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], GlobalNewsService);
//# sourceMappingURL=global-news.service.js.map