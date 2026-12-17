import { Document, Types } from 'mongoose';
export type GlobalNewsDocument = GlobalNews & Document;
export type RssSourceDocument = RssSource & Document;
export declare class GlobalNews {
    tenantId: Types.ObjectId;
    scopeKey: string;
    title: string;
    description: string;
    imageUrl: string;
    videoUrl: string;
    mediaType: string;
    articleUrl: string;
    sourceName: string;
    sourceUrl: string;
    category: string;
    categories: string[];
    country: string;
    state: string;
    district: string;
    city: string;
    language: string;
    publishedAt: Date;
    fetchedAt: Date;
    guid: string;
    isBreaking: boolean;
    isFeatured: boolean;
    isHidden: boolean;
    pushPending?: boolean;
    pushAttempts: number;
    nextPushAt?: Date;
}
export declare const GlobalNewsSchema: import("mongoose").Schema<GlobalNews, import("mongoose").Model<GlobalNews, any, any, any, any, any, GlobalNews>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, GlobalNews, Document<unknown, {}, GlobalNews, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    scopeKey?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    imageUrl?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    videoUrl?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mediaType?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    articleUrl?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sourceName?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sourceUrl?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    categories?: import("mongoose").SchemaDefinitionProperty<string[], GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    country?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    state?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    district?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    city?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    language?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    publishedAt?: import("mongoose").SchemaDefinitionProperty<Date, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    fetchedAt?: import("mongoose").SchemaDefinitionProperty<Date, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    guid?: import("mongoose").SchemaDefinitionProperty<string, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isBreaking?: import("mongoose").SchemaDefinitionProperty<boolean, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isFeatured?: import("mongoose").SchemaDefinitionProperty<boolean, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isHidden?: import("mongoose").SchemaDefinitionProperty<boolean, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    pushPending?: import("mongoose").SchemaDefinitionProperty<boolean | undefined, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    pushAttempts?: import("mongoose").SchemaDefinitionProperty<number, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    nextPushAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, GlobalNews, Document<unknown, {}, GlobalNews, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalNews & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, GlobalNews>;
export declare class RssSource {
    name: string;
    url: string;
    category: string;
    country: string;
    language: string;
    isEnabled: boolean;
    lastSyncedAt?: Date;
    lastError: string;
}
export declare const RssSourceSchema: import("mongoose").Schema<RssSource, import("mongoose").Model<RssSource, any, any, any, any, any, RssSource>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, RssSource, Document<unknown, {}, RssSource, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    url?: import("mongoose").SchemaDefinitionProperty<string, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    country?: import("mongoose").SchemaDefinitionProperty<string, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    language?: import("mongoose").SchemaDefinitionProperty<string, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isEnabled?: import("mongoose").SchemaDefinitionProperty<boolean, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastSyncedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastError?: import("mongoose").SchemaDefinitionProperty<string, RssSource, Document<unknown, {}, RssSource, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<RssSource & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, RssSource>;
