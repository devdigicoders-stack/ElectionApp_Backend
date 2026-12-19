import { Document, Types } from 'mongoose';
export type WorkPdfDownloadDocument = WorkPdfDownload & Document;
export declare class WorkPdfDownload {
    tenantId: Types.ObjectId;
    userId?: string;
    userName: string;
    userMobile: string;
    latitude?: number;
    longitude?: number;
    address: string;
    photoUrl: string;
    filterCategory: string;
    recordCount: number;
}
export declare const WorkPdfDownloadSchema: import("mongoose").Schema<WorkPdfDownload, import("mongoose").Model<WorkPdfDownload, any, any, any, any, any, WorkPdfDownload>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userName?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userMobile?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    latitude?: import("mongoose").SchemaDefinitionProperty<number | undefined, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    longitude?: import("mongoose").SchemaDefinitionProperty<number | undefined, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    photoUrl?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    filterCategory?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    recordCount?: import("mongoose").SchemaDefinitionProperty<number, WorkPdfDownload, Document<unknown, {}, WorkPdfDownload, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfDownload & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, WorkPdfDownload>;
