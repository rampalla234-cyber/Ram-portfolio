export interface FeaturedChapter {
  id: number;
  period: string;
  company: string;
  role: string;
  headline: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  bars: { label: string; valueText: string; percent: number; hot?: boolean }[];
  challenge: string;
  actions: string[];
  result: string;
}

export interface HorizontalReelItem {
  step: string;
  tag: string;
  title: string;
  metric: string;
  company: string;
  summary: string;
  highlights: string[];
}

export interface CaseStudyItem {
  id: string;
  channels: ("seo" | "aeo-geo" | "aso" | "google-ads" | "meta-ads" | "social")[];
  channelLabels: string[];
  badge: string;
  heroStat: string;
  heroSub: string;
  title: string;
  metric: string;
  summary: string;
  variant: "dark" | "light" | "warm";
  strategy: string[];
  deliverables: string[];
  outcomes: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  highlights: string[];
}

export const RAM_PROFILE = {
  name: "Ram Palla",
  role: "Digital Marketing Executive",
  experienceYears: "5+ years",
  phone: "9724482836",
  phoneHref: "tel:+919724482836",
  whatsappHref: "https://wa.me/919724482836",
  email: "rampalla234@gmail.com",
  address:
    "House No - 18-12-10A, Lakhsmi Talkis Back Side, Pattikonda, Kurnool, Andhra Pradesh - 518380",
  shortLocation: "Pattikonda · Kurnool · Andhra Pradesh - 518380",
  summary:
    "Results-driven Digital Marketing Executive with 5+ years of experience specializing in SEO and ASO, focused on improving organic visibility, keyword rankings, and app discoverability. Experienced in Meta and Google Ads, social media marketing, and conversion optimization, with a strong track record of driving qualified traffic, app installs, and measurable business growth through data-driven strategies.",
  languages: ["English", "Telugu", "Hindi", "Gujarati"],
  education: [
    {
      period: "2017 – 2019",
      level: "POSTGRADUATE",
      degree: "Master of Computer Application (MCA)",
      institution: "Gujarat Technology University",
    },
    {
      period: "2014 – 2017",
      level: "UNDERGRADUATE",
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Veer Narmad South Gujarat University",
    },
  ],
  skills: [
    {
      num: "01",
      name: "SEO, AEO, GEO & LLMO Optimization",
      detail:
        "On-Page · Off-Page · Technical SEO Audits · AI Overview & LLM Citations · XML Sitemaps · Link Building",
    },
    {
      num: "02",
      name: "App Store Optimization (ASO)",
      detail:
        "Keyword Optimization · Metadata & App Listings · Organic Store Downloads · Gaming App Growth",
    },
    {
      num: "03",
      name: "Facebook & Instagram Ads (Meta Ads)",
      detail:
        "Sales (B2B & B2C) · Lead Generation · Brand Awareness · WhatsApp Objectives · Decision-Maker Targeting",
    },
    {
      num: "04",
      name: "Paid Ads Marketing",
      detail:
        "Google Search Ads · Google App Campaigns (Installs, In-App Purchases, Target ROAS) · CPI & CPA Tuning",
    },
    {
      num: "05",
      name: "Social Media Marketing & Analytics",
      detail:
        "Content Planning · Audience Engagement · Multi-Platform Tracking · Retention & In-App Event Analytics",
    },
  ],
};

