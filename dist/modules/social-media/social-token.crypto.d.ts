export declare function encryptSocialToken(plainToken: string, secretSeed?: string): string;
export declare function decryptSocialToken(payload?: string | null, secretSeed?: string): string;
export declare function getTokenHint(plainToken?: string | null): string | null;
export interface SafeSocialIntegrationView {
    enabled: boolean;
    graphVersion: string;
    facebookPageId: string;
    instagramBusinessId: string;
    syncIntervalMs: number;
    accessTokenConfigured: boolean;
    tokenHint: string | null;
}
export declare function sanitizeSocialIntegration(social: any): SafeSocialIntegrationView;
export declare function sanitizeTenantDoc<T>(doc: T): T;
export declare function buildSocialIntegrationPayload(incoming: Record<string, any> | undefined, existing?: Record<string, any> | null, secretSeed?: string): Record<string, any>;
