import { MasterAreasService } from './master-areas.service';
import { AreaLevelType } from './master-area.schema';
export declare class MasterAreasController {
    private readonly masterAreasService;
    constructor(masterAreasService: MasterAreasService);
    getStates(): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getLokSabhas(stateId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getDistricts(stateId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getVidhanSabhas(stateId?: string, lokSabhaId?: string, districtId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getBlocks(stateId?: string, lokSabhaId?: string, districtId?: string, vidhanSabhaId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getPanchayats(stateId?: string, vidhanSabhaId?: string, blockId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getGrams(panchayatId?: string, blockId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getWards(gramId?: string, panchayatId?: string, blockId?: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getSummary(): Promise<{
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
    getTree(stateId?: string): Promise<{
        districts: (import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        lokSabhas: {
            vidhanSabhas: {
                blocks: {
                    panchayats: {
                        grams: {
                            wards: (import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
                                _id: import("mongoose").Types.ObjectId;
                            }> & {
                                __v: number;
                            })[];
                            name: string;
                            code?: string;
                            levelType: AreaLevelType;
                            nameHindi?: string;
                            municipalBodyType?: string;
                            stateId?: import("mongoose").Types.ObjectId | null;
                            lokSabhaId?: import("mongoose").Types.ObjectId | null;
                            districtId?: import("mongoose").Types.ObjectId | null;
                            vidhanSabhaId?: import("mongoose").Types.ObjectId | null;
                            blockId?: import("mongoose").Types.ObjectId | null;
                            panchayatId?: import("mongoose").Types.ObjectId | null;
                            gramId?: import("mongoose").Types.ObjectId | null;
                            parentId?: import("mongoose").Types.ObjectId | null;
                            isActive: boolean;
                            sortOrder: number;
                            metadata?: Record<string, any>;
                            _id: import("mongoose").Types.ObjectId;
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
                        stateId?: import("mongoose").Types.ObjectId | null;
                        lokSabhaId?: import("mongoose").Types.ObjectId | null;
                        districtId?: import("mongoose").Types.ObjectId | null;
                        vidhanSabhaId?: import("mongoose").Types.ObjectId | null;
                        blockId?: import("mongoose").Types.ObjectId | null;
                        panchayatId?: import("mongoose").Types.ObjectId | null;
                        gramId?: import("mongoose").Types.ObjectId | null;
                        parentId?: import("mongoose").Types.ObjectId | null;
                        isActive: boolean;
                        sortOrder: number;
                        metadata?: Record<string, any>;
                        _id: import("mongoose").Types.ObjectId;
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
                    stateId?: import("mongoose").Types.ObjectId | null;
                    lokSabhaId?: import("mongoose").Types.ObjectId | null;
                    districtId?: import("mongoose").Types.ObjectId | null;
                    vidhanSabhaId?: import("mongoose").Types.ObjectId | null;
                    blockId?: import("mongoose").Types.ObjectId | null;
                    panchayatId?: import("mongoose").Types.ObjectId | null;
                    gramId?: import("mongoose").Types.ObjectId | null;
                    parentId?: import("mongoose").Types.ObjectId | null;
                    isActive: boolean;
                    sortOrder: number;
                    metadata?: Record<string, any>;
                    _id: import("mongoose").Types.ObjectId;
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
                stateId?: import("mongoose").Types.ObjectId | null;
                lokSabhaId?: import("mongoose").Types.ObjectId | null;
                districtId?: import("mongoose").Types.ObjectId | null;
                vidhanSabhaId?: import("mongoose").Types.ObjectId | null;
                blockId?: import("mongoose").Types.ObjectId | null;
                panchayatId?: import("mongoose").Types.ObjectId | null;
                gramId?: import("mongoose").Types.ObjectId | null;
                parentId?: import("mongoose").Types.ObjectId | null;
                isActive: boolean;
                sortOrder: number;
                metadata?: Record<string, any>;
                _id: import("mongoose").Types.ObjectId;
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
            stateId?: import("mongoose").Types.ObjectId | null;
            lokSabhaId?: import("mongoose").Types.ObjectId | null;
            districtId?: import("mongoose").Types.ObjectId | null;
            vidhanSabhaId?: import("mongoose").Types.ObjectId | null;
            blockId?: import("mongoose").Types.ObjectId | null;
            panchayatId?: import("mongoose").Types.ObjectId | null;
            gramId?: import("mongoose").Types.ObjectId | null;
            parentId?: import("mongoose").Types.ObjectId | null;
            isActive: boolean;
            sortOrder: number;
            metadata?: Record<string, any>;
            _id: import("mongoose").Types.ObjectId;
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
        stateId?: import("mongoose").Types.ObjectId | null;
        lokSabhaId?: import("mongoose").Types.ObjectId | null;
        districtId?: import("mongoose").Types.ObjectId | null;
        vidhanSabhaId?: import("mongoose").Types.ObjectId | null;
        blockId?: import("mongoose").Types.ObjectId | null;
        panchayatId?: import("mongoose").Types.ObjectId | null;
        gramId?: import("mongoose").Types.ObjectId | null;
        parentId?: import("mongoose").Types.ObjectId | null;
        isActive: boolean;
        sortOrder: number;
        metadata?: Record<string, any>;
        _id: import("mongoose").Types.ObjectId;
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
    getByParent(parentId: string): Promise<(import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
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
    createMasterAreaBulk(body: {
        items?: any[];
    } | any[]): Promise<{
        success: boolean;
        count: number;
        data: (import("mongoose").Document<unknown, {}, import("./master-area.schema").MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
    }>;
    provisionTenant(req: any, tenantId: string, body: {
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
    createMasterArea(body: {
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
    }): Promise<import("mongoose").Document<unknown, {}, import("./master-area.schema").MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getById(id: string): Promise<import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateMasterArea(id: string, body: any): Promise<import("mongoose").Document<unknown, {}, import("./master-area.schema").MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    deleteMasterArea(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./master-area.schema").MasterAreaDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./master-area.schema").MasterArea & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
