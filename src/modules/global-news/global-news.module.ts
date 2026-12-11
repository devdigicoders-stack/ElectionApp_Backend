import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GlobalNews, GlobalNewsSchema, RssSource, RssSourceSchema } from './global-news.schema';
import { GlobalNewsService } from './global-news.service';
import { GlobalNewsController } from './global-news.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: GlobalNews.name, schema: GlobalNewsSchema },
      { name: RssSource.name, schema: RssSourceSchema },
    ]),
  ],
  controllers: [GlobalNewsController],
  providers: [GlobalNewsService],
  exports: [GlobalNewsService],
})
export class GlobalNewsModule {}
