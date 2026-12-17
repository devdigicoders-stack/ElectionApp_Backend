import { describe, expect, it, vi } from 'vitest';
import { Types } from 'mongoose';
import { NotificationsController } from './notifications.controller';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

vi.mock('./notification.schema', () => ({
  Notification: class Notification {},
  NotificationRead: class NotificationRead {},
}));
vi.mock('../users/user.schema', () => ({ User: class User {} }));
vi.mock('../membership/membership.schema', () => ({
  Membership: class Membership {},
}));
vi.mock('../volunteers/volunteer.schema', () => ({
  Volunteer: class Volunteer {},
}));
vi.mock('../tenants/tenant.schema', () => ({ Tenant: class Tenant {} }));
vi.mock('../admin-users/admin-user.schema', () => ({
  AdminUser: class AdminUser {},
}));
vi.mock('./platform-broadcast.schema', () => ({
  PlatformBroadcast: class PlatformBroadcast {},
  BroadcastTarget: {
    ALL_TENANTS: 'all_tenants',
    BY_STATUS: 'by_status',
    SPECIFIC_TENANTS: 'specific_tenants',
    SYSTEM_STAFF: 'system_staff',
  },
}));
vi.mock('./system-alert.schema', () => ({
  SystemAlert: class SystemAlert {},
  AlertType: { ALERT: 'alert', INFO: 'info' },
  AlertCategory: { SYSTEM: 'system' },
}));
vi.mock('./push-device.schema', () => ({ PushDevice: class PushDevice {} }));
vi.mock('../../common/guards/feature.guard', () => ({
  FeatureGuard: class FeatureGuard {},
}));

import { NotificationsService } from './notifications.service';

