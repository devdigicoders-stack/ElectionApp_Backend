"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocialMediaModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const social_media_post_schema_1 = require("./social-media-post.schema");
const social_sync_state_schema_1 = require("./social-sync-state.schema");
const social_media_config_schema_1 = require("./schemas/social-media-config.schema");
const social_media_sync_log_schema_1 = require("./schemas/social-media-sync-log.schema");
const social_media_live_session_schema_1 = require("./schemas/social-media-live-session.schema");
const social_media_notification_event_schema_1 = require("./schemas/social-media-notification-event.schema");
const notifications_module_1 = require("../notifications/notifications.module");
const tenant_schema_1 = require("../tenants/tenant.schema");
const social_media_controller_1 = require("./social-media.controller");
const social_media_admin_controller_1 = require("./social-media-admin.controller");
const meta_webhooks_controller_1 = require("./meta-webhooks.controller");
const social_media_service_1 = require("./social-media.service");
let SocialMediaModule = class SocialMediaModule {
};
exports.SocialMediaModule = SocialMediaModule;
exports.SocialMediaModule = SocialMediaModule = __decorate([
    (0, common_1.Module)({
        imports: [
            notifications_module_1.NotificationsModule,
            mongoose_1.MongooseModule.forFeature([
                { name: social_media_post_schema_1.SocialMediaPost.name, schema: social_media_post_schema_1.SocialMediaPostSchema },
                { name: social_sync_state_schema_1.SocialSyncState.name, schema: social_sync_state_schema_1.SocialSyncStateSchema },
                { name: social_media_config_schema_1.SocialMediaConfig.name, schema: social_media_config_schema_1.SocialMediaConfigSchema },
                { name: social_media_sync_log_schema_1.SocialMediaSyncLog.name, schema: social_media_sync_log_schema_1.SocialMediaSyncLogSchema },
                { name: social_media_live_session_schema_1.SocialMediaLiveSession.name, schema: social_media_live_session_schema_1.SocialMediaLiveSessionSchema },
                { name: social_media_notification_event_schema_1.SocialMediaNotificationEvent.name, schema: social_media_notification_event_schema_1.SocialMediaNotificationEventSchema },
                { name: tenant_schema_1.Tenant.name, schema: tenant_schema_1.TenantSchema },
            ]),
        ],
        controllers: [
            social_media_controller_1.SocialMediaController,
            social_media_admin_controller_1.TenantSocialMediaController,
            social_media_admin_controller_1.SuperAdminSocialMediaController,
            meta_webhooks_controller_1.MetaWebhooksController,
        ],
        providers: [social_media_service_1.SocialMediaService],
        exports: [social_media_service_1.SocialMediaService],
    })
], SocialMediaModule);
//# sourceMappingURL=social-media.module.js.map