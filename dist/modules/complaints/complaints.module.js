"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplaintsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const complaints_service_1 = require("./complaints.service");
const complaints_controller_1 = require("./complaints.controller");
const complaint_schema_1 = require("./complaint.schema");
const complaint_category_schema_1 = require("./complaint-category.schema");
const tenant_feature_schema_1 = require("../features/tenant-feature.schema");
const admin_user_schema_1 = require("../admin-users/admin-user.schema");
const user_schema_1 = require("../users/user.schema");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
const notifications_module_1 = require("../notifications/notifications.module");
const auth_module_1 = require("../auth/auth.module");
const complaints_gateway_1 = require("./complaints.gateway");
let ComplaintsModule = class ComplaintsModule {
};
exports.ComplaintsModule = ComplaintsModule;
exports.ComplaintsModule = ComplaintsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: complaint_schema_1.Complaint.name, schema: complaint_schema_1.ComplaintSchema },
                { name: complaint_category_schema_1.ComplaintCategory.name, schema: complaint_category_schema_1.ComplaintCategorySchema },
                { name: tenant_feature_schema_1.TenantFeature.name, schema: tenant_feature_schema_1.TenantFeatureSchema },
                { name: admin_user_schema_1.AdminUser.name, schema: admin_user_schema_1.AdminUserSchema },
                { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
            ]),
            audit_logs_module_1.AuditLogsModule,
            notifications_module_1.NotificationsModule,
            auth_module_1.AuthModule,
        ],
        controllers: [complaints_controller_1.ComplaintsController],
        providers: [complaints_service_1.ComplaintsService, complaints_gateway_1.ComplaintsGateway],
        exports: [complaints_service_1.ComplaintsService],
    })
], ComplaintsModule);
//# sourceMappingURL=complaints.module.js.map