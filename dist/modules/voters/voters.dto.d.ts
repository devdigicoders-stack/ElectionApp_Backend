export declare class VoterUploadItemDto {
    epicNumber: string;
    name: string;
    fatherOrHusbandName?: string;
    dob?: string;
    age?: number;
    gender?: string;
    boothNumber?: string;
    ward?: string;
    partNumber?: string;
    serialNumber?: string;
    mobile?: string;
    address?: string;
}
export declare class BulkUploadVotersDto {
    constituency: string;
    replaceConstituency?: boolean;
    voters: VoterUploadItemDto[];
}
export declare class LogVoterWorkDto {
    title: string;
    description?: string;
    department?: string;
    status?: string;
    mobile?: string;
    outreachNotes?: string;
}
