import { Request, Response } from 'express';
import { SocialMediaService } from './social-media.service';
export declare class MetaWebhooksController {
    private readonly socialMediaService;
    private readonly logger;
    private readonly seenDeliveries;
    constructor(socialMediaService: SocialMediaService);
    verifyWebhook(mode: string, verifyToken: string, challenge: string, res: Response): Response<any, Record<string, any>>;
    handleWebhook(req: Request & {
        rawBody?: Buffer;
    }, signature256?: string): Promise<{
        received: boolean;
    }>;
}
