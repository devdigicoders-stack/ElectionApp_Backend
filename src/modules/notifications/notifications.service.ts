import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Notification, NotificationDocument, NotificationRead, NotificationReadDocument } from './notification.schema';
import { User, UserDocument } from '../users/user.schema';
import { Membership, MembershipDocument } from '../membership/membership.schema';
import { Volunteer, VolunteerDocument } from '../volunteers/volunteer.schema';
import { Tenant, TenantDocument } from '../tenants/tenant.schema';
import { AdminUser, AdminUserDocument } from '../admin-users/admin-user.schema';
import { PlatformBroadcast, PlatformBroadcastDocument, BroadcastTarget } from './platform-broadcast.schema';
import { SystemAlert, SystemAlertDocument, AlertType, AlertCategory } from './system-alert.schema';
import { PushDevice, PushDeviceDocument } from './push-device.schema';
import { FirebaseService } from './firebase.service';
import { NotificationTarget, MembershipStatus, VolunteerStatus, TenantStatus } from '../../shared/types';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<NotificationDocument>,
    @InjectModel(NotificationRead.name) private readModel: Model<NotificationReadDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Membership.name) private membershipModel: Model<MembershipDocument>,
    @InjectModel(Volunteer.name) private volunteerModel: Model<VolunteerDocument>,
    @InjectModel(PlatformBroadcast.name) private broadcastModel: Model<PlatformBroadcastDocument>,
    @InjectModel(SystemAlert.name) private alertModel: Model<SystemAlertDocument>,
    @InjectModel(AdminUser.name) private adminUserModel: Model<AdminUserDocument>,
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
    @InjectModel(PushDevice.name) private pushDeviceModel: Model<PushDeviceDocument>,
    private readonly firebaseService: FirebaseService,
  ) {}

  // =========================================================================
  // TENANT NOTIFICATIONS (Citizens & Volunteers)
  // =========================================================================

  async create(tenant: TenantDocument, data: any) {
    const payload = {
      tenantId: tenant._id,
      ...data,
      body: data.body || data.message || '',
      category: data.category || data.type || 'announcement',
      target: data.target || data.targetAudience || NotificationTarget.ALL,
    };
    return this.notificationModel.create(payload);
  }

  async sendQuickPush(
    tenant: TenantDocument,
    params: { title: string; body: string; type?: string; target?: NotificationTarget; targetUserId?: string; data?: Record<string, any> },
  ) {
    try {
      const notif = await this.create(tenant, {
        title: params.title,
        body: params.body,
        type: params.type || 'general',
        target: params.target || NotificationTarget.ALL,
        targetUserId: params.targetUserId,
        data: params.data || {},
      });
      await this.send(tenant, notif._id.toString());
    } catch (_) {
      // Non-blocking: push failure should not break main API flow
    }
  }

  async send(tenant: TenantDocument, id: string) {
    const objectId = Types.ObjectId.isValid(id) ? new Types.ObjectId(id) : id;
    const tenantObjectId = Types.ObjectId.isValid(tenant._id) ? new Types.ObjectId(tenant._id) : tenant._id;

    const notification = await this.notificationModel.findOne({
      _id: objectId,
      $or: [{ tenantId: tenantObjectId }, { tenantId: tenant._id.toString() }],
    });
    if (!notification) throw new NotFoundException('Notification not found');

    // Resolve target users
    let userIds: Types.ObjectId[] = [];
    const query: any = { tenantId: tenantObjectId, isActive: true };

    if (notification.target === NotificationTarget.ALL) {
      const users = await this.userModel.find(query).select('_id');
      userIds = users.map((u) => u._id as Types.ObjectId);
    } else if (notification.target === NotificationTarget.AREA && notification.targetAreaId) {
      const users = await this.userModel.find({ ...query, areaId: notification.targetAreaId }).select('_id');
      userIds = users.map((u) => u._id as Types.ObjectId);
    } else if (notification.target === NotificationTarget.SPECIFIC) {
      userIds = notification.targetUserIds || [];
    } else if (notification.target === NotificationTarget.MEMBERS) {
      const members = await this.membershipModel.find({ tenantId: tenantObjectId, status: MembershipStatus.APPROVED }).select('userId');
      userIds = members.map((m) => m.userId as Types.ObjectId);
    } else if (notification.target === NotificationTarget.VOLUNTEERS) {
      const volunteers = await this.volunteerModel.find({ tenantId: tenantObjectId, status: VolunteerStatus.ACTIVE }).select('userId');
      userIds = volunteers.map((v) => v.userId as Types.ObjectId);
    }

    // Create read records (unread) for all target users
    if (userIds.length > 0) {
      const readDocs = userIds.map((userId) => ({ notificationId: notification._id, userId, isRead: false }));
      await this.readModel.insertMany(readDocs, { ordered: false }).catch(() => {}); // ignore duplicates
    }

    // ── Dispatch Real FCM Push Notification ──
    const isPushChannel = !notification.channel || notification.channel === 'push' || notification.channel === 'both';
    let tokensPushed = 0;
    let pushFailureCount = 0;

    if (isPushChannel) {
      try {
        const [usersWithTokens, adminsWithTokens, devicesWithTokens] = await Promise.all([
          userIds.length > 0 ? this.userModel.find({ _id: { $in: userIds } }).select('fcmTokens') : [],
          notification.target === NotificationTarget.SPECIFIC ? [] : this.adminUserModel.find({ tenantId: tenant._id }).select('fcmTokens'),
          notification.target === NotificationTarget.ALL
            ? this.pushDeviceModel.find({ tenantId: tenant._id, isActive: true }).select('token')
            : [],
        ]);

        const fcmTokens: string[] = [];
        for (const u of [...usersWithTokens, ...adminsWithTokens]) {
          if (Array.isArray(u.fcmTokens)) {
            for (const tok of u.fcmTokens) {
              if (tok && typeof tok === 'string' && tok.length > 10 && !fcmTokens.includes(tok.trim())) {
                fcmTokens.push(tok.trim());
              }
            }
          }
        }
        for (const device of devicesWithTokens) {
          if (device.token && !fcmTokens.includes(device.token)) {
            fcmTokens.push(device.token);
          }
        }

        if (fcmTokens.length > 0) {
          const result = await this.firebaseService.sendMulticastPush(fcmTokens, {
              title: notification.title,
              body: notification.body,
              imageUrl: notification.imageUrl || undefined,
              data: {
                notificationId: notification._id.toString(),
                tenantId: tenant._id.toString(),
                click_action: notification.linkUrl || '/notifications',
              },
            });
          tokensPushed = result.successCount;
          pushFailureCount = result.failureCount;
          this.logger.log(`FCM Multicast push dispatched to ${result.successCount}/${fcmTokens.length} devices.`);
        } else {
          this.logger.warn(`Notification ${notification._id} has no registered FCM tokens for its recipients.`);
        }
      } catch (fcmErr: any) {
        this.logger.warn(`Could not query FCM tokens: ${fcmErr.message}`);
      }
    }

    notification.isSent = true;
    notification.sentAt = new Date();
    await notification.save();

    return {
      message: 'Notification sent',
      recipientCount: userIds.length,
      pushTokensDispatched: tokensPushed,
      pushFailureCount,
    };
  }

  async findAll(tenant: TenantDocument, page = 1, limit = 20) {
    const tenantObjectId = Types.ObjectId.isValid(tenant._id) ? new Types.ObjectId(tenant._id) : tenant._id;
    const query = { $or: [{ tenantId: tenantObjectId }, { tenantId: tenant._id.toString() }] };
    const [data, total] = await Promise.all([
      this.notificationModel.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      this.notificationModel.countDocuments(query),
    ]);
    return { data, total, page, limit };
  }

  async getForUser(tenant: TenantDocument, userId: string, page = 1, limit = 20) {
    const readRecords = await this.readModel
      .find({ userId })
      .populate({ path: 'notificationId', match: { tenantId: tenant._id } })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const filtered = readRecords.filter((r) => r.notificationId !== null);
    if (filtered.length > 0) return filtered;

    const fallback = await this.notificationModel
      .find({ tenantId: tenant._id })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    return fallback.map((n: any) => ({ notificationId: n, isRead: false, createdAt: n.createdAt }));
  }

  async markRead(userId: string, notificationId: string) {
    return this.readModel.findOneAndUpdate({ userId, notificationId }, { isRead: true }, { new: true });
  }

  async markAllRead(tenant: TenantDocument, userId: string) {
    const tenantObjectId = Types.ObjectId.isValid(tenant._id) ? new Types.ObjectId(tenant._id) : tenant._id;
    const notifications = await this.notificationModel
      .find({ $or: [{ tenantId: tenantObjectId }, { tenantId: tenant._id.toString() }] })
      .select('_id')
      .lean();
    const result = await this.readModel.updateMany(
      { userId, notificationId: { $in: notifications.map((item: any) => item._id) }, isRead: false },
      { $set: { isRead: true } },
    );
    return { success: true, markedCount: result.modifiedCount };
  }

  async deleteAllForUser(tenant: TenantDocument, userId: string) {
    const tenantObjectId = Types.ObjectId.isValid(tenant._id) ? new Types.ObjectId(tenant._id) : tenant._id;
    const notifications = await this.notificationModel
      .find({ $or: [{ tenantId: tenantObjectId }, { tenantId: tenant._id.toString() }] })
      .select('_id')
      .lean();
    const result = await this.readModel.deleteMany({
      userId,
      notificationId: { $in: notifications.map((item: any) => item._id) },
    });
    return { success: true, deletedCount: result.deletedCount };
  }

  async getUnreadCount(userId: string) {
    return this.readModel.countDocuments({ userId, isRead: false });
  }

  async remove(tenant: TenantDocument, id: string) {
    const objectId = Types.ObjectId.isValid(id) ? new Types.ObjectId(id) : id;
    const tenantObjectId = Types.ObjectId.isValid(tenant._id) ? new Types.ObjectId(tenant._id) : tenant._id;

    let deleted = await this.notificationModel.findOneAndDelete({
      _id: objectId,
      $or: [{ tenantId: tenantObjectId }, { tenantId: tenant._id.toString() }],
    });

    if (!deleted) {
      deleted = await this.notificationModel.findOneAndDelete({ _id: objectId });
    }

    await this.readModel.deleteMany({ notificationId: objectId }).catch(() => {});

    return { success: true, message: 'Notification deleted successfully', deletedId: id };
  }

  // =========================================================================
  // SUPER ADMIN SYSTEM ALERTS INBOX
  // =========================================================================

  async getSystemInbox(query: {
    page?: number;
    limit?: number;
    search?: string;
    type?: string;
    category?: string;
  }) {
    const page = Math.max(query.page || 1, 1);
    const limit = Math.min(query.limit || 20, 100);
    const skip = (page - 1) * limit;

    // Seed default starter alerts if collection is brand new
    await this.seedDefaultAlertsIfEmpty();

    const filter: any = {};
    if (query.type) filter.type = query.type;
    if (query.category) filter.category = query.category;
    if (query.search) {
      filter.$or = [
        { title: { $regex: query.search, $options: 'i' } },
        { message: { $regex: query.search, $options: 'i' } },
      ];
    }

    const [alerts, total, unreadCount] = await Promise.all([
      this.alertModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      this.alertModel.countDocuments(filter),
      this.alertModel.countDocuments({ isRead: false }),
    ]);

    return {
      data: alerts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
        unreadCount,
      },
    };
  }

  async markAlertRead(alertId: string) {
    const updated = await this.alertModel.findByIdAndUpdate(
      alertId,
      { isRead: true },
      { new: true },
    );
    if (!updated) throw new NotFoundException('Alert not found');
    return updated;
  }

  async markAllAlertsRead() {
    await this.alertModel.updateMany({ isRead: false }, { isRead: true });
    return { success: true, message: 'All alerts marked as read' };
  }

  async deleteAlert(alertId: string) {
    await this.alertModel.findByIdAndDelete(alertId);
    return { success: true, message: 'Alert deleted' };
  }

  async recordSystemAlert(dto: {
    title: string;
    message: string;
    type?: AlertType;
    category?: AlertCategory;
    actionUrl?: string;
    metadata?: Record<string, any>;
  }) {
    return this.alertModel.create({
      title: dto.title,
      message: dto.message,
      type: dto.type || AlertType.INFO,
      category: dto.category || AlertCategory.SYSTEM,
      actionUrl: dto.actionUrl || undefined,
      metadata: dto.metadata || {},
      isRead: false,
    });
  }

  private async seedDefaultAlertsIfEmpty() {
    const count = await this.alertModel.estimatedDocumentCount();
    if (count > 0) return;

    const initialAlerts = [
      {
        title: 'Platform Maintenance Notice',
        message: 'Scheduled core infrastructure update is planned for Sunday 02:00 AM IST. Downtime expected: < 15 mins.',
        type: AlertType.ALERT,
        category: AlertCategory.MAINTENANCE,
        isRead: false,
      },
      {
        title: 'New Client Onboarded',
        message: 'Tenant "Amit Sharma Campaign" has completed onboarding with Vidhan Sabha Pro plan.',
        type: AlertType.SUCCESS,
        category: AlertCategory.TENANT,
        isRead: false,
      },
      {
        title: 'Domain Verification Alert',
        message: 'Domain validation for "anitadesai.org" encountered DNS propagation delay. Check CNAME record.',
        type: AlertType.WARNING,
        category: AlertCategory.DOMAIN,
        isRead: false,
      },
      {
        title: 'Subscription Payment Processed',
        message: 'Auto-renewal successful for Tenant "Ravi Kumar Lok Sabha" (₹49,999). Invoice generated.',
        type: AlertType.INFO,
        category: AlertCategory.PAYMENT,
        isRead: true,
      },
    ];

    await this.alertModel.insertMany(initialAlerts);
  }

  // =========================================================================
  // SUPER ADMIN PLATFORM BROADCASTS
  // =========================================================================

  async getBroadcasts(page = 1, limit = 20) {
    const safePage = Math.max(page, 1);
    const safeLimit = Math.min(limit, 100);
    const skip = (safePage - 1) * safeLimit;

    const [data, total] = await Promise.all([
      this.broadcastModel.find().sort({ createdAt: -1 }).skip(skip).limit(safeLimit).lean(),
      this.broadcastModel.countDocuments(),
    ]);

    return {
      data,
      meta: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit) || 1,
      },
    };
  }

  async sendPlatformBroadcast(dto: any, adminUser: any) {
    const {
      title,
      message,
      type = 'announcement',
      priority = 'normal',
      targetAudience = BroadcastTarget.ALL_TENANTS,
      targetPlanId,
      targetStatus,
      targetTenantIds = [],
      channels = ['in_app'],
      actionUrl,
    } = dto;

    // 1. Resolve target tenant IDs
    let targetTenantsQuery: any = {};
    if (targetAudience === BroadcastTarget.ALL_TENANTS) {
      targetTenantsQuery = { status: { $ne: 'deleted' } };
    } else if (targetAudience === BroadcastTarget.BY_STATUS && targetStatus) {
      targetTenantsQuery = { status: targetStatus };
    } else if (targetAudience === BroadcastTarget.SPECIFIC_TENANTS && targetTenantIds.length > 0) {
      targetTenantsQuery = { _id: { $in: targetTenantIds } };
    }

    const matchedTenants = await this.tenantModel.find(targetTenantsQuery).select('_id name');
    const matchedTenantIds = matchedTenants.map((t) => t._id);

    // 2. Resolve admin users and FCM tokens
    let adminUsersQuery: any = {};
    if (targetAudience === BroadcastTarget.SYSTEM_STAFF) {
      adminUsersQuery = { isSuperAdmin: true };
    } else {
      adminUsersQuery = { tenantId: { $in: matchedTenantIds } };
    }

    const targetAdmins = await this.adminUserModel.find(adminUsersQuery).select('_id email fcmTokens');
    const targetUsers =
      targetAudience === BroadcastTarget.SYSTEM_STAFF
        ? []
        : await this.userModel
            .find({ tenantId: { $in: matchedTenantIds }, isActive: true })
            .select('_id fcmTokens');
    const targetDevices =
      targetAudience === BroadcastTarget.SYSTEM_STAFF
        ? []
        : await this.pushDeviceModel
            .find({ tenantId: { $in: matchedTenantIds }, isActive: true })
            .select('token');
    const recipientCount = targetAdmins.length + targetUsers.length;

    // Collect all FCM tokens
    const fcmTokens: string[] = [];
    for (const target of [...targetAdmins, ...targetUsers]) {
      if (Array.isArray(target.fcmTokens)) {
        for (const tok of target.fcmTokens) {
          if (tok && !fcmTokens.includes(tok)) {
            fcmTokens.push(tok);
          }
        }
      }
    }
    for (const device of targetDevices) {
      if (device.token && !fcmTokens.includes(device.token)) {
        fcmTokens.push(device.token);
      }
    }

    // 3. Dispatch Push Notifications via Firebase if requested
    let pushSuccess = 0;
    let pushFailure = 0;

    if (channels.includes('push')) {
      if (fcmTokens.length > 0) {
        const pushResult = await this.firebaseService.sendMulticastPush(fcmTokens, {
          title: `📢 ${title}`,
          body: message,
          data: {
            type,
            priority,
            actionUrl: actionUrl || '/notifications',
            broadcast: 'true',
          },
        });
        pushSuccess = pushResult.successCount;
        pushFailure = pushResult.failureCount;
      } else {
        this.logger.warn(`Platform broadcast requested push, but 0 FCM device tokens were registered for target tenants.`);
        pushFailure = recipientCount;
      }
    }

    // 4. Create In-App Alert if requested
    if (channels.includes('in_app')) {
      await this.recordSystemAlert({
        title: `[Broadcast] ${title}`,
        message,
        type: priority === 'critical' ? AlertType.ALERT : AlertType.INFO,
        category: AlertCategory.SYSTEM,
        actionUrl,
        metadata: { targetAudience, type, priority },
      });
    }

    // 5. Save PlatformBroadcast record
    const broadcastRecord = await this.broadcastModel.create({
      title,
      message,
      type,
      priority,
      targetAudience,
      targetPlanId: targetPlanId || null,
      targetStatus: targetStatus || null,
      targetTenantIds: matchedTenantIds,
      channels,
      actionUrl: actionUrl || null,
      sentBy: adminUser?.sub || adminUser?._id,
      sentByName: adminUser?.name || 'Super Admin',
      recipientCount,
      pushSuccessCount: pushSuccess,
      pushFailureCount: pushFailure,
      isSent: true,
      sentAt: new Date(),
    });

    return {
      success: true,
      message: 'Platform broadcast sent successfully',
      broadcast: broadcastRecord,
      recipientCount,
      pushStats: {
        tokensTargeted: fcmTokens.length,
        success: pushSuccess,
        failure: pushFailure,
      },
    };
  }

  // =========================================================================
  // TENANT PLATFORM BROADCASTS INBOX (Sent from Super Admin)
  // =========================================================================

  async getTenantPlatformBroadcasts(tenant: TenantDocument, page = 1, limit = 20) {
    const safePage = Math.max(page, 1);
    const safeLimit = Math.min(limit, 50);
    const skip = (safePage - 1) * safeLimit;

    const tenantObjectId = Types.ObjectId.isValid(tenant._id) ? new Types.ObjectId(tenant._id) : tenant._id;

    const filter: any = {
      $or: [
        { targetAudience: BroadcastTarget.ALL_TENANTS },
        { targetTenantIds: tenantObjectId },
        { targetTenantIds: tenant._id.toString() },
      ],
    };

    const [data, total] = await Promise.all([
      this.broadcastModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(safeLimit).lean(),
      this.broadcastModel.countDocuments(filter),
    ]);

    return {
      data,
      meta: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit) || 1,
      },
    };
  }

  // =========================================================================
  // FCM DEVICE TOKEN MANAGEMENT
  // =========================================================================

  async registerFcmToken(userId: string | undefined | null, token: string) {
    if (!token || token.trim().length < 10) {
      return { success: false, message: 'Invalid FCM token' };
    }
    if (!userId) {
      return { success: false, message: 'An authenticated user is required to register an FCM token' };
    }

    const cleanToken = token.trim();
    const objectId = Types.ObjectId.isValid(userId) ? new Types.ObjectId(userId) : userId;

    this.logger.debug(`Registering FCM token for userId: ${userId}, objectId: ${objectId}`);

    // An FCM token identifies one app installation. Remove stale account
    // associations before attaching it to the currently logged-in account,
    // otherwise tenant-wide broadcasts can notify this device more than once.
    await Promise.all([
      this.userModel.updateMany({ _id: { $ne: objectId } }, { $pull: { fcmTokens: cleanToken } }),
      this.adminUserModel.updateMany({ _id: { $ne: objectId } }, { $pull: { fcmTokens: cleanToken } }),
    ]);

    const [user, adminUser] = await Promise.all([
      this.userModel.findByIdAndUpdate(objectId, { $addToSet: { fcmTokens: cleanToken } }, { new: true }),
      this.adminUserModel.findByIdAndUpdate(objectId, { $addToSet: { fcmTokens: cleanToken } }, { new: true }),
    ]);

    if (!user && !adminUser) {
      this.logger.warn(`FCM token registration failed: User not found for userId: ${userId}`);
      return { success: false, message: 'Authenticated account was not found' };
    }

    const updatedUser = user || adminUser!;
    const modelName = user ? 'User' : 'AdminUser';
    this.logger.log(`FCM token registered successfully for ${modelName} ${updatedUser._id}. Total tokens: ${updatedUser.fcmTokens?.length || 0}`);

    return { success: true, message: 'FCM push token registered successfully', tokenCount: updatedUser.fcmTokens?.length || 0 };
  }

  async registerDeviceToken(
    tenant: TenantDocument,
    token: string,
    platform = 'unknown',
    firebaseProjectId = '',
  ) {
    const cleanToken = typeof token === 'string' ? token.trim() : '';
    if (cleanToken.length < 100 || cleanToken.length > 4096) {
      return { success: false, message: 'Invalid FCM token' };
    }

    if (platform === 'android' && await this.pushDeviceModel.exists({token: cleanToken, needsRefresh: true})) {
      return { success: false, refreshToken: true, message: 'Obtain a fresh FCM token' };
    }

    // App startup registers the installation for its current tenant, even
    // before sign-in. Clear any prior tenant's account-level token entries.
    await Promise.all([
      this.userModel.updateMany({ fcmTokens: cleanToken }, { $pull: { fcmTokens: cleanToken } }),
      this.adminUserModel.updateMany({ fcmTokens: cleanToken }, { $pull: { fcmTokens: cleanToken } }),
    ]);

    await this.pushDeviceModel.findOneAndUpdate(
      { token: cleanToken },
      {
        $set: {
          tenantId: tenant._id,
          platform: String(platform).slice(0, 24),
          firebaseProjectId: String(firebaseProjectId).slice(0, 128),
          isActive: true,
          lastSeenAt: new Date(),
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    return { success: true, message: 'Push device registered successfully' };
  }

  async sendLocalNewsPush(tenantId: Types.ObjectId, newsAreaId: Types.ObjectId | null, article: {
    id: string;
    title: string;
    description?: string;
    imageUrl?: string;
    articleUrl: string;
    category: string;
  }) {
    const tenants = await this.tenantModel
      .find({ _id: tenantId, newsAreaId, status: { $in: [TenantStatus.ACTIVE, TenantStatus.TRIAL] } })
      .select('_id name branding')
      .lean();
    if (!tenants.length) {
      return { tokensTargeted: 0, successCount: 0, failureCount: 0 };
    }

    const tenantIds = tenants.map((tenant: any) => tenant._id);
    const activeUsers = await this.userModel
      .find({ tenantId: { $in: tenantIds }, isActive: true })
      .select('_id tenantId')
      .lean();

    // Mirror RSS pushes into each tenant's in-app inbox.
    for (const tenant of tenants as any[]) {
      const branding = tenant.branding || {};
      const tenantName = branding.platformName || branding.title || tenant.name || 'Campaign';
      const inboxItem = await this.notificationModel.findOneAndUpdate(
        { tenantId: tenant._id, sourceId: `global-news:${article.id}` },
        {
          $setOnInsert: {
            tenantId: tenant._id,
            sourceId: `global-news:${article.id}`,
            title: `${tenantName} • Live News`.slice(0, 120),
            body: article.title.slice(0, 240),
            imageUrl: article.imageUrl || null,
            linkUrl: article.articleUrl,
            category: 'news',
            target: NotificationTarget.ALL,
            isSent: true,
            sentAt: new Date(),
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      );
      const userIds = activeUsers
        .filter((user: any) => String(user.tenantId) === String(tenant._id))
        .map((user: any) => user._id);
      if (userIds.length) {
        await this.readModel
          .insertMany(
            userIds.map((userId: Types.ObjectId) => ({
              notificationId: inboxItem._id,
              userId,
              isRead: false,
            })),
            { ordered: false },
          )
          .catch(() => {});
      }
    }

    const [users, admins, devices] = await Promise.all([
      this.userModel
        .find({ tenantId: { $in: tenantIds }, isActive: true, 'fcmTokens.0': { $exists: true } })
        .select('tenantId fcmTokens')
        .lean(),
      this.adminUserModel
        .find({ tenantId: { $in: tenantIds }, 'fcmTokens.0': { $exists: true } })
        .select('tenantId fcmTokens')
        .lean(),
      this.pushDeviceModel
        .find({ tenantId: { $in: tenantIds }, isActive: true })
        .select('tenantId token')
        .lean(),
    ]);

    const tenantById = new Map(tenants.map((tenant: any) => [String(tenant._id), tenant]));
    const tokensByTenant = new Map<string, Set<string>>();
    const addTokens = (tenantId: unknown, tokens: unknown[]) => {
      const key = String(tenantId || '');
      if (!tenantById.has(key)) return;
      let tokensForTenant = tokensByTenant.get(key);
      if (!tokensForTenant) {
        tokensForTenant = new Set<string>();
        tokensByTenant.set(key, tokensForTenant);
      }
      for (const token of tokens) {
        if (typeof token === 'string' && token.trim().length > 10) {
          tokensForTenant.add(token.trim());
        }
      }
    };

    for (const account of [...users, ...admins] as any[]) {
      addTokens(account.tenantId, account.fcmTokens || []);
    }
    for (const device of devices as any[]) {
      addTokens(device.tenantId, [device.token]);
    }

    const results = await Promise.all(
      [...tokensByTenant.entries()].map(async ([tenantId, tokenSet]) => {
        const tenant: any = tenantById.get(tenantId);
        const branding = tenant.branding || {};
        const rawIcon = branding.pwaIconUrl || branding.logoUrl || branding.logo;
        const iconUrl = typeof rawIcon === 'string' && rawIcon.trim()
          ? (/^https?:\/\//i.test(rawIcon)
              ? rawIcon.trim()
              : `${(process.env.API_BASE_URL || '').replace(/\/+$/, '')}/${rawIcon.trim().replace(/^\/+/, '')}`)
          : undefined;
        const tenantName = branding.platformName || branding.title || tenant.name || 'Campaign';
        const tokens = [...tokenSet];
        const result = await this.firebaseService.sendMulticastPush(tokens, {
          onUnregistered: async (invalid) => {
            const filter = { tenantId: tenant._id, fcmTokens: { $in: invalid } };
            const remove = { $pull: { fcmTokens: { $in: invalid } } };
            await Promise.all([
              this.pushDeviceModel.updateMany({ tenantId: tenant._id, token: { $in: invalid } },
                { $set: { isActive: false, needsRefresh: true } }),
              this.userModel.updateMany(filter, remove),
              this.adminUserModel.updateMany(filter, remove),
            ]);
          },
          title: `${tenantName} • Live News`.slice(0, 120),
          body: article.title.slice(0, 240),
          imageUrl: article.imageUrl || undefined,
          iconUrl,
          data: {
            type: 'global_news', tenantId: String(tenantId),
            articleId: article.id,
            articleUrl: article.articleUrl,
            category: article.category,
            actionUrl: '/latest-updates',
          },
        });
        return { tokensTargeted: tokens.length, ...result };
      }),
    );

    return results.reduce(
      (total, result) => ({
        tokensTargeted: total.tokensTargeted + result.tokensTargeted,
        successCount: total.successCount + result.successCount,
        failureCount: total.failureCount + result.failureCount,
      }),
      { tokensTargeted: 0, successCount: 0, failureCount: 0 },
    );
  }

  async testFcm(targetToken?: string) {
    let tokenToUse = targetToken;

    if (!tokenToUse) {
      // Pick any registered super admin token
      const adminWithToken = await this.adminUserModel.findOne({
        fcmTokens: { $exists: true, $not: { $size: 0 } },
      });
      tokenToUse = adminWithToken?.fcmTokens?.[0];
    }

    if (!tokenToUse) {
      return {
        success: false,
        message: 'No registered device push token found. Please click "Enable Push Notifications" in your browser first.',
      };
    }

    const result = await this.firebaseService.sendToSingleToken(tokenToUse, {
      title: 'Official Notification',
      body: 'Live push notifications are now active on your device.',
      data: {
        test: 'true',
        timestamp: new Date().toISOString(),
      },
    });

    return result;
  }
}
