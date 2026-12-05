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

export const DEFAULT_SEED_WEBSITE_CONFIG: WebsiteConfigData = {
  identity: {
    portalName: 'जनसंकल्प',
    portalEnglishName: 'JanSankalp',
    leaderName: 'राघवेंद्र प्रताप सिंह',
    designation: 'जनप्रतिनिधि / जनसेवक',
    party: 'सर्वजन विकास संकल्प',
    constituency: 'आदर्श विधानसभा क्षेत्र',
    subtitle: 'जनप्रतिनिधि • जनसेवा एवं सुशासन मिशन',
    tagline: 'जनता से सीधा संवाद, पारदर्शी विकास और सशक्त भविष्य।',
    footerText: '© 2026 JanSankalp — राघवेंद्र प्रताप सिंह. All rights reserved.',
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
    headerCtaLabel: 'जन-संवाद',
    mobileCtaLabel: 'जनसमस्या / सुझाव भेजें',
    supportBarBadge: 'Citizen Desk',
    supportBarTitle: 'कोई सुझाव या जनसमस्या है? सीधे कार्यालय से जुड़ें',
    supportBarSubtitle:
      'क्षेत्रीय समस्याओं के त्वरित निवारण और सरकारी योजनाओं की सहायता के लिए हमारी टीम सदैव उपलब्ध है।',
    supportBarCtaLabel: 'संदेश भेजें',
    exploreHeading: 'Explore',
    schemesHeading: 'Citizen Schemes',
    officeContactHeading: 'Office Contact',
    privacyLinkLabel: 'Privacy Policy',
    supportLinkLabel: 'Citizen Support',
    whatsappFloatingEnabled: true,
  },
  home: {
    heroKicker: 'जनसंकल्प • आदर्श विधानसभा क्षेत्र',
    heroTitle: 'सशक्त समाज, पारदर्शी विकास और',
    heroHighlight: 'जनता से सीधा संवाद',
    heroDescription:
      'शिक्षा, स्वच्छ पेयजल, आधुनिक सड़कें, किसान कल्याण और 48 घंटे में जनसमस्या समाधान के संकल्प के साथ प्रत्येक नागरिक के लिए समर्पित डिजिटल जनसेवा मंच।',
    heroPrimaryCta: 'नागरिक योजनाएं देखें',
    heroSecondaryCta: 'सीधा संवाद करें',
    impactStats: [
      { value: 15, suffix: '+', label: 'वर्ष जनसेवा अनुभव' },
      { value: 80000, suffix: '+', label: 'सक्रिय परिवार जुड़े' },
      { value: 76, suffix: '+', label: 'ग्राम पंचायत जनसंपर्क' },
      { value: 25, prefix: '₹', suffix: ' Cr+', label: 'स्वीकृत विकास कार्य' },
    ],
    aboutKicker: 'About Leader',
    aboutTitle: 'जनसेवा, पारदर्शिता और क्षेत्रीय विकास का संकल्प',
    aboutHighlight1Title: '48 घंटे जनसुनवाई निवारण',
    aboutHighlight1Desc: 'नागरिक शिकायतों और सुझावों की त्वरित ऑनलाइन मॉनिटरिंग।',
    aboutHighlight2Title: 'योजना सहायता केंद्र',
    aboutHighlight2Desc: 'आयुष्मान, पेंशन, आधार व छात्रवृत्ति के लिए सीधा मार्गदर्शन।',
    aboutCtaLabel: 'पूरी जीवनी और विज़न पढ़ें',
    achievementsKicker: 'Key Achievements',
    achievementsTitle: 'क्षेत्रीय विकास कार्य एवं प्रमुख उपलब्धियां',
    achievementsSubtitle: 'पेयजल, सड़क निर्माण, युवा खेलकूद और जनकल्याणकारी अभियानों की प्रमाणित प्रगति।',
    achievementsAllLabel: 'सभी उपलब्धियां',
    achievements: [
      {
        id: 'ach-1',
        year: '2026',
        title: '90+ हैंडपंप व 18 सोलर पंप पेयजल परियोजनाएं',
        description:
          'पेयजल समस्या के स्थायी समाधान हेतु क्षेत्र के ग्रामीण व उपनगरीय इलाकों में 90+ हैंडपंप और 18 सोलर पंप स्थापित किए गए।',
        imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        category: 'पेयजल व ऊर्जा',
      },
      {
        id: 'ach-2',
        year: '2025',
        title: 'जनसंवाद अभियान — 13,000+ नए परिवारों का जुड़ाव',
        description:
          'बूथ एवं पंचायत स्तर पर घर-घर संपर्क और डिजिटल जनसंवाद कार्यक्रम के माध्यम से 13,000+ नए परिवारों का सक्रिय जुड़ाव।',
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
        category: 'जनसंपर्क',
      },
      {
        id: 'ach-3',
        year: '2025',
        title: '₹5 करोड़ की मिसिंग लिंक सड़कों की स्वीकृति',
        description:
          'ग्रामीण अंचलों को मुख्य मार्गों, विद्यालयों और स्वास्थ्य केंद्रों से जोड़ने के लिए ₹5 करोड़ से अधिक की लागत की पक्की सड़कें स्वीकृत।',
        imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
        category: 'सड़क निर्माण',
      },
      {
        id: 'ach-4',
        year: '2024',
        title: 'प्राथमिक सदस्यता अभियान — 80,000+ सदस्य',
        description:
          'संगठन को जमीनी स्तर पर सशक्त बनाने हेतु ऐतिहासिक सदस्यता अभियान संचालित कर 80,000+ सक्रिय नागरिकों को जोड़ा गया।',
        imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
        category: 'संगठन',
      },
      {
        id: 'ach-5',
        year: '2024',
        title: 'युवा खेल एवं वॉलीबॉल महाकुंभ',
        description:
          'ग्रामीण खेल प्रतिभाओं को मंच देने हेतु 163 टीमों और 1,304+ युवा खिलाड़ियों की भव्य खेल प्रतियोगिता का सफल आयोजन।',
        imageUrl: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80',
        category: 'शिक्षा एवं युवा',
      },
      {
        id: 'ach-6',
        year: '2023',
        title: 'संकल्प सेवा यात्रा — 76 ग्राम पंचायतें',
        description:
          'सरकारी जनकल्याणकारी योजनाओं का सीधा लाभ पात्र लाभार्थियों तक पहुँचाने के लिए 76 ग्राम पंचायतों में विशेष सहायता शिविर।',
        imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
        category: 'स्वास्थ्य व सेवा',
      },
    ],
    timelineKicker: 'Journey Through Time',
    timelineTitle: 'संघर्ष से जनसेवा तक की प्रेरणादायी यात्रा',
    timelineSubtitle: 'चिकित्सा सेवा, सामाजिक संगठन और डिजिटल जननेतृत्व के महत्वपूर्ण पड़ाव।',
    galleryKicker: 'Media Gallery',
    galleryTitle: 'जनसंपर्क एवं कार्यक्रमों की झलकियां',
    gallerySubtitle: 'क्षेत्रीय भ्रमण, लोकार्पण समारोह और जन-संवाद कार्यक्रमों का फोटो संग्रह।',
    galleryCtaLabel: 'View Full Gallery',
    socialKicker: 'Live Social Feed',
    socialTitle: 'Latest Social Media Updates',
    socialSubtitle:
      'Follow real-time updates, photos, videos, and reels directly synced from our official Facebook Page and Instagram Business account.',
    socialCtaLabel: 'Full Social Wall',
    schemesKicker: 'Citizen Welfare',
    schemesTitle: 'सरकारी योजनाएं एवं नागरिक सेवाएं',
    schemesSubtitle: 'पात्रता, आवश्यक दस्तावेज और ऑनलाइन आवेदन प्रक्रिया की सरल जानकारी।',
    schemesCtaLabel: 'सभी योजनाएं देखें',
    schemesHelpBadge: 'Citizen Help Desk',
    schemesHelpTitle: 'क्या आपको किसी योजना के आवेदन में सहायता चाहिए?',
    schemesHelpDesc:
      'हमारे जनसंपर्क कार्यालय द्वारा आयुष्मान कार्ड, पेंशन, आधार व छात्रवृत्ति फॉर्म में निःशुल्क मार्गदर्शन उपलब्ध है।',
    schemesHelpCta: 'सहायता केंद्र से जुड़ें',
    schemes: [
      {
        id: 'sarkari-naukri-latest-jobs',
        title: 'सरकारी नौकरियों की जानकारी (Latest Jobs)',
        category: 'Education',
        status: 'Ongoing',
        imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
        summary:
          'राज्य एवं केंद्र सरकार की नवीनतम भर्तियों, प्रतियोगी परीक्षाओं, एडमिट कार्ड और रोजगार मेलों की समयबद्ध व प्रमाणिक जानकारी युवाओं के लिए एक स्थान पर उपलब्ध।',
        eligibility: [
          'आवेदक भारत का नागरिक एवं संबंधित पद के अनुसार 10वीं / 12वीं / स्नातक उत्तीर्ण होना चाहिए।',
          'आयु सीमा संबंधित भर्ती बोर्ड (UPSC, SSC, राज्य लोक सेवा आयोग, पुलिस आदि) के नियमानुसार होनी चाहिए।',
          'आरक्षित वर्गों के अभ्यर्थियों को शासन के नियमानुसार आयु व शुल्क में छूट प्राप्त होगी।',
        ],
        documents: [
          'आधार कार्ड एवं पासपोर्ट साइज नवीनतम फोटो',
          'शैक्षणिक योग्यता प्रमाण पत्र एवं अंकतालिकाएं',
          'निवास प्रमाण पत्र एवं जाति प्रमाण पत्र (यदि लागू हो)',
          'सक्रिय मोबाइल नंबर एवं ईमेल आईडी',
        ],
        process: [
          'संबंधित आधिकारिक भर्ती पोर्टल पर वन-टाइम रजिस्ट्रेशन (OTR) पूरा करें।',
          'ऑनलाइन आवेदन फॉर्म में व्यक्तिगत एवं शैक्षणिक विवरण सही भरें।',
          'आवश्यक दस्तावेज एवं हस्ताक्षर अपलोड करके आवेदन शुल्क जमा करें और प्रिंटआउट सुरक्षित रखें।',
        ],
        benefitsAndFees:
          'कार्यालय जनसेवा सहायता केंद्र पर युवाओं को निःशुल्क फॉर्म मार्गदर्शन एवं करियर परामर्श प्रदान किया जाता है।',
        officialUrl: 'https://www.ncs.gov.in/',
      },
      {
        id: 'pension-vibhag',
        title: 'पेंशन विभाग (सामाजिक सुरक्षा पेंशन योजना)',
        category: 'Social Welfare',
        status: 'Ongoing',
        imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
        summary:
          'वृद्धावस्था पेंशन, विधवा पेंशन एवं दिव्यांगजन पेंशन योजनाओं के अंतर्गत पात्र नागरिकों को प्रतिमाह सीधा बैंक खाते में आर्थिक सहायता प्रदान की जाती है।',
        eligibility: [
          'वृद्धावस्था पेंशन: 60 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिक।',
          'निराश्रित महिला पेंशन एवं दिव्यांगजन पेंशन के लिए निर्धारित चिकित्सा/आयु मानदंड पूर्ण हों।',
          'परिवार की वार्षिक आय शासन द्वारा निर्धारित सीमा के अंतर्गत हो।',
        ],
        documents: [
          'आधार कार्ड एवं परिवार पहचान पत्र',
          'बैंक खाता पासबुक (DBT सक्रिय)',
          'आयु प्रमाण पत्र / आय प्रमाण पत्र / दिव्यांगता प्रमाण पत्र (यदि लागू हो)',
          'पासपोर्ट साइज फोटो एवं मोबाइल नंबर',
        ],
        process: [
          'आधिकारिक सामाजिक न्याय एवं अधिकारिता पेंशन पोर्टल अथवा नजदीकी जनसेवा केंद्र पर जाएं।',
          'योजना का चयन कर आधार एवं बैंक विवरण के साथ आवेदन सबमिट करें।',
          'तहसील स्तर से सत्यापन के पश्चात प्रतिमाह पेंशन सीधे खाते में प्राप्त होगी।',
        ],
        benefitsAndFees:
          'आवेदन प्रक्रिया पूर्णतः ऑनलाइन एवं निःशुल्क है; पात्र लाभार्थियों को ₹1,000 से ₹1,500+ प्रतिमाह आर्थिक सहायता सीधे बैंक खाते में मिलती है।',
        officialUrl: 'https://nsap.nic.in/',
      },
      {
        id: 'ayushman-bharat-pm-jay',
        title: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (PM-JAY)',
        category: 'Health',
        status: 'Ongoing',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
        summary:
          'विश्व की सबसे बड़ी स्वास्थ्य बीमा योजना, जिसके अंतर्गत पात्र परिवारों को सूचीबद्ध सरकारी एवं निजी अस्पतालों में प्रतिवर्ष ₹5 लाख तक का कैशलेस उपचार मिलता है।',
        eligibility: [
          'SECC-2011 सूची में सम्मिलित परिवार, अंत्योदय राशन कार्ड धारक एवं पात्र श्रमिक परिवार।',
          '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक (आयुष्मान वय वंदना कार्ड)।',
        ],
        documents: [
          'आधार कार्ड (मोबाइल नंबर से लिंक)',
          'राशन कार्ड / पारिवारिक समग्र आईडी',
          'पंजीकृत मोबाइल नंबर OTP सत्यापन हेतु',
        ],
        process: [
          'beneficiary.nha.gov.in पोर्टल या आयुष्मान ऐप पर अपना मोबाइल नंबर दर्ज कर पात्रता जांचें।',
          'आधार OTP से e-KYC पूर्ण करें और परिवार के सदस्यों का विवरण सत्यापित करें।',
          'सत्यापन होते ही गोल्डन आयुष्मान कार्ड डाउनलोड करें और अस्पताल में कैशलेस इलाज प्राप्त करें।',
        ],
        benefitsAndFees:
          'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का पूर्णतः निःशुल्क एवं कैशलेस उपचार (दवाइयां, जांच व सर्जरी सहित)।',
        officialUrl: 'https://pmjay.gov.in/',
      },
      {
        id: 'aadhaar-card-enrolment',
        title: 'आधार कार्ड आवेदन (Aadhaar Card Enrolment & Update)',
        category: 'Other',
        status: 'Ongoing',
        imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        summary:
          'नया आधार नामांकन, पता सुधार, मोबाइल नंबर अपडेट और बायोमेट्रिक नवीनीकरण की सरल व त्वरित प्रक्रिया की संपूर्ण जानकारी।',
        eligibility: [
          'भारत में निवास करने वाला प्रत्येक नागरिक (नवजात शिशु से लेकर वरिष्ठ नागरिक तक) पात्र है।',
          'बच्चों के 5 वर्ष व 15 वर्ष पूर्ण होने पर अनिवार्य बायोमेट्रिक अपडेट।',
        ],
        documents: [
          'पहचान प्रमाण पत्र (POI): पैन कार्ड, पासपोर्ट, वोटर आईडी या स्कूल पहचान पत्र',
          'पता प्रमाण पत्र (POA): बिजली/पानी बिल, राशन कार्ड, बैंक पासबुक या निवास प्रमाण पत्र',
          'जन्म तिथि प्रमाण (DOB): जन्म प्रमाण पत्र या हाईस्कूल अंकतालिका',
        ],
        process: [
          'UIDAI के आधिकारिक पोर्टल myaadhaar.uidai.gov.in से नजदीकी आधार सेवा केंद्र पर अपॉइंटमेंट बुक करें।',
          'मूल दस्तावेजों के साथ केंद्र पर जाकर बायोमेट्रिक एवं फोटो सत्यापन करवाएं।',
          'प्राप्त पावती संख्या (URN/EID) से ऑनलाइन स्टेटस ट्रैक करें और e-Aadhaar डाउनलोड करें।',
        ],
        benefitsAndFees:
          'नया आधार नामांकन व बच्चों का अनिवार्य बायोमेट्रिक अपडेट पूर्णतः निःशुल्क है; डेमोग्राफिक अपडेट हेतु निर्धारित सरकारी शुल्क ₹50 लागू है।',
        officialUrl: 'https://myaadhaar.uidai.gov.in/',
      },
      {
        id: 'pan-card-application',
        title: 'पैन कार्ड आवेदन (PAN Card Application)',
        category: 'Finance',
        status: 'Ongoing',
        imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
        summary:
          'बैंकिंग, आयकर, छात्रवृत्ति, व्यवसाय पंजीकरण और वित्तीय लेन-देन के लिए नया पैन कार्ड आवेदन व Instant e-PAN सेवा।',
        eligibility: [
          'कोई भी भारतीय नागरिक, छात्र, व्यवसायी, कंपनी या ट्रस्ट आवेदन कर सकते हैं।',
          'Instant e-PAN के लिए आधार कार्ड से मोबाइल नंबर लिंक होना आवश्यक है।',
        ],
        documents: [
          'आधार कार्ड (पहचान, पता एवं जन्मतिथि प्रमाण हेतु)',
          'दो पासपोर्ट साइज रंगीन फोटो (भौतिक आवेदन के लिए)',
          'सक्रिय मोबाइल नंबर एवं ईमेल आईडी',
        ],
        process: [
          'NSDL (Protean), UTIITSL या Income Tax e-Filing पोर्टल पर Form 49A चुनें।',
          'आधार e-KYC / OTP के माध्यम से जानकारी सत्यापित करें।',
          'डिजिटल e-PAN तुरंत ईमेल पर प्राप्त होता है तथा फिजिकल कार्ड डाक द्वारा पते पर पहुंचता है।',
        ],
        benefitsAndFees:
          'आयकर पोर्टल के माध्यम से Instant e-PAN निःशुल्क है; फिजिकल पैन कार्ड के लिए सरकारी आवेदन शुल्क लगभग ₹107 है।',
        officialUrl: 'https://www.incometax.gov.in/iec/foportal/',
      },
    ],
  },
  aboutPage: {
    bannerKicker: 'About Leader',
    bannerTitle: 'राघवेंद्र प्रताप सिंह',
    bannerSubtitle: 'जनप्रतिनिधि • जनसेवा एवं सुशासन मिशन',
    bioBadge: 'Biography',
    bioHeading: 'जीवन परिचय एवं जनसेवा यात्रा',
    visionBadge: 'Vision & Mission',
    visionTitle: 'मिशन 2027 — आत्मनिर्भर एवं समृद्ध विधानसभा',
    visionText:
      'प्रत्येक ग्राम पंचायत और वार्ड में पक्की सड़कें, हर घर शुद्ध नल-जल, युवाओं के लिए आधुनिक डिजिटल लाइब्रेरी व कौशल केंद्र, स्वास्थ्य सेवाओं का सुदृढ़ीकरण और 48 घंटे में पारदर्शी जनसमस्या निवारण प्रणाली स्थापित करना।',
    previewParagraphs: [
      'क्षेत्र के सर्वांगीण विकास, पारदर्शी प्रशासन, गुणवत्तापूर्ण शिक्षा और युवा सशक्तिकरण हेतु 15+ वर्षों की समर्पित जनसेवा यात्रा। समाज के अंतिम पंक्ति में खड़े प्रत्येक परिवार तक सरकारी योजनाओं का सीधा लाभ पहुँचाना हमारा प्रमुख संकल्प है।',
      'आधुनिक सड़कों, सौर पेयजल परियोजनाओं, निःशुल्क चिकित्सा शिविरों और डिजिटल जनसंवाद पोर्टल के माध्यम से हर नागरिक की समस्या का त्वरित एवं सम्मानजनक समाधान सुनिश्चित किया जा रहा है।',
    ],
    fullParagraphs: [
      'परिचय: समाज के जमीनी मुद्दों और आमजन की आवश्यकताओं से जुड़ा एक समर्पित जनसेवक व्यक्तित्व, जिन्होंने अपने सार्वजनिक जीवन की शुरुआत सेवा कार्यों, युवा संगठन और ग्रामीण विकास के संकल्प के साथ की।',
      'संगठन और जनसंपर्क: बूथ स्तर से लेकर विधानसभा स्तर तक कार्यकर्ताओं के साथ मिलकर 80,000+ परिवारों से सीधा संवाद स्थापित किया गया। प्रत्येक ग्राम पंचायत व शहरी वार्ड में नियमित जन-सुनवाई चौपाल के माध्यम से समस्याओं का त्वरित निस्तारण सुनिश्चित किया गया।',
      'बुनियादी विकास एवं कल्याणकारी पहल: विधानसभा क्षेत्र में करोड़ों रुपये की मिसिंग लिंक सड़कों, 90+ हैंडपंप एवं सौर पेयजल इकाइयों, आधुनिक स्मार्ट क्लासरूम और निःशुल्क नेत्र चिकित्सा शिविरों का सफल संचालन किया गया।',
      'युवा, किसान एवं महिला सशक्तिकरण: युवा खेल प्रतियोगिताओं में हजारों खिलाड़ियों को मंच प्रदान करने के साथ-साथ मेधावी छात्रों को लैपटॉप/छात्रवृत्ति और किसानों को सोलर सिंचाई व सरकारी योजनाओं का सीधा लाभ दिलाने के लिए निरंतर कार्य किया जा रहा है।',
    ],
    milestonesHeading: 'प्रमुख पड़ाव (Milestones)',
    schemesBtnLabel: 'Government Schemes',
    connectBtnLabel: 'Connect With Office',
    highlights: [
      { label: 'जनसेवा अनुभव', value: '15+ वर्ष' },
      { label: 'सक्रिय परिवार', value: '80,000+' },
      { label: 'ग्राम पंचायतें', value: '76+' },
      { label: 'विकास बजट', value: '₹25 Cr+' },
    ],
  },
  galleryPage: {
    bannerKicker: 'Media Collection',
    bannerTitle: 'Media Gallery',
    bannerSubtitle: 'जनसंपर्क, विकास कार्यों एवं सामाजिक कार्यक्रमों की झलकियां',
    allCategoryLabel: 'All',
    allTypeLabel: 'All',
    photosTypeLabel: 'Photos',
    videosTypeLabel: 'Videos',
    emptyMessage: 'इस श्रेणी में अभी कोई मीडिया उपलब्ध नहीं है।',
  },
  schemesPage: {
    bannerKicker: 'Citizen Welfare',
    bannerTitle: 'Government Schemes',
    bannerSubtitle: 'केंद्र एवं राज्य सरकार की प्रमुख जनकल्याणकारी योजनाओं की संपूर्ण जानकारी',
    allCategoryLabel: 'All',
  },
  socialPage: {
    bannerKicker: 'Digital Presence',
    bannerTitle: 'Latest Social Media Updates',
    bannerSubtitle: 'Facebook और Instagram से सीधे सिंक किए गए लाइव पोस्ट, फोटो, वीडियो और रील्स',
    channelsPrompt: 'Connect with our official social channels:',
    fbFollowLabel: 'Follow on Facebook',
    igFollowLabel: 'Follow on Instagram',
  },
  connectPage: {
    bannerKicker: 'Citizen Support',
    bannerTitle: 'Connect With Us',
    bannerSubtitle: 'जनसमस्याओं, सुझावों एवं कार्यालय संपर्क के लिए सीधा संवाद मंच',
    formBadge: 'Direct Message',
    formHeading: 'अपना संदेश या सुझाव भेजें',
    submitLabel: 'Submit Message',
    officeBadge: 'Office Info',
    officeHeading: 'जनसंपर्क कार्यालय',
    socialHeading: 'Social Channels',
    successMessage:
      'आपका संदेश सफलतापूर्वक प्राप्त हो गया है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।',
  },
  privacyPage: {
    bannerKicker: 'Legal & Compliance',
    bannerTitle: 'Privacy Policy',
    bannerSubtitle: '',
    sections: [],
  },
  contact: {
    officeAddress: 'जनसंपर्क कार्यालय: विकास भवन, प्रताप नगर गली नं. 03, आदर्श विधानसभा क्षेत्र — 226010',
    phone: '+91 91409 67607',
    whatsapp: '+91 91409 67607',
    email: 'office@jansankalp.in',
    mapUrl: 'https://maps.google.com/?q=Lucknow+Uttar+Pradesh',
  },
  socialLinks: {
    facebook: 'https://facebook.com',
    twitter: 'https://x.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
    whatsapp: 'https://wa.me/919140967607',
    website: '',
  },
};

