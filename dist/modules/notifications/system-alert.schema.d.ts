import { Document, Types } from 'mongoose';
export type SystemAlertDocument = SystemAlert & Document;
export declare enum AlertType {
    ALERT = "alert",
    INFO = "info",
    SUCCESS = "success",
    WARNING = "warning"
}
export declare enum AlertCategory {
    SYSTEM = "system",
    TENANT = "tenant",
    SUBSCRIPTION = "subscription",
    PAYMENT = "payment",
    DOMAIN = "domain",
    SECURITY = "security",
    MAINTENANCE = "maintenance"
}
export declare class SystemAlert {
    title: string;
    message: string;
    type: AlertType;
    category: AlertCategory;
    isRead: boolean;
    readBy: Types.ObjectId[];
    actionUrl?: string;
    metadata?: Record<string, any>;
}
export declare const SystemAlertSchema: import("mongoose").Schema<SystemAlert, import("mongoose").Model<SystemAlert, any, any, any, any, any, SystemAlert>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SystemAlert, Document<unknown, {}, SystemAlert, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    title?: import("mongoose").SchemaDefinitionProperty<string, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<AlertType, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<AlertCategory, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isRead?: import("mongoose").SchemaDefinitionProperty<boolean, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    readBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    actionUrl?: import("mongoose").SchemaDefinitionProperty<string | undefined, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    metadata?: import("mongoose").SchemaDefinitionProperty<Record<string, any> | undefined, SystemAlert, Document<unknown, {}, SystemAlert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemAlert & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SystemAlert>;
