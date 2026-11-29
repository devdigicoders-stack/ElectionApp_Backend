import { InquiriesService } from './inquiries.service';
import { CreateInquiryDto, UpdateInquiryStatusDto, QueryInquiriesDto } from './inquiries.dto';
export declare class InquiriesController {
    private readonly inquiriesService;
    constructor(inquiriesService: InquiriesService);
    createPublicInquiry(dto: CreateInquiryDto): Promise<import("./inquiry.schema").WebsiteInquiry>;
    getSuperAdminInquiries(query: QueryInquiriesDto): Promise<{
        items: (import("mongoose").Document<unknown, {}, import("./inquiry.schema").WebsiteInquiryDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./inquiry.schema").WebsiteInquiry & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getInquiriesStats(): Promise<{
        total: number;
        pending: number;
        contacted: number;
        scheduled: number;
        converted: number;
        rejected: number;
    }>;
    getInquiryById(id: string): Promise<import("./inquiry.schema").WebsiteInquiry>;
    updateStatus(id: string, dto: UpdateInquiryStatusDto): Promise<import("./inquiry.schema").WebsiteInquiry>;
    deleteInquiry(id: string): Promise<{
        success: boolean;
    }>;
}
