export declare const NEWS_CATEGORIES: string[];
export declare class GlobalNewsService {
    private readonly logger;
    private readonly parser;
    private cache;
    private readonly CACHE_TTL_MS;
    private buildGoogleNewsUrl;
    private fetchLiveFeed;
    syncAllSources(): Promise<{
        success: boolean;
        totalFetched: number;
        mode: string;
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
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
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
