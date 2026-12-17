import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Model } from 'mongoose';
import { TenantDocument } from '../tenants/tenant.schema';
import { UserDocument } from '../users/user.schema';
import { VoterDocument } from './voter.schema';
import { NotificationsService } from '../notifications/notifications.service';
export declare class BirthdayJob implements OnModuleInit, OnModuleDestroy {
    private tenants;
    private users;
    private voters;
    private notifications;
    private readonly logger;
    private task?;
    constructor(tenants: Model<TenantDocument>, users: Model<UserDocument>, voters: Model<VoterDocument>, notifications: NotificationsService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    run(now?: Date): Promise<void>;
}
