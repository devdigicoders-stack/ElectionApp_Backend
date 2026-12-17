"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var FirebaseService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseService = void 0;
const common_1 = require("@nestjs/common");
const app_1 = require("firebase-admin/app");
const messaging_1 = require("firebase-admin/messaging");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
let FirebaseService = FirebaseService_1 = class FirebaseService {
    constructor() {
        this.logger = new common_1.Logger(FirebaseService_1.name);
        this.firebaseApp = null;
        this.firebaseApps = [];
        this.isInitialized = false;
    }
    onModuleInit() {
        this.initFirebase();
    }
    initFirebase() {
        try {
            const addServiceAccount = (serviceAccount) => {
                if (!serviceAccount?.project_id)
                    return;
                const existing = [...(0, app_1.getApps)(), ...this.firebaseApps].find((app) => app.options.projectId === serviceAccount.project_id);
                if (existing) {
                    if (!this.firebaseApps.includes(existing))
                        this.firebaseApps.push(existing);
                    return;
                }
                const app = (0, app_1.initializeApp)({
                    credential: (0, app_1.cert)(serviceAccount),
                    projectId: serviceAccount.project_id,
                }, `push-${serviceAccount.project_id}`);
                this.firebaseApps.push(app);
                this.logger.log(`Firebase Admin SDK initialized for project: ${serviceAccount.project_id}`);
            };
            let inlineAccountLoaded = false;
            if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
                try {
                    const account = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
                    addServiceAccount(account);
                    inlineAccountLoaded = Boolean(account?.project_id);
                }
                catch (e) {
                    this.logger.error(`Error parsing FIREBASE_SERVICE_ACCOUNT_JSON: ${e.message}`);
                }
            }
            if (!inlineAccountLoaded) {
                const configuredPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
                    'device-streaming-3d1aacd5-firebase-adminsdk-fbsvc-b0d3cd0c94.json';
                const configuredPaths = path.isAbsolute(configuredPath)
                    ? [configuredPath]
                    : [
                        path.resolve(process.cwd(), configuredPath),
                        path.resolve(process.cwd(), '..', configuredPath),
                    ];
                for (const candidate of configuredPaths) {
                    if (!fs.existsSync(candidate))
                        continue;
                    try {
                        addServiceAccount(JSON.parse(fs.readFileSync(candidate, 'utf8')));
                        break;
                    }
                    catch (error) {
                        this.logger.error(`Could not load Firebase service account: ${error.message}`);
                    }
                }
            }
            if (process.env.FIREBASE_EXTRA_SERVICE_ACCOUNT_JSON) {
                try {
                    addServiceAccount(JSON.parse(process.env.FIREBASE_EXTRA_SERVICE_ACCOUNT_JSON));
                }
                catch (error) {
                    this.logger.error(`Error parsing FIREBASE_EXTRA_SERVICE_ACCOUNT_JSON: ${error.message}`);
                }
            }
            const searchDirs = [process.cwd(), path.resolve(process.cwd(), '..')];
            const extraPaths = new Set();
            for (const configuredPath of (process.env.FIREBASE_EXTRA_SERVICE_ACCOUNT_PATHS || '')
                .split(',')
                .map((value) => value.trim())
                .filter(Boolean)) {
                extraPaths.add(path.isAbsolute(configuredPath)
                    ? configuredPath
                    : path.resolve(process.cwd(), configuredPath));
            }
            for (const directory of searchDirs) {
                if (!fs.existsSync(directory))
                    continue;
                for (const filename of fs.readdirSync(directory)) {
                    if (/firebase-adminsdk.*\.json$/i.test(filename)) {
                        extraPaths.add(path.join(directory, filename));
                    }
                }
            }
            for (const accountPath of extraPaths) {
                try {
                    addServiceAccount(JSON.parse(fs.readFileSync(accountPath, 'utf8')));
                }
                catch (error) {
                    this.logger.warn(`Skipping Firebase account ${path.basename(accountPath)}: ${error.message}`);
                }
            }
            const existingApps = (0, app_1.getApps)();
            if (this.firebaseApps.length === 0 && existingApps.length > 0) {
                this.firebaseApps = [...existingApps];
            }
            this.firebaseApp = this.firebaseApps[0] || null;
            this.isInitialized = this.firebaseApps.length > 0;
            if (!this.isInitialized) {
                this.logger.warn(`Firebase service account file not found. Push notifications will be mocked/disabled.`);
            }
        }
        catch (error) {
            this.logger.error(`Failed to initialize Firebase Admin SDK: ${error.message}`);
        }
    }
    getApp() {
        return this.firebaseApp;
    }
    isReady() {
        return this.isInitialized && this.firebaseApp !== null;
    }
    async testFcmConnection() {
        if (!this.isReady() || !this.firebaseApp) {
            return {
                success: false,
                message: 'Firebase Admin SDK is not initialized. Please verify service account JSON file.',
            };
        }
        try {
            const projectId = this.firebaseApp.options?.projectId;
            return {
                success: true,
                message: `Firebase Admin SDK is active and connected to project: ${projectId}`,
                projectId,
            };
        }
        catch (err) {
            return {
                success: false,
                message: `Firebase ping error: ${err.message}`,
            };
        }
    }
    async sendMulticastPush(tokens, payload) {
        if (!this.isReady() || !this.firebaseApp) {
            this.logger.warn('Skipping FCM send: Firebase is not initialized');
            return { successCount: 0, failureCount: tokens.length };
        }
        const validTokens = tokens.filter((t) => typeof t === 'string' && t.trim().length > 10);
        if (validTokens.length === 0) {
            return { successCount: 0, failureCount: 0 };
        }
        try {
            const stringData = {};
            if (payload.data) {
                for (const [k, v] of Object.entries(payload.data)) {
                    stringData[k] = typeof v === 'string' ? v : JSON.stringify(v);
                }
            }
            const chunkSize = 500;
            let totalSuccess = 0;
            let totalFailure = 0;
            for (let i = 0; i < validTokens.length; i += chunkSize) {
                let pendingTokens = validTokens.slice(i, i + chunkSize);
                const multicastMessage = {
                    tokens: pendingTokens,
                    android: {
                        priority: 'high',
                        notification: {
                            channelId: 'campaign_updates',
                            sound: 'default',
                            defaultSound: true,
                            defaultVibrateTimings: true,
                            priority: 'max',
                            visibility: 'public',
                        },
                    },
                    notification: {
                        title: payload.title,
                        body: payload.body,
                        imageUrl: payload.imageUrl || undefined,
                    },
                    data: stringData,
                    webpush: {
                        headers: {
                            Urgency: 'high',
                        },
                        notification: {
                            title: payload.title,
                            body: payload.body,
                            icon: payload.iconUrl || '/logo.png',
                            image: payload.imageUrl || undefined,
                            requireInteraction: true,
                        },
                        fcmOptions: {
                            link: stringData.actionUrl || '/notifications',
                        },
                    },
                };
                const unregistered = new Set();
                for (const firebaseApp of this.firebaseApps) {
                    if (!pendingTokens.length)
                        break;
                    try {
                        const response = await (0, messaging_1.getMessaging)(firebaseApp).sendEachForMulticast({
                            ...multicastMessage,
                            tokens: pendingTokens,
                        });
                        const retryTokens = [];
                        response.responses.forEach((resp, idx) => {
                            if (resp.success) {
                                totalSuccess += 1;
                            }
                            else {
                                if (resp.error?.code === 'messaging/registration-token-not-registered') {
                                    unregistered.add(pendingTokens[idx]);
                                }
                                retryTokens.push(pendingTokens[idx]);
                            }
                        });
                        pendingTokens = retryTokens;
                    }
                    catch (error) {
                        this.logger.debug(`FCM send failed for ${firebaseApp.options.projectId}: ${error.message}`);
                    }
                }
                totalFailure += pendingTokens.length;
                const retired = pendingTokens.filter(token => unregistered.has(token));
                if (retired.length && payload.onUnregistered) {
                    await payload.onUnregistered(retired).catch(() => this.logger.warn('FCM token cleanup failed'));
                }
            }
            return { successCount: totalSuccess, failureCount: totalFailure };
        }
        catch (err) {
            this.logger.error(`Error sending multicast FCM: ${err.message}`);
            return { successCount: 0, failureCount: validTokens.length };
        }
    }
    async sendToSingleToken(token, payload) {
        if (!this.isReady() || !this.firebaseApp) {
            return { success: false, error: 'Firebase is not initialized' };
        }
        let lastError = 'Firebase delivery failed';
        for (const firebaseApp of this.firebaseApps) {
            try {
                const stringData = {};
                if (payload.data) {
                    for (const [k, v] of Object.entries(payload.data)) {
                        stringData[k] = typeof v === 'string' ? v : JSON.stringify(v);
                    }
                }
                const message = {
                    token,
                    android: {
                        priority: 'high',
                        notification: {
                            channelId: 'campaign_updates',
                            sound: 'default',
                            defaultSound: true,
                            defaultVibrateTimings: true,
                            priority: 'max',
                            visibility: 'public',
                        },
                    },
                    notification: {
                        title: payload.title,
                        body: payload.body,
                        imageUrl: payload.imageUrl || undefined,
                    },
                    data: stringData,
                    webpush: {
                        headers: {
                            Urgency: 'high',
                        },
                        notification: {
                            title: payload.title,
                            body: payload.body,
                            icon: payload.iconUrl || '/logo.png',
                            requireInteraction: true,
                        },
                        fcmOptions: {
                            link: stringData.actionUrl || '/notifications',
                        },
                    },
                };
                const messageId = await (0, messaging_1.getMessaging)(firebaseApp).send(message);
                return { success: true, messageId };
            }
            catch (err) {
                lastError = err.message;
            }
        }
        return { success: false, error: lastError };
    }
};
exports.FirebaseService = FirebaseService;
exports.FirebaseService = FirebaseService = FirebaseService_1 = __decorate([
    (0, common_1.Injectable)()
], FirebaseService);
//# sourceMappingURL=firebase.service.js.map