export const FEATURED_CHAPTERS: FeaturedChapter[] = [
  {
    id: 0,
    period: "2025 – Present",
    company: "ProjectTree Infotech",
    role: "SEO, AEO/GEO & Paid Growth",
    headline: "20-day Google blog rankings, 3-month page wins & AI-search ready structure",
    subtitle:
      "On-Page, Off-Page, Technical SEO & AEO/GEO/LLMO formatting paired with Search Ads, ASO, and Meta funnels.",
    stats: [
      { value: "20 days", label: "Blog ranking on Google" },
      { value: "3 mos", label: "Website pages ranked" },
      { value: "AEO+GEO", label: "AI Overview & LLM ready" },
    ],
    bars: [
      { label: "Commercial Website Page Ranking", valueText: "Ranked within 3 months", percent: 76 },
      { label: "SEO + AEO/GEO Blog Velocity", valueText: "Ranked within 20 days", percent: 96, hot: true },
    ],
    challenge:
      "Needed rapid organic Google rankings and AI-search visibility for blogs and core website pages alongside Google Search Ads, ASO app installs, and Meta B2B/B2C funnels.",
    actions: [
      "Executed keyword research, competitor analysis, and On-Page, Off-Page & Technical SEO structured for both Google SERPs and AEO/GEO/LLMO citations.",
      "Wrote and optimized SEO-friendly blogs ranking on Google within 20 days and core website pages within 3 months.",
      "Managed ASO + Google App Install campaigns and Meta Facebook & Instagram ads (Sales, Lead Gen, Brand Awareness & WhatsApp).",
    ],
    result:
      "Ranked SEO blogs on Google within 20 days, commercial pages within 3 months, and scaled multi-channel ROI.",
  },
  {
    id: 1,
    period: "2020 – 2023",
    company: "Prelax Infotech",
    role: "SEO & ASO Executive",
    headline: "Multi-site SEO authority +150% app installs while cutting CPI 40% to 50%",
    subtitle:
      "Comprehensive On-Page, Off-Page & Technical SEO across websites plus gaming ASO & Google App Campaigns.",
    stats: [
      { value: "+150%", label: "App installs growth" },
      { value: "-50%", label: "CPI reduction (40–50%)" },
      { value: "+35%", label: "ROAS improvement" },
    ],
    bars: [
      { label: "Cost Per Install (Baseline → Optimized)", valueText: "40–50% lower CPI", percent: 48 },
      { label: "Install Volume & Target ROAS Scale", valueText: "+150% Installs · +35% ROAS", percent: 94, hot: true },
    ],
    challenge:
      "Multiple websites needed stronger organic search authority and backlinks, while gaming app acquisition campaigns faced high Cost Per Install (CPI) and strict Target ROAS thresholds.",
    actions: [
      "Executed On-Page, Off-Page, and Technical SEO across multiple websites with white-hat backlink building.",
      "Optimized ASO keywords and app listings for gaming apps to grow organic store downloads.",
      "Refined Google App Campaigns (App Installs & Target ROAS) across audience targeting, bidding, and creatives.",
    ],
    result:
      "Increased app installs by 150%+, cut CPI by 40% to 50%, and lifted ROAS by 35%+.",
  },
  {
    id: 2,
    period: "2024 – 2025",
    company: "Earmarrk",
    role: "ASO Executive",
    headline: "+120% gaming app installs & +30% ROAS via ASO + In-App Event optimization",
    subtitle:
      "Organic app store keyword ranking paired with Google App Campaigns for In-App Purchases & retention.",
    stats: [
      { value: "+120%", label: "App installs growth" },
      { value: "+30%", label: "ROAS improvement" },
      { value: "IAP", label: "In-app event optimization" },
    ],
    bars: [
      { label: "ROAS Efficiency Lift", valueText: "+30% ROAS gain", percent: 68 },
      { label: "Data-Driven Install Acceleration", valueText: "+120% App Installs", percent: 88, hot: true },
    ],
    challenge:
      "Gaming titles needed higher organic store keyword rankings alongside profitable paid user acquisition focused on In-App Purchases and retention rather than low-intent installs.",
    actions: [
      "Enhanced organic app store visibility through keyword ranking and store listing optimization.",
      "Executed Google App Campaigns for App Installs, In-App Purchases, and ROAS optimization.",
      "Tracked CPI, CPA, ROAS, retention, and in-app events to scale top-performing creatives.",
    ],
    result:
      "Delivered 120%+ increase in app installs and 30%+ ROAS improvement while maintaining acquisition goals.",
  },
];