export function buildWebsiteConfigForTenant(params: {
  tenant?: Record<string, any> | null;
  branding?: Record<string, any> | null;
  about?: Record<string, any> | null;
  isDefaultSeedTenant?: boolean;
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
    (params.isDefaultSeedTenant ? DEFAULT_SEED_WEBSITE_CONFIG.identity.portalName : 'Citizen Connect');
  const leaderName =
    about.fullName ||
    branding.leaderName ||
    tenant.name ||
    (params.isDefaultSeedTenant ? DEFAULT_SEED_WEBSITE_CONFIG.identity.leaderName : portalName);
  const designation =
    about.designation ||
    (params.isDefaultSeedTenant ? DEFAULT_SEED_WEBSITE_CONFIG.identity.designation : 'Public Representative');
  const party =
    about.party ||
    (params.isDefaultSeedTenant ? DEFAULT_SEED_WEBSITE_CONFIG.identity.party : portalName);
  const constituency =
    about.constituency ||
    (params.isDefaultSeedTenant ? DEFAULT_SEED_WEBSITE_CONFIG.identity.constituency : '');
  const tagline =
    branding.tagline ||
    (params.isDefaultSeedTenant
      ? DEFAULT_SEED_WEBSITE_CONFIG.identity.tagline
      : `${leaderName}${constituency ? ` — ${constituency}` : ''}`);
  const subtitle =
    existing?.identity?.subtitle ||
    [designation, party, constituency].filter(Boolean).join(' • ') ||
    portalName;

  const base: WebsiteConfigData = params.isDefaultSeedTenant
    ? JSON.parse(JSON.stringify(DEFAULT_SEED_WEBSITE_CONFIG))
    : {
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
            `© ${new Date().getFullYear()} ${portalName} — ${leaderName}. All rights reserved.`,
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
          headerCtaLabel: 'जन-संवाद',
          mobileCtaLabel: 'जनसमस्या / सुझाव भेजें',
          supportBarBadge: `${portalName} Citizen Desk`,
          supportBarTitle: 'कोई सुझाव या जनसमस्या है? सीधे कार्यालय से जुड़ें',
          supportBarSubtitle:
            'क्षेत्रीय समस्याओं के त्वरित निवारण और सरकारी योजनाओं की सहायता के लिए हमारी टीम सदैव उपलब्ध है।',
          supportBarCtaLabel: 'संदेश भेजें',
          exploreHeading: 'Explore',
          schemesHeading: 'Citizen Schemes',
          officeContactHeading: 'Office Contact',
          privacyLinkLabel: 'Privacy Policy',
          supportLinkLabel: 'Citizen Support',
          whatsappFloatingEnabled: true,
        },
        home: {
          heroKicker: constituency ? `${portalName} • ${constituency}` : portalName,
          heroTitle: branding.heroTitle || `${portalName} —`,
          heroHighlight: branding.heroHighlight || leaderName,
          heroDescription: branding.heroDescription || about.message || tagline,
          heroPrimaryCta: 'नागरिक योजनाएं देखें',
          heroSecondaryCta: 'सीधा संवाद करें',
          impactStats: Array.isArray(branding.impactStats) ? branding.impactStats : [],
          aboutKicker: 'About Leader',
          aboutTitle: `${leaderName} — जनसेवा और विकास का संकल्प`,
          aboutHighlight1Title: 'त्वरित जनसुनवाई निवारण',
          aboutHighlight1Desc: 'नागरिक शिकायतों और सुझावों की पारदर्शी ऑनलाइन मॉनिटरिंग।',
          aboutHighlight2Title: 'योजना सहायता केंद्र',
          aboutHighlight2Desc: 'प्रमुख जनकल्याणकारी योजनाओं के आवेदन एवं मार्गदर्शन हेतु सहायता।',
          aboutCtaLabel: 'पूरी जीवनी और विज़न पढ़ें',
          achievementsKicker: 'Key Achievements',
          achievementsTitle: 'क्षेत्रीय विकास कार्य एवं प्रमुख उपलब्धियां',
          achievementsSubtitle: 'विकास परियोजनाओं और जनसेवा पहलों की झलक।',
          achievementsAllLabel: 'सभी उपलब्धियां',
          achievements: [],
          timelineKicker: 'Journey Through Time',
          timelineTitle: 'जनसेवा यात्रा के प्रमुख पड़ाव',
          timelineSubtitle: 'सार्वजनिक जीवन और क्षेत्रीय विकास के महत्वपूर्ण मील के पत्थर।',
          galleryKicker: 'Media Gallery',
          galleryTitle: 'जनसंपर्क एवं कार्यक्रमों की झलकियां',
          gallerySubtitle: 'कार्यक्रमों, बैठकों और क्षेत्रीय भ्रमण का संग्रह।',
          galleryCtaLabel: 'View Full Gallery',
          socialKicker: 'Live Social Feed',
          socialTitle: 'Latest Social Media Updates',
          socialSubtitle:
            'Facebook Page और Instagram Business से सीधे सिंक होने वाले ताज़ा अपडेट्स।',
          socialCtaLabel: 'Full Social Wall',
          schemesKicker: 'Citizen Welfare',
          schemesTitle: 'सरकारी योजनाएं एवं नागरिक सेवाएं',
          schemesSubtitle: 'पात्रता, दस्तावेज और आवेदन प्रक्रिया की जानकारी।',
          schemesCtaLabel: 'सभी योजनाएं देखें',
          schemesHelpBadge: 'Citizen Help Desk',
          schemesHelpTitle: 'क्या आपको किसी योजना के आवेदन में सहायता चाहिए?',
          schemesHelpDesc: 'जनसंपर्क कार्यालय द्वारा योजनाओं के मार्गदर्शन के लिए संपर्क करें।',
          schemesHelpCta: 'सहायता केंद्र से जुड़ें',
          schemes: Array.isArray(branding.schemes) ? branding.schemes : [],
        },
        aboutPage: {
          bannerKicker: 'About Leader',
          bannerTitle: leaderName,
          bannerSubtitle: subtitle,
          bioBadge: 'Biography',
          bioHeading: 'जीवन परिचय एवं जनसेवा यात्रा',
          visionBadge: 'Vision & Mission',
          visionTitle: `${portalName} — विज़न एवं संकल्प`,
          visionText: about.message || tagline,
          previewParagraphs: about.bio
            ? String(about.bio).split(/\n{2,}/).filter(Boolean).slice(0, 2)
            : [tagline],
          fullParagraphs: about.bio
            ? String(about.bio).split(/\n{2,}/).filter(Boolean)
            : [tagline],
          milestonesHeading: 'प्रमुख पड़ाव (Milestones)',
          schemesBtnLabel: 'Government Schemes',
          connectBtnLabel: 'Connect With Office',
          highlights: [],
        },
        galleryPage: {
          bannerKicker: 'Media Collection',
          bannerTitle: 'Media Gallery',
          bannerSubtitle: 'जनसंपर्क, विकास कार्यों एवं कार्यक्रमों की झलकियां',
          allCategoryLabel: 'All',
          allTypeLabel: 'All',
          photosTypeLabel: 'Photos',
          videosTypeLabel: 'Videos',
          emptyMessage: 'इस श्रेणी में अभी कोई मीडिया उपलब्ध नहीं है।',
        },
        schemesPage: {
          bannerKicker: 'Citizen Welfare',
          bannerTitle: 'Government Schemes',
          bannerSubtitle: 'जनकल्याणकारी योजनाओं एवं नागरिक सेवाओं की जानकारी',
          allCategoryLabel: 'All',
        },
        socialPage: {
          bannerKicker: 'Digital Presence',
          bannerTitle: 'Latest Social Media Updates',
          bannerSubtitle: 'Facebook और Instagram से सीधे सिंक किए गए लाइव पोस्ट और रील्स',
          channelsPrompt: 'Connect with our official social channels:',
          fbFollowLabel: 'Follow on Facebook',
          igFollowLabel: 'Follow on Instagram',
        },
        connectPage: {
          bannerKicker: 'Citizen Support',
          bannerTitle: 'Connect With Us',
          bannerSubtitle: 'जनसमस्याओं, सुझावों एवं कार्यालय संपर्क के लिए सीधा संवाद मंच',
          formBadge: 'Direct Message',
          formHeading: 'अपना संदेश या सुझाव भेजें',
          submitLabel: 'Submit Message',
          officeBadge: 'Office Info',
          officeHeading: 'जनसंपर्क कार्यालय',
          socialHeading: 'Social Channels',
          successMessage:
            'आपका संदेश सफलतापूर्वक प्राप्त हो गया है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।',
        },
        privacyPage: {
          bannerKicker: 'Legal & Compliance',
          bannerTitle: 'Privacy Policy',
          bannerSubtitle: '',
          sections: [],
        },
        contact: {
          officeAddress: about.contactInfo?.officeAddress || about.contactInfo?.address || constituency || '',
          phone: about.contactInfo?.phone || tenant.mobileNumber || '',
          whatsapp: branding.socialLinks?.whatsapp || about.socialLinks?.whatsapp || tenant.mobileNumber || '',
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
  const pickObj = (k: string) => ({
    ...(base[k] || {}),
    ...(next[k] && typeof next[k] === 'object' ? next[k] : {}),
  });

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
