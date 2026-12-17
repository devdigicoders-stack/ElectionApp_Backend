import { WorkPdfController, WorkPdfRequest, WorkPdfSchema } from './work-pdf';
import { User, UserSchema } from '../users/user.schema';
import { AdminUser, AdminUserSchema } from '../admin-users/admin-user.schema';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WorksService } from './works.service';
import { Complaint, ComplaintSchema } from '../complaints/complaint.schema';
import { WorksController } from './works.controller';
import { Work, WorkSchema } from './work.schema';
import { WorkPdfDownload, WorkPdfDownloadSchema } from './work-pdf-download.schema';
import { TenantFeature, TenantFeatureSchema } from '../features/tenant-feature.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: AdminUser.name, schema: AdminUserSchema },
      { name: WorkPdfRequest.name, schema: WorkPdfSchema },
      { name: Work.name, schema: WorkSchema },
      { name: WorkPdfDownload.name, schema: WorkPdfDownloadSchema },
      { name: Complaint.name, schema: ComplaintSchema },
      { name: TenantFeature.name, schema: TenantFeatureSchema },
    ]),
  ],
  controllers: [WorkPdfController, WorksController],
  providers: [WorksService],
  exports: [WorksService],
})
export class WorksModule {}
