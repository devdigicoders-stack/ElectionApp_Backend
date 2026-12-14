import { describe, expect, it, vi } from 'vitest';
import { hashSync } from 'bcryptjs';
import { AuthService } from './auth.service';

const dto = { email: ' Staff@Example.com ', password: 'fixture' };
const staff = { _id: 'user', tenantId: 'tenant', role: 'content_manager',
  passwordHash: hashSync(dto.password, 4), isSuperAdmin: false };

function setup(matches = [staff], status = 'active') {
  const find = vi.fn(() => ({ select: () => ({ limit: () => matches }) }));
  const sign = vi.fn(() => 'token');
  const findById = vi.fn(() => ({ _id: 'tenant', slug: 'city', status }));
  const service = new AuthService({} as any, {} as any, { find } as any,
    { sign } as any, { findById } as any);
  return { service, find, sign };
}

describe('admin login without a tenant URL', () => {
  it('preserves the matched staff role and tenant', async () => {
    const { service, find, sign } = setup();
    const result = await service.adminLoginByEmail(dto);
    expect(find).toHaveBeenCalledWith({ email: 'staff@example.com', isActive: true,
      isSuperAdmin: { $ne: true }, tenantId: { $ne: null } });
    expect(result.admin).toMatchObject({ tenantSlug: 'city', role: staff.role });
    expect(sign).toHaveBeenCalledWith(expect.objectContaining({ tenantId: 'tenant', role: staff.role }));
  });

  it('issues no session for missing, ambiguous or suspended accounts', async () => {
    for (const { service, sign } of [setup([]), setup([staff, staff]), setup([staff], 'suspended')]) {
      await expect(service.adminLoginByEmail(dto)).rejects.toThrow('Invalid credentials');
      expect(sign).not.toHaveBeenCalled();
    }
  });

  it('checks the password before issuing the session', async () => {
    const { service, sign } = setup();
    await expect(service.adminLoginByEmail({ ...dto, password: 'wrong' })).rejects.toThrow('Invalid credentials');
    expect(sign).not.toHaveBeenCalled();
  });
});
