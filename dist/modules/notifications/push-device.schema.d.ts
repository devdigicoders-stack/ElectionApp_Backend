import { Document, Types } from 'mongoose';
export type PushDeviceDocument = PushDevice & Document;
export declare class PushDevice {
    tenantId: Types.ObjectId;
    token: string;
    platform: string;
    firebaseProjectId: string;
    isActive: boolean;
    needsRefresh?: boolean;
    lastSeenAt: Date;
}
export declare const PushDeviceSchema: import("mongoose").Schema<PushDevice, import("mongoose").Model<PushDevice, any, any, any, any, any, PushDevice>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PushDevice, Document<unknown, {}, PushDevice, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    token?: import("mongoose").SchemaDefinitionProperty<string, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    platform?: import("mongoose").SchemaDefinitionProperty<string, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    firebaseProjectId?: import("mongoose").SchemaDefinitionProperty<string, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    needsRefresh?: import("mongoose").SchemaDefinitionProperty<boolean | undefined, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastSeenAt?: import("mongoose").SchemaDefinitionProperty<Date, PushDevice, Document<unknown, {}, PushDevice, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PushDevice & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, PushDevice>;
