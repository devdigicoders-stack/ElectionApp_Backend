import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WebsiteInquiry, WebsiteInquirySchema } from './inquiry.schema';
import { InquiriesController } from './inquiries.controller';
import { InquiriesService } from './inquiries.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: WebsiteInquiry.name, schema: WebsiteInquirySchema },
    ]),
  ],
  controllers: [InquiriesController],
  providers: [InquiriesService],
  exports: [InquiriesService],
})
export class InquiriesModule {}
