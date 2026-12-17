import { Model, Types } from 'mongoose';
import { TenantDocument } from '../tenants/tenant.schema';
import { UserDocument } from '../users/user.schema';
import { AreaLevel, AreaLevelDocument, AreaDocument } from '../areas/area.schema';
import { VoterDocument } from '../voters/voter.schema';
import { IRegistrationField, RegistrationFieldType } from './registration-form.types';
import { BulkUpdateRegistrationFieldsDto, CreateRegistrationFieldDto, UpdateRegistrationFieldDto } from './registration-form.dto';
import { JwtService } from '@nestjs/jwt';
export declare class RegistrationFormService {
    private tenantModel;
    private userModel;
    private areaLevelModel;
    private areaModel;
    private voterModel;
    private jwtService;
    constructor(tenantModel: Model<TenantDocument>, userModel: Model<UserDocument>, areaLevelModel: Model<AreaLevelDocument>, areaModel: Model<AreaDocument>, voterModel: Model<VoterDocument>, jwtService: JwtService);
    private getTenantFields;
    getPublicForm(tenant: TenantDocument): Promise<{
        tenant: {
            id: Types.ObjectId;
            name: string;
            slug: string;
            branding: {
                platformName?: string;
                title?: string;
                logoUrl?: string;
                partyLogoUrl?: string;
                liveUrl?: string;
                liveUntil?: string;
                logo?: string;
                faviconUrl?: string;
                pwaIconUrl?: string;
                leaderPhotoUrl?: string;
                loginBgUrl?: string;
                splashScreenUrl?: string;
                splashScreens?: Array<{
                    title?: string;
                    subtitle?: string;
                    mediaType?: "image" | "video";
                    mediaUrl: string;
                    order?: number;
                }>;
                primaryColor?: string;
                secondaryColor?: string;
                accentColor?: string;
                leaderName?: string;
                tagline?: string;
                footerText?: string;
                privacyPolicyUrl?: string;
                termsUrl?: string;
                privacyPolicyContent?: string;
                termsContent?: string;
                socialLinks?: Record<string, string>;
                heroTitle?: string;
                heroHighlight?: string;
                heroDescription?: string;
                impactStats?: Array<{
                    label: string;
                    value: number;
                    prefix?: string;
                    suffix?: string;
                }>;
                schemes?: Array<{
                    id?: string;
                    title: string;
                    category?: string;
                    status?: string;
                    imageUrl?: string;
                    summary: string;
                    benefitsAndFees?: string;
                    officialUrl?: string;
                    eligibility?: string[];
                    documents?: string[];
                    process?: string[];
                }>;
            };
        };
        fields: IRegistrationField[];
        areaLevels: (import("mongoose").Document<unknown, {}, AreaLevelDocument, {}, import("mongoose").DefaultSchemaOptions> & AreaLevel & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        totalFields: number;
    }>;
    getAdminForm(tenant: TenantDocument): Promise<{
        fields: IRegistrationField[];
        supportedFieldTypes: RegistrationFieldType[];
        stats: {
            totalFields: number;
            activeFieldsCount: number;
            customFieldsCount: number;
        };
    }>;
    bulkUpdateFields(tenant: TenantDocument, dto: BulkUpdateRegistrationFieldsDto): Promise<{
        message: string;
        fields: IRegistrationField[];
    }>;
    addField(tenant: TenantDocument, dto: CreateRegistrationFieldDto): Promise<{
        message: string;
        field: IRegistrationField;
        totalFields: number;
    }>;
    updateField(tenant: TenantDocument, key: string, dto: UpdateRegistrationFieldDto): Promise<{
        message: string;
        field: IRegistrationField;
    }>;
    deleteField(tenant: TenantDocument, key: string): Promise<{
        message: string;
        remainingFieldsCount: number;
    }>;
    resetToDefault(tenant: TenantDocument): Promise<{
        message: string;
        fields: IRegistrationField[];
    }>;
    completeCitizenProfile(tenant: TenantDocument, userId: string, submissionData: any): Promise<{
        message: string;
        token: string;
        user: {
            id: Types.ObjectId;
            _id: Types.ObjectId;
            name: string | undefined;
            mobile: string;
            voterId: string | null;
            email: string | null;
            gender: string | null;
            dob: Date | null;
            address: string | null;
            areaId: Types.ObjectId | null;
            customFields: Record<string, any>;
            isProfileComplete: boolean;
            isRegistered: boolean;
        };
        profile: {
            id: Types.ObjectId;
            _id: Types.ObjectId;
            name: string | undefined;
            mobile: string;
            voterId: string | null;
            email: string | null;
            gender: string | null;
            dob: Date | null;
            address: string | null;
            areaId: Types.ObjectId | null;
            customFields: Record<string, any>;
            isProfileComplete: boolean;
            isRegistered: boolean;
        };
        area: any;
    }>;
}
