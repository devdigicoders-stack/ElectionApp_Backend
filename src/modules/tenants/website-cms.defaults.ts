export interface WebsiteHighlight {
  label: string;
  value: string;
}

export interface WebsiteImpactStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface WebsiteAchievement {
  id: string;
  year: string;
  title: string;
  description: string;
  imageUrl: string;
  category?: string;
}

export interface WebsiteScheme {
  id: string;
  title: string;
  category: string;
  status: 'Ongoing' | 'Upcoming' | 'Completed';
  imageUrl: string;
  summary: string;
  eligibility: string[];
  documents: string[];
  process: string[];
  benefitsAndFees: string;
  officialUrl: string;
}

export interface WebsiteConfigData {
  identity: {
    portalName: string;
    portalEnglishName: string;
    leaderName: string;
    designation: string;
    party: string;
    constituency: string;
    subtitle: string;
    tagline: string;
    footerText: string;
  };
  layout: {
    navLabels: {
      home: string;
      about: string;
      gallery: string;
      schemes: string;
      social: string;
      connect: string;
    };
    headerCtaLabel: string;
    mobileCtaLabel: string;
    supportBarBadge: string;
    supportBarTitle: string;
    supportBarSubtitle: string;
    supportBarCtaLabel: string;
    exploreHeading: string;
    schemesHeading: string;
    officeContactHeading: string;
    privacyLinkLabel: string;
    supportLinkLabel: string;
    whatsappFloatingEnabled: boolean;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    impactStats: WebsiteImpactStat[];
    aboutKicker: string;
    aboutTitle: string;
    aboutHighlight1Title: string;
    aboutHighlight1Desc: string;
    aboutHighlight2Title: string;
    aboutHighlight2Desc: string;
    aboutCtaLabel: string;
    achievementsKicker: string;
    achievementsTitle: string;
    achievementsSubtitle: string;
    achievementsAllLabel: string;
    achievements: WebsiteAchievement[];
    newsKicker: string;
    newsTitle: string;
    newsSubtitle: string;
    eventsKicker: string;
    eventsTitle: string;
    eventsSubtitle: string;
    timelineKicker: string;
    timelineTitle: string;
    timelineSubtitle: string;
    galleryKicker: string;
    galleryTitle: string;
    gallerySubtitle: string;
    galleryCtaLabel: string;
    socialKicker: string;
    socialTitle: string;
    socialSubtitle: string;
    socialCtaLabel: string;
    schemesKicker: string;
    schemesTitle: string;
    schemesSubtitle: string;
    schemesCtaLabel: string;
    schemesHelpBadge: string;
    schemesHelpTitle: string;
    schemesHelpDesc: string;
    schemesHelpCta: string;
    schemes: WebsiteScheme[];
  };
  aboutPage: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    bioBadge: string;
    bioHeading: string;
    visionBadge: string;
    visionTitle: string;
    visionText: string;
    previewParagraphs: string[];
    fullParagraphs: string[];
    milestonesHeading: string;
    schemesBtnLabel: string;
    connectBtnLabel: string;
    highlights: WebsiteHighlight[];
  };
  galleryPage: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    allCategoryLabel: string;
    allTypeLabel: string;
    photosTypeLabel: string;
    videosTypeLabel: string;
    emptyMessage: string;
  };
  schemesPage: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    allCategoryLabel: string;
  };
  socialPage: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    channelsPrompt: string;
    fbFollowLabel: string;
    igFollowLabel: string;
  };
  connectPage: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    formBadge: string;
    formHeading: string;
    submitLabel: string;
    officeBadge: string;
    officeHeading: string;
    socialHeading: string;
    successMessage: string;
  };
  privacyPage: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    sections: Array<{ title: string; body: string }>;
  };
  contact: {
    officeAddress: string;
    phone: string;
    whatsapp: string;
    email: string;
    mapUrl: string;
  };
  socialLinks: {
    facebook: string;
    twitter: string;
    youtube: string;
    instagram: string;
    whatsapp: string;
    website: string;
  };
}