describe('NotificationsService FCM registration', () => {
  const createService = (userModel: any, adminUserModel: any) =>
    new NotificationsService(
      {} as any,
      {} as any,
      userModel,
      {} as any,
      {} as any,
      {} as any,
      {} as any,
      adminUserModel,
      {} as any,
      {} as any,
      {} as any,
    );

  it('stores the device token for the authenticated citizen account', async () => {
    const userId = new Types.ObjectId('507f1f77bcf86cd799439011');
    const userModel = {
      updateMany: vi.fn().mockResolvedValue({}),
      findByIdAndUpdate: vi.fn().mockResolvedValue({ _id: userId }),
    };
    const adminUserModel = {
      updateMany: vi.fn().mockResolvedValue({}),
      findByIdAndUpdate: vi.fn().mockResolvedValue(null),
    };
    const service = createService(userModel, adminUserModel);

    const result = await service.registerFcmToken(
      userId.toString(),
      'fcm-device-token-123456789',
    );

    expect(result.success).toBe(true);
    expect(userModel.findByIdAndUpdate).toHaveBeenCalledWith(
      userId,
      { $addToSet: { fcmTokens: 'fcm-device-token-123456789' } },
      { new: true },
    );
  });

  it('does not report success when the request has no authenticated account', async () => {
    const userModel = { findByIdAndUpdate: vi.fn() };
    const adminUserModel = { findByIdAndUpdate: vi.fn() };
    const service = createService(userModel, adminUserModel);

    const result = await service.registerFcmToken(
      null,
      'fcm-device-token-123456789',
    );

    expect(result.success).toBe(false);
    expect(userModel.findByIdAndUpdate).not.toHaveBeenCalled();
    expect(adminUserModel.findByIdAndUpdate).not.toHaveBeenCalled();
  });

  it('requires JWT authentication on the native token registration route', async () => {
    const notificationsService = {
      registerFcmToken: vi.fn().mockResolvedValue({ success: true }),
    };
    const controller = new NotificationsController(
      notificationsService as any,
    );

    await controller.registerToken(
      { user: { sub: '507f1f77bcf86cd799439011' } },
      'fcm-device-token-123456789',
    );

    expect(
      Reflect.getMetadata(
        '__guards__',
        NotificationsController.prototype.registerToken,
      ),
    ).toContain(JwtAuthGuard);
    expect(notificationsService.registerFcmToken).toHaveBeenCalledWith(
      '507f1f77bcf86cd799439011',
      'fcm-device-token-123456789',
    );
  });

  it('requires Android to replace an unregistered token instead of reactivating it',async()=>{
    const service = Object.create(NotificationsService.prototype);
    service.pushDeviceModel = {exists:vi.fn().mockResolvedValue(true)};
    const result = await service.registerDeviceToken({_id:new Types.ObjectId()},'t'.repeat(120),'android');
    expect(result).toMatchObject({success:false,refreshToken:true});
  });

  it('sends local news only to the selected tenant native and PWA installations', async () => {
    const tenantId = new Types.ObjectId();
    const newsAreaId = new Types.ObjectId();
    const model = (rows:any[])=>({find:vi.fn(()=>({select:()=>({lean:async()=>rows})}))});
    const tenants = model([{_id:tenantId,name:'Local'}]);
    const devices = model([
      {tenantId,token:'native-token-111'},
      {tenantId,token:'pwa-token-222'},
      {tenantId:new Types.ObjectId(),token:'other-tenant-333'},
    ]);
    const sendMulticastPush = vi.fn().mockResolvedValue({successCount:2,failureCount:0});
    const service = new NotificationsService(
      {findOneAndUpdate:vi.fn().mockResolvedValue({_id:'item'})} as any, {} as any,
      model([]) as any, {} as any, {} as any, {} as any, {} as any, model([]) as any,
      tenants as any, devices as any, {sendMulticastPush} as any);
    await service.sendLocalNewsPush(tenantId,newsAreaId,{
      id:'story', title:'Seat update', category:'Local News', articleUrl:'https://example.org'
    });
    expect(tenants.find).toHaveBeenCalledWith(expect.objectContaining({_id:tenantId,newsAreaId}));
    expect(sendMulticastPush).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(sendMulticastPush.mock.calls)).toContain('native-token-111');
    expect(JSON.stringify(sendMulticastPush.mock.calls)).toContain('pwa-token-222');
    expect(JSON.stringify(sendMulticastPush.mock.calls)).not.toContain('other-tenant-333');
  });

  it('includes native citizen tokens in tenant-wide platform push broadcasts', async () => {
    const tenantId = new Types.ObjectId('507f1f77bcf86cd799439022');
    const selectResult = (value: any[]) => ({
      select: vi.fn().mockResolvedValue(value),
    });
    const tenantModel = {
      find: vi.fn().mockReturnValue(
        selectResult([{ _id: tenantId, name: 'Test Tenant' }]),
      ),
    };
    const userModel = {
      find: vi.fn().mockReturnValue(
        selectResult([{ fcmTokens: ['citizen-token-123456789'] }]),
      ),
    };
    const adminUserModel = {
      find: vi.fn().mockReturnValue(
        selectResult([{ fcmTokens: ['admin-token-123456789'] }]),
      ),
    };
    const broadcastModel = { create: vi.fn().mockResolvedValue({ _id: 'b1' }) };
    const firebaseService = {
      sendMulticastPush: vi.fn().mockResolvedValue({
        successCount: 2,
        failureCount: 0,
      }),
    };
    const pushDeviceModel = {
      find: vi.fn().mockReturnValue(selectResult([])),
    };
    const service = new NotificationsService(
      {} as any,
      {} as any,
      userModel as any,
      {} as any,
      {} as any,
      broadcastModel as any,
      {} as any,
      adminUserModel as any,
      tenantModel as any,
      pushDeviceModel as any,
      firebaseService as any,
    );

    const result = await service.sendPlatformBroadcast(
      { title: 'Update', message: 'A new announcement', channels: ['push'] },
      { sub: 'admin-id' },
    );

    expect(result.recipientCount).toBe(2);
    expect(result.pushStats).toEqual({
      tokensTargeted: 2,
      success: 2,
      failure: 0,
    });
    expect(firebaseService.sendMulticastPush).toHaveBeenCalledWith(
      ['admin-token-123456789', 'citizen-token-123456789'],
      expect.any(Object),
    );
  });
});
