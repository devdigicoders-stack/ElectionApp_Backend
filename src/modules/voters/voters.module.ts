import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Voter, VoterSchema } from './voter.schema';
import { User, UserSchema } from '../users/user.schema';
import { BirthdayJob } from './birthday.job';
import { Tenant, TenantSchema } from '../tenants/tenant.schema';
import { VotersService } from './voters.service';
import { DltSmsService } from '../../common/services/dlt-sms.service';
import {
  SuperAdminVotersController,
  AdminVotersController,
  CitizenVotersController,
} from './voters.controller';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Voter.name, schema: VoterSchema },
    { name: Tenant.name, schema: TenantSchema },
    { name: User.name, schema: UserSchema },
  ])],
  controllers: [SuperAdminVotersController, AdminVotersController, CitizenVotersController],
  providers: [VotersService, BirthdayJob, DltSmsService],
  exports: [VotersService, DltSmsService],
})
export class VotersModule {}
