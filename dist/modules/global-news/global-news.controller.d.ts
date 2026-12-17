import { GlobalNewsService } from './global-news.service';
export declare class GlobalNewsController {
    protected readonly news: GlobalNewsService;
    protected readonly includePaused: boolean;
    constructor(news: GlobalNewsService);
    list(req: any, query: any): Promise<{
        items: any[];
        total: number;
        liveTotal: number;
        page: number;
        limit: number;
        totalPages: number;
        hasMore: boolean;
        areaNames: string[];
    }>;
    categories(): string[];
    detail(req: any, id: string): Promise<any>;
}
export declare class AdminLocalNewsController extends GlobalNewsController {
    protected readonly includePaused = true;
    constructor(news: GlobalNewsService);
    pause(req: any, id: string, paused: boolean): Promise<any>;
}
