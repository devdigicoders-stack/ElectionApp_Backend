import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class TenantEditorGuard implements CanActivate {
    canActivate(ctx: ExecutionContext): boolean;
}
