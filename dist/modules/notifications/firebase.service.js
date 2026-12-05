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
        this.isInitialized = false;
    }
    onModuleInit() {
        this.initFirebase();
    }
    initFirebase() {
        const existingApps = (0, app_1.getApps)();
        if (existingApps.length > 0) {
            this.firebaseApp = (0, app_1.getApp)();
            this.isInitialized = true;
            this.logger.log(`Firebase Admin SDK already initialized (${this.firebaseApp.name})`);
            return;
        }
        try {
            let serviceAccount = null;
            if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
                try {
                    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
                }
                catch (e) {
                    this.logger.error(`Error parsing FIREBASE_SERVICE_ACCOUNT_JSON: ${e.message}`);
                }
            }
            if (!serviceAccount) {
                const configPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || 'device-streaming-3d1aacd5-firebase-adminsdk-fbsvc-b0d3cd0c94.json';
                let resolvedPath = configPath;
                if (!path.isAbsolute(configPath)) {
                    resolvedPath = path.resolve(process.cwd(), configPath);
                }
                if (fs.existsSync(resolvedPath)) {
                    serviceAccount = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));
                }
                else {
                    const parentPath = path.resolve(process.cwd(), '..', configPath);
                    if (fs.existsSync(parentPath)) {
                        serviceAccount = JSON.parse(fs.readFileSync(parentPath, 'utf8'));
                    }
                }
            }
            if (serviceAccount && serviceAccount.project_id) {
                this.firebaseApp = (0, app_1.initializeApp)({
                    credential: (0, app_1.cert)(serviceAccount),
                    projectId: serviceAccount.project_id,
                });
                this.isInitialized = true;
                this.logger.log(`Firebase Admin SDK initialized with project: ${serviceAccount.project_id}`);
            }
            else {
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
            const messaging = (0, messaging_1.getMessaging)(this.firebaseApp);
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
                const chunk = validTokens.slice(i, i + chunkSize);
                const multicastMessage = {
                    tokens: chunk,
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
                            icon: payload.imageUrl || '/logo.png',
                            image: payload.imageUrl || undefined,
                            requireInteraction: true,
                        },
                        fcmOptions: {
                            link: stringData.actionUrl || '/notifications',
                        },
                    },
                };
                const response = await messaging.sendEachForMulticast(multicastMessage);
                totalSuccess += response.successCount;
                totalFailure += response.failureCount;
                if (response.failureCount > 0) {
                    response.responses.forEach((resp, idx) => {
                        if (!resp.success) {
                            this.logger.debug(`FCM failed for token ${chunk[idx].slice(0, 10)}...: ${resp.error?.message}`);
                        }
                    });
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
        try {
            const messaging = (0, messaging_1.getMessaging)(this.firebaseApp);
            const stringData = {};
            if (payload.data) {
                for (const [k, v] of Object.entries(payload.data)) {
                    stringData[k] = typeof v === 'string' ? v : JSON.stringify(v);
                }
            }
            const message = {
                token,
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
                        icon: payload.imageUrl || '/logo.png',
                        requireInteraction: true,
                    },
                    fcmOptions: {
                        link: stringData.actionUrl || '/notifications',
                    },
                },
            };
            const messageId = await messaging.send(message);
            return { success: true, messageId };
        }
        catch (err) {
            return { success: false, error: err.message };
        }
    }
};
exports.FirebaseService = FirebaseService;
exports.FirebaseService = FirebaseService = FirebaseService_1 = __decorate([
    (0, common_1.Injectable)()
], FirebaseService);
//# sourceMappingURL=firebase.service.js.map