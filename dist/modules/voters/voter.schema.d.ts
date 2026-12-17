import { Document, Types } from 'mongoose';
export type VoterDocument = Voter & Document;
export declare class VoterWorkLog {
    title: string;
    description: string;
    department: string;
    status: string;
    loggedBy: string;
    loggedAt: Date;
}
export declare const VoterWorkLogSchema: import("mongoose").Schema<VoterWorkLog, import("mongoose").Model<VoterWorkLog, any, any, any, any, any, VoterWorkLog>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    title?: import("mongoose").SchemaDefinitionProperty<string, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    department?: import("mongoose").SchemaDefinitionProperty<string, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    loggedBy?: import("mongoose").SchemaDefinitionProperty<string, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    loggedAt?: import("mongoose").SchemaDefinitionProperty<Date, VoterWorkLog, Document<unknown, {}, VoterWorkLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<VoterWorkLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, VoterWorkLog>;
export declare class Voter {
    tenantId: Types.ObjectId;
    constituency: string;
    epicNumber: string;
    name: string;
    fatherOrHusbandName: string;
    dob?: Date;
    age?: number | null;
    gender: string;
    boothNumber: string;
    ward: string;
    partNumber: string;
    serialNumber: string;
    mobile: string;
    address: string;
    workHistory: VoterWorkLog[];
    outreachNotes: string;
    lastContactedAt: Date;
}
export declare const VoterSchema: import("mongoose").Schema<Voter, import("mongoose").Model<Voter, any, any, any, any, any, Voter>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Voter, Document<unknown, {}, Voter, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    constituency?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    epicNumber?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    fatherOrHusbandName?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    dob?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    age?: import("mongoose").SchemaDefinitionProperty<number | null | undefined, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    gender?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    boothNumber?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    ward?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    partNumber?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    serialNumber?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mobile?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    workHistory?: import("mongoose").SchemaDefinitionProperty<VoterWorkLog[], Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    outreachNotes?: import("mongoose").SchemaDefinitionProperty<string, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    lastContactedAt?: import("mongoose").SchemaDefinitionProperty<Date, Voter, Document<unknown, {}, Voter, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Voter & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Voter>;
