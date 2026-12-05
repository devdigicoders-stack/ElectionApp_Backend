import { Document, Types } from 'mongoose';
export type PlatformBroadcastDocument = PlatformBroadcast & Document;
export declare enum BroadcastTarget {
    ALL_TENANTS = "ALL_TENANTS",
    BY_PLAN = "BY_PLAN",
    BY_STATUS = "BY_STATUS",
    SPECIFIC_TENANTS = "SPECIFIC_TENANTS",
    SYSTEM_STAFF = "SYSTEM_STAFF"
}
export declare enum BroadcastType {
    ANNOUNCEMENT = "announcement",
    MAINTENANCE = "maintenance",
    BILLING = "billing",
    FEATURE = "feature",
    ALERT = "alert"
}
export declare enum BroadcastPriority {
    NORMAL = "normal",
    HIGH = "high",
    CRITICAL = "critical"
}
export declare class PlatformBroadcast {
    title: string;
    message: string;
    type: BroadcastType;
    priority: BroadcastPriority;
    targetAudience: BroadcastTarget;
    targetPlanId?: Types.ObjectId;
    targetStatus?: string;
    targetTenantIds: Types.ObjectId[];
    channels: string[];
    actionUrl?: string;
    sentBy: Types.ObjectId;
    sentByName: string;
    recipientCount: number;
    pushSuccessCount: number;
    pushFailureCount: number;
    isSent: boolean;
    sentAt: Date;
}
export declare const PlatformBroadcastSchema: import("mongoose").Schema<PlatformBroadcast, import("mongoose").Model<PlatformBroadcast, any, any, any, any, any, PlatformBroadcast>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    title?: import("mongoose").SchemaDefinitionProperty<string, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<BroadcastType, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    priority?: import("mongoose").SchemaDefinitionProperty<BroadcastPriority, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    targetAudience?: import("mongoose").SchemaDefinitionProperty<BroadcastTarget, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    targetPlanId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    targetStatus?: import("mongoose").SchemaDefinitionProperty<string | undefined, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    targetTenantIds?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    channels?: import("mongoose").SchemaDefinitionProperty<string[], PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    actionUrl?: import("mongoose").SchemaDefinitionProperty<string | undefined, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sentBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sentByName?: import("mongoose").SchemaDefinitionProperty<string, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    recipientCount?: import("mongoose").SchemaDefinitionProperty<number, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    pushSuccessCount?: import("mongoose").SchemaDefinitionProperty<number, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    pushFailureCount?: import("mongoose").SchemaDefinitionProperty<number, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isSent?: import("mongoose").SchemaDefinitionProperty<boolean, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sentAt?: import("mongoose").SchemaDefinitionProperty<Date, PlatformBroadcast, Document<unknown, {}, PlatformBroadcast, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PlatformBroadcast & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, PlatformBroadcast>;
