import { Document } from 'mongoose';
export type SystemSettingsDocument = SystemSettings & Document;
export declare class SmsSettings {
    provider: string;
    apiKey: string;
    senderId: string;
    entityId: string;
    enabled: boolean;
    isTestMode: boolean;
}
export declare class WhatsAppSettings {
    provider: string;
    accessToken: string;
    phoneNumberId: string;
    businessAccountId: string;
    webhookSecret: string;
    enabled: boolean;
}
export declare class StorageSettings {
    provider: string;
    bucket: string;
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
    cdnUrl: string;
    endpoint: string;
    enabled: boolean;
}
export declare class PaymentSettings {
    provider: string;
    keyId: string;
    keySecret: string;
    webhookSecret: string;
    currency: string;
    isLiveMode: boolean;
    enabled: boolean;
}
export declare class AiPosterSettings {
    provider: string;
    apiKey: string;
    enabled: boolean;
}
export declare class GeneralSettings {
    platformName: string;
    supportEmail: string;
    supportPhone: string;
    maintenanceMode: boolean;
    maintenanceMessage: string;
    defaultTrialDays: number;
}
export declare class SystemSettings {
    key: string;
    sms: SmsSettings;
    whatsapp: WhatsAppSettings;
    storage: StorageSettings;
    payment: PaymentSettings;
    aiPoster: AiPosterSettings;
    general: GeneralSettings;
}
export declare const SystemSettingsSchema: import("mongoose").Schema<SystemSettings, import("mongoose").Model<SystemSettings, any, any, any, any, any, SystemSettings>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SystemSettings, Document<unknown, {}, SystemSettings, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    key?: import("mongoose").SchemaDefinitionProperty<string, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sms?: import("mongoose").SchemaDefinitionProperty<SmsSettings, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    whatsapp?: import("mongoose").SchemaDefinitionProperty<WhatsAppSettings, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    storage?: import("mongoose").SchemaDefinitionProperty<StorageSettings, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    payment?: import("mongoose").SchemaDefinitionProperty<PaymentSettings, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    aiPoster?: import("mongoose").SchemaDefinitionProperty<AiPosterSettings, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    general?: import("mongoose").SchemaDefinitionProperty<GeneralSettings, SystemSettings, Document<unknown, {}, SystemSettings, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SystemSettings & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SystemSettings>;
