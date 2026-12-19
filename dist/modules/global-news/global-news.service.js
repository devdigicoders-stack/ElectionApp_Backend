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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var GlobalNewsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalNewsService = void 0;
exports.matchesArea = matchesArea;
exports.isPositiveLeaderNews = isPositiveLeaderNews;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rss_parser_1 = __importDefault(require("rss-parser"));
const notifications_service_1 = require("../notifications/notifications.service");
const voters_service_1 = require("../voters/voters.service");
const global_news_schema_1 = require("./global-news.schema");
const area_schema_1 = require("../areas/area.schema");
const master_area_schema_1 = require("../areas/master-area.schema");
const tenant_schema_1 = require("../tenants/tenant.schema");
const types_1 = require("../../shared/types");
const RSS_FEED_REQUEST_SIZE = 100;
const normalize = (value) => (value || '').normalize('NFKC').toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
const spellings = [
    ['lucknow north', 'north lucknow', 'लखनऊ उत्तर', 'उत्तर लखनऊ', 'उत्तरी लखनऊ', 'लखनऊ उत्तरी', 'लखनऊ नॉर्थ'],
    ['lucknow', 'लखनऊ'],
    ['चांदगंज', 'चाँदगंज', 'चांद गंज', 'chandganj', 'chand ganj'],
    ['शेखपुरा', 'shekhpura', 'sheikhpura'],
    ['चंद्रलोक कॉलोनी', 'चन्द्रलोक कॉलोनी', 'chandralok colony'],
    ['चौधरी टोला', 'chaudhary tola', 'chaudhry tola'],
    ['रवीन्द्र गार्डन', 'रविंद्र गार्डन', 'रवींद्र गार्डन', 'ravindra garden'],
    ...['ए', 'बी', 'एफ', 'आई'].map((letter, index) => {
        const latin = ['a', 'b', 'f', 'i'][index];
        return ['अलीगंज सेक्टर ' + letter, 'अलीगंज सेक्टर ' + latin, 'सेक्टर ' + letter + ' अलीगंज',
            'aliganj sector ' + latin, 'sector ' + latin + ' aliganj'];
    }),
].map(group => group.map(normalize));
const expand = (names) => [...new Set(names.flatMap(name => spellings.find(group => group.includes(name)) ?? [name]))];
function matchesArea(title, scope) {
    let text = ' ' + normalize(title) + ' ';
    if (scope.terms.includes('लखनऊ उत्तर')) {
        text = text.replace(/ लखनऊ उत्तर प्रदेश /gu, ' लखनऊ प्रदेश ');
    }
    const matches = (term) => text.includes(' ' + term + ' ');
    if (scope.terms.some(matches) && (!scope.context.length || scope.context.some(matches)))
        return true;
    if (scope.city?.some(matches))
        return true;
    return !!(scope.localities?.some(matches));
}
const genericLeaderWords = new Set(['vidhayak', 'mla', 'mp', 'minister', 'leader', 'office', 'honourable', 'honorable', 'dr', 'doctor', 'shri', 'smt', 'mr', 'mrs']);
const positiveNewsSignal = /\b(inaugurat\w*|launch\w*|foundation stone|development|project|scheme|work completed|approved|approval|benefit|achievement|progress|completed|opened|started|improved|upgrade\w*|delivered|relief|sanctioned|commissioned|dedicated)\b|शिलान्यास|लोकार्पण|उद्घाटन|शुभारंभ|विकास|परियोजना|योजना|स्वीकृत|मंजूर|लाभ|उपलब्धि|प्रगति|निर्माण|पूरा|प्रोजेक्ट|समर्पित|शुरू/i;
const negativeNewsSignal = /\b(controvers\w*|accused|arrested|fraud|corruption|scam|allegation\w*|protest\w*|critic\w*|resign\w*|fail\w*|illegal|dispute|misconduct)\b|आरोप|गिरफ्तार|घोटाला|भ्रष्टाचार|विवाद|विरोध|गबन|विफल|असफल|धोखाधड़ी/i;
function isPositiveLeaderNews(title, description, leaderName) {
    const words = normalize(leaderName).split(' ').filter(word => word && !genericLeaderWords.has(word));
    if (!words.length || (words.length === 1 && words[0].length < 6))
        return false;
    const articleText = `${title} ${description}`;
    const normalizedText = ` ${normalize(articleText)} `;
    if (!words.every(word => normalizedText.includes(` ${word} `)))
        return false;
    return !negativeNewsSignal.test(articleText) && positiveNewsSignal.test(articleText);
}
let GlobalNewsService = GlobalNewsService_1 = class GlobalNewsService {
    constructor(globalNewsModel, notificationsService, votersService, tenants, master, areas, areaLevels) {
        this.globalNewsModel = globalNewsModel;
        this.notificationsService = notificationsService;
        this.votersService = votersService;
        this.tenants = tenants;
        this.master = master;
        this.areas = areas;
        this.areaLevels = areaLevels;
        this.logger = new common_1.Logger(GlobalNewsService_1.name);
        this.parser = new rss_parser_1.default({
            timeout: 10000,
            customFields: { item: ['media:content', 'media:thumbnail', 'content:encoded'] },
        });
        this.cache = new Map();
        this.CACHE_TTL_MS = 30 * 1000;
        this.POLL_INTERVAL_MS = 60 * 1000;
        this.syncTimer = null;
        this.syncInProgress = false;
        this.running = new Map();
        this.lastRun = new Map();
    }
    onModuleInit() {
        if (process.env.NODE_ENV === 'test')
            return;
        void this.syncLatestNews();
        this.syncTimer = setInterval(() => {
            void this.syncLatestNews();
        }, this.POLL_INTERVAL_MS);
        this.syncTimer.unref();
    }
    onModuleDestroy() {
        if (this.syncTimer) {
            clearInterval(this.syncTimer);
            this.syncTimer = null;
        }
    }
    buildGoogleNewsUrl(opts) {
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
        throw new Error('Local news requires an area query');
    }
    mediaFieldUrl(value) {
        if (typeof value === 'string')
            return value.trim();
        if (Array.isArray(value)) {
            for (const entry of value) {
                const found = this.mediaFieldUrl(entry);
                if (found)
                    return found;
            }
            return '';
        }
        if (!value || typeof value !== 'object')
            return '';
        const attrs = value.$ || value;
        return [attrs.url, attrs.href, attrs.src, value.url, value.href]
            .find((candidate) => typeof candidate === 'string' && candidate.trim())?.trim() || '';
    }
    resolveWebUrl(value, baseUrl) {
        try {
            const url = new URL(value.replace(/&amp;/g, '&'), baseUrl);
            return ['http:', 'https:'].includes(url.protocol) ? url.toString() : '';
        }
        catch {
            return '';
        }
    }
    async fetchLiveFeed(opts) {
        const url = this.buildGoogleNewsUrl(opts);
        const cached = this.cache.get(url);
        if (cached && Date.now() - cached.ts < this.CACHE_TTL_MS) {
            return cached.items;
        }
        const feed = await this.parser.parseURL(url);
        const items = (feed?.items || []).map((item, idx) => {
            const rawContent = item['content:encoded'] || item.content || item.summary || '';
            const rawDesc = (item.contentSnippet || rawContent).replace(/<[^>]*>/g, '').trim();
            const imgMatch = rawContent.match(/<img[^>]+src=["']([^"']+)["']/i);
            const articleUrl = (item.link || '').trim();
            const enclosure = item?.enclosure;
            const enclosureUrl = enclosure?.url || '';
            const enclosureIsVideo = String(enclosure?.type || '').startsWith('video/') ||
                /\.(mp4|m3u8|webm)(?:$|\?)/i.test(enclosureUrl);
            const mediaContent = item?.['media:content'];
            const firstMediaContent = Array.isArray(mediaContent) ? mediaContent[0] : mediaContent;
            const mediaContentType = String(firstMediaContent?.$?.type || '');
            const mediaVideo = this.mediaFieldUrl(mediaContent);
            const rawImageUrl = (!enclosureIsVideo && enclosureUrl) ||
                this.mediaFieldUrl(item?.['media:thumbnail']) ||
                (!mediaContentType.startsWith('video/') && mediaVideo) ||
                (imgMatch ? imgMatch[1] : '');
            const rawVideoUrl = (enclosureIsVideo ? enclosureUrl : '') ||
                (mediaContentType.startsWith('video/') ? mediaVideo : '');
            const imageUrl = rawImageUrl ? this.resolveWebUrl(rawImageUrl, articleUrl || url) : '';
            const videoUrl = rawVideoUrl ? this.resolveWebUrl(rawVideoUrl, articleUrl || url) : '';
            const guid = (item.guid || articleUrl || `${idx}-${item.title}`).toString().trim();
            return {
                _id: (0, node_crypto_1.createHash)('sha256').update(guid).digest('hex'),
                guid,
                title: (item.title || '').trim(),
                description: rawDesc.slice(0, 500),
                imageUrl,
                coverImageUrl: imageUrl,
                videoUrl,
                mediaType: videoUrl ? 'video' : imageUrl ? 'image' : '',
                articleUrl,
                sourceName: item?.source?._ || item?.creator || feed.title || 'Google News',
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
        for (const [key, entry] of this.cache)
            if (Date.now() - entry.ts > this.CACHE_TTL_MS)
                this.cache.delete(key);
        this.cache.set(url, { ts: Date.now(), items });
        return items;
    }
    async scope(tenant) {
        if (!tenant?._id || ![types_1.TenantStatus.ACTIVE, types_1.TenantStatus.TRIAL].includes(tenant.status))
            return null;
        const tenantId = tenant._id;
        const newsAreaId = tenant.newsAreaId || null;
        const leaderName = String(tenant.branding?.leaderName || '').trim();
        const election = String(tenant.electionType || '').toLowerCase();
        const target = election === 'mla' ? 'vidhan_sabha' : election === 'mp' ? 'lok_sabha' : election;
        const elected = target === 'vidhan_sabha' || target === 'lok_sabha' || target === 'block';
        const aliases = (row) => [row.name, row.nameHindi].map(normalize).filter(Boolean);
        let rows, context = [];
        if (newsAreaId) {
            let root = await this.master.findOne({ _id: newsAreaId, isActive: true }).lean();
            if (!root)
                return null;
            if (elected && root.levelType !== target) {
                const seatId = target === 'vidhan_sabha' ? root.vidhanSabhaId :
                    target === 'lok_sabha' ? root.lokSabhaId : root.blockId;
                if (!seatId || !root.stateId)
                    return null;
                root = await this.master.findOne({
                    _id: seatId, levelType: target, isActive: true, stateId: root.stateId,
                }).lean();
                if (!root)
                    return null;
            }
            rows = [root];
            const parentId = root.levelType === 'ward' ? root.parentId || root.gramId || root.districtId :
                !['district', 'state', 'lok_sabha'].includes(root.levelType) ? root.districtId || root.parentId : null;
            if (parentId && String(parentId) !== String(root._id)) {
                const parent = await this.master.findOne({ _id: parentId, isActive: true }).lean();
                if (!parent)
                    return null;
                context = aliases(parent).filter(name => !aliases(root).includes(name));
            }
            else if (root.levelType === 'ward')
                return null;
            if (!context.length && root.stateId && root.levelType !== 'state' &&
                await this.master.exists({ _id: { $ne: root._id }, levelType: root.levelType,
                    name: root.name, stateId: { $ne: root.stateId }, isActive: true })) {
                const state = await this.master.findOne({ _id: root.stateId, isActive: true }).lean();
                if (!state)
                    return null;
                context = aliases(state);
            }
        }
        else {
            if (elected) {
                const levels = await this.areaLevels.find({ tenantId,
                    name: target === 'vidhan_sabha' ? /^(vidhan[ _-]?sabha|assembly constituency|mla)$/i :
                        target === 'lok_sabha' ? /^(lok[ _-]?sabha|parliamentary constituency|mp)$/i : /^block$/i
                }).select('_id').lean();
                if (!levels.length)
                    return null;
                rows = await this.areas.find({ tenantId, isActive: true, levelId: { $in: levels.map(level => level._id) } })
                    .select('name parentId').limit(2).lean();
                if (rows.length !== 1)
                    return null;
                if (rows[0].parentId) {
                    const parent = await this.areas.findOne({ _id: rows[0].parentId, tenantId, isActive: true }).lean();
                    if (!parent)
                        return null;
                    context = aliases(parent).filter(name => !aliases(rows[0]).includes(name));
                }
            }
            else {
                rows = await this.areas.find({ tenantId, isActive: true, parentId: null })
                    .select('name nameHindi').sort({ _id: 1 }).lean();
                if (!rows.length || rows.length > 20)
                    return null;
                for (let depth = 0; rows.length === 1 && depth < 12; depth++) {
                    const children = await this.areas.find({ tenantId, isActive: true, parentId: rows[0]._id })
                        .select('name').limit(2).lean();
                    if (children.length !== 1)
                        break;
                    context = aliases(rows[0]).filter(name => !aliases(children[0]).includes(name));
                    rows = children;
                }
            }
        }
        const terms = [...new Set(rows.flatMap(aliases))].filter(term => /\p{L}/u.test(term) && term.length >= 2);
        if (!terms.length)
            return null;
        const identity = [rows.map(row => row._id), terms, context, normalize(leaderName)];
        const expanded = expand(terms);
        const city = expanded.includes('lucknow north') ? expand(['lucknow']) : expand(context);
        let localities = [];
        if (target === 'vidhan_sabha' && city.length) {
            const children = newsAreaId
                ? await this.master.find({ isActive: true, parentId: rows[0]._id }).select('name nameHindi').lean()
                : await this.areas.find({ tenantId, isActive: true, parentId: rows[0]._id }).select('name').lean();
            localities = expand(children.flatMap(aliases)).filter(name => name.length >= 3 && /\p{L}/u.test(name) && !city.includes(name) && !expanded.includes(name)).sort();
            if (localities.length)
                identity.push(['locality-v3', ...localities]);
        }
        const scopeKey = (0, node_crypto_1.createHash)('sha256').update(JSON.stringify(identity)).digest('hex');
        return { tenantId, newsAreaId, scopeKey, terms: expanded, context: expand(context), leaderName,
            localities, city, areaNames: rows.map(row => row.name) };
    }
    refresh(scope) {
        const key = scope.tenantId + ':' + scope.scopeKey;
        if (Date.now() - (this.lastRun.get(key) || 0) < this.POLL_INTERVAL_MS - 1000)
            return Promise.resolve();
        const active = this.running.get(key);
        if (active)
            return active;
        const job = this.importFeed(scope).catch(error => this.logger.warn(String(error))).finally(() => {
            this.running.delete(key);
            this.lastRun.set(key, Date.now());
        });
        this.running.set(key, job);
        return job;
    }
    async importFeed(scope) {
        const group = (terms) => '(' + terms.map(term => '"' + term + '"').join(' OR ') + ')';
        const queries = [[group(scope.terms), scope.context.length ? group(scope.context) : '', 'when:7d'].join(' ')];
        const places = scope.localities || [];
        const batches = Math.ceil(places.length / 8);
        for (let i = 0; i < Math.min(3, batches); i++) {
            const offset = ((Math.floor(Date.now() / this.POLL_INTERVAL_MS) * 3 + i) % batches) * 8;
            queries.push([group(places.slice(offset, offset + 8)), group(scope.city), 'when:7d'].join(' '));
        }
        const feeds = await Promise.all(queries.flatMap(query => ['hi', 'en'].map(language => this.fetchLiveFeed({ query, language, category: 'Local News' })
            .catch(error => { this.logger.warn(String(error)); return []; }))));
        const { tenantId, scopeKey } = scope;
        const fresh = feeds.flat().filter(item => /^https?:\/\//i.test(item.articleUrl) &&
            item.publishedAt.getTime() <= Date.now() && item.publishedAt.getTime() >= Date.now() - 604800000 &&
            matchesArea(item.title.replace(/ - [^-]+$/, '') + ' ' + (item.description || ''), scope) &&
            !negativeNewsSignal.test(`${item.title} ${item.description}`))
            .sort((a, b) => +b.publishedAt - +a.publishedAt);
        const now = new Date();
        const seen = new Set();
        for (const { _id, ...item } of fresh) {
            const parts = item.title.split(' - ');
            const publisher = parts.length > 1 ? normalize(parts[parts.length - 1]) : '';
            const headline = [normalize(parts[0]).slice(0, 100), publisher, Math.floor(+item.publishedAt / 3600000)].join(':');
            if (seen.has(headline))
                continue;
            seen.add(headline);
            if (scope.localities?.length) {
                item.guid = (0, node_crypto_1.createHash)('sha256').update(headline).digest('hex');
            }
            const pushPending = +now - +item.publishedAt < 86400000;
            await this.globalNewsModel.updateOne({ tenantId, scopeKey, guid: item.guid }, { $setOnInsert: { ...item, tenantId, scopeKey, pushPending, nextPushAt: now, pushAttempts: 0 } }, { upsert: true, timestamps: false });
        }
        await this.deliverPending(scope);
    }
    async deliverPending(scope) {
        const { tenantId, scopeKey } = scope;
        for (let i = 0; i < 5; i++) {
            const row = await this.globalNewsModel.findOneAndUpdate({
                tenantId, scopeKey, isHidden: { $ne: true }, pushPending: true,
                publishedAt: { $gte: new Date(Date.now() - 86400000) },
                nextPushAt: { $lte: new Date() }, pushAttempts: { $lt: 4 },
            }, {
                $inc: { pushAttempts: 1 },
                $set: { nextPushAt: new Date(Date.now() + 180000) },
            }, { new: true, sort: { publishedAt: -1 } }).lean();
            if (!row)
                return;
            const current = await this.scope(await this.tenants.findById(tenantId).lean());
            if (current?.scopeKey !== scopeKey)
                return;
            const result = await this.notificationsService.sendLocalNewsPush(tenantId, scope.newsAreaId, { ...row, id: String(row._id) }).catch(error => {
                this.logger.warn('Local news push failed: ' + error.name);
                return null;
            });
            if (row.pushAttempts === 1) {
                this.votersService
                    .sendLiveNewsSms(String(tenantId), String(row.title || ''), scope.areaNames?.[0])
                    .catch((err) => this.logger.warn('Live news DLT SMS failed: ' + (err?.message || err)));
            }
            const accepted = !!result && result.successCount > 0;
            if (!accepted || result?.failureCount) {
                this.logger.warn('News ' + row._id + ' FCM attempt ' + row.pushAttempts +
                    ': accepted ' + (result?.successCount || 0) + '/' + (result?.tokensTargeted || 0));
            }
            if (accepted || row.pushAttempts >= 4) {
                await this.globalNewsModel.updateOne({ _id: row._id, tenantId, scopeKey }, { $set: { pushPending: false } });
            }
        }
    }
    async syncLatestNews() {
        if (this.syncInProgress)
            return;
        this.syncInProgress = true;
        try {
            const tenants = await this.tenants.find({ status: { $in: [types_1.TenantStatus.ACTIVE, types_1.TenantStatus.TRIAL] } })
                .select('_id status newsAreaId electionType branding.leaderName').lean();
            for (let i = 0; i < tenants.length; i += 5) {
                await Promise.all(tenants.slice(i, i + 5).map(async (tenant) => {
                    const scope = await this.scope(tenant);
                    if (scope)
                        await this.refresh(scope);
                }));
            }
        }
        catch (error) {
            this.logger.warn(String(error));
        }
        finally {
            this.syncInProgress = false;
        }
    }
    present(row) {
        return { ...row, publishDate: row.publishedAt, coverImageUrl: row.imageUrl,
            shortDescription: row.description, status: row.isHidden ? 'paused' : 'published', slug: String(row._id) };
    }
    async findAll(tenant, query = {}, preview = false, includePaused = false) {
        const page = Math.min(10000, Math.max(1, Math.floor(Number(query.page) || 1)));
        const limit = Math.min(100, Math.max(1, Math.floor(Number(query.limit) || 20)));
        const scope = await this.scope(tenant);
        const empty = { items: [], total: 0, liveTotal: 0, page, limit, totalPages: 1, hasMore: false, areaNames: [] };
        if (!scope)
            return empty;
        const { tenantId, scopeKey, areaNames } = scope;
        const filter = { tenantId, scopeKey, publishedAt: { $gte: new Date(Date.now() - 604800000) } };
        if (!includePaused)
            filter.isHidden = { $ne: true };
        const job = this.refresh(scope);
        if (!preview && !(await this.globalNewsModel.exists(filter)))
            await job;
        const activeFilter = { ...filter, isHidden: { $ne: true } };
        const q = normalize(String(query.q || query.search || query.keyword || '').slice(0, 100));
        if (q)
            filter.title = { $regex: q, $options: 'i' };
        const [items, total, liveTotal] = await Promise.all([
            this.globalNewsModel.find(filter).sort({ publishedAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit).lean(),
            this.globalNewsModel.countDocuments(filter),
            includePaused ? this.globalNewsModel.countDocuments(activeFilter) : undefined,
        ]);
        return { items: items.map(row => this.present(row)), total, liveTotal: liveTotal ?? total, page, limit, areaNames,
            totalPages: Math.ceil(total / limit) || 1, hasMore: page * limit < total };
    }
    async preview(tenant, limit) {
        return (await this.findAll(tenant, { limit }, true)).items;
    }
    async setPaused(tenant, id, paused) {
        const scope = await this.scope(tenant);
        const row = scope && mongoose_2.Types.ObjectId.isValid(id) && await this.globalNewsModel.findOneAndUpdate({ _id: id, tenantId: scope.tenantId, scopeKey: scope.scopeKey }, { $set: { isHidden: paused, ...(paused ? { pushPending: false } : {}) } }, { new: true }).lean();
        if (!row)
            throw new common_1.NotFoundException('Local news not found');
        return this.present(row);
    }
    async findOne(tenant, id, includePaused = false) {
        const scope = await this.scope(tenant);
        const row = scope && mongoose_2.Types.ObjectId.isValid(id) && await this.globalNewsModel.findOne({
            _id: id, tenantId: scope.tenantId, scopeKey: scope.scopeKey,
            ...(includePaused ? {} : { isHidden: { $ne: true } })
        }).lean();
        if (!row)
            throw new common_1.NotFoundException('Local news not found');
        return this.present(row);
    }
};
exports.GlobalNewsService = GlobalNewsService;
exports.GlobalNewsService = GlobalNewsService = GlobalNewsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(global_news_schema_1.GlobalNews.name)),
    __param(3, (0, mongoose_1.InjectModel)(tenant_schema_1.Tenant.name)),
    __param(4, (0, mongoose_1.InjectModel)(master_area_schema_1.MasterArea.name)),
    __param(5, (0, mongoose_1.InjectModel)(area_schema_1.Area.name)),
    __param(6, (0, mongoose_1.InjectModel)(area_schema_1.AreaLevel.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        notifications_service_1.NotificationsService,
        voters_service_1.VotersService,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], GlobalNewsService);
//# sourceMappingURL=global-news.service.js.map