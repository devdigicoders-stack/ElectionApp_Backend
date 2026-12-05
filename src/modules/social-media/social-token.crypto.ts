import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const PREFIX = 'v1';

function deriveEncryptionKey(secretSeed?: string): Buffer {
  const seed =
    (secretSeed && secretSeed.trim()) ||
    process.env.META_TOKEN_ENCRYPTION_KEY?.trim() ||
    process.env.JWT_SECRET?.trim() ||
    'election-demo-social-token-default-key';
  return createHash('sha256').update(seed).digest();
}

export function encryptSocialToken(
  plainToken: string,
  secretSeed?: string,
): string {
  const trimmed = String(plainToken || '').trim();
  if (!trimmed) return '';

  const key = deriveEncryptionKey(secretSeed);
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(trimmed, 'utf8'),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return `${PREFIX}:${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptSocialToken(
  payload?: string | null,
  secretSeed?: string,
): string {
  if (!payload || typeof payload !== 'string') return '';
  const trimmed = payload.trim();
  if (!trimmed) return '';

  const parts = trimmed.split(':');
  if (parts.length !== 4 || parts[0] !== PREFIX) {
    return '';
  }

  try {
    const [, ivHex, tagHex, dataHex] = parts;
    const key = deriveEncryptionKey(secretSeed);
    const iv = Buffer.from(ivHex, 'hex');
    const tag = Buffer.from(tagHex, 'hex');
    const encrypted = Buffer.from(dataHex, 'hex');

    const decipher = createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);
    return decrypted.toString('utf8');
  } catch {
    return '';
  }
}

export function getTokenHint(plainToken?: string | null): string | null {
  if (!plainToken || typeof plainToken !== 'string') return null;
  const trimmed = plainToken.trim();
  if (!trimmed) return null;
  if (trimmed.length <= 6) return 'configured';
  return `...${trimmed.slice(-4)}`;
}

export interface SafeSocialIntegrationView {
  enabled: boolean;
  graphVersion: string;
  facebookPageId: string;
  instagramBusinessId: string;
  syncIntervalMs: number;
  accessTokenConfigured: boolean;
  tokenHint: string | null;
}

export function sanitizeSocialIntegration(
  social: any,
): SafeSocialIntegrationView {
  const s = social && typeof social === 'object' ? social : {};
  const intervalNum = Number(s.syncIntervalMs);
  const syncIntervalMs =
    Number.isFinite(intervalNum) && intervalNum >= 15000
      ? Math.floor(intervalNum)
      : 60000;

  return {
    enabled: Boolean(
      s.enabled ??
        (s.facebookPageId || s.instagramBusinessId || s.metaAccessTokenEncrypted),
    ),
    graphVersion:
      typeof s.graphVersion === 'string' && s.graphVersion.trim()
        ? s.graphVersion.trim()
        : 'v27.0',
    facebookPageId:
      typeof s.facebookPageId === 'string' ? s.facebookPageId.trim() : '',
    instagramBusinessId:
      typeof s.instagramBusinessId === 'string'
        ? s.instagramBusinessId.trim()
        : '',
    syncIntervalMs,
    accessTokenConfigured: Boolean(
      s.accessTokenConfigured || s.metaAccessTokenEncrypted,
    ),
    tokenHint: typeof s.tokenHint === 'string' ? s.tokenHint : null,
  };
}

export function sanitizeTenantDoc<T>(doc: T): T {
  if (!doc || typeof doc !== 'object') return doc;
  const raw: any =
    typeof (doc as any).toObject === 'function'
      ? (doc as any).toObject()
      : { ...(doc as any) };
  raw.socialIntegration = sanitizeSocialIntegration(raw.socialIntegration);
  return raw as T;
}

export function buildSocialIntegrationPayload(
  incoming: Record<string, any> | undefined,
  existing?: Record<string, any> | null,
  secretSeed?: string,
): Record<string, any> {
  const curr = existing && typeof existing === 'object' ? existing : {};
  const next = incoming && typeof incoming === 'object' ? incoming : {};

  const graphVersion =
    typeof next.graphVersion === 'string' && next.graphVersion.trim()
      ? next.graphVersion.trim()
      : typeof curr.graphVersion === 'string' && curr.graphVersion.trim()
        ? curr.graphVersion.trim()
        : 'v27.0';

  const facebookPageId =
    next.facebookPageId !== undefined
      ? String(next.facebookPageId || '').trim()
      : typeof curr.facebookPageId === 'string'
        ? curr.facebookPageId.trim()
        : '';

  const instagramBusinessId =
    next.instagramBusinessId !== undefined
      ? String(next.instagramBusinessId || '').trim()
      : typeof curr.instagramBusinessId === 'string'
        ? curr.instagramBusinessId.trim()
        : '';

  const parsedInterval = Number(
    next.syncIntervalMs !== undefined ? next.syncIntervalMs : curr.syncIntervalMs,
  );
  const syncIntervalMs =
    Number.isFinite(parsedInterval) && parsedInterval >= 15000
      ? Math.floor(parsedInterval)
      : 60000;

  let metaAccessTokenEncrypted: string | null =
    typeof curr.metaAccessTokenEncrypted === 'string' &&
    curr.metaAccessTokenEncrypted
      ? curr.metaAccessTokenEncrypted
      : null;
  let tokenHint: string | null =
    typeof curr.tokenHint === 'string' && curr.tokenHint ? curr.tokenHint : null;

  if (next.clearAccessToken === true) {
    metaAccessTokenEncrypted = null;
    tokenHint = null;
  } else if (
    typeof next.metaAccessToken === 'string' &&
    next.metaAccessToken.trim().length > 0
  ) {
    const cleanToken = next.metaAccessToken.trim();
    metaAccessTokenEncrypted = encryptSocialToken(cleanToken, secretSeed);
    tokenHint = getTokenHint(cleanToken);
  }

  const hasAnyCredential = Boolean(
    facebookPageId || instagramBusinessId || metaAccessTokenEncrypted,
  );
  const enabled =
    typeof next.enabled === 'boolean'
      ? next.enabled
      : typeof curr.enabled === 'boolean'
        ? curr.enabled || hasAnyCredential
        : hasAnyCredential;

  return {
    enabled,
    graphVersion,
    facebookPageId,
    instagramBusinessId,
    syncIntervalMs,
    metaAccessTokenEncrypted,
    accessTokenConfigured: Boolean(metaAccessTokenEncrypted),
    tokenHint,
  };
}