export const HORIZONTAL_REEL: HorizontalReelItem[] = [
  {
    step: "01",
    tag: "SEO · AEO · GEO · LLMO",
    title: "20-Day Google & AI Search Visibility",
    metric: "20 Days",
    company: "ProjectTree Infotech · 2025 – Present",
    summary:
      "Structured keyword research, semantic direct-answer formatting (AEO/GEO/LLMO), clean URL & meta architecture, and SEO blogs ranking on Google within 20 days and pages in 3 months.",
    highlights: ["20-Day Blog Rank", "AEO / GEO / LLMO", "3-Month Page Wins"],
  },
  {
    step: "02",
    tag: "ASO + GOOGLE APP CAMPAIGNS",
    title: "150%+ Installs & Half the CPI",
    metric: "-50% CPI",
    company: "Prelax Infotech · 2020 – 2023",
    summary:
      "Combined gaming app store listing optimization with continuous bidding, audience targeting, and creative testing on Google App Campaigns for high-value users.",
    highlights: ["+150% App Installs", "40–50% Lower CPI", "+35% Target ROAS"],
  },
  {
    step: "03",
    tag: "GAMING ASO & IAP ROAS",
    title: "120%+ Gaming User Scale",
    metric: "+30% ROAS",
    company: "Earmarrk · 2024 – 2025",
    summary:
      "Executed organic ASO and Google App Campaigns focused on App Installs, In-App Purchases, retention, and CPA/CPI efficiency across gaming titles.",
    highlights: ["+120% Installs", "In-App Purchases", "Retention Analytics"],
  },
  {
    step: "04",
    tag: "META ADS & B2B LEAD GEN",
    title: "Decision-Maker & Sales Funnels",
    metric: "B2B + B2C",
    company: "ProjectTree & Pursuit Industries",
    summary:
      "Planned and optimized Facebook & Instagram campaigns across Sales (B2B & B2C), Lead Generation, Brand Awareness, and direct WhatsApp enquiry objectives.",
    highlights: ["WhatsApp Ads", "B2B Decision Makers", "Creative Optimization"],
  },
  {
    step: "05",
    tag: "FOUNDATION & WHITE-HAT AUTHORITY",
    title: "Crawl Health & Site Speed",
    metric: "2019 Base",
    company: "ForeFront Infotech · 2019 – 2020",
    summary:
      "Built the technical SEO bedrock—resolving crawl errors, optimizing XML sitemaps, speeding up page loads, refining internal linking, and earning white-hat backlinks.",
    highlights: ["XML Sitemaps", "Crawl Error Fixes", "White-Hat Links"],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "projecttree-seo",
    channels: ["seo", "aeo-geo", "google-ads"],
    channelLabels: ["SEO", "AEO / GEO / LLMO", "Google Ads"],
    badge: "SEARCH, AI OVERVIEW & BLOG VELOCITY",
    heroStat: "20-Day Rank",
    heroSub: "Blogs in 20 days · Pages in 3 months",
    title: "ProjectTree Infotech — SEO, AEO & GEO",
    metric: "Blogs ranked in 20 days; pages in 3 mo",
    summary:
      "On-Page, Off-Page & Technical SEO structured for classic Google rankings and AI Overview / LLM citations, paired with Google Search Ads.",
    variant: "dark",
    strategy: [
      "Conducted keyword research, competitor gap analysis, and semantic content optimization across service pages and blogs.",
      "Structured 40–60 word direct answers (AEO), entity-focused hub-and-spoke internal linking (GEO), and clean crawlable markup (LLMO) so blogs ranked on Google within 20 days.",
      "Paired technical SEO fixes with Google Search Ads to capture immediate high-intent commercial demand while pages ranked within 3 months.",
    ],
    deliverables: [
      "On-Page, Off-Page & Technical SEO + AEO/GEO/LLMO formatting",
      "SEO-friendly blog writing & rapid-indexing workflow",
      "Google Search Ads + ASO & Google App Install support",
      "Analytics-backed ROI & keyword ranking reporting",
    ],
    outcomes: [
      { label: "Blog Ranking", value: "≤ 20 Days" },
      { label: "Page Ranking", value: "≤ 3 Months" },
      { label: "AI Readiness", value: "AEO + GEO" },
    ],
  },
  {
    id: "prelax-aso",
    channels: ["aso", "seo", "google-ads"],
    channelLabels: ["ASO", "SEO", "Google App Ads"],
    badge: "MULTI-SITE SEO & GAMING ASO",
    heroStat: "+150% Installs",
    heroSub: "-40% to -50% CPI · +35% ROAS",
    title: "Prelax Infotech — SEO & Gaming ASO",
    metric: "150%+ install lift & 40–50% lower CPI",
    summary:
      "Executed multi-website On-Page/Off-Page/Technical SEO alongside gaming ASO and Target ROAS Google App Campaigns.",
    variant: "light",
    strategy: [
      "Executed comprehensive On-Page, Off-Page, Technical SEO, and backlink building across multiple websites.",
      "Managed ASO initiatives for gaming apps—optimizing store keywords and app listings for higher organic downloads.",
      "Planned and optimized Google App Campaigns (App Installs & Target ROAS) via audience, bidding, and creative refinements.",
    ],
    deliverables: [
      "Multi-website SEO & backlink authority building",
      "Gaming ASO keyword & listing optimization",
      "Google App Campaigns (App Installs & Target ROAS)",
      "Creative performance & bidding optimization",
    ],
    outcomes: [
      { label: "App Installs", value: "+150%" },
      { label: "CPI Reduction", value: "40%–50%" },
      { label: "ROAS Lift", value: "+35%" },
    ],
  },
  {
    id: "earmarrk-aso",
    channels: ["aso", "google-ads"],
    channelLabels: ["ASO", "Google App Ads"],
    badge: "GAMING ASO & IN-APP PURCHASES",
    heroStat: "+120% Installs",
    heroSub: "+30% ROAS · IAP & Retention",
    title: "Earmarrk — Paid & Organic Acquisition",
    metric: "120%+ app installs & 30%+ ROAS lift",
    summary:
      "Managed organic ASO and Google App Campaigns for gaming apps optimized around In-App Purchases and retention.",
    variant: "light",
    strategy: [
      "Enhanced organic app store visibility via ASO to improve keyword rankings and organic download velocity.",
      "Executed Google App Campaigns spanning App Installs, In-App Purchases (IAP), and ROAS optimization.",
      "Monitored CPI, CPA, ROAS, retention, and in-app events to reallocate budget toward top-converting segments.",
    ],
    deliverables: [
      "App Store keyword & metadata optimization",
      "Google App Campaigns for Installs & IAP",
      "Creative testing & audience segmentation",
      "CPI / CPA / Retention / In-app event reporting",
    ],
    outcomes: [
      { label: "App Installs", value: "+120%" },
      { label: "ROAS Improvement", value: "+30%" },
      { label: "Core Focus", value: "IAP & Retention" },
    ],
  },
  {
    id: "projecttree-meta",
    channels: ["meta-ads", "social"],
    channelLabels: ["Meta Ads", "Social Media"],
    badge: "META ADS · B2B, B2C & WHATSAPP",
    heroStat: "4 Objectives",
    heroSub: "Sales · Leads · Awareness · WhatsApp",
    title: "Meta Ads & Multi-Platform Social",
    metric: "Full-funnel Facebook & Instagram growth",
    summary:
      "Managed Facebook & Instagram ad campaigns and organic social calendars built for direct enquiries and ROI.",
    variant: "warm",
    strategy: [
      "Structured Meta Ads across four core objectives: Sales (B2B & B2C), Lead Generation, Brand Awareness, and WhatsApp.",
      "Managed end-to-end social media marketing including content planning, audience engagement, and cross-platform tracking.",
      "Connected ASO and Google App Install campaigns with paid social learnings to maximize overall conversion rate.",
    ],
    deliverables: [
      "Meta Sales (B2B & B2C) & Lead Gen campaigns",
      "WhatsApp objective & Brand Awareness funnels",
      "Social media content planning & engagement",
      "Multi-platform performance & ROI tracking",
    ],
    outcomes: [
      { label: "Platforms", value: "FB + IG" },
      { label: "Segments", value: "B2B & B2C" },
      { label: "Direct Funnel", value: "WhatsApp" },
    ],
  },
  {
    id: "pursuit-b2b",
    channels: ["seo", "aeo-geo", "meta-ads"],
    channelLabels: ["SEO", "AEO / GEO", "Meta Ads"],
    badge: "B2B TECHNICAL SEO & LEAD GEN",
    heroStat: "B2B Leads",
    heroSub: "Site Health Audits · Meta Lead Gen",
    title: "Pursuit Industries — SEO & B2B Meta",
    metric: "Technical SEO health & qualified B2B leads",
    summary:
      "Conducted technical SEO audits, UX & entity structure improvements, quality link building, and B2B Meta Lead Generation.",
    variant: "light",
    strategy: [
      "Conducted technical SEO audits and implemented site health, UX, and crawl-clarity recommendations for search & AI visibility.",
      "Executed On-Page & Off-Page SEO, keyword research, content optimization, and quality link building.",
      "Planned and optimized Meta B2B Lead Generation & Brand Awareness campaigns targeting decision-makers.",
    ],
    deliverables: [
      "Technical SEO & UX health audits",
      "On-Page & Off-Page link-building",
      "B2B Meta Lead Generation campaigns",
      "Creative & budget ROI optimization",
    ],
    outcomes: [
      { label: "Audience", value: "Decision-Makers" },
      { label: "Site Health", value: "Audited" },
      { label: "Alignment", value: "SEO + Paid" },
    ],
  },
  {
    id: "forefront-technical",
    channels: ["seo", "aeo-geo"],
    channelLabels: ["SEO", "AEO / GEO / LLMO"],
    badge: "TECHNICAL SEO & CRAWLABILITY CORE",
    heroStat: "Core SEO",
    heroSub: "Speed · XML Sitemaps · Crawl Fixes",
    title: "ForeFront Infotech — Technical Foundation",
    metric: "Crawl error resolution & indexing health",
    summary:
      "Built the clean crawlability, XML sitemap, URL structure, site speed, and white-hat backlink foundation required for Google & LLM indexing.",
    variant: "dark",
    strategy: [
      "Implemented On-Page fundamentals: keyword optimization, meta tags, URL structure, and internal linking.",
      "Executed white-hat Off-Page SEO through quality backlinks and directory submissions.",
      "Fixed crawl errors, improved site speed, and optimized XML sitemaps for reliable search indexing.",
    ],
    deliverables: [
      "Meta tags, URL structure & internal linking",
      "Crawl error resolution & XML sitemaps",
      "Site speed & indexing optimization",
      "White-hat backlink building & reporting",
    ],
    outcomes: [
      { label: "Discipline", value: "Technical SEO" },
      { label: "Backlinks", value: "White-Hat" },
      { label: "Tenure", value: "2019–2020" },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "projecttree",
    period: "2025 – Present",
    company: "ProjectTree Infotech",
    role: "Digital Marketing Executive",
    highlights: [
      "Executed comprehensive On-Page, Off-Page, Technical SEO and Paid Search Ads strategies to grow rankings and organic traffic.",
      "Wrote and optimized SEO-friendly blogs ranking on Google within 20 days; ranked core website pages within 3 months.",
      "Managed ASO and Google App Install campaigns (keywords, metadata, app listings) to boost app visibility, installs, and conversion rates.",
      "Managed Meta Facebook & Instagram campaigns for Sales (B2B & B2C), Lead Generation, Brand Awareness & WhatsApp objectives, alongside social media marketing and ROI analytics.",
    ],
  },
  {
    id: "pursuit",
    period: "2025 – 2025",
    company: "Pursuit Industries Private Limited",
    role: "Digital Marketing Executive",
    highlights: [
      "Developed and executed On-Page & Off-Page SEO strategies, keyword research, content optimization, and quality link building.",
      "Conducted technical SEO audits and implemented site health & user experience recommendations.",
      "Managed Meta Brand Awareness and B2B Lead Generation campaigns targeting decision-makers.",
      "Collaborated with content and design teams to optimize targeting, creatives, and budgets for higher ROI.",
    ],
  },
  {
    id: "earmarrk",
    period: "2024 – 2025",
    company: "Earmarrk",
    role: "ASO Executive",
    highlights: [
      "Managed organic ASO and paid marketing strategies for gaming apps to drive long-term user acquisition.",
      "Executed Google App Campaigns for App Installs, In-App Purchases, and ROAS optimization.",
      "Increased app installs by 120%+ through data-driven optimization, audience targeting, and creative testing.",
      "Optimized ROAS campaigns for a 30%+ improvement while tracking CPI, CPA, ROAS, retention, and in-app events.",
    ],
  },
  {
    id: "prelax",
    period: "2020 – 2023",
    company: "Prelax Infotech",
    role: "SEO & ASO Executive",
    highlights: [
      "Executed On-Page, Off-Page, and Technical SEO across multiple websites, growing domain authority and organic visibility.",
      "Managed ASO initiatives for gaming apps (keywords & app listings) alongside Google App Campaigns (App Installs & Target ROAS).",
      "Increased app installs by 150%+ while reducing Cost Per Install (CPI) by 40% to 50%.",
      "Improved ROAS by 35%+ by refining audience targeting, bidding strategies, and creative performance.",
    ],
  },
  {
    id: "forefront",
    period: "2019 – 2020",
    company: "ForeFront Infotech",
    role: "SEO Analyst",
    highlights: [
      "Performed On-Page SEO including keyword optimization, meta tags, URL structure, internal linking, and content optimization.",
      "Executed white-hat Off-Page link building, quality backlinks, and directory submissions.",
      "Assisted in Technical SEO by resolving crawl errors, improving site speed, optimizing XML sitemaps, and enhancing indexing.",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "How fast can SEO blogs and website pages rank on Google?",
    a: "At ProjectTree Infotech, strategically researched and optimized SEO blogs ranked on Google within 20 days, and core website pages ranked within 3 months alongside technical SEO fixes and internal linking.",
  },
  {
    q: "How did you achieve +150% app installs while cutting CPI by 40%–50%?",
    a: "By pairing organic App Store Optimization (keyword & metadata tuning for higher store conversion) with continuous Google App Campaign optimization—testing creatives, refining audiences, and calibrating Target ROAS bidding against in-app events.",
  },
  {
    q: "Do you manage both B2B lead generation and B2C sales on Meta Ads?",
    a: "Yes. Across ProjectTree Infotech and Pursuit Industries, I’ve managed Facebook & Instagram campaigns for B2B decision-maker lead generation, B2C sales, brand awareness, and direct WhatsApp enquiry funnels.",
  },
  {
    q: "How does your MCA & BCA background help in digital marketing?",
    a: "Having a Master and Bachelor of Computer Application makes technical SEO natural—resolving crawl errors, optimizing XML sitemaps, diagnosing site speed issues, and analyzing in-app/event attribution cleanly.",
  },
];

export interface ServiceItem {
  num: string;
  id: string;
  badge?: string;
  title: string;
  shortDesc: string;
  paragraphs: string[];
  tools: string[];
  deliverables: string[];
  bestFor: string;
  relatedCaseId: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    num: "01",
    id: "seo",
    badge: "START HERE",
    title: "SEO, AEO, GEO & LLMO (Search & AI Overview Optimization)",
    shortDesc:
      "Full-stack SEO engineered for classic Google rankings (20-day blogs, 3-month pages) plus AEO, GEO & LLMO structure for AI citations.",
    paragraphs: [
      "Search visibility breaks down when technical site health, keyword mapping, and content execution are disconnected. With an MCA & BCA foundation and 5+ years in SEO, I handle everything from XML sitemaps and crawl error fixes to competitor analysis and high-intent blog publishing.",
      "Across ProjectTree Infotech, Pursuit Industries, Prelax Infotech, and ForeFront Infotech, this process consistently improved domain authority, indexing speed, and page-one rankings.",
    ],
    tools: [
      "Google Search Console",
      "Google Analytics",
      "Technical Crawl Audits",
      "XML Sitemaps",
      "Keyword Gap Tools",
      "White-Hat Link Building",
    ],
    deliverables: [
      "Technical SEO audit covering crawl errors, site speed, XML sitemaps, and indexation",
      "Keyword research, competitor analysis, and non-cannibalizing URL architecture",
      "On-Page optimization (meta tags, internal linking, headings, UX alignment)",
      "SEO-friendly blog writing & optimization targeting rapid 20-day Google traction",
      "Quality Off-Page backlink building and monthly ranking/ROI analytics reporting",
    ],
    bestFor:
      "B2B, B2C, and SaaS websites that want compounding organic search traffic instead of relying 100% on paid clicks.",
    relatedCaseId: "projecttree-seo",
  },
  {
    num: "02",
    id: "aso",
    title: "App Store Optimization (ASO) for Gaming & Consumer Apps",
    shortDesc:
      "Keyword ranking, metadata optimization, and conversion-focused store listings that drive higher organic downloads and lower paid CPI.",
    paragraphs: [
      "Paid user acquisition gets expensive fast when your Play Store or App Store listing fails to convert clicks. At Earmarrk and Prelax Infotech, I paired deep keyword optimization with store listing experiments to boost organic discoverability and lift store conversion rates.",
      "Strong ASO creates a flywheel: higher organic rankings bring free installs while directly pulling down paid Cost Per Install across Google App Campaigns.",
    ],
    tools: [
      "Google Play Console",
      "Keyword & Metadata Tuning",
      "Competitor Store Audits",
      "Listing Copy & Visuals",
      "Retention & Event Tracking",
    ],
    deliverables: [
      "Store keyword research and title/short-description metadata optimization",
      "App listing conversion audit across icons, screenshots, and review sentiment",
      "Organic keyword ranking tracking and iterative store updates",
      "Alignment between ASO themes and paid creative hooks for higher CR",
    ],
    bestFor:
      "Gaming and mobile app studios looking to grow organic downloads and lower overall user acquisition costs.",
    relatedCaseId: "prelax-aso",
  },
  {
    num: "03",
    id: "google-ads",
    title: "Google App Campaigns & Search Ads (tCPI, IAP & Target ROAS)",
    shortDesc:
      "Data-driven Google App Campaigns and Search Ads that scaled app installs by 150%+, cut CPI by 40%–50%, and lifted ROAS by 35%+.",
    paragraphs: [
      "Running Google App Campaigns profitably means moving past vanity installs. I structure campaigns around real business signals—App Installs, In-App Purchases (IAP), retention, CPA, and Target ROAS.",
      "By continuously testing creatives, refining audience signals, and adjusting bids, I delivered 150%+ install growth at Prelax Infotech (with 40%–50% lower CPI) and 120%+ installs with +30% ROAS at Earmarrk.",
    ],
    tools: [
      "Google Ads",
      "Google App Campaigns",
      "Target ROAS & tCPA",
      "In-App Event Tracking",
      "Google Search Ads",
    ],
    deliverables: [
      "Campaign architecture for App Installs, In-App Purchases, and Target ROAS",
      "High-intent Google Search Ads for commercial website leads",
      "Continuous creative testing, asset rotation, and audience refinement",
      "Weekly CPI, CPA, ROAS, retention, and in-app event performance reporting",
    ],
    bestFor:
      "App teams and service businesses ready to scale profitable installs or high-intent search conversions.",
    relatedCaseId: "earmarrk-aso",
  },
  {
    num: "04",
    id: "meta-ads",
    title: "Meta Ads (Facebook & Instagram — Sales, Leads & WhatsApp)",
    shortDesc:
      "Full-funnel Facebook & Instagram campaigns built for B2B decision-maker leads, B2C sales, brand awareness, and direct WhatsApp enquiries.",
    paragraphs: [
      "At ProjectTree Infotech and Pursuit Industries, I managed Meta Ads across all four primary business objectives: Sales (B2B & B2C), Lead Generation, Brand Awareness, and WhatsApp click-to-chat funnels.",
      "Working closely with content and design teams, every campaign is continuously tuned across creatives, audience targeting, and budget allocation to maximize qualified pipeline ROI.",
    ],
    tools: [
      "Meta Ads Manager",
      "Facebook & Instagram",
      "Click-to-WhatsApp Funnels",
      "B2B Decision-Maker Targeting",
      "Creative & Budget Split-Testing",
    ],
    deliverables: [
      "Meta ad account & objective setup (Sales, Lead Gen, Awareness, WhatsApp)",
      "B2B decision-maker and B2C buyer audience segmentation",
      "Creative testing collaboration with design & copy teams",
      "Ongoing CPL, ROAS, and conversion-rate optimization",
    ],
    bestFor:
      "Businesses needing qualified B2B leads, B2C ecommerce/service sales, or instant WhatsApp enquiries.",
    relatedCaseId: "projecttree-meta",
  },
  {
    num: "05",
    id: "social-analytics",
    title: "Social Media Marketing & ROI Analytics",
    shortDesc:
      "Consistent content planning, audience engagement, and cross-channel analytics tying organic and paid work directly to business growth.",
    paragraphs: [
      "Marketing only compounds when organic social, SEO, ASO, and paid campaigns speak the same language. I handle multi-platform content planning, engagement tracking, and full-funnel analytics monitoring so every rupee spent is accountable.",
    ],
    tools: [
      "Multi-Platform Social Calendars",
      "Analytics & Attribution",
      "CPI / CPA / ROAS Dashboards",
      "Retention & Funnel Audits",
    ],
    deliverables: [
      "Monthly social media content planning & multi-platform publishing cadence",
      "Audience engagement and brand visibility tracking",
      "Unified SEO + Paid Ads + App Store ROI reporting",
      "Data-driven optimization roadmaps for continuous scaling",
    ],
    bestFor:
      "Growing brands that want one accountable owner connecting content, search, and paid ROI.",
    relatedCaseId: "pursuit-b2b",
  },
];

export const MICRO_SERVICES = [
  {
    title: "Technical SEO Site Audit",
    desc: "Crawl errors, XML sitemaps, URL structure, site speed & indexing check with a prioritized fix list.",
    whatsappMsg: "Hi Ram, I'd like to ask about a Technical SEO Site Audit.",
  },
  {
    title: "20-Day SEO Blog Sprint",
    desc: "Keyword research, competitor gap analysis, and SEO-optimized blog writing built to rank fast.",
    whatsappMsg: "Hi Ram, I'd like to ask about an SEO Blog Content Sprint.",
  },
  {
    title: "ASO Store Listing Refresh",
    desc: "App title, keyword metadata, and conversion copy audit to boost organic installs & lower CPI.",
    whatsappMsg: "Hi Ram, I'd like to ask about an ASO Store Listing Refresh.",
  },
  {
    title: "Google App Campaign ROAS Review",
    desc: "Diagnostic review of your tCPI, tCPA, Target ROAS settings, in-app events, and creative fatigue.",
    whatsappMsg: "Hi Ram, I'd like to ask about a Google App Campaign ROAS Review.",
  },
  {
    title: "Meta B2B / WhatsApp Funnel Setup",
    desc: "Structured Facebook & Instagram lead gen or Click-to-WhatsApp campaign setup for decision-makers.",
    whatsappMsg: "Hi Ram, I'd like to ask about a Meta B2B or WhatsApp Ads setup.",
  },
  {
    title: "Full-Time / Dedicated Growth Role",
    desc: "Available to join ambitious marketing teams needing an experienced SEO, ASO & Paid Ads specialist.",
    whatsappMsg: "Hi Ram, I'd like to discuss a Digital Marketing role or project.",
  },
];

export const WHO_I_HELP = [
  "Gaming & Mobile App Studios scaling installs while protecting CPI and Target ROAS",
  "B2B & Industrial Companies targeting decision-makers via SEO and Meta Lead Gen",
  "Tech & Service Brands needing rapid blog visibility (20-day ranking velocity) and 3-month page wins",
  "D2C & Local Businesses driving direct WhatsApp enquiries, store visits, and online sales",
  "Growth Teams seeking a hands-on specialist who bridges MCA/BCA technical depth with paid ROI",
];

export const WHY_WORK_ITEMS = [
  {
    num: "01",
    title: "5+ Years Across 5 Teams",
    desc: "Hands-on experience since 2019 across ProjectTree Infotech, Pursuit Industries, Earmarrk, Prelax Infotech, and ForeFront Infotech.",
  },
  {
    num: "02",
    title: "Organic + Paid Together",
    desc: "Rare combination of Technical SEO, App Store Optimization, Google App/Search Ads, and Meta Ads under one roof.",
  },
  {
    num: "03",
    title: "Technical MCA & BCA Edge",
    desc: "Computer Applications background makes crawl diagnostics, XML sitemaps, speed tuning, and event attribution effortless.",
  },
  {
    num: "04",
    title: "Multilingual & Metric-First",
    desc: "Fluent in English, Telugu, Hindi, and Gujarati — and measured strictly on CPI, CPA, ROAS, rankings, and qualified leads.",
  },
];

export interface ResourceItem {
  id: string;
  type: string;
  title: string;
  desc: string;
  checklist: string[];
}

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: "tech-seo-checklist",
    type: "CHECKLIST · FREE",
    title: "Technical SEO & 20-Day Blog Ranking Checklist",
    desc: "The exact pre-publish and crawl hygiene checks I run before launching new blogs or commercial pages.",
    checklist: [
      "Verify clean URL slug, single H1, and logical H2/H3 heading hierarchy",
      "Place a concise 40–60 word direct answer right below core H2 headings",
      "Confirm page is included in XML sitemap with zero noindex/canonical conflicts",
      "Add 3+ descriptive internal links from existing authority or hub pages",
      "Check mobile LCP/CLS speed and resolve any 4xx/redirect chains",
    ],
  },
  {
    id: "aso-launch-checklist",
    type: "PLAYBOOK · FREE",
    title: "Gaming App ASO + Google App Campaign Alignment Guide",
    desc: "How to align store metadata, first two screenshots, and Google App Campaign assets to pull CPI down.",
    checklist: [
      "Match primary video ad gameplay hook with Screenshot #1 and #2",
      "Mine 4-star & 5-star store reviews for authentic Google App text lines",
      "Seed ACi (tCPI) before graduating to deep-event tCPA and Target ROAS",
      "Set initial tROAS 10%–20% below historical actuals during learning",
      "Rotate fresh creative videos/playables every 3–4 weeks to prevent fatigue",
    ],
  },
  {
    id: "meta-ctwa-checklist",
    type: "FUNNEL TEMPLATE · FREE",
    title: "Meta B2B & Click-to-WhatsApp Qualification Checklist",
    desc: "Stop low-intent inbox spam and optimize Facebook & Instagram WhatsApp ads around qualified leads.",
    checklist: [
      "Qualify the buyer profile explicitly inside ad primary text & headline",
      "Configure a one-tap pre-filled WhatsApp message stating user intent",
      "Ask 2–3 instant qualifying questions (company size, need, timeline)",
      "Sync qualified chats into CRM and pass conversion signals via CAPI",
      "Optimize ad sets for Qualified Leads rather than raw Chats Started",
    ],
  },
  {
    id: "ga-seo-metrics",
    type: "ANALYTICS · FREE",
    title: "Weekly SEO, ASO & Paid ROI Reporting Framework",
    desc: "The core KPIs I track weekly across organic search, app stores, Google Ads, and Meta campaigns.",
    checklist: [
      "SEO: Indexed pages, keyword movement (Top 3 / Top 10), organic clicks & CTR",
      "ASO: Organic store impressions, listing Conversion Rate (CR), keyword ranks",
      "Google App Ads: Blended CPI, D1/D7 retention, IAP CPA, and Target ROAS",
      "Meta Ads: Cost per Qualified Lead, WhatsApp reply rate, B2B/B2C ROAS",
    ],
  },
];

