import { OnModuleInit } from '@nestjs/common';
import { App } from 'firebase-admin/app';
export declare class FirebaseService implements OnModuleInit {
    private readonly logger;
    private firebaseApp;
    private firebaseApps;
    private isInitialized;
    onModuleInit(): void;
    private initFirebase;
    getApp(): App | null;
    isReady(): boolean;
    testFcmConnection(): Promise<{
        success: boolean;
        message: string;
        projectId?: string;
    }>;
    sendMulticastPush(tokens: string[], payload: {
        onUnregistered?: (tokens: string[]) => Promise<void>;
        title: string;
        body: string;
        data?: Record<string, string>;
        imageUrl?: string;
        iconUrl?: string;
    }): Promise<{
        successCount: number;
        failureCount: number;
    }>;
    sendToSingleToken(token: string, payload: {
        title: string;
        body: string;
        data?: Record<string, string>;
        imageUrl?: string;
        iconUrl?: string;
    }): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    }>;
}
