import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { GlobalNews, GlobalNewsDocument, RssSource, RssSourceDocument } from './global-news.schema';
export declare const NEWS_CATEGORIES: string[];
export declare class GlobalNewsService implements OnModuleInit {
    private newsModel;
    private sourceModel;
    private readonly logger;
    private readonly parser;
    private isSyncing;
    private lastSyncAt;
    constructor(newsModel: Model<GlobalNewsDocument>, sourceModel: Model<RssSourceDocument>);
    onModuleInit(): void;
    private buildGoogleNewsUrl;
    private normalizeUrl;
    fetchAndSaveFeed(feedUrl: string, meta: {
        category: string;
        country: string;
        language: string;
        state?: string;
        district?: string;
        city?: string;
    }): Promise<number>;
    syncAllSources(): Promise<{
        skipped: boolean;
        message: string;
        success?: undefined;
        totalInserted?: undefined;
        lastSyncAt?: undefined;
    } | {
        success: boolean;
        totalInserted: number;
        lastSyncAt: Date;
        skipped?: undefined;
        message?: undefined;
    }>;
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
        items: (GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getCategories(): string[];
    getStats(): Promise<{
        totalNews: number;
        todaysNews: number;
        breakingNews: number;
        lastSyncAt: Date | null;
        sources: (RssSource & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
}
