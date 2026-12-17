import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class TenantEditorGuard implements CanActivate {
  canActivate(ctx: ExecutionContext) {
    const { user, tenant } = ctx.switchToHttp().getRequest();
    if (!user || !tenant || user.tenantId !== String(tenant._id) || user.isSuperAdmin ||
        user.isImpersonated || !['admin', 'leader', 'owner', 'tenant_admin'].includes(user.role?.toLowerCase())) {
      throw new ForbiddenException('Tenant administrator required');
    }
    return true;
  }
}
