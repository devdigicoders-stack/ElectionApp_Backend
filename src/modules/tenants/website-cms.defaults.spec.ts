import { describe, expect, it } from 'vitest';
import { buildWebsiteConfigForTenant } from './website-cms.defaults';

describe('buildWebsiteConfigForTenant (Zero Dummy Data)', () => {
  it('builds config strictly from tenant, branding, and aboutLeader without dummy data', () => {
    const config = buildWebsiteConfigForTenant({
      tenant: { slug: 'vikash-manch-party', name: 'Vikash Manch Party', title: 'Vikash Manch' },
      branding: {
        platformName: 'Vikash Manch Portal',
        tagline: 'Sabka Saath Vikash',
      },
      about: {
        fullName: 'Ramesh Verma',
        designation: 'MLA',
        party: 'Vikash Manch Party',
        constituency: 'Lucknow North',
      },
    });

    const serialized = JSON.stringify(config);
    expect(serialized).not.toContain('JanSankalp');
    expect(serialized).not.toContain('जनसंकल्प');
    expect(serialized).not.toContain('राघवेंद्र');
    expect(serialized).not.toContain('office@jansankalp.in');
    expect(serialized).not.toContain('images.unsplash.com');

    expect(config.identity.portalName).toBe('Vikash Manch Portal');
    expect(config.identity.leaderName).toBe('Ramesh Verma');
    expect(config.identity.designation).toBe('MLA');
    expect(config.identity.constituency).toBe('Lucknow North');

    expect(config.home.impactStats).toEqual([]);
    expect(config.home.achievements).toEqual([]);
    expect(config.home.schemes).toEqual([]);
    expect(config.home.newsTitle).toBeTruthy();
    expect(config.home.eventsTitle).toBeTruthy();
    expect(config.aboutPage.highlights).toEqual([]);
  });

  it('handles empty tenant/about metadata cleanly without injecting fake counters or contact info', () => {
    const config = buildWebsiteConfigForTenant({
      tenant: { slug: 'blank-tenant', name: 'Blank Tenant' },
      branding: null,
      about: null,
    });

    expect(config.identity.leaderName).toBe('Blank Tenant');
    expect(config.contact.phone).toBe('');
    expect(config.contact.email).toBe('');
    expect(config.contact.officeAddress).toBe('');
    expect(config.home.impactStats).toEqual([]);
    expect(config.home.achievements).toEqual([]);
    expect(config.home.schemes).toEqual([]);
    expect(config.aboutPage.previewParagraphs).toEqual([]);
    expect(config.aboutPage.fullParagraphs).toEqual([]);
  });

  it('preserves tenant-scoped websiteConfig overrides from Superadmin CMS', () => {
    const config = buildWebsiteConfigForTenant({
      tenant: {
        slug: 'custom-tenant',
        name: 'Leader A',
        websiteConfig: {
          identity: { leaderName: 'Custom Website Name' },
          home: { heroTitle: 'Citizen First' },
        },
      },
      branding: { platformName: 'Portal A' },
      about: { fullName: 'Leader A' },
    });

    expect(config.identity.leaderName).toBe('Custom Website Name');
    expect(config.home.heroTitle).toBe('Citizen First');
    expect(config.identity.portalName).toBe('Portal A');
  });
});
