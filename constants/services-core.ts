import videos from "@/config/media/videos";
import type { ServiceData } from "./services";

/**
 * Shared proprietary method label used across all service pages (Design & Build #3).
 */
const METHOD_NAME = "The TDP Growth System";

const DEFAULT_VALUE_PROP_AVATARS = [
  "/avatars/avatar-1.jpg",
  "/avatars/avatar-2.jpg",
  "/avatars/avatar-3.jpg",
  "/avatars/avatar-4.jpg",
];

export const SOCIAL_MEDIA_MARKETING_DATA: ServiceData = {
  slug: "social-media-marketing",
  name: "Social Media Marketing",
  metaTitle: "Social Media Marketing Services & Daily Presence Engine | The Digital Pillar",
  metaDescription:
    "Social media marketing services with transparent monthly pricing, in-house Reels production, and a 5-step management engine built to boost social ROI and qualified leads.",
  hero: {
    tag: "SOCIAL MEDIA MARKETING SERVICES",
    titleLine1: "Social media marketing",
    titleLine2: "that boosts ROI & brand growth.",
    headlineHighlight: "boosts ROI",
    subtitle:
      "Transparent monthly packages, in-house Reels production, and a daily presence engine that turns feed activity into qualified leads and revenue.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Social media marketing and content engine showcase",
    primaryCtaLabel: "Send Me a Proposal",
    secondaryCtaLabel: "See our work",
    layout: "phone-right",
    media: [
      {
        id: "social-hero-fnb",
        type: "video",
        badge: "CAFE & F&B",
        src: videos.benneBaeFoodstudio?.videoUrl || "",
        poster: videos.benneBaeFoodstudio?.thumbnailUrl || "/images/services/social-media.jpg",
        alt: "Benne Bae Foodstudio viral narrative video",
      },
      {
        id: "social-hero-rest-ugc",
        type: "video",
        badge: "RESTAURANT UGC",
        src: videos.restUgc01?.videoUrl || videos.reelNo3?.videoUrl || "",
        poster: videos.restUgc01?.thumbnailUrl || videos.reelNo3?.thumbnailUrl || "",
        alt: "Restaurant creator UGC story reel",
      },
      {
        id: "social-hero-cafe",
        type: "video",
        badge: "LAUNCH ENGINE",
        src: videos.itSStreetCafeOpening?.videoUrl || "",
        poster: videos.itSStreetCafeOpening?.thumbnailUrl || "/images/services/creator-content.jpg",
        alt: "High-street cafe launch event video",
      },
      {
        id: "social-hero-health",
        type: "video",
        badge: "HEALTHCARE UGC",
        src: videos.healthUgc01?.videoUrl || "",
        poster: videos.healthUgc01?.thumbnailUrl || "/images/services/social-media.jpg",
        alt: "Healthcare social media UGC reel",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "120+", label: "brands scaled across social" },
      { value: "10M+", label: "organic views delivered" },
      { value: "+120%", label: "average reach lift in 90 days" },
      { value: "93%", label: "client retention rate" },
    ],
    postureNote:
      "Packages starting at ₹35,000/month • Free 30-day social feed audit & custom proposal before you commit.",
  },
  marquee: {
    text: "SOCIAL MEDIA MARKETING",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "A full social engine, not random posts",
    cards: [
      {
        title: "Data-driven strategy",
        description:
          "Content pillars, viral hooks, and a 30-day calendar mapped to what your audience actually stops for.",
      },
      {
        title: "In-house production",
        description:
          "Reels, carousels, photography, and motion graphics shot and edited in your brand look.",
      },
      {
        title: "Publishing & community",
        description:
          "We publish on schedule and actively manage comments and DMs so momentum never drops.",
      },
      {
        title: "ROI & attribution reporting",
        description:
          "Clear monthly reporting tied to reach, saves, inbound DMs, and qualified leads—not vanity likes.",
      },
    ],
  },
  pricing: {
    eyebrow: "TRANSPARENT PRICING",
    headline: "Transparent Pricing for Social Media Management",
    subtitle:
      "Clear monthly retainers with defined post counts, Reels production, and dedicated account management—no surprise add-ons.",
    tiers: [
      {
        name: "Growth Engine",
        badge: "Starter",
        price: "₹35,000",
        billingCycle: "/month",
        cadenceHighlight: "12 Posts + 4 Reels / month • 2 Platforms",
        description:
          "Ideal for growing local businesses and founder-led brands building a consistent daily presence.",
        features: [
          "2 social platforms (e.g., Instagram + Facebook or LinkedIn)",
          "12 custom posts/carousels + 4 edited Reels per month",
          "Monthly content strategy & 30-day approval calendar",
          "Scheduled publishing & caption copywriting",
          "Monthly performance & reach report",
        ],
        ctaLabel: "Send Me a Proposal",
      },
      {
        name: "Scale Engine",
        badge: "Most Popular",
        price: "₹65,000",
        billingCycle: "/month",
        cadenceHighlight: "20 Posts + 8–10 Reels / month • 3 Platforms",
        description:
          "Built for ambitious brands ready to dominate their category with in-house shoots and active community growth.",
        highlighted: true,
        features: [
          "3 social platforms (Instagram, Facebook, LinkedIn / YouTube Shorts)",
          "20 custom posts + 8–10 high-retention Reels per month",
          "Dedicated on-site / studio shoot day every month",
          "Active comment & DM community management",
          "Paid boost & retargeting setup for top organic winners",
          "Bi-weekly strategy syncs & conversion attribution report",
        ],
        ctaLabel: "Send Me a Proposal",
      },
      {
        name: "Market Leader",
        badge: "Enterprise",
        price: "₹1,10,000",
        billingCycle: "/month",
        cadenceHighlight: "30+ Posts + 15 Reels / month • Omnichannel",
        description:
          "Full-service outsourced social department with high-volume video production, creator collabs, and paid social.",
        features: [
          "All major platforms (Instagram, Facebook, LinkedIn, YouTube, X)",
          "30+ posts + 15 Reels/Shorts per month + daily Stories",
          "2 dedicated shoot days + UGC / creator coordination",
          "Priority daily community & DM lead-qualification handling",
          "Full-funnel Meta & LinkedIn paid social management",
          "Dedicated creative director & weekly ROI dashboard",
        ],
        ctaLabel: "Send Me a Proposal",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "The daily presence engine.",
    body: "Most brands post in bursts and then go quiet. We run a daily engine so your brand never disappears from the feed. One monthly plan, a steady stream of content, and a team that keeps it live while you run the business.",
    oldWay: {
      label: "MOST AGENCIES",
      text: "A fixed number of posts, handed over, then silence until the next batch.",
      points: [
        "Generic templates that look like every competitor",
        "Zero active comment or DM community handling",
        "Vanity reach reports with no link to enquiries",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A living calendar, daily publishing, and community replies, reviewed on real numbers every month.",
      points: [
        "Hooks and reels tailored to your brand voice and market",
        "In-house shoot + edit pipeline under one roof",
        "Monthly review tied to saves, shares, and inbound DMs",
      ],
    },
  },
  valueProposition: {
    headline: "The daily presence engine.",
    card1: {
      title: "Monthly strategy & production",
      description: "Reels, carousels, and stories mapped to what your audience stops for.",
    },
    card2: {
      title: "Posting & community",
      description: "Scheduled publishing, comments, and DM management.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "+120%",
      metricLabel: "Reach Lift",
      title: "Growth Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  comparison: {
    eyebrow: "WHY PARTNER WITH US",
    headline: "The Digital Pillar vs. In-House vs. Typical Agency",
    subtitle:
      "See how a dedicated full-stack social team compares to hiring one generalist in-house or settling for a template-driven agency.",
    usLabel: "The Digital Pillar",
    inHouseLabel: "In-House Hire",
    typicalAgencyLabel: "Typical Agency",
    ctaLabel: "Send Me a Proposal",
    rows: [
      {
        feature: "Team & Skillset",
        us: "Strategist, videographer, editor, designer & community manager under one roof",
        inHouse: "1–2 generalists stretched thin across shooting, editing & posting",
        typicalAgency: "Junior account manager juggling 15+ clients with outsourced edits",
      },
      {
        feature: "Pricing & Tool Costs",
        us: "Transparent monthly retainer starting at ₹35,000 with production & tools included",
        inHouse: "Full-time salaries + camera gear + editing & scheduling software",
        typicalAgency: "Opaque retainers with surprise shoot fees and third-party tool markups",
      },
      {
        feature: "Content Quality & Format",
        us: "Platform-native Reels, custom shoots & brand-specific creative hooks",
        inHouse: "Inconsistent output when urgent business tasks pull focus",
        typicalAgency: "Recycled Canva templates and stock-heavy posts",
      },
      {
        feature: "Community & DM Handling",
        us: "Active comment replies & DM lead-triage included in Scale & Enterprise",
        inHouse: "Often delayed or missed outside office hours",
        typicalAgency: "Post-and-ghost; comments and DMs left unanswered",
      },
      {
        feature: "ROI & Attribution",
        us: "Monthly reporting tied to reach, saves, inbound DMs & qualified leads",
        inHouse: "Manual spreadsheets with limited attribution visibility",
        typicalAgency: "Vanity impression PDFs with zero link to revenue",
      },
    ],
  },
  resultsBento: {
    eyebrow: "PUBLISHED CLIENT RESULTS",
    headline: "Results we can show you",
    subtitle:
      "Each figure comes from an active Digital Pillar social engagement. Bars show the reported before-and-after shift, not a forecast.",
    ctaLabel: "All social work",
    ctaHref: "#featured-work",
    featured: {
      client: "RMH Foods Group",
      direction: "higher",
      tags: ["5+ DINING BRANDS", "INSTAGRAM & REELS"],
      metric: "3X",
      metricLabel: "revenue growth",
      beforePercent: 32,
      afterPercent: 78,
      subStat: "2.8M+ organic views, packed weekend tables across Pune",
      ctaLabel: "See the RMH Foods work",
      ctaHref: "#featured-work",
    },
    items: [
      {
        client: "Healthcare & Wellness",
        direction: "lower",
        tags: ["HEALTHCARE UGC", "INSTAGRAM REELS"],
        metric: "-42%",
        metricLabel: "cost per enquiry",
        beforePercent: 84,
        afterPercent: 48,
        subStat: "3.4X consultation leads from educational UGC",
        ctaLabel: "See healthcare reels",
        ctaHref: "#featured-work",
      },
      {
        client: "Benne Bae Foodstudio",
        direction: "higher",
        tags: ["CAFE CULTURE", "INSTAGRAM"],
        metric: "2.1M+",
        metricLabel: "organic views",
        beforePercent: 28,
        afterPercent: 86,
        multiplier: "2.8x",
        subStat: "Macro culinary storytelling driving daily walk-ins",
        ctaLabel: "See Benne Bae work",
        ctaHref: "#featured-work",
      },
      {
        client: "Manish Pinjani",
        direction: "higher",
        tags: ["FOUNDER AUTHORITY", "INSTAGRAM"],
        metric: "100K+",
        metricLabel: "organic followers",
        beforePercent: 18,
        afterPercent: 92,
        multiplier: "10x",
        subStat: "0 to 100K in 6 months for Times Restaurateur 2026",
        ctaLabel: "See founder case",
        ctaHref: "/services/personal-branding",
      },
      {
        client: "It's Street Cafe",
        direction: "higher",
        tags: ["EVENT LAUNCH", "REELS & STORIES"],
        metric: "850K+",
        metricLabel: "launch reach",
        beforePercent: 24,
        afterPercent: 82,
        multiplier: "3.2x",
        subStat: "Full opening-weekend capacity from launch reels",
        ctaLabel: "See launch reel",
        ctaHref: "#featured-work",
      },
    ],
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four repeatable steps that turn sporadic posting into a daily presence engine.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step process from audit to publish and grow",
    ctaText: "Send Me a Proposal",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Audit",
        description:
          "We read your current feed, your competitors, and what your audience responds to.",
      },
      {
        number: "02",
        title: "Plan",
        description: "Pillars, hooks, and a 30 day calendar you approve.",
      },
      {
        number: "03",
        title: "Produce",
        description: "We shoot and design the month in your look.",
      },
      {
        number: "04",
        title: "Publish and grow",
        description:
          "We post, engage, and report, then adjust next month on the numbers.",
      },
    ],
  },
  clientProof: {
    eyebrow: "SOCIAL MEDIA SUCCESS STORIES",
    client: "RMH Foods Group (Chulbul Kebabs, Chulbul Dhaba & Lehza Veg Divine)",
    metric: "3X Revenue",
    metricLabel: "Scaled across 5+ dining destinations in Pune",
    summary:
      "Built a daily culinary storytelling and community engine across 5+ dining brands, turning social discovery into packed tables and 3X revenue.",
    sectorsLine: "F&B & Hospitality, Cafes, Real Estate, Fashion, Founder Brands",
    industryTabs: [
      {
        industry: "F&B & Hospitality",
        client: "RMH Foods Group",
        metric: "3X Revenue",
        summary: "Scaled 5+ dining destinations with daily viral food reels and local offers.",
      },
      {
        industry: "Cafe Culture",
        client: "Benne Bae Foodstudio",
        metric: "2.1M Views",
        summary: "Gastronomy storytelling that turned local curiosity into daily walk-ins.",
      },
      {
        industry: "Founder Authority",
        client: "Manish Pinjani",
        metric: "0 to 100K",
        summary: "Organic Instagram growth in 6 months for Times Restaurateur of the Year 2026.",
      },
    ],
  },
  featuredWork: {
    layout: "phone-scroll",
    tag: "SOCIAL REELS",
    headline: "Work that compounds on the feed",
    subtitle: "Reels and social engines built for hospitality, food, and consumer brands.",
    items: [
      {
        id: "sm-dining",
        title: "Viral Restaurant Dining Experience",
        client: "RMH Foods Group",
        category: "Viral Reels",
        metric: "2.8M Views",
        metricLabel: "Instagram Reach",
        imageSrc: videos.reelNo3?.thumbnailUrl || "/stichora-stone.jpg",
        imageAlt: "Viral restaurant dining ambiance and cocktails reel",
        videoSrc: videos.reelNo3?.videoUrl,
        poster: videos.reelNo3?.thumbnailUrl,
        href: "/services/restaurant",
        description:
          "Captured evening dining energy and kitchen artistry to drive 2.8M organic views and full weekend tables.",
        deliverables: ["30-Day Calendar", "Sound Design", "Viral Food Hooks"],
      },
      {
        id: "sm-foodstudio",
        title: "Artisanal Food Studio Storytelling",
        client: "Benne Bae Foodstudio",
        category: "Hospitality Motion",
        metric: "2.1M Views",
        metricLabel: "Organic Views",
        imageSrc: videos.benneBaeFoodstudio?.thumbnailUrl || "/stichora.jpg",
        imageAlt: "Benne Bae artisanal food studio culinary story",
        videoSrc: videos.benneBaeFoodstudio?.videoUrl,
        poster: videos.benneBaeFoodstudio?.thumbnailUrl,
        href: "/services/food-beverage",
        description:
          "Macro culinary storytelling that elevated cafe positioning and drove consistent daily footfall.",
        deliverables: ["Culinary Macro", "Color Grading", "Community Growth"],
      },
      {
        id: "sm-cafe-launch",
        title: "High-Street Cafe Launch Engine",
        client: "It's Street Cafe",
        category: "Event Launch",
        metric: "850K Reach",
        metricLabel: "Launch Impressions",
        imageSrc: videos.itSStreetCafeOpening?.thumbnailUrl || "/stichora-dark.jpg",
        imageAlt: "High-street cafe opening aftermovie reel",
        videoSrc: videos.itSStreetCafeOpening?.videoUrl,
        poster: videos.itSStreetCafeOpening?.thumbnailUrl,
        href: "/services/food-beverage",
        description:
          "Documented launch energy with fast-paced edits that filled capacity on opening weekend.",
        deliverables: ["Launch Reels", "Story Cadence", "Local Discovery"],
      },
      {
        id: "sm-rest-ugc",
        title: "Creator-Led Restaurant UGC Engine",
        client: "Pune Dining Collective",
        category: "Restaurant UGC",
        metric: "+210% Growth",
        metricLabel: "Follower Acceleration",
        imageSrc: videos.restUgc01?.thumbnailUrl || "/stichora-app.jpg",
        imageAlt: "Creator-led restaurant UGC reel",
        videoSrc: videos.restUgc01?.videoUrl || videos.reelNo1Mov?.videoUrl,
        poster: videos.restUgc01?.thumbnailUrl || videos.reelNo1Mov?.thumbnailUrl,
        href: "/services/restaurant",
        description:
          "Authentic creator-style dining reels and tasting hooks that drove consistent weekend table bookings.",
        deliverables: ["UGC Scripting", "Weekly Reels", "Retention Cuts"],
      },
      {
        id: "sm-health-ugc",
        title: "Patient-Trust Healthcare Social Engine",
        client: "Healthcare & Wellness",
        category: "Healthcare UGC",
        metric: "3.4X Leads",
        metricLabel: "Consultation Enquiries",
        imageSrc: videos.healthUgc01?.thumbnailUrl || "/images/services/social-media.jpg",
        imageAlt: "Healthcare social media UGC educational reel",
        videoSrc: videos.healthUgc01?.videoUrl,
        poster: videos.healthUgc01?.thumbnailUrl,
        href: "/services/social-media-marketing",
        description:
          "Clear, trust-building healthcare Reels and creator explainers that turned social discovery into booked consultations.",
        deliverables: ["Educational Hooks", "Trust UGC", "DM Lead Triage"],
      },
      {
        id: "sm-health-ugc-2",
        title: "Clinical Authority & Wellness Reels",
        client: "Healthcare & Wellness",
        category: "Healthcare",
        metric: "+145% Reach",
        metricLabel: "Local Organic Discovery",
        imageSrc: videos.healthUgc02?.thumbnailUrl || "/images/services/social-media.jpg",
        imageAlt: "Healthcare clinic social media reel",
        videoSrc: videos.healthUgc02?.videoUrl,
        poster: videos.healthUgc02?.thumbnailUrl,
        href: "/services/social-media-marketing",
        description:
          "Consistent short-form educational storytelling designed for high saves, shares, and patient enquiries.",
        deliverables: ["Storytelling Reels", "Monthly Calendar", "Community Replies"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Clear answers on pricing, post counts, shoots, community replies, and timelines.",
    ctaText: "Send Me a Proposal",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-sm-1",
        number: "01",
        question: "How much do your social media marketing packages cost?",
        answer:
          "Our transparent monthly retainers start at ₹35,000/month for the Growth Engine (12 posts + 4 Reels across 2 platforms), ₹65,000/month for Scale Engine (20 posts + 8–10 Reels + shoot day), and ₹1,10,000/month for Market Leader.",
      },
      {
        id: "faq-sm-2",
        number: "02",
        question: "What do you need from us to start?",
        answer:
          "A short 20-minute onboarding brief and access to your social accounts. We audit your feed, build the 30-day calendar, and handle production from there.",
      },
      {
        id: "faq-sm-3",
        number: "03",
        question: "Do you shoot content or only design graphics?",
        answer:
          "Both. Our in-house production team shoots Reels, product/food visuals, and founder clips, alongside designing high-save carousels and brand graphics.",
      },
      {
        id: "faq-sm-4",
        number: "04",
        question: "Can you manage comments and DMs?",
        answer:
          "Yes. Active comment replies and DM lead-triage are built into our Scale Engine and Market Leader tiers so warm prospects never wait.",
      },
      {
        id: "faq-sm-5",
        number: "05",
        question: "Which platforms do you manage?",
        answer:
          "We specialize in Instagram, Facebook, LinkedIn, and YouTube Shorts, and tailor content formats natively for each platform's algorithm.",
      },
      {
        id: "faq-sm-6",
        number: "06",
        question: "When do we see measurable results?",
        answer:
          "Reach, saves, and profile visits typically lift within the first 30–60 days, with compounding follower growth and inbound enquiries by day 90.",
      },
    ],
  },
  close: {
    eyebrow: "FREE CUSTOM PROPOSAL & SOCIAL AUDIT",
    headline: "Ready to turn social into revenue?",
    subline:
      "Get a free 30-day social media plan and custom proposal tailored to your brand. No lock-in, no pressure—we reply within one working day.",
    ctaLabel: "Send Me a Proposal",
    whatsappPrefill:
      "Hi The Digital Pillar, please send me a custom proposal and free social audit for my brand.",
  },
};

export const PERFORMANCE_MARKETING_DATA: ServiceData = {
  slug: "performance-marketing",
  name: "Performance Marketing",
  metaTitle: "Performance Marketing Agency | The Digital Pillar",
  metaDescription:
    "Data-driven performance marketing agency in Pune & India. Cut cost per lead, scale ROAS, and turn ad spend into measurable revenue across Google and paid channels.",
  hero: {
    tag: "PERFORMANCE MARKETING AGENCY",
    titleLine1: "Performance marketing",
    titleLine2: "that scales ROI.",
    headlineHighlight: "scales ROI.",
    subtitle:
      "Paid acquisition and CRO built around lower cost per lead and predictable ROAS.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Performance marketing precision optics",
    primaryCtaLabel: "Get a free ad audit",
    secondaryCtaLabel: "See client results",
    layout: "stacked-right",
    media: [
      {
        id: "pm-hero-left",
        type: "video",
        badge: "REAL ESTATE",
        src: videos.tdpRealEstReel02?.videoUrl || "",
        poster: videos.tdpRealEstReel02?.thumbnailUrl || "/images/services/paid-ads.jpg",
        alt: "High-ticket real estate paid acquisition campaign",
      },
      {
        id: "pm-hero-middle",
        type: "video",
        badge: "PRODUCTS & D2C",
        src: videos.tdpProdReel01?.videoUrl || "",
        poster: videos.tdpProdReel01?.thumbnailUrl || "",
        alt: "D2C product performance ad creative",
      },
      {
        id: "pm-hero-right",
        type: "video",
        badge: "PERFORMANCE ADS",
        src: videos.tdpProdReel04?.videoUrl || "",
        poster: videos.tdpProdReel04?.thumbnailUrl || "/images/services/ugc.jpg",
        alt: "Direct-response product conversion ad",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "₹120Cr+", label: "client pipeline & sales" },
      { value: "4.5X", label: "average ROAS delivered" },
      { value: "35 Deals", label: "closed in 90 days" },
      { value: "98%", label: "client retention rate" },
    ],
    postureNote:
      "Free ad account audit first • 100% ad account ownership stays with you.",
  },
  marquee: {
    text: "PERFORMANCE MARKETING",
    repeat: 6,
  },
  subServices: {
    eyebrow: "DATA-BACKED PERFORMANCE SERVICES",
    headline: "Data-Backed Performance Marketing Services",
    subtitle:
      "We offer a comprehensive suite of performance marketing services across every major ad network to help your business capture ready buyers and achieve its marketing goals.",
    items: [
      {
        title: "Search Advertising",
        icon: "search",
        description:
          "Capture high-intent search traffic with relevant and well-written search ad campaigns built to convert ready buyers.",
        platforms: ["Google Ads", "Yahoo!", "Bing"],
        badge: "High Intent",
      },
      {
        title: "Display Advertising",
        icon: "display",
        description:
          "Expand your reach with visually compelling display ads and banner placements via relevant premium website networks.",
        platforms: ["Google Ads", "Programmatic"],
        badge: "Awareness",
      },
      {
        title: "Social Media Advertising",
        icon: "social",
        description:
          "Engage your audience on high-velocity platforms like Facebook, Instagram, LinkedIn, and more with scroll-stopping ad creatives.",
        platforms: ["Meta", "Instagram", "LinkedIn"],
        badge: "Direct Response",
      },
      {
        title: "Remarketing & Retargeting",
        icon: "remarketing",
        description:
          "Engage repeat visitors, abandoned cart shoppers, and warm prospects across touchpoints to convert them into paying customers.",
        platforms: ["Google Ads", "Meta", "LinkedIn"],
        badge: "High ROAS",
      },
      {
        title: "Shopping & Performance Max",
        icon: "shopping",
        description:
          "Promote your products effectively with shopping ads and automated Performance Max campaigns designed to drive sales.",
        platforms: ["Google Shopping", "Meta Catalog"],
        badge: "Ecommerce",
      },
      {
        title: "Mobile Advertising",
        icon: "mobile",
        description:
          "Reach your audience on the go with mobile-optimized advertising strategies and app install campaigns across top app stores.",
        platforms: ["Google Play", "App Store"],
        badge: "Installs & LTV",
      },
      {
        title: "Video Advertising",
        icon: "video",
        description:
          "Harness the power of video to create engaging and memorable ads that stop the scroll and drive measurable customer action.",
        platforms: ["YouTube Ads", "Meta Reels"],
        badge: "High Engagement",
      },
    ],
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Built to lower your cost per customer",
    cards: [
      {
        title: "Wasted spend audit",
        description:
          "Pinpoint leaking campaigns, broken tracking, and weak landing pages before scaling.",
      },
      {
        title: "Full-funnel architecture",
        description:
          "High-intent Google Search, shopping, and retargeting built to convert ready buyers.",
      },
      {
        title: "High-CTR ad creative",
        description:
          "Scroll-stopping copy, hooks, and landing angles tested weekly for lower CPA.",
      },
      {
        title: "Weekly ROAS optimisation",
        description:
          "Cut losing ad sets fast, scale winners, and track every rupee of return.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "One number runs everything.",
    body: "Impressions don't pay bills. We manage every campaign against your cost per lead, cost per acquisition, and net return—so your ad budget compounds into real revenue.",
    oldWay: {
      label: "MOST AGENCIES",
      text: "Chase vanity clicks, recycle stale ads, and hide true acquisition costs.",
    },
    ourWay: {
      label: "OUR WAY",
      text: "Clean server-side tracking, weekly creative testing, and transparent ROAS reporting.",
    },
  },
  valueProposition: {
    headline: "One number runs everything.",
    card1: {
      title: "Wasted spend audit & build",
      description: "Clean tracking and structure built to win on cost per result.",
    },
    card2: {
      title: "Weekly ROAS optimisation",
      description: "Cut what loses, scale what wins, report every rupee.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "4.5X",
      metricLabel: "Average ROAS",
      title: "Growth Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  process: {
    eyebrow: "OUR PROCESS",
    headline: "A Predictable 6-Step Process to Scale ROAS",
    subtitle:
      "A battle-tested performance marketing sprint from initial account audit to automated server-side attribution and profitable daily scale.",
    ctaText: "Get a free ad audit",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        icon: "audit",
        title: "Wasted Spend & Account Audit",
        description:
          "We dissect historical ad spend, tracking attribution leaks, pixel health, and competitor ad creatives to uncover immediate cost-saving and growth wins.",
        outcome: "Zero Budget Leakage",
      },
      {
        number: "02",
        icon: "tracking",
        title: "Server-Side CAPI & Tracking",
        description:
          "Set up bulletproof first-party data capture, Meta Conversions API (CAPI), Google Enhanced Conversions, and GA4 event mapping so algorithms optimize on real revenue.",
        outcome: "100% Attribution Precision",
      },
      {
        number: "03",
        icon: "creative",
        title: "High-Converting Creative Engine",
        description:
          "We script, shoot, and design scroll-stopping video hooks, UGC reels, static banners, and conversion-focused landing page angles tested weekly.",
        outcome: "2X–4X Higher Ad CTR",
      },
      {
        number: "04",
        icon: "launch",
        title: "Full-Funnel Campaign Architecture",
        description:
          "Deploy isolated campaign structures across high-intent Google Search, Meta prospecting, Shopping, and dynamic retargeting to capture ready buyers.",
        outcome: "Predictable Lead Velocity",
      },
      {
        number: "05",
        icon: "optimize",
        title: "Daily Bid & ROAS Micro-Optimization",
        description:
          "We ruthlessly pause losing ad sets, rotate creative angles before ad fatigue strikes, prune negative keywords, and fine-tune bidding algorithms daily.",
        outcome: "Lowest Cost Per Lead",
      },
      {
        number: "06",
        icon: "scale",
        title: "Compounding Scale & Live Dashboards",
        description:
          "Scale winning campaigns aggressively while preserving strict CPA and ROAS profit guardrails. Track every rupee via transparent 24/7 live dashboards.",
        outcome: "Compounding Revenue Growth",
      },
    ],
  },
  framework: {
    tag: "HOW WE WORK",
    headline: "How we work",
    description:
      "Four focused steps from wasted-spend audit to profitable scale.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step process from audit to scale",
    ctaText: "Get a free ad audit",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Audit",
        description: "Inspect historical spend, pixel attribution, and funnel drop-offs.",
      },
      {
        number: "02",
        title: "Build",
        description: "Restructure high-intent campaigns and server-side conversion tracking.",
      },
      {
        number: "03",
        title: "Test",
        description: "Launch fresh creative hooks and offers to find winning setups fast.",
      },
      {
        number: "04",
        title: "Scale",
        description: "Shift budget into proven winners while holding target CPA.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Paradise Group • Pune Real Estate",
    metric: "35 Deals Closed",
    metricLabel: "100 qualified leads in 90 days • ₹120Cr+ inventory",
    summary:
      "High-intent Google Search and retargeting funnels delivered 100 qualified buyer leads and 35 closed deals in 3 months.",
    sectorsLine: "Real Estate • Hospitality • D2C Ecommerce • B2B Services",
    industryTabs: [
      {
        industry: "Real Estate",
        client: "Paradise Group, Pune",
        metric: "35 Deals in 90 Days",
        summary: "100 qualified buyer leads across 4 luxury projects.",
      },
      {
        industry: "D2C Ecommerce",
        client: "Qova Performance",
        metric: "4.2X Cold ROAS",
        summary: "Direct-response creative testing scaled cold acquisition.",
      },
      {
        industry: "Hospitality",
        client: "Marbella Grand",
        metric: "+210% Bookings",
        summary: "Full-funnel remarketing drove 100% peak occupancy.",
      },
    ],
  },
  featuredWork: {
    layout: "phone-scroll",
    tag: "CAMPAIGN RESULTS",
    headline: "Campaigns built for ROI",
    subtitle: "Real estate and D2C product acquisition campaigns across India.",
    items: [
      {
        id: "pm-work-1",
        title: "Paradise Punawale Lead Engine",
        category: "REAL ESTATE ACQUISITION",
        client: "Paradise Group",
        imageSrc:
          videos.tdpRealEstParadisePunawale04?.thumbnailUrl ||
          "/images/selected-work/paradise-real-estate.jpg",
        imageAlt: "Paradise Punawale real estate campaign",
        videoSrc: videos.tdpRealEstParadisePunawale04?.videoUrl,
        poster: videos.tdpRealEstParadisePunawale04?.thumbnailUrl,
        href: "/services/real-estate",
        metric: "35 Deals",
        metricLabel: "Closed in 90 Days",
        deliverables: ["Google Search Intent", "Conversion Funnels", "CRO Testing"],
        description:
          "100 qualified buyer leads and 35 high-ticket property deals closed in 90 days.",
      },
      {
        id: "pm-work-2",
        title: "D2C Product Cold Acquisition",
        category: "PRODUCTS & D2C",
        client: "Consumer D2C",
        imageSrc: videos.tdpProdReel02?.thumbnailUrl || "/stichora-stone.jpg",
        imageAlt: "D2C product performance ad reel 02",
        videoSrc: videos.tdpProdReel02?.videoUrl,
        poster: videos.tdpProdReel02?.thumbnailUrl,
        href: "/services/products",
        metric: "4.2X ROAS",
        metricLabel: "Cold Audience ROAS",
        deliverables: ["Hook Testing", "Shopping Ads", "Retargeting"],
        description:
          "Direct-response video hooks delivering 4.2X ROAS on cold audiences.",
      },
      {
        id: "pm-work-3",
        title: "Luxury Residences Search & Lead Funnel",
        category: "REAL ESTATE ACQUISITION",
        client: "Pune Developments",
        imageSrc:
          videos.tdpRealEstReel01?.thumbnailUrl ||
          "/images/selected-work/paradise-real-estate.jpg",
        imageAlt: "Luxury residences acquisition reel 01",
        videoSrc: videos.tdpRealEstReel01?.videoUrl,
        poster: videos.tdpRealEstReel01?.thumbnailUrl,
        href: "/services/real-estate",
        metric: "₹120Cr+",
        metricLabel: "Inventory Moved",
        deliverables: ["High-Intent Search", "Lead Qualification", "Site Visit Booking"],
        description:
          "Qualification-first paid search and retargeting driving verified site visits.",
      },
      {
        id: "pm-work-4",
        title: "High-CTR Product Launch Creative",
        category: "PRODUCTS & D2C",
        client: "Ecommerce Scale",
        imageSrc: videos.tdpProdReel03?.thumbnailUrl || "/stichora.jpg",
        imageAlt: "Product performance ad reel 03",
        videoSrc: videos.tdpProdReel03?.videoUrl,
        poster: videos.tdpProdReel03?.thumbnailUrl,
        href: "/services/products",
        metric: "3.8X CTR",
        metricLabel: "Ad Click Lift",
        deliverables: ["3-Second Hooks", "Landing CRO", "CPA Scaling"],
        description:
          "Scroll-stopping product creative tested weekly to cut cost per purchase.",
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Clear answers on ROI, channels, timelines, creative, and ownership.",
    ctaText: "Get a free ad audit",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-pm-1",
        number: "01",
        question: "How does performance marketing differ from regular digital ads?",
        answer:
          "Every campaign is tied directly to measurable leads, sales, and ROAS—not clicks or impressions.",
      },
      {
        id: "faq-pm-2",
        number: "02",
        question: "Which channels do you run for paid acquisition?",
        answer:
          "We run high-intent Google Search, Shopping, YouTube, Performance Max, and full-funnel retargeting.",
      },
      {
        id: "faq-pm-3",
        number: "03",
        question: "How soon do campaigns start generating leads?",
        answer:
          "Tracking and campaigns go live in week one, with CPA optimisation compounding over 30 to 90 days.",
      },
      {
        id: "faq-pm-4",
        number: "04",
        question: "Do you handle ad creative and landing page CRO?",
        answer:
          "Yes. Ad copy, video hooks, static creatives, and landing page conversion fixes are all included.",
      },
      {
        id: "faq-pm-5",
        number: "05",
        question: "Is ad spend separate, and do we own the account?",
        answer:
          "Yes. Media spend goes directly to the ad platforms, and you keep 100% account ownership.",
      },
    ],
  },
  close: {
    eyebrow: "FREE AD ACCOUNT AUDIT",
    headline: "Ready to lower your cost per customer?",
    subline:
      "Get a free 20-minute audit of your tracking and ad spend. We reply within one working day.",
    ctaLabel: "Get a free ad audit",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free performance marketing audit.",
  },
};

export const LOCAL_SEO_DATA: ServiceData = {
  slug: "local-seo",
  name: "GMB and Local SEO",
  metaTitle: "Google Business Profile & Local SEO | The Digital Pillar",
  metaDescription:
    "We get your business to the top of the local map and search, so people nearby already looking for what you offer walk in, call, and book.",
  hero: {
    tag: "GOOGLE BUSINESS AND LOCAL SEO",
    titleLine1: "Be the first name",
    titleLine2: "they find nearby.",
    headlineHighlight: "first name",
    subtitle:
      "We get your business to the top of the local map and search, so the people already looking for what you offer walk in, call, and book.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Google Business Profile and local map visibility",
    primaryCtaLabel: "Get a free local ranking check",
    secondaryCtaLabel: "See plans & pricing",
    secondaryCtaHref: "#pricing",
    media: [
      {
        id: "local-hero-left",
        type: "video",
        src: videos.itSStreetCafeOpening?.videoUrl || "",
        poster: videos.itSStreetCafeOpening?.thumbnailUrl || "/images/services/social-media.jpg",
        alt: "Local cafe walk-in footfall campaign",
      },
      {
        id: "local-hero-middle",
        type: "video",
        src: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.videoUrl || "",
        poster: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl || "",
        alt: "Hinjewadi Pune local hospitality outlet",
      },
      {
        id: "local-hero-right",
        type: "video",
        src: videos.paradisePunawale?.videoUrl || "",
        poster: videos.paradisePunawale?.thumbnailUrl || "/images/selected-work/paradise-real-estate.jpg",
        alt: "Pune local area project discovery",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "120+", label: "brands & locations served" },
      { value: "3X", label: "local hospitality revenue lift" },
      { value: "+85%", label: "5-star review capture lift" },
      { value: "No lock-in", label: "no setup traps, cancel anytime" },
    ],
    postureNote:
      "First step: Free local ranking check • Built for clinics, restaurants, salons, stores, and multi-location brands.",
  },
  marquee: {
    text: "GOOGLE BUSINESS & LOCAL SEO",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Built to win the top three map spots",
    cards: [
      {
        title: "Profile optimisation",
        description:
          "Your Google Business profile fully built, categorised, and tuned to rank.",
      },
      {
        title: "Local SEO",
        description:
          "Your site and listings set up so Google trusts you for your area and service.",
      },
      {
        title: "Reviews engine",
        description:
          "A simple system to get more real five star reviews from happy customers.",
      },
      {
        title: "Posts and photos",
        description:
          "Regular updates on your profile that keep it active and climbing.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "Found first, chosen first.",
    body: "Most local customers never scroll past the top three results on the map. We get you into that top three for the searches that bring real customers, then keep you there with reviews and fresh activity.",
    oldWay: {
      label: "MOST PROVIDERS",
      text: "Set up the profile once and leave it.",
      points: [
        "Stale photos, outdated hours, and wrong service categories",
        "No systematic process to gather real 5-star customer reviews",
        "Risky keyword-stuffing or fake review tactics that trigger suspensions",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A profile that stays active, a steady flow of real reviews, and monthly reporting on calls and directions.",
      points: [
        "Clean Google-compliant category, citation, and on-site local signals",
        "Automated WhatsApp & QR review flow for happy customers",
        "Tracked monthly reporting on map views, calls, and direction clicks",
      ],
    },
    guardrails: {
      title: "WHAT WE WILL NOT DO",
      items: [
        "Never buy fake or bot Google reviews that put your listing at risk.",
        "Never stuff spam keywords into your business name against Google rules.",
        "Never lock local businesses into rigid long-term contracts.",
      ],
    },
  },
  valueProposition: {
    headline: "Found first, chosen first.",
    card1: {
      title: "Profile & Local SEO",
      description: "Full Google Business optimisation and local trust signals.",
    },
    card2: {
      title: "Reviews Engine",
      description: "Real five-star reviews and active profile updates.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "+85%",
      metricLabel: "5-Star Reviews",
      title: "Growth Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four clean steps from ranking audit to holding the top map pack.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step process from ranking check to holding the top",
    ctaText: "Get a free local ranking check",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Ranking check",
        description: "We see where you show up today for your key local searches.",
      },
      {
        number: "02",
        title: "Fix and optimise",
        description: "Profile, categories, listings, and on site local signals.",
      },
      {
        number: "03",
        title: "Build reviews",
        description: "We set up the system that brings in steady, real reviews.",
      },
      {
        number: "04",
        title: "Hold the top",
        description: "Regular posts, photos, and reporting to keep the ranking.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "RMH Foods Group & Pune Hospitality Outlets",
    metric: "+85% Reviews",
    metricLabel: "5-star review lift & 3X revenue across 5+ Pune locations",
    summary:
      "Combined local map dominance, fresh venue media, and automated post-visit Google review capture across Pune dining destinations.",
    sectorsLine: "Restaurants & Cafes, Clinics, Salons & Studios, Retail Stores, Real Estate",
    industryTabs: [
      {
        industry: "Restaurants & Cafes",
        client: "RMH Foods Group",
        metric: "+85% Reviews",
        summary: "Automated review engine and active local updates across 5+ dining venues.",
      },
      {
        industry: "Specialty Cafes",
        client: "It's Street Cafe",
        metric: "850K Local Reach",
        summary: "Launch visibility and local search momentum driving full weekend walk-ins.",
      },
      {
        industry: "Sports & Academies",
        client: "AFC Academy",
        metric: "Top Map Presence",
        summary: "Local discovery and digital trust driving steady local parent enquiries.",
      },
    ],
  },
  featuredWork: {
    layout: "cards-inline",
    tag: "LOCAL GROWTH PROOF",
    headline: "Local brands turning searches into walk-ins",
    subtitle: "Hospitality, cafe, and local destination work across Pune.",
    items: [
      {
        id: "local-rmh",
        title: "Multi-Outlet Hospitality Review & Map Engine",
        client: "RMH Foods Group",
        category: "Restaurants & Dining",
        metric: "+85% 5-Star Reviews",
        metricLabel: "Automated Capture",
        imageSrc: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl || "/why-choose-us.jpg",
        imageAlt: "Chulbul Hinjewadi Pune dining outlet",
        videoSrc: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.videoUrl,
        poster: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl,
        href: "/services/restaurant",
        description:
          "Automated post-dining review system and active local media across Pune outlets.",
        deliverables: ["GMB Optimisation", "Review Funnel", "Multi-Location Tracking"],
      },
      {
        id: "local-cafe",
        title: "High-Street Cafe Discovery Launch",
        client: "It's Street Cafe",
        category: "Cafes & Studios",
        metric: "850K Views",
        metricLabel: "Local Launch Reach",
        imageSrc: videos.itSStreetCafeOpening?.thumbnailUrl || "/images/services/social-media.jpg",
        imageAlt: "High street cafe local launch",
        videoSrc: videos.itSStreetCafeOpening?.videoUrl,
        poster: videos.itSStreetCafeOpening?.thumbnailUrl,
        href: "/services/food-beverage",
        description:
          "Turned neighbourhood search and map curiosity into packed opening weeks.",
        deliverables: ["Local SEO", "Profile Photos", "Opening Buzz"],
      },
      {
        id: "local-thirdplace",
        title: "Neighbourhood Specialty Coffee Presence",
        client: "Third Place Cafe",
        category: "Local Destination",
        metric: "+180% Footfall",
        metricLabel: "Walk-in Lift",
        imageSrc: videos.thirdPlaceVideo?.thumbnailUrl || "/images/services/creator-content.jpg",
        imageAlt: "Third Place specialty cafe",
        videoSrc: videos.thirdPlaceVideo?.videoUrl,
        poster: videos.thirdPlaceVideo?.thumbnailUrl,
        href: "/services/food-beverage",
        description:
          "Positioned as a go-to neighbourhood cafe through visual proof and local signals.",
        deliverables: ["Local Map Signals", "Profile Updates", "Community Reviews"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Straight answers on timelines, Google rules, multiple locations, and websites.",
    ctaText: "Get a free local ranking check",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-local-1",
        number: "01",
        question: "How long until I rank higher?",
        answer:
          "Local movement usually shows within the first one to three months, depending on your area and competition.",
      },
      {
        id: "faq-local-2",
        number: "02",
        question: "Do you handle the reviews too?",
        answer:
          "Yes. We set up the system and the templates. You stay fully within Google rules.",
      },
      {
        id: "faq-local-3",
        number: "03",
        question: "I have more than one location. Can you do all of them?",
        answer: "Yes, we rank multiple locations.",
      },
      {
        id: "faq-local-4",
        number: "04",
        question: "Do I need a website?",
        answer:
          "It helps, but we can start with your Google profile. We also build sites if you need one.",
      },
      {
        id: "faq-local-5",
        number: "05",
        question: "What do you need from me?",
        answer:
          "Access to your Google Business profile and a few details about your services and area.",
      },
    ],
  },
  close: {
    eyebrow: "FREE LOCAL RANKING CHECK",
    headline: "Want to be the first business they find?",
    subline:
      "We run a live local ranking check for your area and show what is holding your map spot back. We reply within one working day.",
    ctaLabel: "Get a free local ranking check",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free local ranking check.",
  },
};

export const UGC_DATA: ServiceData = {
  slug: "ugc",
  name: "AI UGC",
  metaTitle: "AI UGC Ad Content Engine | The Digital Pillar",
  metaDescription:
    "AI UGC ad creatives that sell, made at the speed you need. Human-checked AI UGC built for paid ads and feed.",
  hero: {
    tag: "AI UGC",
    titleLine1: "AI UGC built for ROAS,",
    titleLine2: "not vanity views.",
    headlineHighlight: "built for ROAS,",
    subtitle:
      "Performance-engineered AI UGC ads and human-checked takes built around hooks, CPA, and rapid split-testing—so your paid social never hits creative fatigue.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "AI UGC performance ads",
    primaryCtaLabel: "Get a free AI UGC audit",
    secondaryCtaLabel: "See the ad library",
    media: [
      {
        id: "ugc-hero-left",
        type: "video",
        src: videos.bQovaAiEditsBatch4?.videoUrl || "",
        poster: videos.bQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-2.jpg",
        alt: "Problem-solution creator reel video",
      },
      {
        id: "ugc-hero-middle",
        type: "video",
        src: videos.aQovaAiEditsBatch4?.videoUrl || "",
        poster: videos.aQovaAiEditsBatch4?.thumbnailUrl || "",
        alt: "Direct-response UGC ad hook video",
      },
      {
        id: "ugc-hero-right",
        type: "video",
        src: videos.cQovaAiEditsBatch4?.videoUrl || "",
        poster: videos.cQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-3.jpg",
        alt: "Lifestyle social proof POV video",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "250+", label: "vetted creators in network" },
      { value: "4.2X", label: "cold audience ROAS delivered" },
      { value: "3.8X", label: "higher ad click-through rate" },
      { value: "48–72h", label: "AI takes (10–14d creator shoots)" },
    ],
    postureNote:
      "First step: Free UGC & hook audit • Choose real creators, AI Creative Factory speed, or a hybrid testing mix.",
  },
  marquee: {
    text: "AI UGC PERFORMANCE CREATIVE",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Built for ROAS and creative testing",
    pricePosture: {
      label: "FREE CONTENT PLAN FIRST",
      detail:
        "We map the first hooks and angles for your product at no cost. Fixed batch packs available for shot UGC and generated UGC.",
    },
    cards: [
      {
        title: "Creator UGC",
        description:
          "Real people, real voices, shot in the native style that performs on feed and in ads.",
      },
      {
        title: "Generated UGC",
        description:
          "Creator style video produced without a shoot, for when you need volume fast.",
      },
      {
        title: "Ad ready cuts",
        description:
          "Every piece delivered in the sizes and lengths your ads and feed need.",
      },
      {
        title: "Hooks and scripts",
        description:
          "We write the openings that decide whether the video gets watched.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "Never run out of content.",
    body: "The brands that win online test a lot of content. We give you a steady supply of creator style pieces, shot or generated, so your ads and feed always have fresh angles to run and nothing goes stale.",
    oldWay: {
      label: "THE USUAL",
      text: "One expensive shoot, a handful of videos, and months before the next batch.",
      points: [
        "Creative fatigue kills ROAS while waiting weeks for reshoots",
        "Single hook per video with no split-testing variants",
        "Slow, fragmented creator coordination and licensing headaches",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A steady pipeline of creator style content, shot or generated, always ready to test.",
      points: [
        "Multi-hook variations (9:16, 4:5, 1:1) delivered ad-ready",
        "Checked by a real editor so generated pieces feel natural",
        "Full commercial ad rights included on every delivered cut",
      ],
    },
    guardrails: {
      title: "CHECKED BY A PERSON — WHAT NEVER SHIPS",
      items: [
        "Uncanny lip-sync or stiff robotic voice delivery.",
        "Generic claims that violate Meta or Google ad policies.",
        "Raw unedited clips without scroll-stopping 3-second hooks.",
      ],
    },
  },
  valueProposition: {
    headline: "Never run out of content.",
    card1: {
      title: "Creator & Generated UGC",
      description: "Human creators or rapid generated output, checked by real editors.",
    },
    card2: {
      title: "Hooks & Ad-Ready Cuts",
      description: "Scripted openings sized for every ad placement.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "3.8X",
      metricLabel: "Higher Ad CTR",
      title: "Growth Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four tight stages from hook selection to testing what wins.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step UGC workflow",
    ctaText: "Get a free content plan",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Plan",
        description:
          "We pick the angles, hooks, and formats worth producing for your product.",
      },
      {
        number: "02",
        title: "Produce",
        description:
          "Our creators shoot it, or we generate it, based on speed and budget.",
      },
      {
        number: "03",
        title: "Deliver",
        description:
          "Edited, captioned, and sized for every place you will run it.",
      },
      {
        number: "04",
        title: "Learn",
        description:
          "We see what performed and produce more of what works.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Qova Performance & Activewear",
    metric: "7.2X ROAS",
    metricLabel: "Blended return on ad spend with multi-hook UGC batches",
    summary:
      "Replaced slow studio cycles with rapid multi-hook UGC batches (50+ variants/month), cutting CPA and scaling blended return on ad spend to 7.2X.",
    sectorsLine: "DTC Skincare & Wellness, Activewear & Apparel, Consumer Tech & Apps",
    industryTabs: [
      {
        industry: "DTC & Wellness",
        client: "Qova Performance",
        metric: "7.2X ROAS",
        summary: "Multi-hook UGC and AI edit batches drove 50+ fresh ad angles per month.",
      },
      {
        industry: "Cold Paid Social",
        client: "Qova Cold Funnel",
        metric: "4.2X ROAS",
        summary: "Direct-response objection-crusher edits scaled profitably on cold audiences.",
      },
      {
        industry: "Paid CTR Lift",
        client: "Creator Ad Suites",
        metric: "3.8X Higher CTR",
        summary: "3-second pattern-interrupt hooks outperformed studio banner ads.",
      },
    ],
  },
  featuredWork: {
    layout: "phone-scroll",
    tag: "AI UGC REELS",
    headline: "Ads & reels built to convert",
    subtitle: "Inspect the hooks, pacing, and formats we run for paid social and feed.",
    items: [
      {
        id: "ugc-hook-a",
        title: "3-Second Pattern Interrupt Hook",
        client: "Qova Batch",
        category: "Direct-Response UGC",
        metric: "4.2X ROAS",
        metricLabel: "Cold Audience Lift",
        imageSrc: videos.aQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-1.jpg",
        imageAlt: "Direct-response UGC ad hook",
        videoSrc: videos.aQovaAiEditsBatch4?.videoUrl,
        poster: videos.aQovaAiEditsBatch4?.thumbnailUrl,
        href: "/services/performance-marketing",
        description:
          "Three-second hook built to stop thumb scroll and drop cost per click on Meta.",
        deliverables: ["Hook Script", "Captions", "9:16 & 4:5 Cuts"],
      },
      {
        id: "ugc-hook-b",
        title: "Problem-Agitation Story Cut",
        client: "Qova Performance",
        category: "Problem-Solution",
        metric: "3.8X CTR",
        metricLabel: "Click-Through Lift",
        imageSrc: videos.bQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-2.jpg",
        imageAlt: "Problem-solution UGC reel",
        videoSrc: videos.bQovaAiEditsBatch4?.videoUrl,
        poster: videos.bQovaAiEditsBatch4?.thumbnailUrl,
        href: "/services/performance-marketing",
        description:
          "Unfiltered problem-to-solution storytelling cut for high watch-time retention.",
        deliverables: ["Creator Voice", "Native Captions", "Ad Ready"],
      },
      {
        id: "ugc-hook-c",
        title: "Native Routine Social Proof",
        client: "Qova Lifestyle",
        category: "Lifestyle UGC",
        metric: "50+ Ads/Mo",
        metricLabel: "Creative Output",
        imageSrc: videos.cQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-3.jpg",
        imageAlt: "Lifestyle routine UGC reel",
        videoSrc: videos.cQovaAiEditsBatch4?.videoUrl,
        poster: videos.cQovaAiEditsBatch4?.thumbnailUrl,
        href: "/services/performance-marketing",
        description:
          "Daily routine integration that feels native to feed while carrying a clear CTA.",
        deliverables: ["Routine Framing", "Multiple End Cards", "Paid Whitelisting"],
      },
      {
        id: "ugc-hook-l",
        title: "Direct-Response Objection Crusher",
        client: "Qova Health",
        category: "Conversion Creative",
        metric: "7.2X MER",
        metricLabel: "Blended Efficiency",
        imageSrc: videos.lQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-1.jpg",
        imageAlt: "Objection crusher UGC ad",
        videoSrc: videos.lQovaAiEditsBatch4?.videoUrl,
        poster: videos.lQovaAiEditsBatch4?.thumbnailUrl,
        href: "/services/performance-marketing",
        description:
          "Answers the buyer's biggest hesitation in the first four seconds.",
        deliverables: ["Objection Script", "Fast Pacing", "Split Variants"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Honest answers on AI-generated UGC, ad rules, turnaround, and scripts.",
    ctaText: "Get a free content plan",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-ugc-1",
        number: "01",
        question: "Is the generated content allowed on ad platforms?",
        answer:
          "Yes, when made well. We produce it to look natural and to meet platform rules.",
      },
      {
        id: "faq-ugc-2",
        number: "02",
        question: "Will people tell it is generated?",
        answer:
          "Our generated work is made to feel like real creator content. For brands that want only real creators, we shoot with real people.",
      },
      {
        id: "faq-ugc-3",
        number: "03",
        question: "How fast can I get content?",
        answer:
          "Generated pieces turn around in days. Shot content depends on the plan.",
      },
      {
        id: "faq-ugc-4",
        number: "04",
        question: "Do you write the scripts?",
        answer: "Yes, hooks and scripts are included.",
      },
      {
        id: "faq-ugc-5",
        number: "05",
        question: "Can I use these for paid ads?",
        answer: "Yes, everything is delivered ad ready.",
      },
    ],
  },
  close: {
    eyebrow: "FREE UGC AUDIT",
    headline: "Ready to scale winning UGC?",
    subline:
      "We audit your current ad creatives, map 3–4 new hook angles, and recommend the right mix of creator shoots and AI takes. Free 20-minute call, no pitch.",
    ctaLabel: "Get a free UGC audit",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free UGC audit.",
  },
};

export const PERSONAL_BRANDING_DATA: ServiceData = {
  slug: "personal-branding",
  name: "Personal Branding",
  metaTitle: "Personal Branding for Founders & Experts | The Digital Pillar",
  metaDescription:
    "Become the name they already trust. We build your authority on LinkedIn and Instagram with content in your voice so opportunities come to you.",
  hero: {
    tag: "PERSONAL BRANDING",
    titleLine1: "Become the name",
    titleLine2: "they already trust.",
    headlineHighlight: "already trust.",
    subtitle:
      "We build your authority on LinkedIn and Instagram with content in your voice, so the right clients, partners, and opportunities come to you.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Personal branding and founder authority",
    primaryCtaLabel: "Get Your Free Authority Plan",
    secondaryCtaLabel: "See a sample Authority Plan",
    media: [
      {
        id: "pb-hero-left",
        type: "video",
        src: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.videoUrl || "",
        poster:
          videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl ||
          "https://i.pinimg.com/1200x/6e/c7/e9/6ec7e93aada2d813a7e8dcfc4a0d3679.jpg",
        alt: "Founder operations and authority video",
      },
      {
        id: "pb-hero-middle",
        type: "video",
        src: videos.reel7LaunchPlanningFab14?.videoUrl || "",
        poster: videos.reel7LaunchPlanningFab14?.thumbnailUrl || "",
        alt: "Personal branding launch planning film",
      },
      {
        id: "pb-hero-right",
        type: "video",
        src: videos.connectScript1?.videoUrl || "",
        poster:
          videos.connectScript1?.thumbnailUrl ||
          "https://i.pinimg.com/736x/ea/51/50/ea5150e1203e05d38def50bdce6b56f1.jpg",
        alt: "Executive thought leadership video",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "0 to 100K", label: "followers in 6 months (Manish Pinjani)" },
      { value: "120+", label: "brands & leaders advised" },
      { value: "10M+", label: "organic views delivered" },
      { value: "98%", label: "client retention rate" },
    ],
    postureNote:
      "First step: Free 20-minute positioning call. No pitch, no pressure • Done-for-you monthly partnerships.",
  },
  marquee: {
    text: "PERSONAL BRANDING & AUTHORITY",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Authority that brings inbound",
    pricePosture: {
      label: "ZERO-PRESSURE FIRST STEP",
      detail:
        "Start with a free 20-minute positioning call. We map your angle and voice before you commit to a monthly partnership.",
    },
    cards: [
      {
        title: "Positioning",
        description:
          "The clear angle that makes you the obvious choice in your field.",
      },
      {
        title: "Content engine",
        description:
          "Posts and videos in your voice, written and produced for you every week.",
      },
      {
        title: "Profile build",
        description:
          "Your LinkedIn and Instagram rebuilt to convert visitors into followers and leads.",
      },
      {
        title: "Ghost support",
        description:
          "We handle the writing and posting so you only spend minutes, not hours.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "Your voice, without the time it takes.",
    body: "You do not have the hours to post every day, and generic content will not build trust. We learn your voice and your story, then run the whole engine for you, so you show up as the expert without it eating your week.",
    oldWay: {
      label: "DOING IT YOURSELF",
      text: "A burst of posts, then the business takes over and you go quiet.",
      points: [
        "Generic AI-sounding posts that sound nothing like you",
        "Inconsistent presence whenever client work gets busy",
        "No profile conversion funnel turning views into calls",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A consistent voice, posted for you every week, building authority that compounds.",
      points: [
        "Short voice-capture interviews so every word sounds like you",
        "Full approval before anything goes live",
        "LinkedIn & Instagram profiles rebuilt to turn visitors into enquiries",
      ],
    },
  },
  valueProposition: {
    headline: "Your voice, without the time it takes.",
    card1: {
      title: "Positioning & Voice Capture",
      description: "Your angle and real expertise, captured in minutes.",
    },
    card2: {
      title: "Weekly Content Engine",
      description: "Posts, videos, and profile build that compound inbound.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "100K",
      metricLabel: "Followers Built",
      title: "Authority Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four calm, founder-friendly steps from positioning to steady inbound.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step personal branding workflow",
    ctaText: "Book a free positioning call",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Positioning call",
        description: "We find your angle, your audience, and the proof that backs you.",
      },
      {
        number: "02",
        title: "Voice capture",
        description: "A short session that lets us write exactly as you speak.",
      },
      {
        number: "03",
        title: "Produce and post",
        description: "Weekly content written, designed, and published for you.",
      },
      {
        number: "04",
        title: "Grow inbound",
        description: "We tune to what lands and build toward steady enquiries.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Manish Pinjani • Times Restaurateur of the Year 2026",
    metric: "0 to 100K",
    metricLabel: "Organic followers built in 6 months",
    summary:
      "Built an organic personal brand and founder video engine from scratch — growing Manish Pinjani from 0 to 100K followers in 6 months and anchoring industry authority across Pune.",
    sectorsLine: "Hospitality Founders, SaaS & Tech Executives, Doctors, Coaches & Consultants",
    industryTabs: [
      {
        industry: "Hospitality Founders",
        client: "Manish Pinjani",
        metric: "0 to 100K in 6 mo",
        summary: "Organic founder reel & story engine for Times Restaurateur of the Year 2026.",
      },
      {
        industry: "QSR & Retail Leaders",
        client: "Chulbul QSR Founder Series",
        metric: "3X Brand Scale",
        summary: "Operations transparency and founder reality reels across 5+ outlets.",
      },
      {
        industry: "Tech & B2B Experts",
        client: "Numayan & Connect Series",
        metric: "+350K Reach",
        summary: "Conversational thought leadership built from 30-minute voice interviews.",
      },
    ],
  },
  featuredWork: {
    layout: "phone-scroll",
    tag: "FOUNDER PROFILES",
    headline: "Profiles we have built",
    subtitle: "Founders and industry leaders turning real experience into category trust.",
    items: [
      {
        id: "pb-reel-20",
        title: "Founder Narrative & Authority Deep-Dive",
        client: "Executive Authority Series",
        category: "Founder Voice",
        metric: "4.6X Engagement",
        metricLabel: "Save & Share Lift",
        imageSrc: videos.tdpPbReel20?.thumbnailUrl || "/images/services/content-strategy.jpg",
        imageAlt: "Founder narrative authority reel",
        videoSrc: videos.tdpPbReel20?.videoUrl,
        poster: videos.tdpPbReel20?.thumbnailUrl,
        href: "/services/personal-branding",
        description:
          "Long-form founder perspective edited into crisp, high-retention vertical authority clips.",
        deliverables: ["Voice Capture", "Story Arc", "Vertical Edit"],
      },
      {
        id: "pb-tech",
        title: "Conversational Executive Commentary",
        client: "Numayan Tech",
        category: "B2B Authority",
        metric: "+350K Reach",
        metricLabel: "Organic Views",
        imageSrc: videos.numayanNo8?.thumbnailUrl || "/images/services/content-strategy.jpg",
        imageAlt: "Executive tech commentary video",
        videoSrc: videos.numayanNo8?.videoUrl,
        poster: videos.numayanNo8?.thumbnailUrl,
        href: "/services/content-strategy",
        description:
          "Distilled complex expertise into natural, high-retention videos without studio stiffness.",
        deliverables: ["Voice Capture", "LinkedIn + IG", "Editorial Calendar"],
      },
      {
        id: "pb-manish",
        title: "0 to 100K Organic Founder Authority Engine",
        client: "Manish Pinjani • Restaurateur",
        category: "Founder Engine",
        metric: "100K Followers",
        metricLabel: "In 6 Months",
        imageSrc:
          "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/thumbnails/work_show_case_1",
        imageAlt: "Manish Pinjani personal branding case study",
        videoSrc: videos.reel7LaunchPlanningFab14?.videoUrl,
        poster:
          "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/thumbnails/work_show_case_1",
        href: "https://www.instagram.com/p/Dft1ZC_xX6D/",
        description:
          "Built an organic founder voice and content engine that reached 100K followers in 6 months.",
        deliverables: ["Positioning", "Weekly Reels", "Profile Conversion"],
      },
      {
        id: "pb-reel-21",
        title: "Leadership Point-of-View & Inbound Hook",
        client: "Executive Authority Series",
        category: "Inbound Engine",
        metric: "+280% Profile Visits",
        metricLabel: "Inbound Discovery",
        imageSrc: videos.tdpPbReel21?.thumbnailUrl || "/images/services/content-strategy.jpg",
        imageAlt: "Leadership point-of-view reel",
        videoSrc: videos.tdpPbReel21?.videoUrl,
        poster: videos.tdpPbReel21?.thumbnailUrl,
        href: "/services/personal-branding",
        description:
          "Opinion-led founder commentary designed to attract qualified DMs and inbound conversations.",
        deliverables: ["Hook Scripting", "Motion Captions", "CTA Funnel"],
      },
      {
        id: "pb-fmcg",
        title: "Unit Economics & Business Reality Breakdowns",
        client: "Consumer Founder Series",
        category: "Thought Leadership",
        metric: "4.2X Watch Time",
        metricLabel: "Retention Lift",
        imageSrc:
          videos.reel10FmcgProfitRealityFab14?.thumbnailUrl ||
          "/images/services/content-strategy.jpg",
        imageAlt: "Business profit breakdown video",
        videoSrc: videos.reel10FmcgProfitRealityFab14?.videoUrl,
        poster: videos.reel10FmcgProfitRealityFab14?.thumbnailUrl,
        href: "/services/content-strategy",
        description:
          "Turned everyday industry expertise into sharp, shareable founder commentary.",
        deliverables: ["Hook Scripting", "Talking Head", "Inbound CTA"],
      },
      {
        id: "pb-ops",
        title: "Operational Reality & Inspection Series",
        client: "Chulbul QSR • Founder Series",
        category: "Operations & Trust",
        metric: "3X Revenue",
        metricLabel: "Brand Scale",
        imageSrc:
          videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl ||
          "/images/services/social-media.jpg",
        imageAlt: "Founder surprise outlet inspection video",
        videoSrc: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.videoUrl,
        poster: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl,
        href: "/services/restaurant",
        description:
          "Documented real standards and founder inspections to build public trust and franchise demand.",
        deliverables: ["Voice Capture", "Field Reels", "Franchise Authority"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Clear answers on your time commitment, voice accuracy, platforms, and inbound timeline.",
    ctaText: "Get Your Free Authority Plan",
    ctaHref: "/contact",
    items: [
      {
        id: "faq-pb-1",
        number: "01",
        question: "How much does personal branding cost?",
        answer:
          "Across India, done-for-you founder branding typically ranges from ₹45,000 to ₹1,20,000/month depending on whether you run LinkedIn-only ghostwriting or full multi-platform video shoots across Instagram, LinkedIn, and YouTube. We scope your exact retainer after building your Free Authority Plan.",
      },
      {
        id: "faq-pb-2",
        number: "02",
        question: "How much of my time does this take?",
        answer:
          "A short 30-minute voice-capture interview every two weeks, plus minutes a week to approve content. We do the scripting, filming, editing, and publishing.",
      },
      {
        id: "faq-pb-3",
        number: "03",
        question: "Will it actually sound like me?",
        answer:
          "Yes. We capture your real voice, phrasing, and stories first—and you approve every post and reel before it goes live.",
      },
      {
        id: "faq-pb-4",
        number: "04",
        question: "Which platforms do you cover?",
        answer:
          "Primarily LinkedIn, Instagram Reels, and YouTube Shorts, with optional X/Threads and founder newsletters. We focus where your buyers actually make decisions.",
      },
      {
        id: "faq-pb-5",
        number: "05",
        question: "Do you reply to comments and DMs?",
        answer:
          "Yes. We can manage comment engagement and set up DM/lead-magnet workflows so profile visitors convert into booked calls.",
      },
      {
        id: "faq-pb-6",
        number: "06",
        question: "When do enquiries start?",
        answer:
          "Profile conversion lifts in weeks 2–4 once your bio and pinned proof are rebuilt. Compounding inbound enquiries typically accelerate within the first 45–90 days.",
      },
    ],
  },
  close: {
    eyebrow: "FREE 30-DAY AUTHORITY PLAN",
    headline: "Get Your Free Authority Plan before you commit.",
    subline:
      "We audit your profile, map your positioning angle, and share custom hook & content mock-ups. A senior strategist replies within one working day.",
    ctaLabel: "Get Your Free Authority Plan",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to get my Free Personal Branding Authority Plan.",
  },
};

export const WEBSITE_DEVELOPMENT_DATA: ServiceData = {
  slug: "website-development",
  name: "Website Development",
  metaTitle: "Website Development Built to Convert | The Digital Pillar",
  metaDescription:
    "A website that looks the part and brings the business. Fast, modern sites designed to turn visitors into enquiries.",
  hero: {
    tag: "WEBSITE DEVELOPMENT",
    titleLine1: "A website that looks the part",
    titleLine2: "and brings the business.",
    headlineHighlight: "brings the business.",
    subtitle:
      "Fast, modern sites designed to turn visitors into enquiries.",
    bannerImage:
      "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/website-work-1.webp?tr=w-1440",
    bannerAlt: "Custom high-converting websites built by The Digital Pillar",
    primaryCtaLabel: "Get a free website plan",
    secondaryCtaLabel: "Instant Website Estimate",
    secondaryCtaHref: "#website-estimator",
    media: [
      {
        id: "web-hero-left",
        type: "image",
        src: "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/website-work-1.webp?tr=w-1440",
        alt: "Bespoke portfolio and digital product design",
      },
      {
        id: "web-hero-middle",
        type: "image",
        src: "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/website-work-3.webp?tr=w-1440",
        alt: "High-conversion digital architecture platform",
      },
      {
        id: "web-hero-right",
        type: "image",
        src: "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/website-work-2.webp?tr=w-1440",
        alt: "Immersive creative studio flagship",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "99/100", label: "Lighthouse speed (Royal Tasta)" },
      { value: "< 1s", label: "average load time" },
      { value: "+240%", label: "inquiry velocity (Bad House)" },
      { value: "4–6 wks", label: "typical launch delivery" },
    ],
    postureNote:
      "First step: Free website plan & homepage conversion review • Fixed-scope custom builds with full ownership.",
  },
  marquee: {
    text: "WEBSITES BUILT TO CONVERT",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Designed around enquiries, not templates",
    pricePosture: {
      label: "FREE WEBSITE PLAN FIRST",
      detail:
        "Start with a free site structure and conversion plan. You receive a clear fixed-scope quote and launch date before any build begins.",
    },
    cards: [
      {
        title: "Design",
        description:
          "A clean, premium look built around your brand, not a template everyone has.",
      },
      {
        title: "Build",
        description:
          "Fast, mobile first pages that load quickly and work everywhere.",
      },
      {
        title: "Conversion",
        description:
          "Every page built to guide the visitor to enquire or buy.",
      },
      {
        title: "Launch and handover",
        description:
          "Set live, tracked, and handed to you with full access.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "Built to convert, not just to look good.",
    body: "A pretty site that does not bring enquiries is a waste of money. We design around the single action you want visitors to take, then build it fast and clean so it loads quickly and ranks well. The look follows the goal.",
    oldWay: {
      label: "THE USUAL (FREELANCER / TEMPLATE)",
      text: "A slow template site that looks fine and converts no one.",
      points: [
        "Bloated themes that take 4+ seconds to load on mobile",
        "Pretty visuals with buried calls-to-action and weak messaging",
        "No conversion tracking or easy editing after launch",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A fast, custom build designed around one action and set up to rank.",
      points: [
        "Sub-second mobile performance and clean search foundations",
        "Copy, proof, and CTA hierarchy engineered around enquiries",
        "Full code, domain, and CMS handover with a clear guide",
      ],
    },
  },
  valueProposition: {
    headline: "Built to convert, not just to look good.",
    card1: {
      title: "Custom Design & Build",
      description: "Mobile-first pages built around your brand.",
    },
    card2: {
      title: "Conversion & Handover",
      description: "Guided enquiry flows with full ownership.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "99/100",
      metricLabel: "PageSpeed",
      title: "Performance Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four transparent milestones from page map to live tracked handover.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step web development workflow",
    ctaText: "Get a free website plan",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Plan",
        description:
          "We map your pages, your goal, and the action each page drives.",
      },
      {
        number: "02",
        title: "Design",
        description: "A premium layout in your brand, approved before we build.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Fast, mobile first, and set up for search from day one.",
      },
      {
        number: "04",
        title: "Launch",
        description:
          "Live, tracked, and handed over with full access and a short guide.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Bad House Studio & Royal Tasta",
    metric: "+240% Enquiries",
    metricLabel: "Inquiry velocity lift & 99/100 Lighthouse performance",
    summary:
      "Replaced generic digital presence with custom, high-speed Next.js flagships that lifted enquiry velocity by 240% (Bad House) and hit 99/100 performance (Royal Tasta).",
    sectorsLine: "Luxury Couture, Creative Studios, Agencies, Real Estate, Hospitality",
    industryTabs: [
      {
        industry: "Creative & Studios",
        client: "Bad House",
        metric: "+240% Enquiries",
        summary: "Custom portfolio platform engineered for high-intent client inquiries.",
      },
      {
        industry: "Luxury Couture",
        client: "Royal Tasta",
        metric: "99/100 Speed",
        summary: "Sub-second flagship storefront with appointment booking built in.",
      },
      {
        industry: "Agencies & B2B",
        client: "Prodigy Media",
        metric: "60 FPS Motion",
        summary: "Conversion-led service site with zero layout shift across devices.",
      },
    ],
  },
  featuredWork: {
    layout: "laptop-scroll",
    tag: "SITES WE HAVE BUILT",
    headline: "Live digital flagships",
    subtitle: "Inspect the live websites we designed, engineered, and launched.",
    items: [
      {
        id: "royal-tasta",
        title: "Royal Tasta Flagship Experience",
        category: "Bridal & Groom Couture",
        client: "Royal Tasta",
        href: "https://www.royaltasta.com/",
        liveUrl: "https://www.royaltasta.com/",
        objectFit: "contain",
        metric: "99/100",
        metricLabel: "Lighthouse Performance",
        imageSrc:
          "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/royal-tasta-website.jpg",
        imageAlt: "Royal Tasta luxury bridal and groom couture website",
        deliverables: ["Custom UI", "Appointment Flow", "Sub-Second Load"],
        description:
          "Luxury couture website built around seamless private appointment bookings.",
        span: "full",
      },
      {
        id: "badhouse",
        title: "Bad House Studio Platform",
        category: "Brand & Design Studio",
        client: "Bad House",
        href: "https://badhouse.in/",
        liveUrl: "https://badhouse.in/",
        objectFit: "contain",
        metric: "+240%",
        metricLabel: "Inquiry Velocity",
        imageSrc:
          "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/badhouse-website.jpg",
        imageAlt: "Bad House creative studio website",
        deliverables: ["Brand UI", "Kinetic Motion", "Lead Conversion"],
        description:
          "High-impact studio flagship built to convert creative direction traffic into enquiries.",
        span: "full",
      },
      {
        id: "prodigy-media",
        title: "Prodigy Media Flagship",
        category: "Agency Platform",
        client: "Prodigy Media",
        href: "https://www.prodigymedia.in/",
        liveUrl: "https://www.prodigymedia.in/",
        objectFit: "contain",
        metric: "60 FPS",
        metricLabel: "Interaction Smoothness",
        imageSrc:
          "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/web-design/prodigy-media-website.jpg",
        imageAlt: "Prodigy Media website",
        deliverables: ["Responsive System", "Conversion Architecture", "Zero Shift"],
        description:
          "Fast, modern agency site engineered around clear service positioning and enquiries.",
        span: "full",
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Plain answers on timelines, self-editing, copywriting, SEO, and post-launch care.",
    ctaText: "Get a free website plan",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-wd-1",
        number: "01",
        question: "How long does a site take?",
        answer:
          "Most sites launch within a few weeks, depending on size. We confirm a date in the plan.",
      },
      {
        id: "faq-wd-2",
        number: "02",
        question: "Will I be able to edit it myself?",
        answer:
          "Yes. We build it so you can update text and images easily, and we hand over full access.",
      },
      {
        id: "faq-wd-3",
        number: "03",
        question: "Do you write the content?",
        answer:
          "We can write and design it, or build around content you provide.",
      },
      {
        id: "faq-wd-4",
        number: "04",
        question: "Is SEO included?",
        answer:
          "Every site is built on clean, search ready foundations. Ongoing SEO is a separate service.",
      },
      {
        id: "faq-wd-5",
        number: "05",
        question: "How much do custom website development services cost?",
        answer:
          "Every project is scoped to your business goals, but most custom engagements fall between ₹1.5L and ₹6L+ depending on page count, custom functionality, and integrations. Use our Instant Website Estimate above for an immediate range.",
      },
      {
        id: "faq-wd-6",
        number: "06",
        question: "Do you maintain it after launch?",
        answer: "Yes, we offer ongoing care, SEO, and CRO plans if you want us to keep it updated and improving.",
      },
    ],
  },
  close: {
    eyebrow: "LET'S BUILD SOMETHING BETTER",
    headline: "Ready for a Website That Works Harder?",
    subline:
      "We map your pages and conversion flow in a free strategy session before you commit. We reply within one working day.",
    ctaLabel: "Book A Strategy Session",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to book a website strategy session.",
  },
};

export const AI_AUTOMATION_DATA: ServiceData = {
  slug: "ai-automation",
  name: "AI Automation",
  metaTitle: "AI Automation & Instant Lead Response | The Digital Pillar",
  metaDescription:
    "Let the busywork run itself. Automations that reply to every lead in seconds, book calls while you sleep, and connect your existing tools.",
  hero: {
    tag: "AI AUTOMATION & SYSTEMS",
    titleLine1: "We systemize and automate",
    titleLine2: "businesses for profitable scale.",
    headlineHighlight: "for profitable scale.",
    subtitle:
      "We audit your operations, connect your existing tools, and ship done-for-you AI automations—replying to every lead in under 15 seconds and eliminating repetitive manual work.",
    bannerImage: "/why-choose-us.jpg",
    bannerAlt: "AI automation workflows and instant lead response",
    primaryCtaLabel: "Free Automation Audit",
    secondaryCtaLabel: "See client results",
    secondaryCtaHref: "#ai-case-studies",
    media: [
      {
        id: "ai-hero-left",
        type: "video",
        src: videos.aQovaAiEditsBatch4?.videoUrl || "",
        poster: videos.aQovaAiEditsBatch4?.thumbnailUrl || "/why-choose-us.jpg",
        alt: "Automated content and ad workflows",
      },
      {
        id: "ai-hero-middle",
        type: "video",
        src: videos.gQovaAiEditsBatch4?.videoUrl || "",
        poster: videos.gQovaAiEditsBatch4?.thumbnailUrl || "",
        alt: "Autonomous lead routing architecture",
      },
      {
        id: "ai-hero-right",
        type: "video",
        src: videos.productEnergy?.videoUrl || "",
        poster: videos.productEnergy?.thumbnailUrl || "/hero-bg.jpg",
        alt: "High-speed pipeline deployment",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "< 15s", label: "lead response speed" },
      { value: "10X", label: "operational efficiency lift" },
      { value: "+85%", label: "automated 5-star reviews (RMH)" },
      { value: "7–14d", label: "live workflow deployment" },
    ],
    postureNote:
      "First step: Free workflow audit • Built on your own accounts and tools with full access.",
  },
  marquee: {
    text: "AI AUTOMATION & LEAD SYSTEMS",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Practical automations that save hours and leads",
    pricePosture: {
      label: "FREE AUTOMATION AUDIT",
      detail:
        "We show you the exact workflow worth automating first in a free audit. One-time setup with optional support if you want changes later.",
    },
    cards: [
      {
        title: "Lead response",
        description:
          "Every enquiry gets an instant reply and a next step, day or night.",
      },
      {
        title: "Booking flows",
        description:
          "Leads move straight to a booked call without back and forth.",
      },
      {
        title: "Follow up",
        description:
          "Automatic reminders and nudges so warm leads do not go cold.",
      },
      {
        title: "Internal automation",
        description:
          "The repetitive tasks your team does by hand, handled quietly in the background.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "No lead left waiting.",
    body: "Most businesses lose leads simply by replying too slowly. We build flows that respond the moment someone enquires, qualify them, and book the call, so you capture interest at the exact moment it is highest, without hiring for it.",
    oldWay: {
      label: "THE USUAL",
      text: "Leads wait hours for a reply and the team drowns in repetitive tasks.",
      points: [
        "Enquiries sit unread in forms, DMs, or WhatsApp overnight",
        "Manual copy-pasting between ad leads, sheets, and CRM",
        "Warm prospects go cold because nobody followed up twice",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "Instant replies, booked calls, and the busywork running itself in the background.",
      points: [
        "WhatsApp, CRM, and calendar connected in under 15 seconds",
        "Deterministic guardrails and human handoff when needed",
        "Built on your own accounts — tested, documented, and owned by you",
      ],
    },
  },
  valueProposition: {
    headline: "No lead left waiting.",
    card1: {
      title: "Instant Lead Response",
      description: "Day or night replies that qualify and book calls automatically.",
    },
    card2: {
      title: "Connected Existing Tools",
      description: "WhatsApp, CRM, and calendar synced without replacing your stack.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "< 15s",
      metricLabel: "Response Time",
      title: "Speed Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four clean steps to map leaks, connect your tools, and hand over a tested system.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step AI automation process",
    ctaText: "Book a free automation audit",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Audit",
        description: "We map where your time goes and where leads leak.",
      },
      {
        number: "02",
        title: "Design",
        description: "We pick the few automations that will save the most.",
      },
      {
        number: "03",
        title: "Build",
        description: "We set them up and connect your existing tools.",
      },
      {
        number: "04",
        title: "Hand over",
        description:
          "Tested, documented, and running, with support if you need changes.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "RMH Foods Group & Real Estate Lead Pipelines",
    metric: "< 15s Response",
    metricLabel: "Instant WhatsApp routing & +85% automated 5-star reviews",
    summary:
      "Automated WhatsApp lead responses, table booking sync, and post-visit review capture — cutting response delays to under 15 seconds while lifting 5-star reviews by 85%.",
    sectorsLine: "Hospitality & Restaurants, Real Estate, D2C Brands, Local Service Businesses",
    industryTabs: [
      {
        industry: "Hospitality",
        client: "RMH Foods Group",
        metric: "+85% Reviews",
        summary: "Automated review funnel, table booking sync, and VIP guest tagging.",
      },
      {
        industry: "Real Estate",
        client: "Pune Property Pipelines",
        metric: "< 15s Reply",
        summary: "Instant WhatsApp qualification and CRM sales-rep auto-dispatch.",
      },
      {
        industry: "D2C & Growth Teams",
        client: "Qova Creative Ops",
        metric: "50+ Ads/Mo",
        summary: "Automated script hooking and batch variation workflows.",
      },
    ],
  },
  featuredWork: {
    layout: "cards-inline",
    tag: "WHAT WE AUTOMATE",
    headline: "Automations running in production",
    subtitle: "Lead response, booking sync, review capture, and internal workflows.",
    items: [
      {
        id: "ai-work-1",
        title: "Instant WhatsApp Lead Qualification & Routing",
        category: "LEAD RESPONSE",
        imageSrc: "/stichora-app.jpg",
        imageAlt: "CRM Automation System",
        videoSrc: videos.aQovaAiEditsBatch4?.videoUrl,
        poster: videos.aQovaAiEditsBatch4?.thumbnailUrl,
        client: "Real Estate Pipelines",
        deliverables: ["Instant WhatsApp Reply", "CRM Scoring", "Rep Auto-Dispatch"],
        metric: "< 15s",
        metricLabel: "Response Speed",
        description:
          "Captures every ad and web enquiry on WhatsApp within seconds and books site visits.",
      },
      {
        id: "ai-work-2",
        title: "Hospitality Booking & 5-Star Review Funnel",
        category: "BOOKING & REVIEWS",
        imageSrc: "/why-choose-us.jpg",
        imageAlt: "Hospitality Automation",
        videoSrc: videos.reelNo3?.videoUrl,
        poster: videos.reelNo3?.thumbnailUrl,
        client: "RMH Foods Group",
        deliverables: ["Review Funnel", "Table Booking Sync", "Guest Tagging"],
        metric: "+85%",
        metricLabel: "5-Star Reviews",
        description:
          "Turns every completed guest visit into an automated feedback and review request.",
      },
      {
        id: "ai-work-3",
        title: "Creative & Campaign Iteration Pipeline",
        category: "INTERNAL WORKFLOWS",
        imageSrc: "/stichora-stone.jpg",
        imageAlt: "Generative workflow pipeline",
        videoSrc: videos.gQovaAiEditsBatch4?.videoUrl,
        poster: videos.gQovaAiEditsBatch4?.thumbnailUrl,
        client: "DTC Growth Teams",
        deliverables: ["Automated Scripting", "Batch Variants", "Asset Routing"],
        metric: "50+ Ads/Mo",
        metricLabel: "Team Output",
        description:
          "Removes repetitive manual handoffs between briefs, scripts, and ad uploads.",
      },
      {
        id: "ai-work-4",
        title: "Ad Pacing & Spend Guardrail Alerts",
        category: "REPORTING OPS",
        imageSrc: "/images/services/paid-ads.jpg",
        imageAlt: "Ad Budget Monitor",
        videoSrc: videos.productEnergy?.videoUrl,
        poster: videos.productEnergy?.thumbnailUrl,
        client: "E-Commerce Accounts",
        deliverables: ["Anomaly Alerts", "Daily Summaries", "Zero Manual Sheets"],
        metric: "10X",
        metricLabel: "Reporting Speed",
        description:
          "Automated daily KPI snapshots and anomaly warnings sent straight to your team.",
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Plain answers on technical skill, existing tools, data safety, and setup.",
    ctaText: "Book a free automation audit",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-ai-1",
        number: "01",
        question: "Do I need technical knowledge?",
        answer: "No. We build it and hand it over with a simple guide.",
      },
      {
        id: "faq-ai-2",
        number: "02",
        question: "Will it work with the tools I already use?",
        answer:
          "Yes. We connect to your existing systems rather than replacing them.",
      },
      {
        id: "faq-ai-3",
        number: "03",
        question: "Is this a one time setup or ongoing?",
        answer:
          "Setup is one time. We offer support if you want changes later.",
      },
      {
        id: "faq-ai-4",
        number: "04",
        question: "Is my data safe?",
        answer:
          "Yes. We set up automations on your own accounts and tools, with your access.",
      },
      {
        id: "faq-ai-5",
        number: "05",
        question: "What is the first thing worth automating?",
        answer:
          "Usually lead response. We tell you in the audit, based on your business.",
      },
    ],
  },
  close: {
    eyebrow: "FREE AUTOMATION AUDIT",
    headline: "Ready to stop losing leads to slow replies?",
    subline:
      "We map your lead flow and manual bottlenecks in a free 20-minute audit. We reply within one working day.",
    ctaLabel: "Book a free automation audit",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free automation audit.",
  },
};

export const BRANDING_DESIGN_DATA: ServiceData = {
  slug: "branding-design",
  name: "Branding and Design",
  metaTitle: "Branding & Visual Identity Systems | The Digital Pillar",
  metaDescription:
    "Logos, identity, and a full design system that make your business feel established and worth the price, from the first glance.",
  hero: {
    tag: "BRANDING AND DESIGN",
    titleLine1: "A brand that looks like",
    titleLine2: "it belongs at the top.",
    headlineHighlight: "belongs at the top.",
    subtitle:
      "Logos, identity, and a full design system that make your business feel established and worth the price, from the first glance.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Brand identity systems and visual craft",
    primaryCtaLabel: "Book a free brand consult",
    secondaryCtaLabel: "See our identities",
    media: [
      {
        id: "branding-hero-left",
        type: "video",
        src: videos.ela03?.videoUrl || "",
        poster: videos.ela03?.thumbnailUrl || "/stichora-stone.jpg",
        alt: "Luxury brand identity craft video",
      },
      {
        id: "branding-hero-middle",
        type: "video",
        src: videos.reel13BrandingImplementationFab14?.videoUrl || videos.ela03?.videoUrl || "",
        poster:
          videos.reel13BrandingImplementationFab14?.thumbnailUrl ||
          videos.ela03?.thumbnailUrl ||
          "",
        alt: "Brand implementation and design system motion",
      },
      {
        id: "branding-hero-right",
        type: "video",
        src: videos.saareeReel0120May?.videoUrl || "",
        poster: videos.saareeReel0120May?.thumbnailUrl || "/stichora.jpg",
        alt: "Visual identity and craft architecture video",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "120+", label: "brands elevated" },
      { value: "4.8/5", label: "client rating" },
      { value: "250+", label: "projects delivered" },
      { value: "10+ yrs", label: "designing brands" },
    ],
    postureNote:
      "First step: Free 20-minute brand consult • Fixed-price identity packages with complete files and brand guide.",
  },
  marquee: {
    text: "BRANDING & IDENTITY SYSTEMS",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "A full identity system, not just a logo file",
    pricePosture: {
      label: "FREE 20-MIN BRAND CONSULT",
      detail:
        "We review your current brand perception and recommend either a light refresh or full identity sprint with a clear timeline up front.",
    },
    cards: [
      {
        title: "Logo and identity",
        description:
          "A mark and a look built to last, not a trend that dates in a year.",
      },
      {
        title: "Brand system",
        description:
          "Colours, type, and rules so everything you make looks like one brand.",
      },
      {
        title: "Collateral",
        description:
          "The pieces you use daily, from social templates to packaging, in your look.",
      },
      {
        title: "Brand guide",
        description:
          "A simple document so anyone can keep the brand consistent.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "How you look is what you are worth.",
    body: "People decide what to pay you in the first few seconds, before they read a word. A sharp, consistent brand lets you charge more and be taken seriously. We build the whole system, not just a logo, so you look established everywhere you show up.",
    oldWay: {
      label: "THE CHEAP ROUTE",
      text: "A one off logo with no system, so everything after it looks different.",
      points: [
        "Every social post, deck, and menu looks made by a different person",
        "Trendy marks that feel dated within twelve months",
        "Zero rules for typography, spacing, or packaging",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A full identity and rules, so your brand looks consistent and premium everywhere.",
      points: [
        "Direction approved before any final detail is locked",
        "Print, packaging, and digital templates built together",
        "A practical brand playbook anyone on your team can follow",
      ],
    },
  },
  valueProposition: {
    headline: "How you look is what you are worth.",
    card1: {
      title: "Logo & Brand System",
      description: "Marks, colours, type, and rules built to last.",
    },
    card2: {
      title: "Collateral & Brand Guide",
      description: "Packaging, social kits, and a clear brand playbook.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "4.8/5",
      metricLabel: "Client Rating",
      title: "Craft Delivered",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four transparent steps from perception audit to every final file and brand guide.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step branding workflow",
    ctaText: "Book a free brand consult",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Consult",
        description:
          "We learn your business, your market, and the perception you want.",
      },
      {
        number: "02",
        title: "Direction",
        description:
          "We show the look and feel before any detail is finalised.",
      },
      {
        number: "03",
        title: "Design",
        description: "Logo, colours, type, and the system around them.",
      },
      {
        number: "04",
        title: "Deliver",
        description:
          "Every file you need, plus a guide to keep it consistent.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Armani Exchange & Chulbul QSR Rollout",
    metric: "3.1M Impressions",
    metricLabel: "Consistent physical + digital identity across touchpoints",
    summary:
      "Delivered cohesive visual systems across physical store environments, packaging, and digital campaigns — helping brands command higher perceived value from first glance.",
    sectorsLine: "Luxury Fashion, QSR & Hospitality, Real Estate Developments, Consumer D2C",
    industryTabs: [
      {
        industry: "Hospitality & QSR",
        client: "Chulbul QSR",
        metric: "5+ Outlets Unified",
        summary: "End-to-end physical signage, packaging, and digital identity rollout.",
      },
      {
        industry: "Luxury Fashion",
        client: "Armani Exchange & Ela",
        metric: "3.1M Impressions",
        summary: "Editorial visual direction bridging physical garments and digital campaigns.",
      },
      {
        industry: "Real Estate",
        client: "Paradise Group",
        metric: "₹120Cr+ Inventory",
        summary: "High-trust brand presentation across township films and buyer touchpoints.",
      },
    ],
  },
  featuredWork: {
    layout: "bento",
    tag: "OUR IDENTITIES",
    headline: "Identities built to command trust",
    subtitle: "Physical and digital brand systems crafted for lasting category presence.",
    items: [
      {
        id: "branding-implementation",
        title: "Physical & Digital Brand Implementation",
        category: "Brand Systems",
        metric: "5+ Locations",
        metricLabel: "Turnkey Rollout",
        imageSrc: videos.reel13BrandingImplementationFab14?.thumbnailUrl || "/stichora-stone.jpg",
        imageAlt: "Turnkey brand implementation across physical spaces and digital interfaces",
        videoSrc: videos.reel13BrandingImplementationFab14?.videoUrl,
        poster: videos.reel13BrandingImplementationFab14?.thumbnailUrl,
        href: "/services/restaurant",
        span: "full",
      },
      {
        id: "branding-armani",
        title: "Ela Couture Editorial Identity",
        category: "Luxury Fashion",
        metric: "1.8M Views",
        metricLabel: "Campaign Reach",
        imageSrc: videos.ela03?.thumbnailUrl || "/stichora.jpg",
        imageAlt: "Ela Couture luxury fashion editorial identity",
        videoSrc: videos.ela03?.videoUrl,
        poster: videos.ela03?.thumbnailUrl,
        href: "/services/fashion",
        span: "half",
      },
      {
        id: "branding-heritage",
        title: "Heritage Atelier Identity & Craft",
        category: "Textile Craft",
        metric: "1.4M Reach",
        metricLabel: "Organic Views",
        imageSrc: videos.saareeReel0120May?.thumbnailUrl || "/stichora-dark.jpg",
        imageAlt: "Handloom heritage silk architecture and craft",
        videoSrc: videos.saareeReel0120May?.videoUrl,
        poster: videos.saareeReel0120May?.thumbnailUrl,
        href: "/services/fashion",
        span: "portrait",
      },
      {
        id: "branding-couture",
        title: "Contemporary Couture Visual Universe",
        category: "Creative Direction",
        metric: "1.8M Reach",
        metricLabel: "Collection Impact",
        imageSrc: videos.ela01?.thumbnailUrl || "/stichora-app.jpg",
        imageAlt: "Ela contemporary couture visual identity",
        videoSrc: videos.ela01?.videoUrl,
        poster: videos.ela01?.thumbnailUrl,
        href: "/services/fashion",
        span: "full",
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Plain answers on timelines, deliverables, brand refreshes, and collateral.",
    ctaText: "Let's talk",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-b-1",
        number: "01",
        question: "Do I only get a logo?",
        answer:
          "No. You get a full identity system — logo variations, color palette, typography hierarchy, graphic motifs, and a practical brand playbook so everything you make stays consistent.",
      },
      {
        id: "faq-b-2",
        number: "02",
        question: "How long does a brand identity project take?",
        answer:
          "Most brand identity sprints run 4 to 8 weeks depending on scope (strategy, logo system, collateral, and brand playbook). Light refreshes take 2 to 4 weeks, and we confirm a clear timeline up front.",
      },
      {
        id: "faq-b-3",
        number: "03",
        question: "Can you refresh my existing brand instead of starting over?",
        answer:
          "Yes. We handle both full ground-up rebrands and targeted visual refreshes that modernize your identity without losing existing market equity.",
      },
      {
        id: "faq-b-4",
        number: "04",
        question: "What files and guidelines will I receive?",
        answer:
          "Every vector and raster format needed for print and digital (SVG, EPS, PDF, PNG), font & color specs (HEX, RGB, CMYK), plus a complete Brand Playbook.",
      },
      {
        id: "faq-b-5",
        number: "05",
        question: "Do you design packaging, signage, and social collateral too?",
        answer:
          "Yes. We design the daily touchpoints your customers see — packaging dielines, store graphics, pitch decks, stationery, and editable social templates.",
      },
    ],
  },
  close: {
    eyebrow: "BRANDING & IDENTITY STUDIO",
    headline: "Ready to build a brand that belongs at the top?",
    subline:
      "Tell us where your brand stands today and what you're building next. We reply within one working day with a clear scope and timeline.",
    ctaLabel: "Let's talk",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to talk about Branding & Design for my business.",
  },
};

export const CONTENT_CREATION_DATA: ServiceData = {
  slug: "content-creation",
  name: "Content Strategy",
  metaTitle: "Content Strategy Services | The Digital Pillar",
  metaDescription:
    "Content strategy and production services great brands trust. Combining KOB topic analysis, art-directed shoots, and GEO-ready content to drive compounding pipeline and ROI.",
  showSignature: true,
  showIndustryProofWithBento: true,
  hero: {
    tag: "CONTENT STRATEGY",
    titleLine1: "Content strategy",
    titleLine2: "great brands trust.",
    headlineHighlight: "great brands trust.",
    subtitle:
      "Anybody can create content. We drive strategic results—combining KOB topic analysis, art-directed photo & video shoots, and GEO optimization to turn content into measurable pipeline.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Strategic content creation and cinema-grade brand shoots",
    primaryCtaLabel: "Let's Talk",
    secondaryCtaLabel: "See our work",
    media: [
      {
        id: "cc-hero-left",
        type: "video",
        badge: "EDITORIAL",
        src: videos.ela01?.videoUrl || "",
        poster: videos.ela01?.thumbnailUrl || "/images/services/creator-content.jpg",
        alt: "High-fashion editorial production",
      },
      {
        id: "cc-hero-middle",
        type: "video",
        badge: "COMMERCIAL",
        src: videos.tunics03?.videoUrl || "",
        poster: videos.tunics03?.thumbnailUrl || "",
        alt: "Tunics commercial fashion reel",
      },
      {
        id: "cc-hero-right",
        type: "video",
        badge: "HERITAGE",
        src: videos.saareeReel0120May?.videoUrl || "",
        poster: videos.saareeReel0120May?.thumbnailUrl || "/images/services/creator-content.jpg",
        alt: "Heritage apparel film",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "₹14Cr+", label: "client pipeline & traffic value driven" },
      { value: "10M+", label: "organic views delivered" },
      { value: "3.4x", label: "average content ROI in 6 months" },
      { value: "120+", label: "brands & content libraries scaled" },
    ],
    postureNote:
      "Strategy + Shoot sprints starting at ₹45,000 • Get a free Content ROI Analysis before you commit.",
  },
  marquee: {
    text: "CONTENT STRATEGY & PRODUCTION",
    repeat: 6,
  },
  subServices: {
    eyebrow: "CONTENT STRATEGY & PRODUCTION",
    headline: "Strategy that pays the bills. Content that wins.",
    subtitle:
      "Winning content isn't just posts or text—it is strategy, art direction, and buyer intent working together to compound reach and revenue.",
    items: [
      {
        title: "KOB (Value-to-Effort) Analysis",
        description:
          "Our audience-first research weighs revenue value and commercial intent against competition—delivering 50–200 high-ROI topics and hooks before a single frame is shot.",
        icon: "target",
        platforms: ["KOB Matrix", "Buyer Intent"],
      },
      {
        title: "Art Direction & Shoot Production",
        description:
          "We replace generic stock visuals with cinema-grade Reels, product photography, and brand films captured in one focused production sprint.",
        icon: "video",
        platforms: ["Reels & Video", "Brand Stills"],
      },
      {
        title: "Content Hub & UX Design",
        description:
          "We audit your content architecture, landing flows, and visual hierarchy so every high-traffic asset converts readers and viewers into qualified leads.",
        icon: "layers",
        platforms: ["Content Hubs", "CRO & UX"],
      },
      {
        title: "GEO & AI Search Optimization",
        description:
          "Structure your brand stories, topical authority, and scripts to get cited and recommended across ChatGPT, Perplexity, Gemini, and Google AI Overviews.",
        icon: "sparkles",
        platforms: ["AI Search", "GEO"],
      },
      {
        title: "Content Audits & Refresh Roadmaps",
        description:
          "We diagnose where organic growth is stalling, consolidate overlapping pages, and refresh high-intent assets for fast pipeline recovery.",
        icon: "search",
        platforms: ["Content Audit", "Quick Wins"],
      },
      {
        title: "Internal Team Enablement",
        description:
          "Detailed post outlines, hook playbooks, and editorial QA feedback for your in-house creators so your team can execute at agency standard.",
        icon: "share",
        platforms: ["Playbooks", "Team Training"],
      },
    ],
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Not just a shoot—a complete content growth system",
    pricePosture: {
      label: "FREE CONTENT ROI ANALYSIS",
      detail:
        "We audit your current content, map high-ROI KOB opportunities, and scope your strategy + shoot roadmap before you spend a rupee.",
    },
    cards: [
      {
        title: "KOB Topic & Hook Matrix",
        description:
          "50–200 prioritized topics scored by traffic value, buyer intent, and ranking or viral feasibility.",
      },
      {
        title: "90-Day Editorial Roadmap",
        description:
          "A sequenced calendar linking search, social, and ad creative around pipeline—not random posting.",
      },
      {
        title: "Art-Directed Shoot Library",
        description:
          "15–30 Reels and 50+ retouched stills captured in one planned day, sized for ads, feeds, and web.",
      },
      {
        title: "GEO & Conversion Packaging",
        description:
          "Every asset delivered edited, captioned, and structured for both human conversion and AI discovery.",
      },
    ],
  },
  process: {
    eyebrow: "OUR PROCESS",
    headline: "A 5-Step Engine From KOB Research to Compounding ROI",
    subtitle:
      "We diagnose what actually moves pipeline first, then design, shoot, and package a content library built to rank, convert, and scale.",
    ctaText: "Get a free ROI analysis",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "KOB & Buyer Diagnostic",
        description:
          "We audit competitors, search and social demand, and run KOB Analysis to isolate high-value, low-difficulty topics tied to revenue.",
        icon: "audit",
        outcome: "KOB Topic Matrix & Competitor Gap Audit",
      },
      {
        number: "02",
        title: "Content Hub & Art Direction",
        description:
          "Before filming, we define your visual look, content hub layout, and exact shot list so every asset has a clear commercial job.",
        icon: "creative",
        outcome: "Visual Moodboard & Shot / Hook List",
      },
      {
        number: "03",
        title: "Focused Shoot Sprint",
        description:
          "Our crew captures Reels, commercial cuts, and brand photography in one efficient production day—on location or in studio.",
        icon: "launch",
        outcome: "Cinema Video & Product / Brand Stills",
      },
      {
        number: "04",
        title: "Post-Production & GEO Packaging",
        description:
          "Color-graded edits, hook variants, captions, and SEO/GEO structuring delivered in 5–7 days, organized by funnel stage.",
        icon: "tracking",
        outcome: "Ad & Reel Cuts + GEO/SEO Outlines",
      },
      {
        number: "05",
        title: "ROI Attribution & Scale",
        description:
          "We track pipeline, qualified enquiries, and traffic value—doubling down on winning formats and refreshing top performers.",
        icon: "scale",
        outcome: "ROI Dashboard & Next-Quarter Roadmap",
      },
    ],
  },
  signature: {
    eyebrow: "QUALIFICATION",
    methodName: "The KOB + TDP Growth System",
    headline: "Built for brands that measure content in pipeline, not vanity likes.",
    body: "We combine Siege-style KOB economics with art-directed production. Here is how to know if we are the right strategic partner for your next stage of growth.",
    oldWay: {
      label: "WE'RE NOT A FIT IF...",
      text: "You only want high-volume posting without strategic prioritization.",
      points: [
        "Your primary goal is chasing every vanity view or generic traffic spike",
        "You want a cookie-cutter 30-post checklist without buyer research",
        "You measure content success by publishing velocity instead of pipeline",
      ],
    },
    ourWay: {
      label: "WE'RE A GREAT FIT IF...",
      text: "You want strategy grounded in buyer economics and art-directed production that compounds.",
      points: [
        "You care more about qualified demand and revenue than views for their own sake",
        "You want KOB-prioritized topics that balance quick wins with long-term authority",
        "You are ready to replace generic stock visuals with unmistakable brand storytelling",
      ],
    },
  },
  comparison: {
    eyebrow: "WHY THE DIGITAL PILLAR",
    headline: "Strategic Content Engine vs. In-House vs. Generic Agency",
    subtitle:
      "See why growth-stage brands pair our KOB strategy + in-house production studio instead of assembling fragmented freelancers.",
    usLabel: "The Digital Pillar",
    inHouseLabel: "In-House Team",
    typicalAgencyLabel: "Generic Agency",
    ctaLabel: "Let's Talk",
    rows: [
      {
        feature: "Topic & Hook Prioritization",
        us: "KOB (Value-to-Effort) Matrix scored on pipeline & difficulty",
        inHouse: "Ad-hoc brainstorming based on internal opinions",
        typicalAgency: "High-volume keyword lists with zero commercial intent",
      },
      {
        feature: "Art Direction & Shoot Quality",
        us: "Dedicated Creative Director, cinema crew & lighting in-house",
        inHouse: "Phone clips or expensive external shoot vendors",
        typicalAgency: "Recycled templates and generic stock footage",
      },
      {
        feature: "AI Search & GEO Readiness",
        us: "Built for Google, Instagram discovery & LLM citations",
        inHouse: "Rarely structured for AI answer engines",
        typicalAgency: "Legacy keyword stuffing that AI engines ignore",
      },
      {
        feature: "Turnaround & Delivery",
        us: "Full month shot in 1 day; rough cuts in 5–7 business days",
        inHouse: "Slow bottlenecks across editing and approvals",
        typicalAgency: "Weeks of back-and-forth for a handful of assets",
      },
      {
        feature: "ROI & Pipeline Reporting",
        us: "Tied to traffic value, qualified leads & conversion lift",
        inHouse: "Basic platform analytics without attribution",
        typicalAgency: "Vanity reach PDFs disconnected from revenue",
      },
    ],
  },
  valueProposition: {
    headline: "One strategy, weeks of high-ROI content.",
    card1: {
      title: "KOB Strategy & Roadmaps",
      description: "Data-backed topic scoring and 90-day plans built around pipeline.",
    },
    card2: {
      title: "Art-Directed Production",
      description: "Cinema-grade photo and video captured in one planned day.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "₹14Cr+",
      metricLabel: "Pipeline & Value",
      title: "Strategic ROI",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four organised stages from KOB strategy to ready-to-publish library.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step content production workflow",
    ctaText: "Let's Talk",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Diagnose",
        description:
          "Run KOB Analysis and competitor audits to isolate high-ROI topics.",
      },
      {
        number: "02",
        title: "Direct",
        description: "Map the visual look, content hub UX, and exact shot list.",
      },
      {
        number: "03",
        title: "Shoot",
        description: "Capture a month of photo and video assets in one planned day.",
      },
      {
        number: "04",
        title: "Scale",
        description: "Deliver edited, GEO-ready assets and track pipeline ROI.",
      },
    ],
  },
  resultsBento: {
    eyebrow: "WHAT'S BEEN COOKIN'",
    headline: "The results of our strategic work",
    subtitle:
      "Real campaign outcomes from combining KOB-style topic selection with art-directed production and distribution.",
    ctaLabel: "Get a free ROI analysis",
    ctaHref: "#service-booking-form",
    featured: {
      client: "Armani Exchange",
      direction: "higher",
      tags: ["COMMERCIAL CAMPAIGN", "ART DIRECTION"],
      metric: "3.1M",
      metricLabel: "campaign views delivered",
      beforePercent: 25,
      afterPercent: 88,
      subStat: "Runway-tier commercial cuts and lookbook assets built for feed and paid social",
      ctaLabel: "See Armani Exchange work",
      ctaHref: "#featured-work",
    },
    items: [
      {
        client: "Benne Bae Foodstudio",
        direction: "higher",
        tags: ["CULINARY CINEMA", "REELS"],
        metric: "2.1M",
        metricLabel: "organic views from 1 shoot",
        beforePercent: 22,
        afterPercent: 84,
        multiplier: "3.8x",
        subStat: "Macro culinary storytelling fueling months of organic and ad momentum",
        ctaLabel: "See Benne Bae work",
        ctaHref: "#featured-work",
      },
      {
        client: "Ela Couture",
        direction: "higher",
        tags: ["EDITORIAL", "LOOKBOOK"],
        metric: "1.8M",
        metricLabel: "editorial reach",
        beforePercent: 30,
        afterPercent: 82,
        multiplier: "2.7x",
        subStat: "Hybrid photo and video sprint delivering full seasonal collection assets",
        ctaLabel: "See Ela Couture work",
        ctaHref: "#featured-work",
      },
      {
        client: "Kinetic Energy",
        direction: "higher",
        tags: ["DTC PRODUCT", "AD CREATIVE"],
        metric: "12.4%",
        metricLabel: "ad click-through rate",
        beforePercent: 18,
        afterPercent: 79,
        multiplier: "4.1x",
        subStat: "Studio high-speed pours engineered for paid social conversion",
        ctaLabel: "See product film",
        ctaHref: "#featured-work",
      },
      {
        client: "Marbella Grand",
        direction: "higher",
        tags: ["LUXURY RESORT", "BRAND FILM"],
        metric: "100%",
        metricLabel: "peak-season occupancy",
        beforePercent: 45,
        afterPercent: 98,
        multiplier: "2.2x",
        subStat: "Sunrise-to-twilight resort film and vertical reel suite",
        ctaLabel: "See resort proof",
        ctaHref: "#featured-work",
      },
    ],
  },
  clientProof: {
    eyebrow: "INDUSTRY PROOF WALL",
    client: "Armani Exchange, Benne Bae, Ela Couture & Marbella Grand",
    metric: "₹14Cr+",
    metricLabel: "Client pipeline & organic traffic value influenced across industries",
    summary:
      "We tailor KOB topic selection, art direction, and production cadence to the exact economics of your sector—from luxury retail and hospitality to high-growth D2C and B2B.",
    sectorsLine: "F&B & Cafes, Fashion & Couture, Luxury Resorts, D2C Consumer, B2B & SaaS",
    industryTabs: [
      {
        industry: "F&B & Cafes",
        client: "Benne Bae Foodstudio",
        metric: "2.1M Views",
        summary: "Culinary film and macro stills fueling months of social and ad momentum from one shoot.",
      },
      {
        industry: "Fashion & Couture",
        client: "Armani Exchange & Ela",
        metric: "3.1M Views",
        summary: "Runway-grade lighting and editorial framing captured in one focused production sprint.",
      },
      {
        industry: "Luxury Resorts",
        client: "Marbella Grand",
        metric: "100% Occupancy",
        summary: "Sunrise-to-twilight resort film and vertical reel suite driving direct bookings.",
      },
      {
        industry: "D2C & Consumer",
        client: "Kinetic Energy",
        metric: "12.4% CTR",
        summary: "High-speed studio product visuals engineered to outperform generic UGC ads.",
      },
    ],
  },
  featuredWork: {
    layout: "cards-inline",
    tag: "SHOOTS WE HAVE PRODUCED",
    headline: "Strategy beyond words. Content that performs.",
    subtitle: "Fashion, culinary, and product productions engineered around buyer attention.",
    items: [
      {
        id: "cc-work-1",
        title: "Tunics Modern Commercial Shoot",
        category: "COMMERCIAL CAMPAIGN",
        metric: "14.8% ER",
        metricLabel: "Campaign Engagement",
        imageSrc: "/stichora-app.jpg",
        imageAlt: "Tunics Modern Commercial Campaign",
        videoSrc: videos.tunics03?.videoUrl,
        poster: videos.tunics03?.thumbnailUrl,
        client: "Tunics Modern",
        deliverables: ["Cinema Direction", "Social Cuts", "Color Grading"],
        description: "Runway-tier commercial cuts and lookbook assets built for feed and ads.",
      },
      {
        id: "cc-work-2",
        title: "Benne Bae Foodstudio Narrative",
        category: "CULINARY CINEMA",
        metric: "2.1M Views",
        metricLabel: "Organic Reach",
        imageSrc: "/why-choose-us.jpg",
        imageAlt: "Benne Bae Foodstudio",
        videoSrc: videos.benneBaeFoodstudio?.videoUrl,
        poster: videos.benneBaeFoodstudio?.thumbnailUrl,
        client: "Benne Bae",
        deliverables: ["Macro Food Capture", "Sound Design", "Viral Cuts"],
        description: "One planned shoot day producing weeks of mouthwatering reels and stills.",
      },
      {
        id: "cc-work-3",
        title: "Ela Editorial Fashion Lookbook",
        category: "COUTURE LOOKBOOK",
        metric: "1.8M Reach",
        metricLabel: "Editorial Views",
        imageSrc: "/hero-bg.jpg",
        imageAlt: "Ela Editorial Fashion",
        videoSrc: videos.ela01?.videoUrl,
        poster: videos.ela01?.thumbnailUrl,
        client: "Ela Couture",
        deliverables: ["Runway Direction", "Editorial Stills", "Motion Kits"],
        description: "Hybrid photo and video shoot delivering full seasonal collection assets.",
      },
      {
        id: "cc-work-4",
        title: "Kinetic Energy Product Film",
        category: "COMMERCIAL MOTION",
        metric: "12.4% CTR",
        metricLabel: "Ad Click Rate",
        imageSrc: "/stichora-stone.jpg",
        imageAlt: "Energy Drink Commercial",
        videoSrc: videos.productEnergy?.videoUrl,
        poster: videos.productEnergy?.thumbnailUrl,
        client: "DTC Beverage",
        deliverables: ["Macro Visuals", "Sound Design", "Hook Variants"],
        description: "Studio lighting and high-speed pours built for paid social performance.",
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Frequently asked",
    headlineLine2: "questions.",
    description:
      "Clear answers on pricing ranges, our KOB methodology, deliverables, and how strategy pairs with production.",
    ctaText: "Let's Talk",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-cc-1",
        number: "01",
        question: "How much does content strategy & creation cost?",
        answer:
          "Standalone Content Strategy + KOB Analysis roadmaps and single-day Shoot Sprints start at ₹45,000, while end-to-end monthly Strategy + Production retainers typically range from ₹65,000 to ₹1,50,000+/month depending on shoot frequency, content design needs, and channel volume.",
      },
      {
        id: "faq-cc-2",
        number: "02",
        question: "What is KOB Analysis and why does it matter?",
        answer:
          "Keyword Opposition to Benefit (KOB) Analysis is our audience-first prioritization method. Instead of chasing raw search or view volume, we score every topic and hook by its real revenue value against ranking/production difficulty—delivering 50–200 high-ROI opportunities you can win fast.",
      },
      {
        id: "faq-cc-3",
        number: "03",
        question: "What deliverables are included in a strategy engagement?",
        answer:
          "Every strategy engagement includes three core deliverables: (1) an overall Content & Hub Strategy with competitor and UX recommendations, (2) a KOB Analysis Matrix of 50–200 prioritized topics, and (3) a 90-day Project Plan & Shot List—plus optional post outlines and full shoot production.",
      },
      {
        id: "faq-cc-4",
        number: "04",
        question: "Can we hire you for strategy only if we have an in-house team?",
        answer:
          "Yes. We frequently run Content Strategy + KOB engagements as a standalone project for brands with internal creators, providing detailed creative briefs, hook playbooks, and editorial feedback on your first batch of assets.",
      },
      {
        id: "faq-cc-5",
        number: "05",
        question: "Can you shoot both photo and video in a single day?",
        answer:
          "Yes. Our Art Direction team plans the shoot day around your exact social, ad, and website slots—typically delivering 15–30 edited Reels/ads and 50+ retouched stills from a single focused shoot.",
      },
    ],
  },
  close: {
    eyebrow: "FREE CONTENT ROI ANALYSIS",
    headline: "Let's create something amazing together.",
    subline:
      "Get a free Content ROI Analysis and KOB opportunity preview tailored to your brand. We reply within one working day.",
    ctaLabel: "Let's Talk",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free Content ROI Analysis and strategy call.",
  },
};

export const VIDEO_EDITING_DATA: ServiceData = {
  slug: "video-editing",
  name: "Video Editing",
  metaTitle: "Unlimited Video Editing for F&B, Hospitality & Founder Brands | The Digital Pillar",
  metaDescription:
    "Productized flat-monthly video editing with 24–48h turnaround and cancel anytime. Built for F&B, hospitality, and founder brands—with transparent per-asset starting prices and 88% repeat work.",
  hero: {
    tag: "VIDEO EDITING",
    titleLine1: "Video editing built for",
    titleLine2: "retention & revenue.",
    headlineHighlight: "retention & revenue.",
    subtitle:
      "Flat-monthly editing with 24–48h turnaround and cancel anytime—built for F&B, hospitality, and founder brands.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Retention-focused video editing studio for F&B, hospitality, and founders",
    primaryCtaLabel: "Book a Strategy Call",
    secondaryCtaLabel: "See Pricing",
    media: [
      {
        id: "ve-hero-left",
        type: "video",
        badge: "+410% SHARES",
        src: videos.product5BikesreelFinal?.videoUrl || "",
        poster: videos.product5BikesreelFinal?.thumbnailUrl || "/images/service-template/reels/reel-6.jpg",
        alt: "High-tempo sound-designed reel edit",
      },
      {
        id: "ve-hero-middle",
        type: "video",
        badge: "7.2X AD ROAS",
        src: videos.gQovaAiEditsBatch4?.videoUrl || "",
        poster: videos.gQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-5.jpg",
        alt: "Direct-response performance ad cut",
      },
      {
        id: "ve-hero-right",
        type: "video",
        badge: "0 → 100K FOLLOWERS",
        src: videos.connectScript1?.videoUrl || "",
        poster: videos.connectScript1?.thumbnailUrl || "/images/service-template/reels/reel-4.jpg",
        alt: "Founder talking-head reel driving 100K followers",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "10M+", label: "views across edited reels" },
      { value: "24–48h", label: "dedicated editor turnaround" },
      { value: "88%", label: "repeat work after 1st project" },
      { value: "0%", label: "pricing surprises • cancel anytime" },
    ],
    postureNote:
      "Flat-monthly editing from ₹45,000/mo (cancel anytime) or per-asset cuts from ₹2,000 • Send 1 raw clip for a free sample edit.",
  },
  marquee: {
    text: "24–48H VIDEO EDITING • F&B, HOSPITALITY & FOUNDERS",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "PER-ASSET & MONTHLY TRANSPARENCY",
    headline: "Every format, clear starting prices, zero lock-ins.",
    pricePosture: {
      label: "0% PRICING SURPRISES",
      detail:
        "Start with a flat-monthly unlimited queue (cancel anytime) or pick transparent per-asset starting prices below.",
    },
    cards: [
      {
        title: "F&B & Hospitality Reels — From ₹2,000",
        description:
          "Sensory food pours, chef stories, and property walkthroughs paced to drive weekend table bookings and footfall.",
      },
      {
        title: "Founder & Podcast Cuts — From ₹3,500",
        description:
          "Authority-building talking-head reels, tight breath cuts, custom captions, and B-roll that compound subscribers.",
      },
      {
        title: "Performance Ad Cuts — From ₹4,500",
        description:
          "3-second hook variants engineered for Meta & Reels ROAS, with clean safe zones and direct-response end cards.",
      },
      {
        title: "YouTube & Long-Form — From ₹8,500",
        description:
          "Narrative YouTube episodes and podcasts with chapters, sound design, and a full week of short-form cutdowns.",
      },
    ],
  },
  signature: {
    eyebrow: "WHY PRODUCTIZED EDITING WINS",
    methodName: METHOD_NAME,
    headline: "One flat monthly rate. 24–48h turnaround. Cancel anytime.",
    body: "Freelancers disappear mid-campaign and agencies bill by the hour for every tiny tweak. We lock your brand's fonts, pacing, and sound profile once—then turn around raw footage in 24 to 48 hours.",
    oldWay: {
      label: "FREELANCERS & DIY",
      text: "Missed deadlines, inconsistent styles, and endless back-and-forth.",
      points: [
        "Late nights trimming silences instead of running your restaurant or company",
        "Unpredictable per-revision fees and shifting font styles every week",
        "Pretty cuts with zero hook strategy—losing 70% of viewers in 2 seconds",
      ],
    },
    ourWay: {
      label: "THE DIGITAL PILLAR",
      text: "A dedicated editing pod that ships on a 24–48h SLA with unlimited revisions.",
      points: [
        "Your visual style, captions, and audio signature locked in week one",
        "3-step workflow: Request in Slack/Drive, Review with timecoded notes, Download",
        "88% repeat work rate—no annual contracts, pause or cancel anytime",
      ],
    },
  },
  valueProposition: {
    headline: "Built for the first three seconds.",
    card1: {
      title: "F&B & Hospitality Reels",
      description: "Sensory pacing and sound design that turn scrollers into bookings.",
    },
    card2: {
      title: "Founder & Performance Cuts",
      description: "Talking-head authority reels and multi-hook paid ad variations.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "88%",
      metricLabel: "Repeat Work Rate",
      title: "Retention & Revenue Driven",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "3-STEP WORKFLOW",
    headline: "Request. Review. Download.",
    description:
      "Three frictionless steps from raw footage upload to ready-to-post cuts in 24–48 hours.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Three step video editing workflow",
    ctaText: "Book a Free Strategy Call",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Request",
        description:
          "Drop your raw clips into your shared Drive or Frame.io folder and pick your format or hook angle.",
      },
      {
        number: "02",
        title: "Review",
        description:
          "Get your edited cut back in 24–48 hours. Leave frame-accurate notes—unlimited revisions included.",
      },
      {
        number: "03",
        title: "Download",
        description:
          "Approve and download platform-ready exports (9:16, 4:5, 16:9) with source files and captions.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT OUTCOMES",
    client: "Manish Pinjani & Qova Performance",
    metric: "0 → 100K Followers",
    metricLabel: "+150% Watch Time & 7.2X Paid Ad ROAS",
    summary:
      "We don't measure edits by transitions—we measure them by subscribers, ROAS, and bookings. Hook-first editing and spatial sound design drove 0 to 100K organic followers in 6 months and 7.2X return on ad spend.",
    sectorsLine: "F&B & Restaurants, Boutique Hospitality, Founder Brands, D2C Performance Teams",
    industryTabs: [
      {
        industry: "Founder Brands",
        client: "Manish Pinjani",
        metric: "0 → 100K in 6 mo",
        summary: "Retention-edited founder reels that compounded organic reach and inbound leads.",
      },
      {
        industry: "Performance Ads",
        client: "Qova Ad Edits",
        metric: "7.2X ROAS • ₹48L+ Rev",
        summary: "Rapid 3-second hook swaps built for Meta and Reels direct-response scale.",
      },
      {
        industry: "F&B & Hospitality",
        client: "Hospitality & Dining Partners",
        metric: "3.8X Table Inquiries",
        summary: "Sensory dish-pour and property walkthrough reels driving weekend reservations.",
      },
    ],
  },
  featuredWork: {
    layout: "phone-scroll",
    tag: "OUTCOME-LED CASE CARDS",
    headline: "Edits measured by revenue, followers & ROAS",
    subtitle: "Every cut is engineered for a business outcome—not just a nice timeline.",
    items: [
      {
        id: "ve-talking-head",
        title: "0 to 100K Followers in 6 Months",
        client: "Manish Pinjani / Connect Media",
        category: "Founder Authority",
        metric: "100K Followers",
        metricLabel: "+150% Watch Time",
        imageSrc: videos.connectScript1?.thumbnailUrl || "/images/service-template/reels/reel-4.jpg",
        imageAlt: "Talking head retention edit driving 100K followers",
        videoSrc: videos.connectScript1?.videoUrl,
        poster: videos.connectScript1?.thumbnailUrl,
        href: "/services/personal-branding",
        description:
          "Tight breath cuts, kinetic captions, and retention B-roll that turned weekly founder thoughts into 100K+ followers.",
        deliverables: ["Custom Captions", "Retention Pacing", "24–48h Delivery"],
      },
      {
        id: "ve-ad-edit",
        title: "₹48L+ Revenue at 7.2X Ad ROAS",
        client: "Qova Performance",
        category: "Paid Social Ad Cuts",
        metric: "7.2X ROAS",
        metricLabel: "₹48L+ Attributed Revenue",
        imageSrc: videos.gQovaAiEditsBatch4?.thumbnailUrl || "/images/service-template/reels/reel-5.jpg",
        imageAlt: "Performance ad video edit driving 7.2X ROAS",
        videoSrc: videos.gQovaAiEditsBatch4?.videoUrl,
        poster: videos.gQovaAiEditsBatch4?.thumbnailUrl,
        href: "/services/performance-marketing",
        description:
          "Multi-hook 3-second opening variations built for rapid Meta creative testing and lower CPA.",
        deliverables: ["3 Hook Variants", "Bold Subtitles", "9:16 & 4:5 Exports"],
      },
      {
        id: "ve-superbike",
        title: "4.1X Organic Share Multiplier",
        client: "Apex Supermoto",
        category: "Motion & Sound Design",
        metric: "+410% Shares",
        metricLabel: "2.4M Organic Views",
        imageSrc: videos.product5BikesreelFinal?.thumbnailUrl || "/images/service-template/reels/reel-6.jpg",
        imageAlt: "Superbike high-speed edit",
        videoSrc: videos.product5BikesreelFinal?.videoUrl,
        poster: videos.product5BikesreelFinal?.thumbnailUrl,
        href: "/services/content-creation",
        description:
          "Speed ramps, spatial sound design, and beat-matched cuts engineered for instant replays and shares.",
        deliverables: ["Spatial SFX", "Speed Ramping", "Color Grade"],
      },
      {
        id: "ve-energy",
        title: "12.4% CTR Product Launch Reel",
        client: "Energy Labs",
        category: "F&B & Beverage",
        metric: "12.4% CTR",
        metricLabel: "3.4X Launch Sell-Through",
        imageSrc: videos.productEnergy?.thumbnailUrl || "/images/service-template/reels/reel-4.jpg",
        imageAlt: "Kinetic F&B beverage edit",
        videoSrc: videos.productEnergy?.videoUrl,
        poster: videos.productEnergy?.thumbnailUrl,
        href: "/services/food-beverage",
        description:
          "Crisp foley sound, pour-shot pacing, and offer-led end cards turning product footage into direct sales.",
        deliverables: ["Foley Sound Mix", "Beat Sync", "Direct-Response CTA"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Plain answers on our 24–48h turnaround, flat-monthly vs per-asset pricing, and cancel-anytime policy.",
    ctaText: "Book a Free Strategy Call",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-ve-1",
        number: "01",
        question: "How does the flat-monthly unlimited editing plan work?",
        answer:
          "You get a dedicated editor pod and an unlimited request queue. Submit as many reels, ad cuts, or YouTube edits as you want—we work through them one active request at a time (or two on Scale) with 24–48h turnaround, unlimited revisions, and zero lock-in. Cancel or pause anytime.",
      },
      {
        id: "faq-ve-2",
        number: "02",
        question: "Can I buy single per-asset edits instead of a monthly plan?",
        answer:
          "Yes. With 0% pricing surprises, our per-asset starting rates are published right on this page—from ₹2,000 for F&B/hospitality reels and ₹3,500 for founder cuts to ₹8,500 for full YouTube episodes.",
      },
      {
        id: "faq-ve-3",
        number: "03",
        question: "How fast is the turnaround?",
        answer:
          "Short-form reels, hospitality cuts, and ad variations are delivered in 24 to 48 hours. Long-form YouTube or podcast episodes ship within 72 hours.",
      },
      {
        id: "faq-ve-4",
        number: "04",
        question: "Why do you specialize in F&B, hospitality, and founder brands?",
        answer:
          "Those categories live or die on sensory pacing, authentic authority, and local/social proof. Our editors already know how to cut a pour shot, a hotel walkthrough, or a founder story so it drives bookings and followers—not just empty views.",
      },
      {
        id: "faq-ve-5",
        number: "05",
        question: "What if I want to test your quality before subscribing?",
        answer:
          "Send us one raw clip or book a free 20-minute strategy call. We'll cut a free sample edit or map your monthly content cadence before you spend a rupee.",
      },
    ],
  },
  close: {
    eyebrow: "FREE SAMPLE EDIT",
    headline: "Ready for 24–48h edits that drive real revenue?",
    subline:
      "Book a quick strategy call—or send a raw clip for a free sample edit. Cancel anytime, 0% pricing surprises.",
    ctaLabel: "Book a Free Strategy Call",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to book a strategy call / free sample edit for Video Editing.",
  },
};

export const INFLUENCER_MANAGEMENT_DATA: ServiceData = {
  slug: "influencer-management",
  name: "Influencer Management",
  metaTitle: "Influencer Management & Creator Campaigns | The Digital Pillar",
  metaDescription:
    "The right creators, run like a campaign. Vetted creator roster, end-to-end execution, ad reuse rights, and clear ROI reporting.",
  hero: {
    tag: "INFLUENCER MANAGEMENT",
    titleLine1: "Accelerate your",
    titleLine2: "influencer marketing machine.",
    headlineHighlight: "influencer marketing machine.",
    subtitle:
      "Making creator partnerships fast, transparent, and profitable—built around CAC, CPA, and ROAS instead of vanity reach.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Influencer management and vetted creator roster",
    primaryCtaLabel: "Talk to an Expert",
    secondaryCtaLabel: "See Case Studies",
    media: [
      {
        id: "inf-hero-left",
        type: "video",
        src: videos.tunics03?.videoUrl || "",
        poster: videos.tunics03?.thumbnailUrl || "/images/services/influencer-marketing.jpg",
        alt: "Creator fashion seeding video",
      },
      {
        id: "inf-hero-middle",
        type: "video",
        src: videos.other3VirtikaHairCrFinal3?.videoUrl || "",
        poster: videos.other3VirtikaHairCrFinal3?.thumbnailUrl || "",
        alt: "Virtika hair care creator campaign",
      },
      {
        id: "inf-hero-right",
        type: "video",
        src: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.videoUrl || "",
        poster:
          videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl ||
          "/images/services/creator-content.jpg",
        alt: "Local hospitality creator visit",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "250+", label: "vetted creators in our roster" },
      { value: "120+", label: "brands & D2C launches scaled" },
      { value: "10M+", label: "tracked organic & paid views" },
      { value: "3.8x", label: "avg. blended ROAS on whitelisted winners" },
    ],
    postureNote:
      "Strategy, Logistics & Performance under one roof • Full ad reuse rights negotiated upfront.",
  },
  marquee: {
    text: "INFLUENCER MANAGEMENT & ROSTER",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Access to real creators plus end-to-end accountability",
    pricePosture: {
      label: "FREE CAMPAIGN PLAN FIRST",
      detail:
        "We map the right creator tiers, deliverables, and expected reach for your budget before any campaign launches.",
    },
    cards: [
      {
        title: "Creator matching",
        description:
          "We pick creators by fit and real engagement, not just follower count.",
      },
      {
        title: "Campaign management",
        description:
          "Briefs, negotiation, content approval, and scheduling, handled for you.",
      },
      {
        title: "Content rights",
        description:
          "We secure the right to reuse the best content in your own ads.",
      },
      {
        title: "Reporting",
        description:
          "Reach, engagement, and the results that matter, in one clear view.",
      },
    ],
  },
  signature: {
    eyebrow: "SIGNATURE SYSTEM",
    methodName: METHOD_NAME,
    headline: "Access plus accountability.",
    body: "Anyone can hand you a list of creators. We bring a vetted roster, run the campaign end to end, and hold it to real numbers, so you know what each creator delivered and which ones to run again.",
    oldWay: {
      label: "THE USUAL",
      text: "Pay a big creator, hope for the best, and never know what it returned.",
      points: [
        "Inflated follower counts with fake or low-intent engagement",
        "Chasing creators manually for drafts, posting, and invoices",
        "No usage rights to amplify winning videos in paid ads",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A vetted roster, a managed campaign, and a report on what each creator actually delivered.",
      points: [
        "Audience fit and real engagement verified before shortlisting",
        "Contracts, briefs, approvals, and payouts handled end to end",
        "Reuse rights secured so top creator videos fuel your Meta ads",
      ],
    },
  },
  valueProposition: {
    headline: "Access plus accountability.",
    card1: {
      title: "Matching & Management",
      description: "Vetted creators, briefs, approvals, and scheduling.",
    },
    card2: {
      title: "Content Rights & Reporting",
      description: "Paid reuse rights and clear creator-by-creator ROI.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "250+",
      metricLabel: "Vetted Roster",
      title: "Creators Activated",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: `${METHOD_NAME.toUpperCase()} // HOW WE WORK`,
    headline: "How we work",
    description:
      "Four accountable steps from campaign goal to creator-level ROI report.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step influencer campaign process",
    ctaText: "Book a free campaign plan",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Plan",
        description: "We set the goal, the budget, and the kind of creator that fits.",
      },
      {
        number: "02",
        title: "Match",
        description: "We shortlist creators by real engagement and audience fit.",
      },
      {
        number: "03",
        title: "Run",
        description: "Briefs, negotiation, approvals, and posting, all managed.",
      },
      {
        number: "04",
        title: "Report",
        description: "What each creator returned, and who is worth running again.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Virtika Botanicals & Tunics Modern",
    metric: "+620K Views",
    metricLabel: "Organic creator reach & 38% direct web conversion lift",
    summary:
      "Matched aesthetic wellness and fashion creators with clear creative briefs and reuse rights — driving 620K+ organic views and a 38% uplift in direct website conversions.",
    sectorsLine: "Beauty & Wellness, Fashion & Apparel, F&B & Hospitality Launches, D2C",
    industryTabs: [
      {
        industry: "Beauty & Wellness",
        client: "Virtika Botanicals",
        metric: "+620K Reach",
        summary: "Authentic routine integration lifting direct web conversions by 38%.",
      },
      {
        industry: "Fashion Capsules",
        client: "Tunics Modern",
        metric: "14.8% Engagement",
        summary: "Creator styling previews selling out premiere runs within 48 hours.",
      },
      {
        industry: "Hospitality PR",
        client: "RMH & Cafe Launches",
        metric: "850K Local Reach",
        summary: "Vetted local food creators driving full opening weekends in Pune.",
      },
    ],
  },
  featuredWork: {
    layout: "cards-inline",
    tag: "CREATOR CAMPAIGNS",
    headline: "Campaigns run end to end",
    subtitle: "Creator partnerships tracked on real engagement and business return.",
    items: [
      {
        id: "inf-virtika",
        title: "Virtika Hair Care Ambassador Campaign",
        client: "Virtika Botanicals",
        category: "Beauty & Wellness",
        metric: "+620K Reach",
        metricLabel: "38% Conv. Lift",
        imageSrc: videos.other3VirtikaHairCrFinal3?.thumbnailUrl || "/stichora-stone.jpg",
        imageAlt: "Virtika creator campaign",
        videoSrc: videos.other3VirtikaHairCrFinal3?.videoUrl,
        poster: videos.other3VirtikaHairCrFinal3?.thumbnailUrl,
        href: "/services/lifestyle",
        description:
          "Matched wellness creators to integrate authentic routines with paid ad reuse rights.",
        deliverables: ["Creator Vetting", "Routine Briefs", "Ad Reuse Rights"],
      },
      {
        id: "inf-tunics",
        title: "Contemporary Fashion Creator Capsule",
        client: "Tunics Modern",
        category: "Fashion PR",
        metric: "14.8% Engagement",
        metricLabel: "48h Sell-Out",
        imageSrc: videos.tunics03?.thumbnailUrl || "/stichora.jpg",
        imageAlt: "Tunics creator capsule",
        videoSrc: videos.tunics03?.videoUrl,
        poster: videos.tunics03?.thumbnailUrl,
        href: "/services/fashion",
        description:
          "Synchronized styling creator previews that drove immediate drop sell-through.",
        deliverables: ["Talent Matching", "Capsule Seeding", "Tracking Links"],
      },
      {
        id: "inf-chulbul",
        title: "Local Hospitality Creator Launch Crawl",
        client: "RMH Foods Group",
        category: "Hospitality PR",
        metric: "3X Revenue",
        metricLabel: "Outlet Scale",
        imageSrc: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl || "/why-choose-us.jpg",
        imageAlt: "Hospitality creator campaign",
        videoSrc: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.videoUrl,
        poster: videos.reel2HinjewadiChulbulSurpriseVisitFab14?.thumbnailUrl,
        href: "/services/restaurant",
        description:
          "Vetted Pune food creators driving sustained local awareness and table bookings.",
        deliverables: ["Local Roster", "Visit Coordination", "Reach Reporting"],
      },
      {
        id: "inf-heritage",
        title: "Heritage Silk Cultural Spotlight",
        client: "Heritage Weaves",
        category: "Ambassador Spotlight",
        metric: "1.4M Views",
        metricLabel: "Earned Reach",
        imageSrc: videos.saareeReel0220May?.thumbnailUrl || "/stichora-app.jpg",
        imageAlt: "Heritage saree creator campaign",
        videoSrc: videos.saareeReel0220May?.videoUrl,
        poster: videos.saareeReel0220May?.thumbnailUrl,
        href: "/services/fashion",
        description:
          "Partnered with cultural storytellers to drive high earned media value.",
        deliverables: ["Cultural Fit", "Negotiation", "Performance Audit"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Plain answers on our creator roster, vetting, contracts, ad reuse rights, and ROI.",
    ctaText: "Talk to an Expert",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-inf-1",
        number: "01",
        question: "Do you have your own vetted creator roster?",
        answer:
          "Yes. We maintain a vetted roster of 250+ creators across beauty, fashion, tech, finance, and hospitality, and we also custom-source niche creators for specific briefs.",
      },
      {
        id: "faq-inf-2",
        number: "02",
        question: "How do you vet creators beyond follower count?",
        answer:
          "We audit audience demographics, comment authenticity, average view consistency, and past conversion fit—filtering out inflated or low-intent accounts before shortlisting.",
      },
      {
        id: "faq-inf-3",
        number: "03",
        question: "Do you handle outreach, contracts, briefs, and payouts?",
        answer:
          "Yes. Our Logistics pillar owns the entire workflow from outreach and rate negotiation to creative briefs, draft approvals, posting schedules, and creator payouts.",
      },
      {
        id: "faq-inf-4",
        number: "04",
        question: "Can we run winning creator videos in our paid ads?",
        answer:
          "Yes. We negotiate paid whitelisting, Spark Ads, and ad reuse rights upfront so your top-performing creator videos can be amplified for ROAS.",
      },
      {
        id: "faq-inf-5",
        number: "05",
        question: "How do you measure campaign success?",
        answer:
          "We report against your actual business goal—tracking CPM, engagement, UTM clicks, CAC, CPA, and ROAS—so you know exactly which creators to scale.",
      },
    ],
  },
  close: {
    eyebrow: "START YOUR CAMPAIGN",
    headline: "Ready to turn creator partnerships into a profit channel?",
    subline:
      "Tell us who you are and your target budget. We will reply within one working day with a tailored creator & campaign plan.",
    ctaLabel: "Talk to an Expert",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to talk to an expert about an influencer campaign.",
  },
};