export function buildWebsiteConfigForTenant(params: {
  tenant?: Record<string, any> | null;
  branding?: Record<string, any> | null;
  about?: Record<string, any> | null;
}): WebsiteConfigData {
  const tenant = params.tenant || {};
  const branding = params.branding || {};
  const about = params.about || {};
  const existing = (tenant.websiteConfig || {}) as Record<string, any>;

  const portalName =
    branding.platformName ||
    branding.title ||
    tenant.title ||
    tenant.name ||
    '';
  const leaderName =
    about.fullName ||
    branding.leaderName ||
    tenant.name ||
    '';
  const designation = about.designation || '';
  const party = about.party || '';
  const constituency = about.constituency || '';
  const tagline = branding.tagline || '';
  const subtitle =
    [designation, party, constituency].filter(Boolean).join(' • ') ||
    portalName;

  const base: WebsiteConfigData = {
    identity: {
      portalName,
      portalEnglishName: portalName,
      leaderName,
      designation,
      party,
      constituency,
      subtitle,
      tagline,
      footerText:
        branding.footerText ||
        (portalName || leaderName
          ? `© ${new Date().getFullYear()} ${[portalName, leaderName].filter(Boolean).join(' — ')}. All rights reserved.`
          : ''),
    },
    layout: {
      navLabels: {
        home: 'Home',
        about: 'About',
        gallery: 'Gallery',
        schemes: 'Schemes',
        social: 'Social',
        connect: 'Connect',
      },
      headerCtaLabel: 'Connect',
      mobileCtaLabel: 'Send Message / Feedback',
      supportBarBadge: portalName ? `${portalName} Desk` : 'Citizen Desk',
      supportBarTitle: 'Have a suggestion or grievance? Connect directly',
      supportBarSubtitle:
        'Reach out directly for public grievance support, updates, and citizen services.',
      supportBarCtaLabel: 'Connect Now',
      exploreHeading: 'Explore',
      schemesHeading: 'Schemes & Initiatives',
      officeContactHeading: 'Office Contact',
      privacyLinkLabel: 'Privacy Policy',
      supportLinkLabel: 'Citizen Support',
      whatsappFloatingEnabled: true,
    },
    home: {
      heroKicker: [portalName, constituency].filter(Boolean).join(' • '),
      heroTitle: branding.heroTitle || portalName || leaderName || '',
      heroHighlight: branding.heroHighlight || (branding.heroTitle ? '' : leaderName),
      heroDescription: branding.heroDescription || about.message || tagline || '',
      heroPrimaryCta: 'Explore Schemes',
      heroSecondaryCta: 'Connect',
      impactStats: Array.isArray(branding.impactStats) ? branding.impactStats : [],
      aboutKicker: 'About Leader',
      aboutTitle: leaderName || portalName || 'About',
      aboutHighlight1Title: '',
      aboutHighlight1Desc: '',
      aboutHighlight2Title: '',
      aboutHighlight2Desc: '',
      aboutCtaLabel: 'Read Full Profile',
      achievementsKicker: 'Key Achievements',
      achievementsTitle: 'Development Works & Achievements',
      achievementsSubtitle: '',
      achievementsAllLabel: 'All',
      achievements: [],
      newsKicker: 'Latest Updates',
      newsTitle: 'News & Announcements',
      newsSubtitle: '',
      eventsKicker: 'Upcoming Events',
      eventsTitle: 'Programs & Public Events',
      eventsSubtitle: '',
      timelineKicker: 'Journey Through Time',
      timelineTitle: 'Milestones & Public Journey',
      timelineSubtitle: '',
      galleryKicker: 'Media Gallery',
      galleryTitle: 'Media Gallery',
      gallerySubtitle: '',
      galleryCtaLabel: 'View Full Gallery',
      socialKicker: 'Live Social Feed',
      socialTitle: 'Latest Social Media Updates',
      socialSubtitle: '',
      socialCtaLabel: 'Full Social Wall',
      schemesKicker: 'Citizen Welfare',
      schemesTitle: 'Government Schemes & Initiatives',
      schemesSubtitle: '',
      schemesCtaLabel: 'View All Schemes',
      schemesHelpBadge: 'Citizen Help Desk',
      schemesHelpTitle: 'Need help applying or submitting a request?',
      schemesHelpDesc: '',
      schemesHelpCta: 'Contact Office',
      schemes: Array.isArray(branding.schemes) ? branding.schemes : [],
    },
    aboutPage: {
      bannerKicker: 'About',
      bannerTitle: leaderName || portalName,
      bannerSubtitle: subtitle,
      bioBadge: 'Biography',
      bioHeading: 'Biography & Public Service',
      visionBadge: 'Vision & Mission',
      visionTitle: portalName ? `${portalName} — Vision` : 'Vision & Mission',
      visionText: about.message || '',
      previewParagraphs: about.bio
        ? String(about.bio).split(/\n{2,}/).filter(Boolean).slice(0, 2)
        : [],
      fullParagraphs: about.bio
        ? String(about.bio).split(/\n{2,}/).filter(Boolean)
        : [],
      milestonesHeading: 'Milestones',
      schemesBtnLabel: 'Schemes',
      connectBtnLabel: 'Connect',
      highlights: [],
    },
    galleryPage: {
      bannerKicker: 'Media Collection',
      bannerTitle: 'Media Gallery',
      bannerSubtitle: '',
      allCategoryLabel: 'All',
      allTypeLabel: 'All',
      photosTypeLabel: 'Photos',
      videosTypeLabel: 'Videos',
      emptyMessage: 'No media items have been published yet.',
    },
    schemesPage: {
      bannerKicker: 'Citizen Welfare',
      bannerTitle: 'Schemes & Initiatives',
      bannerSubtitle: '',
      allCategoryLabel: 'All',
    },
    socialPage: {
      bannerKicker: 'Digital Presence',
      bannerTitle: 'Latest Social Media Updates',
      bannerSubtitle: '',
      channelsPrompt: 'Official Social Channels:',
      fbFollowLabel: 'Facebook',
      igFollowLabel: 'Instagram',
    },
    connectPage: {
      bannerKicker: 'Citizen Support',
      bannerTitle: 'Connect With Us',
      bannerSubtitle: '',
      formBadge: 'Direct Message',
      formHeading: 'Send a Message or Suggestion',
      submitLabel: 'Submit Message',
      officeBadge: 'Office Info',
      officeHeading: 'Office Contact',
      socialHeading: 'Social Channels',
      successMessage: 'Your message has been submitted successfully.',
    },
    privacyPage: {
      bannerKicker: 'Legal & Compliance',
      bannerTitle: 'Privacy Policy',
      bannerSubtitle: '',
      sections: [],
    },
    contact: {
      officeAddress: about.contactInfo?.officeAddress || about.contactInfo?.address || '',
      phone: about.contactInfo?.phone || tenant.mobileNumber || '',
      whatsapp: branding.socialLinks?.whatsapp || about.socialLinks?.whatsapp || '',
      email: about.contactInfo?.email || tenant.email || '',
      mapUrl: '',
    },
    socialLinks: {
      facebook: branding.socialLinks?.facebook || about.socialLinks?.facebook || '',
      twitter: branding.socialLinks?.twitter || about.socialLinks?.twitter || '',
      youtube: branding.socialLinks?.youtube || about.socialLinks?.youtube || '',
      instagram: branding.socialLinks?.instagram || about.socialLinks?.instagram || '',
      whatsapp: branding.socialLinks?.whatsapp || about.socialLinks?.whatsapp || '',
      website: branding.socialLinks?.website || about.socialLinks?.website || '',
    },
  };

  return mergeWebsiteConfig(base, existing);
}

