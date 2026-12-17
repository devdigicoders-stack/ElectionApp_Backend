import { IsString, IsOptional, IsEnum, IsObject, IsBoolean, IsDateString, IsArray } from 'class-validator';
import { TenantStatus, UserRole } from '../../shared/types';

export class CreateTenantDto {
  @IsString()
  slug: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  appName?: string;

  @IsOptional()
  @IsString()
  logo?: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsString()
  leaderName?: string;

  @IsOptional()
  @IsString()
  contactPerson?: string;

  @IsOptional()
  @IsString()
  mobileNumber?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  gstin?: string;

  @IsOptional()
  @IsString()
  billingState?: string;

  @IsOptional()
  @IsString()
  billingAddress?: string;

  @IsOptional()
  @IsString()
  electionType?: string;

  @IsOptional()
  @IsString()
  planId?: string;

  @IsOptional()
  @IsDateString()
  subscriptionStartDate?: string;

  @IsOptional()
  @IsDateString()
  subscriptionEndDate?: string;

  @IsOptional()
  @IsString()
  customDomain?: string;

  @IsOptional()
  @IsObject()
  branding?: Record<string, any>;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;

  @IsOptional()
  @IsObject()
  socialIntegration?: Record<string, any>;

  @IsOptional()
  @IsObject()
  websiteConfig?: Record<string, any>;
}

export class UpdateTenantDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  logo?: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsString()
  contactPerson?: string;

  @IsOptional()
  @IsString()
  mobileNumber?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  gstin?: string;

  @IsOptional()
  @IsString()
  billingState?: string;

  @IsOptional()
  @IsString()
  billingAddress?: string;

  @IsOptional()
  @IsString()
  electionType?: string;

  @IsOptional()
  @IsString()
  customDomain?: string;

  @IsOptional()
  @IsEnum(TenantStatus)
  status?: TenantStatus;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @IsObject()
  branding?: Record<string, any>;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;

  @IsOptional()
  @IsObject()
  socialIntegration?: Record<string, any>;

  @IsOptional()
  @IsObject()
  websiteConfig?: Record<string, any>;
}

export class UpdateWebsiteCmsDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsObject()
  branding?: Record<string, any>;

  @IsOptional()
  @IsObject()
  websiteConfig?: Record<string, any>;

  @IsOptional()
  @IsObject()
  aboutLeader?: Record<string, any>;
}

export class UpdateBrandingDto {
  @IsOptional() @IsString() partyLogoUrl?: string;
  @IsOptional() @IsString() liveUrl?: string;
  @IsOptional() @IsString() liveUntil?: string;

  @IsOptional()
  @IsString()
  platformName?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsString()
  logo?: string;

  @IsOptional()
  @IsString()
  leaderPhotoUrl?: string;

  @IsOptional()
  @IsString()
  faviconUrl?: string;

  @IsOptional()
  @IsString()
  pwaIconUrl?: string;

  @IsOptional()
  @IsString()
  loginBgUrl?: string;

  @IsOptional()
  @IsString()
  splashScreenUrl?: string;

  @IsOptional()
  @IsArray()
  splashScreens?: Array<{
    title?: string;
    subtitle?: string;
    mediaType?: 'image' | 'video';
    mediaUrl: string;
    order?: number;
  }>;

  @IsOptional()
  @IsString()
  primaryColor?: string;

  @IsOptional()
  @IsString()
  secondaryColor?: string;

  @IsOptional()
  @IsString()
  accentColor?: string;

  @IsOptional()
  @IsString()
  leaderName?: string;

  @IsOptional()
  @IsString()
  tagline?: string;

  @IsOptional()
  @IsString()
  footerText?: string;

  @IsOptional()
  @IsString()
  privacyPolicyUrl?: string;

  @IsOptional()
  @IsString()
  termsUrl?: string;

  @IsOptional()
  @IsString()
  privacyPolicyContent?: string;

  @IsOptional()
  @IsString()
  termsContent?: string;

  @IsOptional()
  @IsObject()
  socialLinks?: Record<string, string>;

  @IsOptional()
  @IsString()
  heroTitle?: string;

  @IsOptional()
  @IsString()
  heroHighlight?: string;

  @IsOptional()
  @IsString()
  heroDescription?: string;

  @IsOptional()
  @IsArray()
  impactStats?: Array<{
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
  }>;

  @IsOptional()
  @IsArray()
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
}

export class UpdateSocialIntegrationDto {
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsOptional()
  @IsString()
  graphVersion?: string;

  @IsOptional()
  @IsString()
  facebookPageId?: string;

  @IsOptional()
  @IsString()
  instagramBusinessId?: string;

  @IsOptional()
  @IsString()
  metaAccessToken?: string;

  @IsOptional()
  syncIntervalMs?: number;

  @IsOptional()
  @IsBoolean()
  clearAccessToken?: boolean;
}

export class OnboardFullTenantDto extends CreateTenantDto {
  @IsOptional()
  @IsObject()
  adminUser?: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
  };

  @IsOptional()
  areaLevels?: Array<{ levelOrder: number; name: string; isRequired?: boolean }>;
}

export class ImpersonateTenantDto {
  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  durationHours?: number;
}

export class ExitImpersonationDto {
  @IsOptional()
  @IsString()
  notes?: string;
}

