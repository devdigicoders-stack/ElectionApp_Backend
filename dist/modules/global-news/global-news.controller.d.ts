import { GlobalNewsService } from './global-news.service';
export declare class GlobalNewsController {
    private readonly globalNewsService;
    constructor(globalNewsService: GlobalNewsService);
    findAll(query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findLatest(query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findBreaking(query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getCategories(): string[];
    getStats(): Promise<{
        totalNews: number;
        todaysNews: number;
        breakingNews: number;
        lastSyncAt: Date | null;
        sources: (import("./global-news.schema").RssSource & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    findByCategory(category: string, query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByCountry(country: string, query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByState(state: string, query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByDistrict(district: string, query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByCity(city: string, query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    search(q: string, query: any): Promise<{
        items: (import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<import("./global-news.schema").GlobalNews & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    sync(): Promise<{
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
    updateStatus(id: string, body: {
        status?: string;
        isHidden?: boolean;
        isBreaking?: boolean;
        isFeatured?: boolean;
    }): Promise<{
        success: boolean;
        id: string;
        isHidden: boolean;
    }>;
    remove(id: string): Promise<{
        success: boolean;
        id: string;
        deleted: boolean;
    }>;
}
