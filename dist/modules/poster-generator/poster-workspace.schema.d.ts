import { Document, Types } from 'mongoose';
export type PosterWorkspaceItemDocument = PosterWorkspaceItem & Document;
export declare class PosterWorkspaceItem {
    tenantId: Types.ObjectId;
    userId: Types.ObjectId;
    kind: string;
    name: string;
    fileUrl: string;
    previewUrl: string;
    designData?: Record<string, any>;
}
export declare const PosterWorkspaceItemSchema: import("mongoose").Schema<PosterWorkspaceItem, import("mongoose").Model<PosterWorkspaceItem, any, any, any, any, any, PosterWorkspaceItem>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    kind?: import("mongoose").SchemaDefinitionProperty<string, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    fileUrl?: import("mongoose").SchemaDefinitionProperty<string, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    previewUrl?: import("mongoose").SchemaDefinitionProperty<string, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    designData?: import("mongoose").SchemaDefinitionProperty<Record<string, any> | undefined, PosterWorkspaceItem, Document<unknown, {}, PosterWorkspaceItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PosterWorkspaceItem & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, PosterWorkspaceItem>;
