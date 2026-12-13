import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Voter, VoterSchema } from './voter.schema';
import { User, UserSchema } from '../users/user.schema';
import { VotersService } from './voters.service';
import {
  SuperAdminVotersController,
  AdminVotersController,
  CitizenVotersController,
} from './voters.controller';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Voter.name, schema: VoterSchema },
    { name: User.name, schema: UserSchema },
  ])],
  controllers: [SuperAdminVotersController, AdminVotersController, CitizenVotersController],
  providers: [VotersService],
  exports: [VotersService],
})
export class VotersModule {}
