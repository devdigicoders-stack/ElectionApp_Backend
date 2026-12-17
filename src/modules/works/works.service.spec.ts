import { describe, expect, it, vi } from 'vitest';
import { Types } from 'mongoose';
import { WorksService } from './works.service';

vi.mock('../notifications/notifications.service', () => ({ NotificationsService: class {} }));
vi.mock('../complaints/complaint.schema', () => ({ Complaint: class {} }));
vi.mock('./work.schema', () => ({ Work: class {} }));

const tenant = { _id: new Types.ObjectId() } as any;
const complaintId = new Types.ObjectId().toString();

function setup() {
  let record: any;
  const works = {
    create: async (data: any) => record = { ...data, _id: new Types.ObjectId() },
    findOne: async () => record,
    findOneAndUpdate: async (_: unknown, update: any) => Object.assign(record, update.$set),
  };
  const complaints = {
    findOne: (filter: any) => ({ select: () => ({
      lean: async () => filter.tenantId === tenant._id && filter._id === complaintId
        ? { _id: complaintId, createdAt: new Date('2026-12-16T19:00:00Z') } : null,
    }) }),
  };
  return new WorksService(works as any, { sendQuickPush: vi.fn() } as any, complaints as any);
}

describe('Complaint work dates', () => {
  it('uses the original India date, preserves it on edit and allows unlinking', async () => {
    const service = setup();
    const work = await service.create(tenant, { complaintId, complaintDate: '2000-01-01', startDate: '2026-12-17' });
    expect(work.complaintDate).toBe('2026-12-17');
    const id = String(work._id);
    await expect(service.update(tenant, id, { status: 'completed', endDate: '2026-12-17' }))
      .resolves.toMatchObject({ complaintDate: '2026-12-17', endDate: '2026-12-17' });
    await expect(service.update(tenant, id, { complaintId: null }))
      .resolves.toMatchObject({ complaintId: null, complaintDate: null });
  });

  it.each([
    { startDate: '2026-12-16' },
    { startDate: '2026-12-18', endDate: '2026-12-17' },
    { startDate: '2027-02-29' },
    { endDate: '2026-12-20' },
    { status: 'in_progress' },
    { status: 'completed', startDate: '2026-12-18' },
    { complaintId: new Types.ObjectId().toString() },
  ])('rejects invalid or incomplete dates and unknown links %o', async input => {
    await expect(setup().create(tenant, { complaintId, ...input })).rejects.toMatchObject({ status: 400 });
  });
});
