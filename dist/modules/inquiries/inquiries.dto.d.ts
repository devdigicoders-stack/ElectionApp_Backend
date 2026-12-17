import { InquiryStatus } from './inquiry.schema';
export declare class CreateInquiryDto {
    name: string;
    phone: string;
    email?: string;
    role?: string;
    constituency?: string;
    city?: string;
    state?: string;
    message?: string;
    source?: string;
}
export declare class UpdateInquiryStatusDto {
    status: InquiryStatus;
    adminNotes?: string;
}
export declare class QueryInquiriesDto {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
}
