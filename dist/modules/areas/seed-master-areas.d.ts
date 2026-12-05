export interface SeedWardItem {
    name: string;
    code?: string;
}
export interface SeedPanchayatItem {
    name: string;
    code?: string;
    wards?: SeedWardItem[];
}
export interface SeedBlockItem {
    name: string;
    code?: string;
    panchayats?: SeedPanchayatItem[];
}
export interface SeedVidhanSabhaItem {
    name: string;
    code?: string;
    districtName: string;
    blocks: SeedBlockItem[];
}
export interface SeedLokSabhaItem {
    name: string;
    code?: string;
    vidhanSabhas: SeedVidhanSabhaItem[];
}
export interface SeedStateItem {
    name: string;
    code: string;
    districts: string[];
    lokSabhas: SeedLokSabhaItem[];
}
export declare const UTTAR_PRADESH_SEED: SeedStateItem;
