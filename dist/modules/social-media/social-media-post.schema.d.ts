import { Document, Types } from 'mongoose';
export type SocialMediaPostDocument = SocialMediaPost & Document;
export declare enum SocialPlatform {
    FACEBOOK = "facebook",
    INSTAGRAM = "instagram"
}
export declare enum SocialMediaType {
    IMAGE = "IMAGE",
    VIDEO = "VIDEO",
    REEL = "REEL",
    CAROUSEL_ALBUM = "CAROUSEL_ALBUM",
    LINK = "LINK",
    TEXT = "TEXT"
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
    mediaType: SocialMediaType;
    caption: string;
    mediaUrl?: string | null;
    thumbnailUrl?: string | null;
    carouselItems: SocialCarouselItem[];
    permalink: string;
    publishedAt: Date;
    lastSyncedAt: Date;
    isActive: boolean;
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
    mediaType?: import("mongoose").SchemaDefinitionProperty<SocialMediaType, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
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
    permalink?: import("mongoose").SchemaDefinitionProperty<string, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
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
    lastSyncedAt?: import("mongoose").SchemaDefinitionProperty<Date, SocialMediaPost, Document<unknown, {}, SocialMediaPost, {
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
}, SocialMediaPost>;
