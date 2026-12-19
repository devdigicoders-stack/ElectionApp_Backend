import { Document, Types } from 'mongoose';
export type SocialMediaPostDocument = SocialMediaPost & Document;
export declare enum SocialPlatform {
    FACEBOOK = "facebook",
    INSTAGRAM = "instagram"
}
export declare enum SocialMediaType {
    TEXT = "TEXT",
    IMAGE = "IMAGE",
    VIDEO = "VIDEO",
    CAROUSEL = "CAROUSEL",
    CAROUSEL_ALBUM = "CAROUSEL_ALBUM",
    REEL = "REEL",
    LINK = "LINK",
    LIVE = "LIVE",
    STORY = "STORY",
    UNKNOWN = "UNKNOWN"
}
export interface SocialMediaItem {
    externalMediaId: string;
    mediaType: 'IMAGE' | 'VIDEO';
    mediaUrl: string;
    thumbnailUrl?: string | null;
    width?: number | null;
    height?: number | null;
    duration?: number | null;
    order: number;
    isPlayable: boolean;
    originalUrl?: string | null;
}
export interface SocialCarouselItem {
    id: string;
    mediaType: 'IMAGE' | 'VIDEO';
    mediaUrl: string;
    thumbnailUrl?: string | null;
}
export declare class SocialMediaPost {
    tenantId: Types.ObjectId;
    platform: SocialPlatform;
    originalPostId: string;
    externalAccountId: string;
    accountName: string;
    accountUsername: string;
    accountProfilePicture: string;
    mediaType: SocialMediaType;
    mediaProductType: string;
    caption: string;
    mediaUrl?: string | null;
    thumbnailUrl?: string | null;
    carouselItems: SocialCarouselItem[];
    mediaItems: SocialMediaItem[];
    permalink: string;
    likesCount: number;
    commentsCount: number;
    sharesCount: number;
    publishedAt: Date;
    externalUpdatedAt: Date | null;
    lastSyncedAt: Date;
    mediaRefreshedAt: Date | null;
    isActive: boolean;
    isPublished: boolean;
    isPinned: boolean;
    isDeleted: boolean;
    isAvailable: boolean;
    notificationSentAt: Date | null;
}
export declare const SocialMediaPostSchema: import("mongoose").Schema<SocialMediaPost, import("mongoose").Model<SocialMediaPost, any, any, any, any, any, SocialMediaPost>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    platform?: import("mongoose").SchemaDefinitionProperty<SocialPlatform, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    originalPostId?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    externalAccountId?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    accountName?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    accountUsername?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    accountProfilePicture?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mediaType?: import("mongoose").SchemaDefinitionProperty<SocialMediaType, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mediaProductType?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    caption?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mediaUrl?: import("mongoose").SchemaDefinitionProperty<string | null | undefined, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    thumbnailUrl?: import("mongoose").SchemaDefinitionProperty<string | null | undefined, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    carouselItems?: import("mongoose").SchemaDefinitionProperty<SocialCarouselItem[], SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mediaItems?: import("mongoose").SchemaDefinitionProperty<SocialMediaItem[], SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    permalink?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    likesCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    commentsCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sharesCount?: import("mongoose").SchemaDefinitionProperty<number, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    publishedAt?: import("mongoose").SchemaDefinitionProperty<Date, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    externalUpdatedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastSyncedAt?: import("mongoose").SchemaDefinitionProperty<Date, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mediaRefreshedAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isPublished?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isPinned?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isAvailable?: import("mongoose").SchemaDefinitionProperty<boolean, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    notificationSentAt?: import("mongoose").SchemaDefinitionProperty<Date | null, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SocialMediaPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SocialMediaPost>;
