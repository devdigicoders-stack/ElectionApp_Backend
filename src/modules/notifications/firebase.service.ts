import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { initializeApp, cert, getApps, App } from 'firebase-admin/app';
import { getMessaging, MulticastMessage, Message, BatchResponse } from 'firebase-admin/messaging';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class FirebaseService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseService.name);
  private firebaseApp: App | null = null;
  private firebaseApps: App[] = [];
  private isInitialized = false;

  onModuleInit() {
    this.initFirebase();
  }

  private initFirebase() {
    try {
      const addServiceAccount = (serviceAccount: any) => {
        if (!serviceAccount?.project_id) return;
        const existing = [...getApps(), ...this.firebaseApps].find(
          (app) => app.options.projectId === serviceAccount.project_id,
        );
        if (existing) {
          if (!this.firebaseApps.includes(existing)) this.firebaseApps.push(existing);
          return;
        }
        const app = initializeApp(
          {
            credential: cert(serviceAccount),
            projectId: serviceAccount.project_id,
          },
          `push-${serviceAccount.project_id}`,
        );
        this.firebaseApps.push(app);
        this.logger.log(`Firebase Admin SDK initialized for project: ${serviceAccount.project_id}`);
      };

      // Load the explicitly configured service account first.
      let inlineAccountLoaded = false;
      if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        try {
          const account = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
          addServiceAccount(account);
          inlineAccountLoaded = Boolean(account?.project_id);
        } catch (e: any) {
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
          if (!fs.existsSync(candidate)) continue;
          try {
            addServiceAccount(JSON.parse(fs.readFileSync(candidate, 'utf8')));
            break;
          } catch (error: any) {
            this.logger.error(`Could not load Firebase service account: ${error.message}`);
          }
        }
      }

      if (process.env.FIREBASE_EXTRA_SERVICE_ACCOUNT_JSON) {
        try {
          addServiceAccount(JSON.parse(process.env.FIREBASE_EXTRA_SERVICE_ACCOUNT_JSON));
        } catch (error: any) {
          this.logger.error(`Error parsing FIREBASE_EXTRA_SERVICE_ACCOUNT_JSON: ${error.message}`);
        }
      }

      // Tokens can belong to different Firebase projects (for example, the
      // native Android app and the web app). Load any additional trusted
      // service-account files shipped beside the configured account.
      const searchDirs = [process.cwd(), path.resolve(process.cwd(), '..')];
      const extraPaths = new Set<string>();
      for (const configuredPath of (process.env.FIREBASE_EXTRA_SERVICE_ACCOUNT_PATHS || '')
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean)) {
        extraPaths.add(path.isAbsolute(configuredPath)
          ? configuredPath
          : path.resolve(process.cwd(), configuredPath));
      }
      for (const directory of searchDirs) {
        if (!fs.existsSync(directory)) continue;
        for (const filename of fs.readdirSync(directory)) {
          if (/firebase-adminsdk.*\.json$/i.test(filename)) {
            extraPaths.add(path.join(directory, filename));
          }
        }
      }
      for (const accountPath of extraPaths) {
        try {
          addServiceAccount(JSON.parse(fs.readFileSync(accountPath, 'utf8')));
        } catch (error: any) {
          this.logger.warn(`Skipping Firebase account ${path.basename(accountPath)}: ${error.message}`);
        }
      }

      const existingApps = getApps();
      if (this.firebaseApps.length === 0 && existingApps.length > 0) {
        this.firebaseApps = [...existingApps];
      }
      this.firebaseApp = this.firebaseApps[0] || null;
      this.isInitialized = this.firebaseApps.length > 0;
      if (!this.isInitialized) {
        this.logger.warn(`Firebase service account file not found. Push notifications will be mocked/disabled.`);
      }
    } catch (error: any) {
      this.logger.error(`Failed to initialize Firebase Admin SDK: ${error.message}`);
    }
  }

  public getApp(): App | null {
    return this.firebaseApp;
  }

  public isReady(): boolean {
    return this.isInitialized && this.firebaseApp !== null;
  }

  async testFcmConnection(): Promise<{ success: boolean; message: string; projectId?: string }> {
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
    } catch (err: any) {
      return {
        success: false,
        message: `Firebase ping error: ${err.message}`,
      };
    }
  }

  async sendMulticastPush(
    tokens: string[],
    payload: {
      onUnregistered?: (tokens: string[]) => Promise<void>;
      title: string;
      body: string;
      data?: Record<string, string>;
      imageUrl?: string;
      iconUrl?: string;
    },
  ): Promise<{ successCount: number; failureCount: number }> {
    if (!this.isReady() || !this.firebaseApp) {
      this.logger.warn('Skipping FCM send: Firebase is not initialized');
      return { successCount: 0, failureCount: tokens.length };
    }

    const validTokens = tokens.filter((t) => typeof t === 'string' && t.trim().length > 10);
    if (validTokens.length === 0) {
      return { successCount: 0, failureCount: 0 };
    }

    try {
      // Convert all data values to strings as required by FCM
      const stringData: Record<string, string> = {};
      if (payload.data) {
        for (const [k, v] of Object.entries(payload.data)) {
          stringData[k] = typeof v === 'string' ? v : JSON.stringify(v);
        }
      }

      // Batch in chunks of 500 (FCM limit for sendEachForMulticast)
      const chunkSize = 500;
      let totalSuccess = 0;
      let totalFailure = 0;

      for (let i = 0; i < validTokens.length; i += chunkSize) {
        let pendingTokens = validTokens.slice(i, i + chunkSize);
        const multicastMessage: MulticastMessage = {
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

        const unregistered = new Set<string>();
        for (const firebaseApp of this.firebaseApps) {
          if (!pendingTokens.length) break;
          try {
            const response: BatchResponse = await getMessaging(firebaseApp).sendEachForMulticast({
              ...multicastMessage,
              tokens: pendingTokens,
            });
            const retryTokens: string[] = [];
            response.responses.forEach((resp, idx) => {
              if (resp.success) {
                totalSuccess += 1;
              } else {
                if (resp.error?.code === 'messaging/registration-token-not-registered') {
                  unregistered.add(pendingTokens[idx]);
                }
                retryTokens.push(pendingTokens[idx]);
              }
            });
            pendingTokens = retryTokens;
          } catch (error: any) {
            this.logger.debug(`FCM send failed for ${firebaseApp.options.projectId}: ${error.message}`);
          }
        }
        totalFailure += pendingTokens.length;
        // Only retire tokens which failed across every configured project.
        const retired = pendingTokens.filter(token => unregistered.has(token));
        if (retired.length && payload.onUnregistered) {
          await payload.onUnregistered(retired).catch(() => this.logger.warn('FCM token cleanup failed'));
        }
      }

      return { successCount: totalSuccess, failureCount: totalFailure };
    } catch (err: any) {
      this.logger.error(`Error sending multicast FCM: ${err.message}`);
      return { successCount: 0, failureCount: validTokens.length };
    }
  }

  async sendToSingleToken(
    token: string,
    payload: {
      title: string;
      body: string;
      data?: Record<string, string>;
      imageUrl?: string;
      iconUrl?: string;
    },
  ): Promise<{ success: boolean; messageId?: string; error?: string }> {
    if (!this.isReady() || !this.firebaseApp) {
      return { success: false, error: 'Firebase is not initialized' };
    }

    let lastError = 'Firebase delivery failed';
    for (const firebaseApp of this.firebaseApps) {
      try {
        const stringData: Record<string, string> = {};
        if (payload.data) {
          for (const [k, v] of Object.entries(payload.data)) {
            stringData[k] = typeof v === 'string' ? v : JSON.stringify(v);
          }
        }

        const message: Message = {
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

        const messageId = await getMessaging(firebaseApp).send(message);
        return { success: true, messageId };
      } catch (err: any) {
        lastError = err.message;
      }
    }
    return { success: false, error: lastError };
  }
}
