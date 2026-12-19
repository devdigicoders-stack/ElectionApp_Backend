import { Document, Types } from 'mongoose';
export type SocialMediaNotificationEventDocument = SocialMediaNotificationEvent & Document;
export declare class SocialMediaNotificationEvent {
    tenantId: Types.ObjectId;
    eventKey: string;
    eventType: string;
    platform: string;
    targetId: string;
    status: string;
    attempts: number;
    successCount: number;
    failureCount: number;
    lastError: string;
    sentAt: Date | null;
}
export declare const SocialMediaNotificationEventSchema: import("mongoose").Schema<SocialMediaNotificationEvent, import("mongoose").Model<SocialMediaNotificationEvent, any, any, any, any, any, SocialMediaNotificationEvent>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    eventKey?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    eventType?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    platform?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    targetId?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    attempts?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    successCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    failureCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastError?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sentAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaNotificationEvent, Document<unknown, {}, SocialMediaNotificationEvent, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaNotificationEvent & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SocialMediaNotificationEvent>;
