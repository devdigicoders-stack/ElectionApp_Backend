import { Document, Types } from 'mongoose';
export type SocialMediaLiveSessionDocument = SocialMediaLiveSession & Document;
export declare class SocialMediaLiveSession {
    tenantId: Types.ObjectId;
    platform: string;
    externalLiveId: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    liveUrl: string;
    embedUrl: string;
    status: string;
    isManual: boolean;
    startedAt: Date;
    endedAt: Date | null;
    scheduledEndAt: Date | null;
    lastCheckedAt: Date;
    notificationSentAt: Date | null;
    isPublished: boolean;
}
export declare const SocialMediaLiveSessionSchema: import("mongoose").Schema<SocialMediaLiveSession, import("mongoose").Model<SocialMediaLiveSession, any, any, any, any, any, SocialMediaLiveSession>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    platform?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    externalLiveId?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    thumbnailUrl?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    liveUrl?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    embedUrl?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isManual?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    startedAt?: import("mongoose").SchemaDefinitionProperty<Date, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    endedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    scheduledEndAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastCheckedAt?: import("mongoose").SchemaDefinitionProperty<Date, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    notificationSentAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isPublished?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaLiveSession, Document<unknown, {}, SocialMediaLiveSession, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaLiveSession & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SocialMediaLiveSession>;
