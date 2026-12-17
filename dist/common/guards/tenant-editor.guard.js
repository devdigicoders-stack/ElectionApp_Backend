"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantEditorGuard = void 0;
const common_1 = require("@nestjs/common");
let TenantEditorGuard = class TenantEditorGuard {
    canActivate(ctx) {
        const { user, tenant } = ctx.switchToHttp().getRequest();
        if (!user || !tenant || user.tenantId !== String(tenant._id) || user.isSuperAdmin ||
            user.isImpersonated || !['admin', 'leader', 'owner', 'tenant_admin'].includes(user.role?.toLowerCase())) {
            throw new common_1.ForbiddenException('Tenant administrator required');
        }
        return true;
    }
};
exports.TenantEditorGuard = TenantEditorGuard;
exports.TenantEditorGuard = TenantEditorGuard = __decorate([
    (0, common_1.Injectable)()
], TenantEditorGuard);
//# sourceMappingURL=tenant-editor.guard.js.map