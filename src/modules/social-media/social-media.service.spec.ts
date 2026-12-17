import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ConfigService } from '@nestjs/config';
import { Types } from 'mongoose';
vi.mock('../notifications/notifications.service', () => ({ NotificationsService: class {} }));
import { SocialMediaService } from './social-media.service';
import { SocialMediaType, SocialPlatform } from './social-media-post.schema';
import {
  buildSocialIntegrationPayload,
  decryptSocialToken,
  encryptSocialToken,
  sanitizeSocialIntegration,
} from './social-token.crypto';

describe('SocialMediaService (Multi-Tenant)', () => {
  let service: SocialMediaService;
  let mockPostModel: any;
  let mockSyncStateModel: any;
  let mockTenantModel: any;
  let mockConfigService: Partial<ConfigService>;
  let sampleTenant: any;
  const cryptoSeed = 'unit-test-jwt-secret-key';
  const samplePlainToken = 'EAA_TEST_TOKEN_SECRET_1234567890';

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
      deleteMany: vi.fn().mockResolvedValue({ deletedCount: 2 }),
    };

    mockSyncStateModel = {
      findOne: vi.fn().mockReturnValue({
        lean: vi.fn().mockResolvedValue(null),
      }),
      findOneAndUpdate: vi.fn().mockResolvedValue({}),
      updateOne: vi.fn().mockResolvedValue({ modifiedCount: 1 }),
    };

    sampleTenant = {
      _id: new Types.ObjectId('66a000000000000000000001'),
      slug: 'rahulgandhi',
      socialIntegration: buildSocialIntegrationPayload(
        {
          enabled: true,
          graphVersion: 'v27.0',
          facebookPageId: '1497857683412721',
          instagramBusinessId: '17841437907719838',
          metaAccessToken: samplePlainToken,
          syncIntervalMs: 60000,
        },
        null,
        cryptoSeed,
      ),
    };

    mockTenantModel = {
      find: vi.fn().mockResolvedValue([sampleTenant]),
      findById: vi.fn().mockResolvedValue(sampleTenant),
      findOne: vi.fn().mockResolvedValue(sampleTenant),
    };

    const envMap: Record<string, string> = {
      JWT_SECRET: cryptoSeed,
      META_GRAPH_VERSION: 'v27.0',
      SOCIAL_SYNC_INTERVAL: '60000',
    };

    mockConfigService = {
      get: vi.fn((key: string) => envMap[key]),
    };

    service = new SocialMediaService(
      mockPostModel,
      mockSyncStateModel,
      mockTenantModel,
      mockConfigService as ConfigService,
      { sendQuickPush: vi.fn() } as any,
    );
  });

  it('shows only live Facebook videos and caches a live check per page', async () => {
    const fetch = vi.spyOn(service as any, 'fetchGraphPage').mockResolvedValue({ data: [
      { status: 'VOD', permalink_url: '/old' }, { status: 'LIVE', permalink_url: '/stream' },
    ] });
    expect(await service.getLiveBroadcast(sampleTenant)).toEqual({ url: 'https://www.facebook.com/stream' });
    await service.getLiveBroadcast(sampleTenant);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('hides expired manual links without a connected page', async () => {
    const tenant = { branding: { liveUrl: 'https://youtu.be/example', liveUntil: new Date(Date.now()+60000).toISOString() } } as any;
    expect((await service.getLiveBroadcast(tenant)).url).toBe(tenant.branding.liveUrl);
    tenant.branding.liveUntil = new Date(0).toISOString();
    expect((await service.getLiveBroadcast(tenant)).url).toBe('');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('encrypts and decrypts tenant Meta access tokens safely and strips encrypted secrets in views', () => {
    const encrypted = encryptSocialToken(samplePlainToken, cryptoSeed);
    expect(encrypted).not.toContain(samplePlainToken);
    expect(decryptSocialToken(encrypted, cryptoSeed)).toBe(samplePlainToken);

    const safeView = sanitizeSocialIntegration(sampleTenant.socialIntegration);
    expect(safeView.accessTokenConfigured).toBe(true);
    expect(safeView.tokenHint).toBe('...7890');
    expect((safeView as any).metaAccessTokenEncrypted).toBeUndefined();
    expect(JSON.stringify(safeView)).not.toContain(samplePlainToken);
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

  it('requests nested Facebook attachment media so synced posts retain images and videos', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue({
        data: [
          {
            id: 'fb_nested_image',
            permalink_url: 'https://www.facebook.com/posts/image',
            attachments: {
              data: [
                {
                  type: 'photo',
                  media: { image: { src: 'https://fbcdn.example/nested.jpg' } },
                },
              ],
            },
          },
          {
            id: 'fb_nested_video',
            permalink_url: 'https://www.facebook.com/posts/video',
            attachments: {
              data: [
                {
                  type: 'video_inline',
                  media: {
                    source: 'https://fbcdn.example/nested.mp4',
                    image: { src: 'https://fbcdn.example/nested-thumb.jpg' },
                  },
                },
              ],
            },
          },
        ],
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const fetchFacebookPosts = Reflect.get(
      service,
      'fetchFacebookPosts',
    ) as (
      graphVersion: string,
      pageId: string,
      accessToken: string,
    ) => Promise<any[]>;
    const posts = await fetchFacebookPosts.call(
      service,
      'v27.0',
      'test-page',
      samplePlainToken,
    );

    const requestUrl = new URL(fetchMock.mock.calls[0][0] as string);
    expect(requestUrl.searchParams.get('fields')).toContain(
      'attachments{media,type,url,description,title,target,subattachments{media,type,url,target}}',
    );
    expect(posts[0].mediaUrl).toBe('https://fbcdn.example/nested.jpg');
    expect(posts[1].mediaUrl).toBe('https://fbcdn.example/nested.mp4');
    expect(posts[1].thumbnailUrl).toBe(
      'https://fbcdn.example/nested-thumb.jpg',
    );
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

  it('redacts Meta access tokens from error messages', () => {
    const sanitized = service.sanitizeErrorMessage(
      'Request failed for https://graph.facebook.com/v27.0?access_token=EAAsecretTokenValue12345 with Bearer EAAanotherSecretToken999',
    );
    expect(sanitized).not.toContain('EAAsecretTokenValue12345');
    expect(sanitized).not.toContain('EAAanotherSecretToken999');
  });

  it('prevents overlapping sync runs per tenant and retains cached data on Meta errors', async () => {
    let resolveFetch!: (val: any) => void;
    const pendingFetch = new Promise((resolve) => {
      resolveFetch = resolve;
    });

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(() => pendingFetch),
    );

    const firstSync = service.syncTenant(sampleTenant, { trigger: 'manual' });
    const secondSync = await service.syncTenant(sampleTenant, { trigger: 'manual' });
    expect(secondSync).toEqual({
      skipped: true,
      tenantSlug: 'rahulgandhi',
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

  it('scopes getPosts and getStatusForTenant strictly by tenantId without exposing tokens', async () => {
    await service.getPosts(sampleTenant, { platform: 'all', page: 1, limit: 6 });
    expect(mockPostModel.find).toHaveBeenCalledWith({
      tenantId: sampleTenant._id,
      isActive: true,
    });

    const status = await service.getStatusForTenant(sampleTenant);
    expect(status.tenantSlug).toBe('rahulgandhi');
    expect(status.configured.accessTokenConfigured).toBe(true);
    expect(JSON.stringify(status)).not.toContain(samplePlainToken);
    expect(JSON.stringify(status)).not.toContain(
      sampleTenant.socialIntegration.metaAccessTokenEncrypted,
    );
  });

  it('returns tenant-scoped proxy URLs instead of expiring Meta CDN URLs', async () => {
    const postId = new Types.ObjectId('66a000000000000000000010');
    const staleMediaUrl =
      'https://scontent-kul2-1.cdninstagram.com/expired-image.jpg?oe=old';
    const post = {
      _id: postId,
      tenantId: sampleTenant._id,
      platform: SocialPlatform.INSTAGRAM,
      originalPostId: 'ig_media_1',
      mediaType: SocialMediaType.IMAGE,
      mediaUrl: staleMediaUrl,
      thumbnailUrl: staleMediaUrl,
      carouselItems: [],
    };
    const queryChain = {
      sort: vi.fn().mockReturnThis(),
      skip: vi.fn().mockReturnThis(),
      limit: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      lean: vi.fn().mockResolvedValue([post]),
    };
    mockPostModel.find.mockReturnValue(queryChain);
    mockPostModel.countDocuments.mockResolvedValue(1);

    const result = await service.getPosts(sampleTenant, {
      platform: 'all',
      page: 1,
      limit: 6,
    });

    expect(result.items[0].mediaUrl).toBe(
      `/api/social-media/media/${postId}?tenant=rahulgandhi&slot=media`,
    );
    expect(result.items[0].thumbnailUrl).toBe(
      `/api/social-media/media/${postId}?tenant=rahulgandhi&slot=thumbnail`,
    );
    expect(result.items[0].mediaUrl).not.toContain('cdninstagram.com');
  });

  it('refreshes an expired Instagram CDN URL through Graph API and streams the fresh media', async () => {
    const postId = new Types.ObjectId('66a000000000000000000011');
    const expiredUrl =
      'https://scontent-kul2-1.cdninstagram.com/expired-image.jpg?oe=old';
    const freshUrl =
      'https://scontent-kul2-1.cdninstagram.com/fresh-image.jpg?oe=new';
    let storedPost: any = {
      _id: postId,
      tenantId: sampleTenant._id,
      platform: SocialPlatform.INSTAGRAM,
      originalPostId: 'ig_media_2',
      mediaType: SocialMediaType.IMAGE,
      mediaUrl: expiredUrl,
      thumbnailUrl: expiredUrl,
      carouselItems: [],
    };
    mockPostModel.findOne = vi.fn().mockImplementation(() => ({
      lean: vi.fn().mockResolvedValue(storedPost),
    }));
    mockPostModel.bulkWrite.mockImplementation(async (operations: any[]) => {
      storedPost = {
        ...storedPost,
        ...operations[0].updateOne.update.$set,
      };
      return { ok: 1 };
    });

    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce(new Response('', { status: 403 }))
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              id: 'ig_media_2',
              media_type: 'IMAGE',
              media_url: freshUrl,
              thumbnail_url: freshUrl,
              permalink: 'https://www.instagram.com/p/ABC123/',
              timestamp: '2026-12-05T07:08:19+0000',
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        )
        .mockResolvedValueOnce(
          new Response('fresh image bytes', {
            status: 200,
            headers: { 'content-type': 'image/jpeg' },
          }),
        ),
    );

    const result = await service.getMediaStream(
      sampleTenant,
      postId.toString(),
      'media',
    );
    const chunks: Buffer[] = [];
    for await (const chunk of result.stream) {
      chunks.push(Buffer.from(chunk));
    }

    expect(result.status).toBe(200);
    expect(result.contentType).toBe('image/jpeg');
    expect(Buffer.concat(chunks).toString()).toBe('fresh image bytes');
    expect(storedPost.mediaUrl).toBe(freshUrl);
  });

  it('returns empty feed when social integration is disabled or removed and purges stale posts on update', async () => {
    const disabledTenant = {
      ...sampleTenant,
      socialIntegration: buildSocialIntegrationPayload(
        { enabled: false },
        sampleTenant.socialIntegration,
        cryptoSeed,
      ),
    };
    const disabledRes = await service.getPosts(disabledTenant, {
      platform: 'all',
      page: 1,
      limit: 6,
    });
    expect(disabledRes.items).toEqual([]);
    expect(disabledRes.configured).toBe(false);
    expect(disabledRes.enabled).toBe(false);
    expect(mockPostModel.find).not.toHaveBeenCalled();

    const deleted = await service.purgeTenantPosts(sampleTenant._id, [
      SocialPlatform.FACEBOOK,
    ]);
    expect(deleted).toBe(2);
    expect(mockPostModel.deleteMany).toHaveBeenCalledWith({
      $or: [
        { tenantId: sampleTenant._id },
        { tenantId: sampleTenant._id.toString() },
      ],
      platform: { $in: [SocialPlatform.FACEBOOK] },
    });
  });

  it('never migrates global .env Meta credentials into default tenant on startup and deletes unscoped posts', async () => {
    mockPostModel.collection = {
      dropIndex: vi.fn().mockResolvedValue(undefined),
    };
    mockPostModel.syncIndexes = vi.fn().mockResolvedValue(undefined);
    mockTenantModel.find = vi.fn().mockResolvedValue([]);
    mockTenantModel.updateOne = vi.fn().mockResolvedValue({});

    const envWithGlobalSocial: Record<string, string> = {
      JWT_SECRET: cryptoSeed,
      DEFAULT_TENANT_SLUG: 'digicoders',
      FACEBOOK_PAGE_ID: '1497857683412721',
      INSTAGRAM_BUSINESS_ID: '17841437907719838',
      META_ACCESS_TOKEN: samplePlainToken,
    };
    const isolatedService = new SocialMediaService(
      mockPostModel,
      mockSyncStateModel,
      mockTenantModel,
      { get: vi.fn((k: string) => envWithGlobalSocial[k]) } as any,
      { sendQuickPush: vi.fn() } as any,
    );

    await (isolatedService as any).bootstrapAndStartScheduler();
    isolatedService.onModuleDestroy();

    expect(mockTenantModel.updateOne).not.toHaveBeenCalled();
    expect(mockPostModel.deleteMany).toHaveBeenCalledWith({
      $or: [{ tenantId: { $exists: false } }, { tenantId: null }],
    });
  });
});
