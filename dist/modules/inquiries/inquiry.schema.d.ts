import { Document } from 'mongoose';
export type WebsiteInquiryDocument = WebsiteInquiry & Document;
export declare enum InquiryStatus {
    PENDING = "pending",
    CONTACTED = "contacted",
    DEMO_SCHEDULED = "demo_scheduled",
    CONVERTED = "converted",
    REJECTED = "rejected"
}
export declare class WebsiteInquiry {
    name: string;
    phone: string;
    email?: string;
    role: string;
    constituency: string;
    state: string;
    message: string;
    source: string;
    status: InquiryStatus;
    adminNotes?: string;
    contactedAt?: Date;
    isArchived: boolean;
}
export declare const WebsiteInquirySchema: import("mongoose").Schema<WebsiteInquiry, import("mongoose").Model<WebsiteInquiry, any, any, any, any, any, WebsiteInquiry>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string | undefined, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    role?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    constituency?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    state?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    source?: import("mongoose").SchemaDefinitionProperty<string, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<InquiryStatus, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    adminNotes?: import("mongoose").SchemaDefinitionProperty<string | undefined, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    contactedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isArchived?: import("mongoose").SchemaDefinitionProperty<boolean, WebsiteInquiry, Document<unknown, {}, WebsiteInquiry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WebsiteInquiry & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, WebsiteInquiry>;