export function mergeWebsiteConfig(
  base: Record<string, any>,
  incoming?: Record<string, any> | null,
): WebsiteConfigData {
  const next = incoming && typeof incoming === 'object' ? incoming : {};
  const pickObj = (k: string) => {
    const src = base[k] || {};
    const over = next[k] && typeof next[k] === 'object' ? next[k] : {};
    const merged: Record<string, any> = { ...src };
    for (const [field, val] of Object.entries(over)) {
      if (val !== undefined && val !== null) {
        if (typeof val === 'string' && val.trim() === '' && src[field]) {
          // Allow explicit empty string only if overriding optional fields cleanly; preserve empty arrays
          merged[field] = val;
        } else {
          merged[field] = val;
        }
      }
    }
    return merged;
  };

  const mergedLayout = pickObj('layout');
  mergedLayout.navLabels = {
    ...(base.layout?.navLabels || {}),
    ...(next.layout?.navLabels || {}),
  };

  return {
    identity: pickObj('identity') as any,
    layout: mergedLayout as any,
    home: pickObj('home') as any,
    aboutPage: pickObj('aboutPage') as any,
    galleryPage: pickObj('galleryPage') as any,
    schemesPage: pickObj('schemesPage') as any,
    socialPage: pickObj('socialPage') as any,
    connectPage: pickObj('connectPage') as any,
    privacyPage: pickObj('privacyPage') as any,
    contact: pickObj('contact') as any,
    socialLinks: pickObj('socialLinks') as any,
  };
}
