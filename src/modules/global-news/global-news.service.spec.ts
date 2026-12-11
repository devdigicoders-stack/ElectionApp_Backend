import { describe, expect, it, vi } from 'vitest';
import { Types } from 'mongoose';

vi.mock('../notifications/notifications.service', () => ({
  NotificationsService: class NotificationsService {},
}));

import { GlobalNewsService } from './global-news.service';

describe('GlobalNewsService RSS notifications', () => {
  it('archives RSS items and pages through more than 30 articles', async () => {
    const items = Array.from({ length: 75 }, (_, index) => ({
      guid: `article-${index + 1}`,
      title: `Headline ${index + 1}`,
      link: `https://news.example/article-${index + 1}`,
    }));
    const archivedItems = items.map((item, index) => ({
      ...item,
      _id: `stored-${index + 1}`,
      articleUrl: item.link,
      publishedAt: new Date(2026, 0, index + 1),
    }));
    const globalNewsModel = {
      bulkWrite: vi.fn().mockResolvedValue(undefined),
      countDocuments: vi.fn().mockResolvedValue(archivedItems.length),
      find: vi.fn(() => {
        let skip = 0;
        let limit = 0;
        const query = {
          sort: vi.fn(() => query),
          skip: vi.fn((value: number) => {
            skip = value;
            return query;
          }),
          limit: vi.fn((value: number) => {
            limit = value;
            return query;
          }),
          lean: vi.fn(async () => archivedItems.slice(skip, skip + limit)),
        };
        return query;
      }),
    };
    const service = new GlobalNewsService(globalNewsModel as any, {} as any);
    const parseURL = vi.spyOn((service as any).parser, 'parseURL').mockImplementation(async (url: string) => {
      expect(new URL(url).searchParams.get('num')).toBe('100');
      return { title: 'Google News', link: 'https://news.google.com', items };
    });

    const firstPage = await service.findAll({ limit: 50 });
    const secondPage = await service.findAll({ page: 2, limit: 50 });

    expect(parseURL).toHaveBeenCalledTimes(1);
    expect(globalNewsModel.bulkWrite).toHaveBeenCalledTimes(2);
    expect(firstPage.total).toBe(75);
    expect(firstPage.items).toHaveLength(50);
    expect(firstPage.hasMore).toBe(true);
    expect(secondPage.items).toHaveLength(25);
    expect(secondPage.hasMore).toBe(false);
  });

  it('loads article details from the archived news record', async () => {
    const articleId = '507f1f77bcf86cd799439011';
    const article = { _id: new Types.ObjectId(articleId), title: 'Archived headline' };
    const globalNewsModel = {
      findOne: vi.fn(() => ({ lean: vi.fn().mockResolvedValue(article) })),
    };
    const service = new GlobalNewsService(globalNewsModel as any, {} as any);

    await expect(service.findById(articleId)).resolves.toEqual(article);
    expect(globalNewsModel.findOne).toHaveBeenCalledWith({
      _id: new Types.ObjectId(articleId),
    });
  });

  it('persists an initial baseline and pushes only newly discovered articles', async () => {
    const storedGuids = new Set<string>();
    let feedItems = [
      {
        guid: 'article-1',
        title: 'Existing headline',
        link: 'https://news.example/article-1',
        contentSnippet: 'Existing summary',
        pubDate: '2026-06-01T10:00:00Z',
      },
    ];
    const globalNewsModel = {
      exists: vi.fn(async () => storedGuids.size > 0),
      find: vi.fn((query: any) => ({
        select: () => ({
          lean: async () =>
            query.guid.$in
              .filter((guid: string) => storedGuids.has(guid))
              .map((guid: string) => ({ guid })),
        }),
      })),
      bulkWrite: vi.fn(async (operations: any[]) => {
        operations.forEach((operation) =>
          storedGuids.add(operation.updateOne.filter.guid),
        );
      }),
    };
    const notificationsService = {
      sendGlobalNewsPush: vi.fn().mockResolvedValue({
        tokensTargeted: 2,
        successCount: 2,
        failureCount: 0,
      }),
    };
    const service = new GlobalNewsService(
      globalNewsModel as any,
      notificationsService as any,
    );
    vi.spyOn((service as any).parser, 'parseURL').mockImplementation(async () => ({
      title: 'Google News',
      link: 'https://news.google.com',
      items: feedItems,
    }));

    const initialSync = await service.syncAllSources();
    expect(initialSync.totalFetched).toBe(1);
    expect(notificationsService.sendGlobalNewsPush).not.toHaveBeenCalled();

    feedItems = [
      ...feedItems,
      {
        guid: 'article-2',
        title: 'New headline',
        link: 'https://news.example/article-2',
        contentSnippet: 'New summary',
        pubDate: '2026-06-01T10:01:00Z',
      },
    ];
    const nextSync = await service.syncAllSources();

    expect(nextSync.newArticles).toBe(1);
    expect(nextSync.pushSuccessCount).toBe(2);
    expect(notificationsService.sendGlobalNewsPush).toHaveBeenCalledTimes(1);
    expect(notificationsService.sendGlobalNewsPush).toHaveBeenCalledWith(
      expect.objectContaining({
        id: expect.any(String),
        title: 'New headline',
        articleUrl: 'https://news.example/article-2',
      }),
    );
  });
});
