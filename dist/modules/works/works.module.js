"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorksModule = void 0;
const work_pdf_1 = require("./work-pdf");
const user_schema_1 = require("../users/user.schema");
const admin_user_schema_1 = require("../admin-users/admin-user.schema");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const works_service_1 = require("./works.service");
const complaint_schema_1 = require("../complaints/complaint.schema");
const works_controller_1 = require("./works.controller");
const work_schema_1 = require("./work.schema");
const work_pdf_download_schema_1 = require("./work-pdf-download.schema");
const tenant_feature_schema_1 = require("../features/tenant-feature.schema");
let WorksModule = class WorksModule {
};
exports.WorksModule = WorksModule;
exports.WorksModule = WorksModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
                { name: admin_user_schema_1.AdminUser.name, schema: admin_user_schema_1.AdminUserSchema },
                { name: work_pdf_1.WorkPdfRequest.name, schema: work_pdf_1.WorkPdfSchema },
                { name: work_schema_1.Work.name, schema: work_schema_1.WorkSchema },
                { name: work_pdf_download_schema_1.WorkPdfDownload.name, schema: work_pdf_download_schema_1.WorkPdfDownloadSchema },
                { name: complaint_schema_1.Complaint.name, schema: complaint_schema_1.ComplaintSchema },
                { name: tenant_feature_schema_1.TenantFeature.name, schema: tenant_feature_schema_1.TenantFeatureSchema },
            ]),
        ],
        controllers: [work_pdf_1.WorkPdfController, works_controller_1.WorksController],
        providers: [works_service_1.WorksService],
        exports: [works_service_1.WorksService],
    })
], WorksModule);
//# sourceMappingURL=works.module.js.map