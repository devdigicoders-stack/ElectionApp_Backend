"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encryptSocialToken = encryptSocialToken;
exports.decryptSocialToken = decryptSocialToken;
exports.getTokenHint = getTokenHint;
exports.sanitizeSocialIntegration = sanitizeSocialIntegration;
exports.sanitizeTenantDoc = sanitizeTenantDoc;
exports.buildSocialIntegrationPayload = buildSocialIntegrationPayload;
const crypto_1 = require("crypto");
const ALGORITHM = 'aes-256-gcm';
const PREFIX = 'v1';
function deriveEncryptionKey(secretSeed) {
    const seed = (secretSeed && secretSeed.trim()) ||
        process.env.META_TOKEN_ENCRYPTION_KEY?.trim() ||
        process.env.JWT_SECRET?.trim() ||
        'election-demo-social-token-default-key';
    return (0, crypto_1.createHash)('sha256').update(seed).digest();
}
function encryptSocialToken(plainToken, secretSeed) {
    const trimmed = String(plainToken || '').trim();
    if (!trimmed)
        return '';
    const key = deriveEncryptionKey(secretSeed);
    const iv = (0, crypto_1.randomBytes)(12);
    const cipher = (0, crypto_1.createCipheriv)(ALGORITHM, key, iv);
    const encrypted = Buffer.concat([
        cipher.update(trimmed, 'utf8'),
        cipher.final(),
    ]);
    const tag = cipher.getAuthTag();
    return `${PREFIX}:${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}
function decryptSocialToken(payload, secretSeed) {
    if (!payload || typeof payload !== 'string')
        return '';
    const trimmed = payload.trim();
    if (!trimmed)
        return '';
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
        const decipher = (0, crypto_1.createDecipheriv)(ALGORITHM, key, iv);
        decipher.setAuthTag(tag);
        const decrypted = Buffer.concat([
            decipher.update(encrypted),
            decipher.final(),
        ]);
        return decrypted.toString('utf8');
    }
    catch {
        return '';
    }
}
function getTokenHint(plainToken) {
    if (!plainToken || typeof plainToken !== 'string')
        return null;
    const trimmed = plainToken.trim();
    if (!trimmed)
        return null;
    if (trimmed.length <= 6)
        return 'configured';
    return `...${trimmed.slice(-4)}`;
}
function sanitizeSocialIntegration(social) {
    const s = social && typeof social === 'object' ? social : {};
    const intervalNum = Number(s.syncIntervalMs);
    const syncIntervalMs = Number.isFinite(intervalNum) && intervalNum >= 15000
        ? Math.floor(intervalNum)
        : 60000;
    return {
        enabled: Boolean(s.enabled ??
            (s.facebookPageId || s.instagramBusinessId || s.metaAccessTokenEncrypted)),
        graphVersion: typeof s.graphVersion === 'string' && s.graphVersion.trim()
            ? s.graphVersion.trim()
            : 'v27.0',
        facebookPageId: typeof s.facebookPageId === 'string' ? s.facebookPageId.trim() : '',
        instagramBusinessId: typeof s.instagramBusinessId === 'string'
            ? s.instagramBusinessId.trim()
            : '',
        syncIntervalMs,
        accessTokenConfigured: Boolean(s.accessTokenConfigured || s.metaAccessTokenEncrypted),
        tokenHint: typeof s.tokenHint === 'string' ? s.tokenHint : null,
    };
}
function sanitizeTenantDoc(doc) {
    if (!doc || typeof doc !== 'object')
        return doc;
    const raw = typeof doc.toObject === 'function'
        ? doc.toObject()
        : { ...doc };
    raw.socialIntegration = sanitizeSocialIntegration(raw.socialIntegration);
    return raw;
}
function buildSocialIntegrationPayload(incoming, existing, secretSeed) {
    const curr = existing && typeof existing === 'object' ? existing : {};
    const next = incoming && typeof incoming === 'object' ? incoming : {};
    const graphVersion = typeof next.graphVersion === 'string' && next.graphVersion.trim()
        ? next.graphVersion.trim()
        : typeof curr.graphVersion === 'string' && curr.graphVersion.trim()
            ? curr.graphVersion.trim()
            : 'v27.0';
    const facebookPageId = next.facebookPageId !== undefined
        ? String(next.facebookPageId || '').trim()
        : typeof curr.facebookPageId === 'string'
            ? curr.facebookPageId.trim()
            : '';
    const instagramBusinessId = next.instagramBusinessId !== undefined
        ? String(next.instagramBusinessId || '').trim()
        : typeof curr.instagramBusinessId === 'string'
            ? curr.instagramBusinessId.trim()
            : '';
    const parsedInterval = Number(next.syncIntervalMs !== undefined ? next.syncIntervalMs : curr.syncIntervalMs);
    const syncIntervalMs = Number.isFinite(parsedInterval) && parsedInterval >= 15000
        ? Math.floor(parsedInterval)
        : 60000;
    let metaAccessTokenEncrypted = typeof curr.metaAccessTokenEncrypted === 'string' &&
        curr.metaAccessTokenEncrypted
        ? curr.metaAccessTokenEncrypted
        : null;
    let tokenHint = typeof curr.tokenHint === 'string' && curr.tokenHint ? curr.tokenHint : null;
    if (next.clearAccessToken === true) {
        metaAccessTokenEncrypted = null;
        tokenHint = null;
    }
    else if (typeof next.metaAccessToken === 'string' &&
        next.metaAccessToken.trim().length > 0) {
        const cleanToken = next.metaAccessToken.trim();
        metaAccessTokenEncrypted = encryptSocialToken(cleanToken, secretSeed);
        tokenHint = getTokenHint(cleanToken);
    }
    const hasAnyCredential = Boolean(facebookPageId || instagramBusinessId || metaAccessTokenEncrypted);
    const enabled = !hasAnyCredential
        ? false
        : typeof next.enabled === 'boolean'
            ? next.enabled
            : typeof curr.enabled === 'boolean'
                ? curr.enabled
                : true;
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
//# sourceMappingURL=social-token.crypto.js.map