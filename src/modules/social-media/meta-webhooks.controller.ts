import {
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  Headers,
  HttpCode,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { Request, Response } from 'express';
import { SocialMediaService } from './social-media.service';

@Controller('api/webhooks/meta')
export class MetaWebhooksController {
  private readonly logger = new Logger(MetaWebhooksController.name);
  private readonly seenDeliveries = new Map<string, number>();

  constructor(private readonly socialMediaService: SocialMediaService) {}

  @Get()
  verifyWebhook(
    @Query('hub.mode') mode: string,
    @Query('hub.verify_token') verifyToken: string,
    @Query('hub.challenge') challenge: string,
    @Res() res: Response,
  ) {
    const expected = (process.env.META_WEBHOOK_VERIFY_TOKEN || '').trim();
    if (mode === 'subscribe' && expected && verifyToken === expected) {
      return res.status(200).send(challenge || '');
    }
    return res.status(403).send('Verification failed');
  }

  @Post()
  @HttpCode(200)
  async handleWebhook(
    @Req() req: Request & { rawBody?: Buffer },
    @Headers('x-hub-signature-256') signature256?: string,
  ) {
    const appSecret = (process.env.META_APP_SECRET || '').trim();
    if (appSecret) {
      if (!signature256 || !signature256.startsWith('sha256=')) {
        throw new UnauthorizedException('Missing X-Hub-Signature-256');
      }
      const raw = req.rawBody || Buffer.from(JSON.stringify(req.body || {}));
      const expectedSig = 'sha256=' + createHmac('sha256', appSecret).update(raw).digest('hex');
      const a = Buffer.from(signature256);
      const b = Buffer.from(expectedSig);
      if (a.length !== b.length || !timingSafeEqual(a, b)) {
        throw new UnauthorizedException('Invalid webhook signature');
      }
    }

    const body = req.body || {};
    const entries = Array.isArray(body.entry) ? body.entry : [];
    for (const entry of entries) {
      const pageId = String(entry?.id || '').trim();
      const time = String(entry?.time || '');
      const dedupeKey = `${pageId}:${time}:${JSON.stringify(entry?.changes || []).slice(0, 120)}`;
      const now = Date.now();
      if (this.seenDeliveries.has(dedupeKey)) continue;
      this.seenDeliveries.set(dedupeKey, now);
      if (this.seenDeliveries.size > 500) {
        for (const [k, ts] of this.seenDeliveries.entries()) {
          if (now - ts > 600_000) this.seenDeliveries.delete(k);
        }
      }
      if (pageId) {
        this.socialMediaService
          .handleMetaWebhookPageEvent(pageId, entry)
          .catch((err) => this.logger.warn(`Webhook sync failed for page ${pageId}: ${err?.message || err}`));
      }
    }

    return { received: true };
  }
}
