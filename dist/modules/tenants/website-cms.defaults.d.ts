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
export interface WebsiteTimelineItem {
    id?: string;
    year: string;
    periodLabel: string;
    title: string;
    description: string;
    imageUrl?: string;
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
        sections: Array<{
            title: string;
            body: string;
        }>;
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
export declare const DEFAULT_SEED_WEBSITE_CONFIG: WebsiteConfigData;
export declare function buildWebsiteConfigForTenant(params: {
    tenant?: Record<string, any> | null;
    branding?: Record<string, any> | null;
    about?: Record<string, any> | null;
    isDefaultSeedTenant?: boolean;
}): WebsiteConfigData;
export declare function mergeWebsiteConfig(base: Record<string, any>, incoming?: Record<string, any> | null): WebsiteConfigData;
