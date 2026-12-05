import { describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';
import { TenantMiddleware } from './tenant.middleware';

describe('TenantMiddleware (Strict Per-Tenant Isolation)', () => {
  it('throws NotFoundException when an explicit tenant slug does not exist instead of falling back to another tenant', async () => {
    const findOne = vi.fn().mockResolvedValue(null);
    const middleware = new TenantMiddleware({
      findById: vi.fn(),
      findOne,
    } as any);

    const req: any = {
      headers: { 'x-tenant-slug': 'tenant-b-missing' },
      query: {},
      hostname: 'election.digicoders.in',
    };
    const next = vi.fn();

    await expect(middleware.use(req, {} as any, next)).rejects.toThrow(
      NotFoundException,
    );
    expect(findOne).toHaveBeenCalledTimes(1);
    expect(findOne).toHaveBeenCalledWith({ slug: 'tenant-b-missing' });
    expect(next).not.toHaveBeenCalled();
  });

  it('resolves query ?tenant= cleanly to the requested tenant without mixing tenants', async () => {
    const tenantB = { _id: 'tid-b', slug: 'tenant-b', status: 'active' };
    const findOne = vi.fn().mockResolvedValue(tenantB);
    const middleware = new TenantMiddleware({
      findById: vi.fn(),
      findOne,
    } as any);

    const req: any = {
      headers: {},
      query: { tenant: 'Tenant-B' },
      hostname: 'election.digicoders.in',
    };
    const next = vi.fn();

    await middleware.use(req, {} as any, next);
    expect(findOne).toHaveBeenCalledWith({ slug: 'tenant-b' });
    expect(req.tenant).toBe(tenantB);
    expect(next).toHaveBeenCalledTimes(1);
  });
});
