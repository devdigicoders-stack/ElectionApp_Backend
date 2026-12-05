"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PublicConfigModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const public_config_service_1 = require("./public-config.service");
const public_config_controller_1 = require("./public-config.controller");
const tenant_feature_schema_1 = require("../features/tenant-feature.schema");
const area_schema_1 = require("../areas/area.schema");
const banner_schema_1 = require("../banners/banner.schema");
const gallery_schema_1 = require("../gallery/gallery.schema");
const work_schema_1 = require("../works/work.schema");
const about_leader_schema_1 = require("../about-leader/about-leader.schema");
const news_schema_1 = require("../news/news.schema");
const event_schema_1 = require("../events/event.schema");
const manifesto_schema_1 = require("../manifesto/manifesto.schema");
let PublicConfigModule = class PublicConfigModule {
};
exports.PublicConfigModule = PublicConfigModule;
exports.PublicConfigModule = PublicConfigModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: tenant_feature_schema_1.TenantFeature.name, schema: tenant_feature_schema_1.TenantFeatureSchema },
                { name: area_schema_1.AreaLevel.name, schema: area_schema_1.AreaLevelSchema },
                { name: banner_schema_1.Banner.name, schema: banner_schema_1.BannerSchema },
                { name: gallery_schema_1.GalleryItem.name, schema: gallery_schema_1.GalleryItemSchema },
                { name: work_schema_1.Work.name, schema: work_schema_1.WorkSchema },
                { name: about_leader_schema_1.AboutLeader.name, schema: about_leader_schema_1.AboutLeaderSchema },
                { name: news_schema_1.News.name, schema: news_schema_1.NewsSchema },
                { name: event_schema_1.Event.name, schema: event_schema_1.EventSchema },
                { name: manifesto_schema_1.Manifesto.name, schema: manifesto_schema_1.ManifestoSchema },
            ]),
        ],
        controllers: [public_config_controller_1.PublicConfigController],
        providers: [public_config_service_1.PublicConfigService],
    })
], PublicConfigModule);
//# sourceMappingURL=public-config.module.js.map