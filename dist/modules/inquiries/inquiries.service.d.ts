import { Model } from 'mongoose';
import { WebsiteInquiry, WebsiteInquiryDocument } from './inquiry.schema';
import { CreateInquiryDto, UpdateInquiryStatusDto, QueryInquiriesDto } from './inquiries.dto';
export declare class InquiriesService {
    private readonly inquiryModel;
    private readonly logger;
    constructor(inquiryModel: Model<WebsiteInquiryDocument>);
    create(dto: CreateInquiryDto): Promise<WebsiteInquiry>;
    private sendNotificationEmail;
    findAll(query: QueryInquiriesDto): Promise<{
        items: (import("mongoose").Document<unknown, {}, WebsiteInquiryDocument, {}, import("mongoose").DefaultSchemaOptions> & WebsiteInquiry & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: number;
        totalPages: number;
        stats: {
            total: number;
            pending: number;
            contacted: number;
            scheduled: number;
            converted: number;
            rejected: number;
        };
    }>;
    getStats(): Promise<{
        total: number;
        pending: number;
        contacted: number;
        scheduled: number;
        converted: number;
        rejected: number;
    }>;
    findOne(id: string): Promise<WebsiteInquiry>;
    updateStatus(id: string, dto: UpdateInquiryStatusDto): Promise<WebsiteInquiry>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
}
