import { Document, Types } from 'mongoose';
export type SocialMediaSyncLogDocument = SocialMediaSyncLog & Document;
export declare class SocialMediaSyncLog {
    tenantId: Types.ObjectId;
    platform: string;
    syncType: string;
    status: string;
    startedAt: Date;
    completedAt: Date | null;
    fetchedCount: number;
    insertedCount: number;
    updatedCount: number;
    skippedCount: number;
    failedCount: number;
    durationMs: number;
    sanitizedError: string;
}
export declare const SocialMediaSyncLogSchema: import("mongoose").Schema<SocialMediaSyncLog, import("mongoose").Model<SocialMediaSyncLog, any, any, any, any, any, SocialMediaSyncLog>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    platform?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    syncType?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    startedAt?: import("mongoose").SchemaDefinitionProperty<Date, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    completedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    fetchedCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    insertedCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    updatedCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    skippedCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    failedCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    durationMs?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sanitizedError?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaSyncLog, Document<unknown, {}, SocialMediaSyncLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaSyncLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SocialMediaSyncLog>;
