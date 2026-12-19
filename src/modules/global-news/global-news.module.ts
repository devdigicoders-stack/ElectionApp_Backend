import { AreasModule } from '../areas/areas.module';
import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GlobalNews, GlobalNewsSchema, RssSource, RssSourceSchema } from './global-news.schema';
import { GlobalNewsService } from './global-news.service';
import { GlobalNewsController, AdminLocalNewsController } from './global-news.controller';
import { NotificationsModule } from '../notifications/notifications.module';
import { VotersModule } from '../voters/voters.module';

@Global()
@Module({
  imports: [
    AreasModule, NotificationsModule, VotersModule,
    MongooseModule.forFeature([
      { name: GlobalNews.name, schema: GlobalNewsSchema },
      { name: RssSource.name, schema: RssSourceSchema },
    ]),
  ],
  controllers: [GlobalNewsController, AdminLocalNewsController],
  providers: [GlobalNewsService],
  exports: [GlobalNewsService],
})
export class GlobalNewsModule {}
