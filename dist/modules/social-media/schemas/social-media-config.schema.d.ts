import { Document, Types } from 'mongoose';
export type SocialMediaConfigDocument = SocialMediaConfig & Document;
export declare class SocialMediaConfig {
    tenantId: Types.ObjectId;
    facebookPageId: string;
    facebookPageName: string;
    facebookPageUsername: string;
    facebookPageProfilePicture: string;
    facebookPageCoverUrl: string;
    facebookPageUrl: string;
    facebookFollowersCount: number;
    encryptedFacebookAccessToken: string;
    instagramBusinessId: string;
    instagramUsername: string;
    instagramDisplayName: string;
    instagramProfilePicture: string;
    instagramBiography: string;
    instagramFollowersCount: number;
    instagramMediaCount: number;
    instagramProfileUrl: string;
    facebookEnabled: boolean;
    instagramEnabled: boolean;
    facebookLiveEnabled: boolean;
    instagramLiveEnabled: boolean;
    autoSyncEnabled: boolean;
    autoPublishEnabled: boolean;
    notificationEnabled: boolean;
    syncIntervalMinutes: number;
    historicalImportLimit: number;
    tokenType: string;
    tokenValid: boolean;
    tokenExpiresAt: Date | null;
    dataAccessExpiresAt: Date | null;
    grantedPermissions: string[];
    connectionStatus: string;
    lastTokenVerifiedAt: Date | null;
    lastFacebookSyncAt: Date | null;
    lastInstagramSyncAt: Date | null;
    initialFacebookSyncCompleted: boolean;
    initialInstagramSyncCompleted: boolean;
    lastError: string;
    createdBy: Types.ObjectId | null;
    updatedBy: Types.ObjectId | null;
}
export declare const SocialMediaConfigSchema: import("mongoose").Schema<SocialMediaConfig, import("mongoose").Model<SocialMediaConfig, any, any, any, any, any, SocialMediaConfig>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookPageId?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookPageName?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookPageUsername?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookPageProfilePicture?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookPageCoverUrl?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookPageUrl?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookFollowersCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    encryptedFacebookAccessToken?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramBusinessId?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramUsername?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramDisplayName?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramProfilePicture?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramBiography?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramFollowersCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramMediaCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramProfileUrl?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    facebookLiveEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    instagramLiveEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    autoSyncEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    autoPublishEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    notificationEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    syncIntervalMinutes?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    historicalImportLimit?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    tokenType?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    tokenValid?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    tokenExpiresAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    dataAccessExpiresAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    grantedPermissions?: import("mongoose").SchemaDefinitionProperty<string[], SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    connectionStatus?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastTokenVerifiedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastFacebookSyncAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastInstagramSyncAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    initialFacebookSyncCompleted?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    initialInstagramSyncCompleted?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastError?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    createdBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    updatedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null, SocialMediaConfig, Document<unknown, {}, SocialMediaConfig, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaConfig & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SocialMediaConfig>;
