import { Model, Types } from 'mongoose';
import { User } from '../users/user.schema';
import { AdminUser } from '../admin-users/admin-user.schema';
import { Work } from './work.schema';
export declare class WorkPdfRequest {
    tenantId: Types.ObjectId;
    workId: Types.ObjectId;
    userId: Types.ObjectId;
    epic: string;
    userName?: string;
    mobile?: string;
    workTitle?: string;
    category?: string;
    areaId?: Types.ObjectId;
    areaName?: string;
    status: string;
    open: boolean;
    reviewedBy?: Types.ObjectId;
    issuedAt?: Date;
    livePhotoData?: string;
    latitude?: number;
    longitude?: number;
    locationName?: string;
    formattedAddress?: string;
    locationAccuracyMeters?: number;
    verificationCapturedAt?: Date;
}
export declare const WorkPdfSchema: import("mongoose").Schema<WorkPdfRequest, Model<WorkPdfRequest, any, any, any, any, any, WorkPdfRequest>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    tenantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    workId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    epic?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    userName?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    mobile?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    workTitle?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    areaId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    areaName?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    open?: import("mongoose").SchemaDefinitionProperty<boolean, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    reviewedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    issuedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    livePhotoData?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    latitude?: import("mongoose").SchemaDefinitionProperty<number | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    longitude?: import("mongoose").SchemaDefinitionProperty<number | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    locationName?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    formattedAddress?: import("mongoose").SchemaDefinitionProperty<string | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    locationAccuracyMeters?: import("mongoose").SchemaDefinitionProperty<number | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    verificationCapturedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, WorkPdfRequest, import("mongoose").Document<unknown, {}, WorkPdfRequest, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, WorkPdfRequest>;
type PdfSession = {
    tenant: {
        _id: Types.ObjectId;
    };
    user: {
        tenantId: string;
        sub: string;
        role: string;
        isSuperAdmin?: boolean;
        isImpersonated?: boolean;
    };
};
export declare class WorkPdfController {
    private works;
    private users;
    private admins;
    private requests;
    constructor(works: Model<Work>, users: Model<User>, admins: Model<AdminUser>, requests: Model<WorkPdfRequest>);
    private authorize;
    private scope;
    private voter;
    summary(req: PdfSession, id: string): Promise<{
        total: any;
        enabled: any;
    }>;
    settings(req: PdfSession, id: string, enabled: boolean): Promise<{
        enabled: boolean;
        total: number;
    } | {
        enabled: boolean;
        total?: undefined;
    }>;
    request(req: PdfSession, id: string, verification: {
        livePhotoData?: string;
        latitude?: number;
        longitude?: number;
        accuracyMeters?: number;
    }): Promise<{
        status: string;
    }>;
    status(req: PdfSession, id: string): Promise<{
        status: string;
    }>;
    list(req: PdfSession, id: string, pageValue?: string, limitValue?: string): Promise<(import("mongoose").Document<unknown, {}, WorkPdfRequest, {}, import("mongoose").DefaultSchemaOptions> & WorkPdfRequest & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[] | {
        total: number;
        page: number;
        limit: number;
        items: (import("mongoose").Document<unknown, {}, WorkPdfRequest, {}, import("mongoose").DefaultSchemaOptions> & WorkPdfRequest & {
            _id: Types.ObjectId;
        } & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    review(req: PdfSession, id: string, requestId: string, status: string): Promise<{
        status: string;
    }>;
    download(req: PdfSession, id: string): Promise<{
        pdf: string;
    }>;
}
export {};
