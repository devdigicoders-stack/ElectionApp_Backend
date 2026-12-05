import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ConfigService } from '@nestjs/config';
import { SocialMediaService } from './social-media.service';
import { SocialMediaType, SocialPlatform } from './social-media-post.schema';

describe('SocialMediaService', () => {
  let service: SocialMediaService;
  let mockPostModel: any;
  let mockSyncStateModel: any;
  let mockConfigService: Partial<ConfigService>;

  beforeEach(() => {
    const findChain = {
      sort: vi.fn().mockReturnThis(),
      skip: vi.fn().mockReturnThis(),
      limit: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      lean: vi.fn().mockResolvedValue([]),
    };

    mockPostModel = {
      bulkWrite: vi.fn().mockResolvedValue({ ok: 1 }),
      find: vi.fn().mockReturnValue(findChain),
      countDocuments: vi.fn().mockResolvedValue(0),
    };

    mockSyncStateModel = {
      findOne: vi.fn().mockReturnValue({
        lean: vi.fn().mockResolvedValue(null),
      }),
      findOneAndUpdate: vi.fn().mockResolvedValue({}),
    };

    const envMap: Record<string, string> = {
      META_GRAPH_VERSION: 'v27.0',
      FACEBOOK_PAGE_ID: '1497857683412721',
      INSTAGRAM_BUSINESS_ID: '17841437907719838',
      META_ACCESS_TOKEN: 'EAA_TEST_TOKEN_SECRET_1234567890',
      SOCIAL_SYNC_INTERVAL: '60000',
    };

    mockConfigService = {
      get: vi.fn((key: string) => envMap[key]),
    };

    service = new SocialMediaService(
      mockPostModel,
      mockSyncStateModel,
      mockConfigService as ConfigService,
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('normalizes Facebook image, video, and carousel album posts accurately', () => {
    const fbImage = service.normalizeFacebookPost({
      id: 'fb_1',
      message: 'Public outreach update',
      created_time: '2026-12-05T08:22:34+0000',
      full_picture: 'https://fbcdn.example/img1.jpg',
      permalink_url: 'https://www.facebook.com/posts/1',
    });
    expect(fbImage?.platform).toBe(SocialPlatform.FACEBOOK);
    expect(fbImage?.mediaType).toBe(SocialMediaType.IMAGE);
    expect(fbImage?.mediaUrl).toBe('https://fbcdn.example/img1.jpg');

    const fbVideo = service.normalizeFacebookPost({
      id: 'fb_2',
      created_time: '2026-12-05T09:00:00+0000',
      permalink_url: 'https://www.facebook.com/posts/2',
      attachments: {
        data: [
          {
            type: 'video_inline',
            title: 'Live Speech Video',
            media: {
              source: 'https://fbcdn.example/video.mp4',
              image: { src: 'https://fbcdn.example/thumb.jpg' },
            },
          },
        ],
      },
    });
    expect(fbVideo?.mediaType).toBe(SocialMediaType.VIDEO);
    expect(fbVideo?.mediaUrl).toBe('https://fbcdn.example/video.mp4');
    expect(fbVideo?.thumbnailUrl).toBe('https://fbcdn.example/thumb.jpg');
    expect(fbVideo?.caption).toBe('Live Speech Video');

    const fbAlbum = service.normalizeFacebookPost({
      id: 'fb_3',
      message: 'Album caption',
      created_time: '2026-12-05T10:00:00+0000',
      permalink_url: 'https://www.facebook.com/posts/3',
      attachments: {
        data: [
          {
            type: 'album',
            subattachments: {
              data: [
                {
                  target: { id: 'a1' },
                  type: 'photo',
                  media: { image: { src: 'https://fbcdn.example/a1.jpg' } },
                },
                {
                  target: { id: 'a2' },
                  type: 'photo',
                  media: { image: { src: 'https://fbcdn.example/a2.jpg' } },
                },
              ],
            },
          },
        ],
      },
    });
    expect(fbAlbum?.mediaType).toBe(SocialMediaType.CAROUSEL_ALBUM);
    expect(fbAlbum?.carouselItems).toHaveLength(2);
  });

  it('normalizes Instagram IMAGE, REEL, and CAROUSEL_ALBUM items', () => {
    const igReel = service.normalizeInstagramPost({
      id: 'ig_1',
      caption: 'Watch our reel',
      media_type: 'VIDEO',
      media_url: 'https://cdninstagram.example/reel.mp4',
      thumbnail_url: 'https://cdninstagram.example/reel-thumb.jpg',
      permalink: 'https://www.instagram.com/reel/ABC123/',
      timestamp: '2026-12-05T07:08:19+0000',
    });
    expect(igReel?.platform).toBe(SocialPlatform.INSTAGRAM);
    expect(igReel?.mediaType).toBe(SocialMediaType.REEL);
    expect(igReel?.thumbnailUrl).toBe(
      'https://cdninstagram.example/reel-thumb.jpg',
    );

    const igCarousel = service.normalizeInstagramPost({
      id: 'ig_2',
      caption: 'Swipe gallery',
      media_type: 'CAROUSEL_ALBUM',
      permalink: 'https://www.instagram.com/p/XYZ789/',
      timestamp: '2026-12-05T07:10:00+0000',
      children: {
        data: [
          {
            id: 'c1',
            media_type: 'IMAGE',
            media_url: 'https://cdninstagram.example/c1.jpg',
          },
          {
            id: 'c2',
            media_type: 'VIDEO',
            media_url: 'https://cdninstagram.example/c2.mp4',
            thumbnail_url: 'https://cdninstagram.example/c2-thumb.jpg',
          },
        ],
      },
    });
    expect(igCarousel?.mediaType).toBe(SocialMediaType.CAROUSEL_ALBUM);
    expect(igCarousel?.carouselItems).toHaveLength(2);
  });

  it('redacts Meta access tokens from error messages and status responses', () => {
    const sanitized = service.sanitizeErrorMessage(
      'Request failed for https://graph.facebook.com/v27.0?access_token=EAAsecretTokenValue12345 with Bearer EAAanotherSecretToken999',
    );
    expect(sanitized).not.toContain('EAAsecretTokenValue12345');
    expect(sanitized).not.toContain('EAAanotherSecretToken999');
  });

  it('prevents overlapping sync runs and retains cached data on Meta errors', async () => {
    let resolveFetch!: (val: any) => void;
    const pendingFetch = new Promise((resolve) => {
      resolveFetch = resolve;
    });

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(() => pendingFetch),
    );

    const firstSync = service.syncAll({ trigger: 'manual' });
    const secondSync = await service.syncAll({ trigger: 'manual' });
    expect(secondSync).toEqual({
      skipped: true,
      reason: 'Synchronization is already in progress',
    });

    resolveFetch({
      ok: false,
      status: 401,
      json: async () => ({
        error: {
          message: 'Error validating access token',
          code: 190,
        },
      }),
    });

    const summary = await firstSync;
    expect(summary.skipped).toBe(false);
    expect(summary.errors?.length).toBeGreaterThan(0);
    expect(mockPostModel.bulkWrite).not.toHaveBeenCalled();
  });

  it('never leaks META_ACCESS_TOKEN in getStatus response', async () => {
    const status = await service.getStatus();
    expect(status.configured.accessTokenConfigured).toBe(true);
    expect(JSON.stringify(status)).not.toContain(
      'EAA_TEST_TOKEN_SECRET_1234567890',
    );
  });
});
