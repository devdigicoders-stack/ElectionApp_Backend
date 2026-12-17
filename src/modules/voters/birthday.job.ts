import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as cron from 'node-cron';
import { Tenant, TenantDocument } from '../tenants/tenant.schema';
import { User, UserDocument } from '../users/user.schema';
import { Voter, VoterDocument } from './voter.schema';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationTarget, TenantStatus } from '../../shared/types';

@Injectable()
export class BirthdayJob implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(BirthdayJob.name);
  private task?: cron.ScheduledTask;

  constructor(
    @InjectModel(Tenant.name) private tenants: Model<TenantDocument>,
    @InjectModel(User.name) private users: Model<UserDocument>,
    @InjectModel(Voter.name) private voters: Model<VoterDocument>,
    private notifications: NotificationsService,
  ) {}

  onModuleInit() {
    this.task = cron.schedule('0 9 * * *', () =>
      this.run().catch(error => this.logger.error(error)), { timezone: 'Asia/Kolkata' });
  }

  onModuleDestroy() {
    this.task?.destroy();
  }

  async run(now = new Date()) {
    const dateParts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(now);
    const datePart = (type: string) => dateParts.find(part => part.type === type)?.value || '';
    const today = `${datePart('year')}-${datePart('month')}-${datePart('day')}`;
    const tenants = this.tenants.find({ status: { $in: [TenantStatus.ACTIVE, TenantStatus.TRIAL] } }).cursor();
    for await (const tenant of tenants) {
      const recipients = this.users.aggregate([
        { $match: { tenantId: tenant._id, isActive: true, status: { $nin: ['blocked', 'inactive'] } } },
        { $project: { dob: 1, epic: { $toUpper: { $ifNull: ['$voterId', '$customFields.voter_id', '$customFields.voterId', ''] } } } },
        { $match: { epic: { $ne: '' } } },
        { $lookup: {
          from: this.voters.collection.name,
          let: { epic: '$epic' },
          pipeline: [
            { $match: { tenantId: tenant._id, $expr: { $eq: ['$epicNumber', '$$epic'] } } },
            { $project: { dob: 1 } },
          ],
          as: 'record',
        } },
        { $project: { dob: { $ifNull: ['$dob', { $first: '$record.dob' }] } } },
        { $match: { dob: { $type: 'date', $lt: now }, $expr: {
              $eq: [{ $dateToString: { date: '$dob', format: '%m-%d', timezone: 'Asia/Kolkata' } }, today.slice(5)],
        } } },
      ]).cursor();
      for await (const user of recipients) {
        try {
          // The unique tenant/source index also guards against concurrent workers.
          const wish = await this.notifications.create(tenant, {
            sourceId: 'birthday:' + today.slice(0, 4) + ':' + user._id,
            category: 'birthday',
            target: NotificationTarget.SPECIFIC,
            targetUserIds: [user._id],
            title: 'Happy Birthday!',
            body: 'Wishing you good health, happiness and a wonderful year ahead!',
          });
          await this.notifications.send(tenant, wish._id.toString());
        } catch (error: any) {
          if (error.code !== 11000) this.logger.error(error);
        }
      }
    }
  }
}
