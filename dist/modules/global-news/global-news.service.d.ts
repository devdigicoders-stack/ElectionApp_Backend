import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { NotificationsService } from '../notifications/notifications.service';
import { GlobalNewsDocument } from './global-news.schema';
export declare const NEWS_CATEGORIES: string[];
export declare class GlobalNewsService implements OnModuleInit, OnModuleDestroy {
    private readonly globalNewsModel;
    private readonly notificationsService;
    private readonly logger;
    private readonly parser;
    private cache;
    private articleMediaCache;
    private readonly CACHE_TTL_MS;
    private readonly POLL_INTERVAL_MS;
    private syncTimer;
    private syncInProgress;
    constructor(globalNewsModel: Model<GlobalNewsDocument>, notificationsService: NotificationsService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private buildGoogleNewsUrl;
    private mediaFieldUrl;
    private resolveWebUrl;
    private readHtmlAttributes;
    private extractPageMedia;
    private fetchGoogleArticleMedia;
    private enrichGoogleArticleMedia;
    private fetchLiveFeed;
    private persistItems;
    syncAllSources(): Promise<{
        mode: string;
        totalFetched: number;
        newArticles: number;
        pushSuccessCount: number;
        success: boolean;
    }>;
    private syncLatestNews;
    findAll(query: {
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
    }): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasMore: boolean;
    }>;
    findById(id: string): Promise<any>;
    getCategories(): string[];
    getStats(): Promise<{
        totalNews: number;
        todaysNews: number;
        breakingNews: number;
        mode: string;
        sources: never[];
    }>;
}
