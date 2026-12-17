import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { OtpDocument } from './otp.schema';
import { User, UserDocument } from '../users/user.schema';
import { AdminUserDocument } from '../admin-users/admin-user.schema';
import { TenantDocument } from '../tenants/tenant.schema';
import { SendOtpDto, VerifyOtpDto, AdminLoginDto } from './auth.dto';
export declare class AuthService {
    private otpModel;
    private userModel;
    private adminUserModel;
    private jwtService;
    private tenantModel;
    private readonly logger;
    constructor(otpModel: Model<OtpDocument>, userModel: Model<UserDocument>, adminUserModel: Model<AdminUserDocument>, jwtService: JwtService, tenantModel: Model<TenantDocument>);
    private getSmsConfig;
    private sendOtpSms;
    sendOtp(dto: SendOtpDto, tenant: TenantDocument): Promise<{
        devOtp?: string | undefined;
        message: string;
    }>;
    verifyOtp(dto: VerifyOtpDto, tenant: TenantDocument): Promise<{
        token: string;
        isNewUser: boolean;
        user: import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    adminLoginByEmail(dto: AdminLoginDto): Promise<{
        token: string;
        admin: {
            id: import("mongoose").Types.ObjectId;
            name: string;
            role: string;
            department: any;
            departments: any;
            tenantSlug: string;
        };
        tenant: {
            id: import("mongoose").Types.ObjectId;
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
    }>;
    adminLogin(dto: AdminLoginDto, tenant: TenantDocument): Promise<{
        token: string;
        admin: {
            id: import("mongoose").Types.ObjectId;
            name: string;
            role: string;
            department: any;
            departments: any;
            tenantSlug: string;
        };
        tenant: {
            id: import("mongoose").Types.ObjectId;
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
    }>;
    private issueAdminSession;
    superAdminLogin(dto: AdminLoginDto): Promise<{
        token: string;
        admin: {
            id: import("mongoose").Types.ObjectId;
            name: string;
            email: string;
            role: string;
            permissions: string[];
        };
    }>;
}
