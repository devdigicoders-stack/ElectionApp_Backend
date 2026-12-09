import { Document, Types } from 'mongoose';
export type MasterAreaDocument = MasterArea & Document;
export type AreaLevelType = 'state' | 'lok_sabha' | 'district' | 'vidhan_sabha' | 'block' | 'panchayat' | 'gram' | 'ward' | 'municipal_body' | 'zone' | 'mohalla' | 'street' | 'booth';
export declare class MasterArea {
    name: string;
    code?: string;
    levelType: AreaLevelType;
    nameHindi?: string;
    municipalBodyType?: string;
    stateId?: Types.ObjectId | null;
    lokSabhaId?: Types.ObjectId | null;
    districtId?: Types.ObjectId | null;
    vidhanSabhaId?: Types.ObjectId | null;
    blockId?: Types.ObjectId | null;
    panchayatId?: Types.ObjectId | null;
    gramId?: Types.ObjectId | null;
    parentId?: Types.ObjectId | null;
    isActive: boolean;
    sortOrder: number;
    metadata?: Record<string, any>;
}
export declare const MasterAreaSchema: import("mongoose").Schema<MasterArea, import("mongoose").Model<MasterArea, any, any, any, any, any, MasterArea>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, MasterArea, Document<unknown, {}, MasterArea, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    code?: import("mongoose").SchemaDefinitionProperty<string | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    levelType?: import("mongoose").SchemaDefinitionProperty<AreaLevelType, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    nameHindi?: import("mongoose").SchemaDefinitionProperty<string | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    municipalBodyType?: import("mongoose").SchemaDefinitionProperty<string | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    stateId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lokSabhaId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    districtId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    vidhanSabhaId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    blockId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    panchayatId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    gramId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    parentId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    sortOrder?: import("mongoose").SchemaDefinitionProperty<number, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    metadata?: import("mongoose").SchemaDefinitionProperty<Record<string, any> | undefined, MasterArea, Document<unknown, {}, MasterArea, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<MasterArea & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, MasterArea>;
