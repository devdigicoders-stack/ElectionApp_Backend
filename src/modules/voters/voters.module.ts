import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Voter, VoterSchema } from './voter.schema';
import { VotersService } from './voters.service';
import {
  SuperAdminVotersController,
  AdminVotersController,
  CitizenVotersController,
} from './voters.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Voter.name, schema: VoterSchema }])],
  controllers: [SuperAdminVotersController, AdminVotersController, CitizenVotersController],
  providers: [VotersService],
  exports: [VotersService],
})
export class VotersModule {}
