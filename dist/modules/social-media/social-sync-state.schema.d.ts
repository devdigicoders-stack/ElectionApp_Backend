import { Document, Types } from 'mongoose';
export type SocialSyncStateDocument = SocialSyncState & Document;
export interface PlatformSyncMetrics {
    lastSuccessAt: Date | null;
    lastError: string | null;
    fetchedCount: number;
    tokenValid: boolean;
}
export declare class SocialSyncState {
    key: string;
    tenantId?: Types.ObjectId | null;
    lastSyncStartedAt: Date | null;
    lastSyncCompletedAt: Date | null;
    lastSyncSuccessAt: Date | null;
    lastError: string | null;
    rateLimitUntil: Date | null;
    facebook: PlatformSyncMetrics;
    instagram: PlatformSyncMetrics;
}
export declare const SocialSyncStateSchema: import("mongoose").Schema<SocialSyncState, import("mongoose").Model<SocialSyncState, any, any, any, any, any, SocialSyncState>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SocialSyncState, Document<unknown, {}, SocialSyncState, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    key?: import("mongoose").SchemaDefinitionProperty<string, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastSyncStartedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastSyncCompletedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastSyncSuccessAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastError?: import("mongoose").SchemaDefinitionProperty<string | null, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    rateLimitUntil?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebook?: import("mongoose").SchemaDefinitionProperty<PlatformSyncMetrics, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagram?: import("mongoose").SchemaDefinitionProperty<PlatformSyncMetrics, SocialSyncState, Document<unknown, {}, SocialSyncState, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialSyncState & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SocialSyncState>;
