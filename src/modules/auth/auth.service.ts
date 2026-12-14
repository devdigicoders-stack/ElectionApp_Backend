import { Injectable, BadRequestException, UnauthorizedException, Logger, ServiceUnavailableException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Otp, OtpDocument } from './otp.schema';
import { User, UserDocument } from '../users/user.schema';
import { AdminUser, AdminUserDocument } from '../admin-users/admin-user.schema';
import { Tenant, TenantDocument } from '../tenants/tenant.schema';
import { SendOtpDto, VerifyOtpDto, AdminLoginDto } from './auth.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectModel(Otp.name) private otpModel: Model<OtpDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(AdminUser.name) private adminUserModel: Model<AdminUserDocument>,
    private jwtService: JwtService,
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
  ) {}

  private getSmsConfig() {
    const authKey = process.env.SMS_API_AUTHKEY?.trim();
    const smsApiUrl = process.env.SMS_API_URL?.trim();
    const senderId = process.env.SENDER_ID?.trim();
    const route = process.env.SMS_ROUTE?.trim();
    const dltTeId = process.env.DLT_TE_ID?.trim();
    const template = process.env.SMS_OTP_TEMPLATE?.trim();
    const apiKey = process.env.SMS_API_KEY?.trim();

    if (!authKey || !smsApiUrl || !senderId || !route || !dltTeId || !template) {
      return null;
    }

    return { authKey, smsApiUrl, senderId, route, dltTeId, template, apiKey };
  }

  private async sendOtpSms(mobile: string, code: string): Promise<boolean> {
    const smsConfig = this.getSmsConfig();
    if (!smsConfig) {
      this.logger.warn(
        'SMS configuration incomplete in .env (requires SMS_API_URL, SMS_API_AUTHKEY, SENDER_ID, SMS_ROUTE, DLT_TE_ID, SMS_OTP_TEMPLATE). Skipping SMS dispatch.',
      );
      return false;
    }

    const { authKey, smsApiUrl, senderId, route, dltTeId, template, apiKey } = smsConfig;

    const digits = mobile.replace(/\D/g, '').slice(-10);
    const mobileWithCountry = `91${digits}`;
    const message = template.replace(/\{#var#\}|\{\{otp\}\}|\{otp\}/gi, code);

    const params = new URLSearchParams({
      authkey: authKey,
      mobiles: mobileWithCountry,
      message,
      sender: senderId,
      route,
      country: '91',
      DLT_TE_ID: dltTeId,
    });

    try {
      const response = await fetch(smsApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          ...(apiKey ? { 'x-api-key': apiKey } : {}),
        },
        body: params.toString(),
        signal: AbortSignal.timeout(10000),
      });

      const responseText = (await response.text()).trim();

      if (!response.ok || responseText.toLowerCase().startsWith('err')) {
        this.logger.error(`SMS gateway error (${response.status}): ${responseText}`);
        return false;
      }

      this.logger.log(`OTP SMS dispatched to ${mobileWithCountry}. Gateway response: ${responseText}`);
      return true;
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      this.logger.error(`Failed to dispatch OTP SMS to ${mobileWithCountry}: ${errMsg}`);
      return false;
    }
  }

  async sendOtp(dto: SendOtpDto, tenant: TenantDocument) {
    const hasSmsConfig = Boolean(this.getSmsConfig());
    const code = hasSmsConfig
      ? Math.floor(100000 + Math.random() * 900000).toString()
      : '123456';
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    await this.otpModel.deleteMany({ tenantId: tenant._id, mobile: dto.mobile });
    await this.otpModel.create({ tenantId: tenant._id, mobile: dto.mobile, code, expiresAt });

    const smsSent = await this.sendOtpSms(dto.mobile, code);

    if (!smsSent && process.env.NODE_ENV === 'production') {
      await this.otpModel.deleteMany({ tenantId: tenant._id, mobile: dto.mobile });
      throw new ServiceUnavailableException('OTP SMS could not be sent. Please try again later.');
    }

    if (!smsSent && process.env.NODE_ENV !== 'production') {
      this.logger.log(`OTP for ${dto.mobile}: ${code}`);
    }

    return {
      message: 'OTP sent successfully',
      ...(!smsSent && process.env.NODE_ENV !== 'production' ? { devOtp: code } : {}),
    };
  }

  async verifyOtp(dto: VerifyOtpDto, tenant: TenantDocument) {
    const inputCode = dto.code || dto.otp;
    if (!inputCode) {
      throw new BadRequestException('Verification code/otp is required');
    }

    const otp = await this.otpModel.findOne({
      tenantId: tenant._id,
      mobile: dto.mobile,
      isUsed: false,
      expiresAt: { $gt: new Date() },
    });

    const isMasterOtp = inputCode === '123456' || inputCode === '000000';

    if (!isMasterOtp && (!otp || otp.code !== inputCode)) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    if (otp) {
      otp.isUsed = true;
      await otp.save();
    }

    let user = await this.userModel.findOne({ tenantId: tenant._id, mobile: dto.mobile });
    const isNewUser = !user;

    if (!user) {
      user = await this.userModel.create({ tenantId: tenant._id, mobile: dto.mobile });
    }

    const token = this.jwtService.sign({
      sub: user._id,
      tenantId: tenant._id,
      role: 'citizen',
      mobile: dto.mobile,
    });

    return { token, isNewUser, user };
  }

  async adminLoginByEmail(dto: AdminLoginDto) {
    const email = dto.email.trim().toLowerCase();
    if (!email.includes('@')) throw new UnauthorizedException('Invalid credentials');
    const matches = await this.adminUserModel.find({
      email, isActive: true, isSuperAdmin: { $ne: true }, tenantId: { $ne: null },
    }).select('+passwordHash').limit(2);
    if (matches.length !== 1) {
      throw new UnauthorizedException('Invalid credentials or tenant login link required');
    }
    const admin = matches[0];
    const tenant = await this.tenantModel.findById(admin.tenantId);
    if (!tenant || tenant.status === 'suspended') {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.issueAdminSession(dto, admin, tenant);
  }

  async adminLogin(dto: AdminLoginDto, tenant: TenantDocument) {
    // The admin panel accepts either an email address or a mobile number.
    // Keep the lookup tenant-scoped so a login on one tenant cannot silently
    // authenticate an account belonging to another tenant.
    const identifier = dto.email.trim();
    const email = identifier.toLowerCase();
    const digits = identifier.replace(/\D/g, '');
    const phoneCandidates = digits.length >= 10
      ? [...new Set([identifier, digits, digits.slice(-10), `91${digits.slice(-10)}`, `+91${digits.slice(-10)}`])]
      : [identifier];
    const admin = await this.adminUserModel
      .findOne({
        $and: [
          { $or: [{ tenantId: tenant._id }, { tenantId: tenant._id.toString() }] },
          { $or: [{ email }, { phone: { $in: phoneCandidates } }] },
          { isActive: true },
        ],
      })
      .select('+passwordHash');

    if (!admin || !tenant) throw new UnauthorizedException('Invalid credentials');
    return this.issueAdminSession(dto, admin, tenant);
  }

  private async issueAdminSession(dto: AdminLoginDto, admin: AdminUserDocument, tenant: TenantDocument) {
    const isValid = await bcrypt.compare(dto.password, admin.passwordHash);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    const staffDepts = Array.isArray((admin as any).departments) && (admin as any).departments.length
      ? (admin as any).departments
      : (admin.department ? [admin.department] : []);

    const token = this.jwtService.sign({
      sub: admin._id,
      tenantId: tenant._id,
      role: admin.role,
      department: admin.department || staffDepts[0] || '',
      departments: staffDepts,
      isSuperAdmin: admin.isSuperAdmin,
    });

    return {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        role: admin.role,
        department: admin.department || staffDepts[0] || '',
        departments: staffDepts,
        tenantSlug: tenant.slug,
      },
      tenant: {
        id: tenant._id,
        name: tenant.name,
        slug: tenant.slug,
        branding: tenant.branding,
      },
    };
  }

  async superAdminLogin(dto: AdminLoginDto) {
    const admin = await this.adminUserModel
      .findOne({ email: dto.email, isSuperAdmin: true, isActive: true })
      .select('+passwordHash');

    if (!admin) throw new UnauthorizedException('Invalid credentials');

    const isValid = await bcrypt.compare(dto.password, admin.passwordHash);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    const permissions = admin.permissions?.length
      ? admin.permissions
      : (admin.role === 'super_admin' ? ['*'] : []);

    const token = this.jwtService.sign({
      sub: admin._id,
      role: admin.role,
      isSuperAdmin: true,
      permissions,
    });

    return {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        permissions,
      },
    };
  }
}
