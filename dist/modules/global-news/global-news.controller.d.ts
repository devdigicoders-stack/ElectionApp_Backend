import { GlobalNewsService } from './global-news.service';
export declare class GlobalNewsController {
    private readonly globalNewsService;
    constructor(globalNewsService: GlobalNewsService);
    findAll(query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findLatest(query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findBreaking(query: any): Promise<{
        items: any[];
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
        mode: string;
        sources: never[];
    }>;
    findByCategory(category: string, query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByCountry(country: string, query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByState(state: string, query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByDistrict(district: string, query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByCity(city: string, query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    search(q: string, query: any): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<any>;
    sync(): Promise<{
        mode: string;
        totalFetched: number;
        newArticles: number;
        pushSuccessCount: number;
        success: boolean;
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
