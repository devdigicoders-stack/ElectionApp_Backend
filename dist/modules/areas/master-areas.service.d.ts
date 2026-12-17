import { Model, Types } from 'mongoose';
import { MasterArea, MasterAreaDocument, AreaLevelType } from './master-area.schema';
import { AreaLevelDocument, AreaDocument } from './area.schema';
import { TenantDocument } from '../tenants/tenant.schema';
export declare class MasterAreasService {
    private masterAreaModel;
    private areaLevelModel;
    private areaModel;
    private tenantModel;
    constructor(masterAreaModel: Model<MasterAreaDocument>, areaLevelModel: Model<AreaLevelDocument>, areaModel: Model<AreaDocument>, tenantModel: Model<TenantDocument>);
    getStates(): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getLokSabhas(stateId?: string): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getDistricts(stateId?: string): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getVidhanSabhas(filters: {
        stateId?: string;
        lokSabhaId?: string;
        districtId?: string;
    }): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getBlocks(filters: {
        stateId?: string;
        lokSabhaId?: string;
        districtId?: string;
        vidhanSabhaId?: string;
    }): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getPanchayats(filters: {
        stateId?: string;
        vidhanSabhaId?: string;
        blockId?: string;
    }): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getGrams(filters: {
        panchayatId?: string;
        blockId?: string;
    }): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getWards(filters: {
        gramId?: string;
        panchayatId?: string;
        blockId?: string;
    }): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getSummaryCounts(): Promise<{
        states: number;
        lokSabhas: number;
        districts: number;
        vidhanSabhas: number;
        blocks: number;
        panchayats: number;
        grams: number;
        wards: number;
        total: number;
    }>;
    getHierarchyTree(stateId?: string): Promise<{
        districts: (MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        lokSabhas: {
            vidhanSabhas: {
                blocks: {
                    panchayats: {
                        grams: {
                            wards: (MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                                _id: Types.ObjectId;
                            }> & {
                                __v: number;
                            })[];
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
                            _id: Types.ObjectId;
                            $locals: Record<string, unknown>;
                            $op: "save" | "validate" | "remove" | null;
                            $where: Record<string, unknown>;
                            baseModelName?: string;
                            collection: import("mongoose").Collection;
                            db: import("mongoose").Connection;
                            errors?: import("mongoose").Error.ValidationError;
                            isNew: boolean;
                            schema: import("mongoose").Schema;
                            __v: number;
                        }[];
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
                        _id: Types.ObjectId;
                        $locals: Record<string, unknown>;
                        $op: "save" | "validate" | "remove" | null;
                        $where: Record<string, unknown>;
                        baseModelName?: string;
                        collection: import("mongoose").Collection;
                        db: import("mongoose").Connection;
                        errors?: import("mongoose").Error.ValidationError;
                        isNew: boolean;
                        schema: import("mongoose").Schema;
                        __v: number;
                    }[];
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
                    _id: Types.ObjectId;
                    $locals: Record<string, unknown>;
                    $op: "save" | "validate" | "remove" | null;
                    $where: Record<string, unknown>;
                    baseModelName?: string;
                    collection: import("mongoose").Collection;
                    db: import("mongoose").Connection;
                    errors?: import("mongoose").Error.ValidationError;
                    isNew: boolean;
                    schema: import("mongoose").Schema;
                    __v: number;
                }[];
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
                _id: Types.ObjectId;
                $locals: Record<string, unknown>;
                $op: "save" | "validate" | "remove" | null;
                $where: Record<string, unknown>;
                baseModelName?: string;
                collection: import("mongoose").Collection;
                db: import("mongoose").Connection;
                errors?: import("mongoose").Error.ValidationError;
                isNew: boolean;
                schema: import("mongoose").Schema;
                __v: number;
            }[];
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
            _id: Types.ObjectId;
            $locals: Record<string, unknown>;
            $op: "save" | "validate" | "remove" | null;
            $where: Record<string, unknown>;
            baseModelName?: string;
            collection: import("mongoose").Collection;
            db: import("mongoose").Connection;
            errors?: import("mongoose").Error.ValidationError;
            isNew: boolean;
            schema: import("mongoose").Schema;
            __v: number;
        }[];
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
        _id: Types.ObjectId;
        $locals: Record<string, unknown>;
        $op: "save" | "validate" | "remove" | null;
        $where: Record<string, unknown>;
        baseModelName?: string;
        collection: import("mongoose").Collection;
        db: import("mongoose").Connection;
        errors?: import("mongoose").Error.ValidationError;
        isNew: boolean;
        schema: import("mongoose").Schema;
        __v: number;
    }[]>;
    createMasterArea(data: {
        name: string;
        code?: string;
        levelType: AreaLevelType;
        stateId?: string;
        lokSabhaId?: string;
        districtId?: string;
        vidhanSabhaId?: string;
        blockId?: string;
        panchayatId?: string;
        gramId?: string;
        parentId?: string;
        sortOrder?: number;
    }): Promise<import("mongoose").Document<unknown, {}, MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    createMasterAreaBulk(items: any[]): Promise<{
        success: boolean;
        count: number;
        data: (import("mongoose").Document<unknown, {}, MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    getByParent(parentId: string): Promise<(MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getById(id: string): Promise<MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateMasterArea(id: string, data: Partial<{
        name: string;
        code: string;
        sortOrder: number;
        stateId: string;
        lokSabhaId: string;
        districtId: string;
        vidhanSabhaId: string;
        blockId: string;
        panchayatId: string;
        gramId: string;
        parentId: string;
        isActive: boolean;
    }>): Promise<import("mongoose").Document<unknown, {}, MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteMasterArea(id: string): Promise<(import("mongoose").Document<unknown, {}, MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & MasterArea & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    seedUttarPradesh(): Promise<{
        success: boolean;
        message: string;
        counts: {
            states: number;
            lokSabhas: number;
            districts: number;
            vidhanSabhas: number;
            blocks: number;
            panchayats: number;
            grams: number;
            wards: number;
            total: number;
        };
    }>;
    provisionTenantFromMaster(tenantId: string, options: {
        stateId: string;
        scopeType: AreaLevelType;
        scopeId: string;
    }): Promise<{
        success: boolean;
        scope: string;
        message?: undefined;
        levelsConfigured?: undefined;
        areasCreated?: undefined;
    } | {
        success: boolean;
        message: string;
        levelsConfigured: string[];
        areasCreated: number;
        scope?: undefined;
    }>;
}
