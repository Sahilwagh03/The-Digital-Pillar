import videos from "@/config/media/videos";
import type { ServiceData } from "./services";

/**
 * Shared proprietary method label used across all service pages (Design & Build #3).
 */
const METHOD_NAME = "Structured Execution";

const DEFAULT_VALUE_PROP_AVATARS = [
  "/avatars/avatar-1.jpg",
  "/avatars/avatar-2.jpg",
  "/avatars/avatar-3.jpg",
  "/avatars/avatar-4.jpg",
];

export const SOCIAL_MEDIA_MARKETING_DATA: ServiceData = {
  slug: "social-media-marketing",
  name: "Social Media Marketing",
  metaTitle: "Social Media Marketing Services in Pune",
  metaDescription:
    "Social media marketing in Pune with monthly Reels shoots, clear content pricing, and active DM handling built to drive enquiries and brand growth.",
  hero: {
    tag: "SOCIAL MEDIA MARKETING SERVICES",
    titleLine1: "Social media marketing",
    titleLine2: "that boosts ROI & brand growth.",
    headlineHighlight: "boosts ROI",
    subtitle:
      "Monthly content plans, in-house Reels production, and active community management that turn social reach into qualified enquiries.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Social media marketing and content production showcase",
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
        alt: "Benne Bae Foodstudio short-form culinary video",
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
    headline: "Consistent channel management from planning to DMs",
    cards: [
      {
        title: "Content planning",
        description:
          "Practical monthly calendars and topic pillars tailored to the questions and interests of your target buyers.",
      },
      {
        title: "In-house production",
        description:
          "Reels, carousels, photography, and motion graphics shot and edited cleanly in your brand style.",
      },
      {
        title: "Publishing & community",
        description:
          "Scheduled posting across platforms alongside timely replies to customer comments and direct messages.",
      },
      {
        title: "Clear monthly reporting",
        description:
          "Straightforward monthly numbers covering reach, profile saves, inbound enquiries, and audience growth.",
      },
    ],
  },
  pricing: {
    eyebrow: "TRANSPARENT PRICING",
    headline: "Transparent Pricing for Social Media Management",
    subtitle:
      "Monthly retainers with clear post volumes, Reels production, and dedicated account support included upfront.",
    tiers: [
      {
        name: "Growth Engine",
        badge: "Starter",
        price: "₹35,000",
        billingCycle: "/month",
        cadenceHighlight: "12 Posts + 4 Reels / month across 2 Platforms",
        description:
          "Suited for growing local businesses and founder-led brands establishing an active weekly rhythm.",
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
        cadenceHighlight: "20 Posts + 8 to 10 Reels / month across 3 Platforms",
        description:
          "Designed for established brands looking for regular on-site shoots, higher video frequency, and active community management.",
        highlighted: true,
        features: [
          "3 social platforms (Instagram, Facebook, LinkedIn / YouTube Shorts)",
          "20 custom posts + 8 to 10 edited Reels per month",
          "Dedicated on-site or studio shoot day every month",
          "Active comment & DM community management",
          "Paid boost & retargeting setup for top organic posts",
          "Bi-weekly strategy syncs & conversion attribution report",
        ],
        ctaLabel: "Send Me a Proposal",
      },
      {
        name: "Market Leader",
        badge: "Enterprise",
        price: "₹1,10,000",
        billingCycle: "/month",
        cadenceHighlight: "30+ Posts + 15 Reels / month across all channels",
        description:
          "Outsourced social department covering high-volume video shoots, creator collaborations, and paid social coordination.",
        features: [
          "All major platforms (Instagram, Facebook, LinkedIn, YouTube, X)",
          "30+ posts + 15 Reels/Shorts per month + daily Stories",
          "2 dedicated shoot days + UGC / creator coordination",
          "Priority daily community & DM lead-qualification handling",
          "Meta & LinkedIn paid social management",
          "Dedicated creative director & weekly ROI dashboard",
        ],
        ctaLabel: "Send Me a Proposal",
      },
    ],
  },
  signature: {
    eyebrow: "OUR APPROACH",
    methodName: "Social Publishing & Community Management",
    headline: "Consistency builds familiarity and trust.",
    body: "Posting in bursts makes brands easy to forget. We plan your monthly calendar ahead of time, shoot fresh content in-house, and keep your channels responsive while you focus on running the business.",
    oldWay: {
      label: "MOST AGENCIES",
      text: "Send a batch of generic posts, schedule them, and wait until next month.",
      points: [
        "Recycled templates that look identical to competitors",
        "No timely replies to comments or buyer DMs",
        "Reach summaries with no link to customer enquiries",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "An organized calendar, steady production, and active community replies reviewed against actual enquiries each month.",
      points: [
        "Reels and graphics matched to your brand tone and customers",
        "Planning, filming, and editing handled by one team",
        "Monthly reviews focused on saves, shares, and inbound DMs",
      ],
    },
  },
  valueProposition: {
    headline: "Steady social presence supported by real production.",
    card1: {
      title: "Monthly strategy & production",
      description: "Reels, carousels, and stories planned around what your audience watches.",
    },
    card2: {
      title: "Posting & community",
      description: "Scheduled publishing, comment moderation, and DM responses.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "+120%",
      metricLabel: "Reach Lift",
      title: "Audience Growth",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  comparison: {
    eyebrow: "WHY PARTNER WITH US",
    headline: "The Digital Pillar vs. In-House vs. Typical Agency",
    subtitle:
      "Compare working with a coordinated social media team against hiring one generalist or using a template-based vendor.",
    usLabel: "The Digital Pillar",
    inHouseLabel: "In-House Hire",
    typicalAgencyLabel: "Typical Agency",
    ctaLabel: "Send Me a Proposal",
    rows: [
      {
        feature: "Team & Skillset",
        us: "Strategist, videographer, editor, designer & community manager under one roof",
        inHouse: "1 or 2 generalists stretched across shooting, editing & posting",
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
    tag: "MONTHLY WORKFLOW",
    headline: "How monthly execution works",
    description:
      "Four practical steps that keep your channels active every week without taking over your schedule.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step process from audit to publish and grow",
    ctaText: "Send Me a Proposal",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Review Your Channels",
        description:
          "We look at your existing feed, local competitors, and which formats your audience currently engages with.",
      },
      {
        number: "02",
        title: "Approve the Calendar",
        description: "You review topics, hooks, and the 30-day schedule before production begins.",
      },
      {
        number: "03",
        title: "Shoot and Edit",
        description: "Our team handles filming, photography, graphic design, and Reel editing in your brand style.",
      },
      {
        number: "04",
        title: "Publish and Refine",
        description:
          "We post on schedule, respond to comments and DMs, and review reach and enquiries at month end.",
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
    headline: "Recent client channels",
    subtitle: "Reels and social content created for hospitality, food, and consumer brands.",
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
          "Macro culinary photography and Reels that sharpened cafe positioning and supported steady daily footfall.",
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
          "Monthly retainers start at ₹35,000/month for Growth Engine (12 posts and 4 Reels across 2 platforms), ₹65,000/month for Scale Engine (20 posts, 8 to 10 Reels, and a shoot day), and ₹1,10,000/month for Market Leader.",
      },
      {
        id: "faq-sm-2",
        number: "02",
        question: "What do you need from us to start?",
        answer:
          "A short 20-minute onboarding brief and access to your social accounts. We audit your feed, prepare the 30-day calendar, and coordinate production from there.",
      },
      {
        id: "faq-sm-3",
        number: "03",
        question: "Do you shoot content or only design graphics?",
        answer:
          "Our in-house production team shoots Reels, product and food photography, and founder clips alongside designing carousels and brand graphics.",
      },
      {
        id: "faq-sm-4",
        number: "04",
        question: "Can you manage comments and DMs?",
        answer:
          "Active comment replies and DM enquiry handling are included in our Scale Engine and Market Leader packages so incoming questions get answered promptly.",
      },
      {
        id: "faq-sm-5",
        number: "05",
        question: "Which platforms do you manage?",
        answer:
          "We work primarily across Instagram, Facebook, LinkedIn, and YouTube Shorts, adapting formats to suit each channel.",
      },
      {
        id: "faq-sm-6",
        number: "06",
        question: "When do we see measurable results?",
        answer:
          "Reach, saves, and profile visits typically improve within the first 30 to 60 days, while consistent follower growth and inbound enquiries strengthen by day 90.",
      },
    ],
  },
  close: {
    eyebrow: "FREE CUSTOM PROPOSAL & SOCIAL AUDIT",
    headline: "Ready to turn social into revenue?",
    subline:
      "Request a free 30-day social media plan and custom proposal for your brand. No lock-in, and we reply within one working day.",
    ctaLabel: "Send Me a Proposal",
    whatsappPrefill:
      "Hi The Digital Pillar, please send me a custom proposal and free social audit for my brand.",
  },
};

export const PERFORMANCE_MARKETING_DATA: ServiceData = {
  slug: "performance-marketing",
  name: "Performance Marketing",
  metaTitle: "Performance Marketing Agency in Pune",
  metaDescription:
    "Performance marketing agency in Pune & India. Cut wasted ad spend, fix conversion tracking, and lower cost per acquisition across Google and Meta.",
  hero: {
    tag: "PERFORMANCE MARKETING AGENCY",
    titleLine1: "Scale winning ads.",
    titleLine2: "Lower cost per sale.",
    headlineHighlight: "cost per sale",
    subtitle:
      "Paid search and social campaigns built for qualified leads and stronger ROAS.",
    bannerImage: "/images/service-template/hero-discs.jpg",
    bannerAlt: "Performance marketing campaign showcase",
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
    eyebrow: "CHANNELS WE MANAGE",
    headline: "Paid Media Services Focused on Cost Per Acquisition",
    subtitle:
      "We manage campaigns across search, shopping, and paid social so every rupee is tracked against actual leads and purchases.",
    items: [
      {
        title: "Search Advertising",
        icon: "search",
        description:
          "Reach buyers actively searching for your products or services on Google with tightly grouped keywords and clean landing pages.",
        platforms: ["Google Ads", "Yahoo!", "Bing"],
        badge: "High Intent",
      },
      {
        title: "Display Advertising",
        icon: "display",
        description:
          "Keep your brand visible across relevant publisher sites and placements with clear display banners and frequency caps.",
        platforms: ["Google Ads", "Programmatic"],
        badge: "Awareness",
      },
      {
        title: "Social Media Advertising",
        icon: "social",
        description:
          "Reach specific buyer segments on Facebook, Instagram, and LinkedIn with direct video hooks and offer testing.",
        platforms: ["Meta", "Instagram", "LinkedIn"],
        badge: "Direct Response",
      },
      {
        title: "Remarketing & Retargeting",
        icon: "remarketing",
        description:
          "Bring back recent site visitors, incomplete checkouts, and warm enquiries across channels until they book or buy.",
        platforms: ["Google Ads", "Meta", "LinkedIn"],
        badge: "High ROAS",
      },
      {
        title: "Shopping & Performance Max",
        icon: "shopping",
        description:
          "Keep product feeds accurate, segment SKU margins cleanly, and guide automated Shopping and Performance Max budgets.",
        platforms: ["Google Shopping", "Meta Catalog"],
        badge: "Ecommerce",
      },
      {
        title: "Mobile Advertising",
        icon: "mobile",
        description:
          "Drive mobile app installs and re-engagement campaigns tracked against post-install actions rather than raw downloads.",
        platforms: ["Google Play", "App Store"],
        badge: "Installs & LTV",
      },
      {
        title: "Video Advertising",
        icon: "video",
        description:
          "Run short YouTube and Reels video ads structured around a clear problem, product demonstration, and direct offer.",
        platforms: ["YouTube Ads", "Meta Reels"],
        badge: "High Engagement",
      },
    ],
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Practical control over your advertising spend",
    cards: [
      {
        title: "Wasted spend audit",
        description:
          "Find leaking ad sets, irrelevant search terms, and tracking gaps before increasing daily budgets.",
      },
      {
        title: "Clean campaign structure",
        description:
          "Separate prospecting, search intent, and remarketing budgets so performance is never disguised in blended averages.",
      },
      {
        title: "Regular creative updates",
        description:
          "New hooks, static angles, and landing page copy rotated weekly before ad fatigue pushes CPMs up.",
      },
      {
        title: "Honest weekly reporting",
        description:
          "See actual cost per lead, qualified pipeline, and return on ad spend in plain numbers.",
      },
    ],
  },
  signature: {
    eyebrow: "OUR APPROACH",
    methodName: "Paid Acquisition Management",
    headline: "Every rupee tracked against a sale or enquiry.",
    body: "High click counts can make an account look busy while losing money. We tie ad platforms back to verified leads and purchases, fix broken tracking early, and shift budget toward campaigns your sales team confirms are working.",
    oldWay: {
      label: "MOST AGENCIES",
      text: "Focus on cheap clicks, leave stale ads running, and report broad averages.",
    },
    ourWay: {
      label: "OUR WAY",
      text: "Verify server-side tracking first, refresh ad creative weekly, and measure campaigns by acquisition cost.",
    },
  },
  valueProposition: {
    headline: "Accountability from the first rupee spent.",
    card1: {
      title: "Tracking & spend audit",
      description: "Fix attribution gaps and pause unproductive keywords early.",
    },
    card2: {
      title: "Weekly budget adjustments",
      description: "Pause underperforming ad sets and move spend toward winners.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "4.5X",
      metricLabel: "Average ROAS",
      title: "Measured Return",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  process: {
    eyebrow: "OUR PROCESS",
    headline: "Six Practical Steps From Account Audit to Profitable Spend",
    subtitle:
      "We inspect historical performance, repair conversion tracking, launch tested creative angles, and monitor daily spend efficiency.",
    ctaText: "Get a free ad audit",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        icon: "audit",
        title: "Wasted Spend & Account Audit",
        description:
          "We review historical ad spend, tracking leaks, pixel health, and competitor messaging to spot immediate cost savings.",
        outcome: "Reduced Budget Leakage",
      },
      {
        number: "02",
        icon: "tracking",
        title: "Server-Side CAPI & Tracking",
        description:
          "We configure first-party data capture, Meta Conversions API (CAPI), Google Enhanced Conversions, and GA4 events so optimization matches actual sales.",
        outcome: "Reliable Attribution",
      },
      {
        number: "03",
        icon: "creative",
        title: "Creative & Angle Testing",
        description:
          "Our team scripts, shoots, and designs video hooks, UGC reels, static banners, and landing page variations tested every week.",
        outcome: "2X to 4X Higher Ad CTR",
      },
      {
        number: "04",
        icon: "launch",
        title: "Funnel Campaign Setup",
        description:
          "We separate high-intent Google Search, Meta prospecting, Shopping, and remarketing so each stage gets the right message.",
        outcome: "Steady Lead Volume",
      },
      {
        number: "05",
        icon: "optimize",
        title: "Daily Bid & Keyword Hygiene",
        description:
          "We pause losing ad sets quickly, rotate creative before fatigue raises costs, and prune irrelevant search terms daily.",
        outcome: "Lower Cost Per Lead",
      },
      {
        number: "06",
        icon: "scale",
        title: "Gradual Budget Scaling",
        description:
          "As acquisition costs hold steady, we expand winning campaigns responsibly and share live performance dashboards.",
        outcome: "Predictable Growth",
      },
    ],
  },
  framework: {
    tag: "OUR WORKFLOW",
    headline: "How campaigns are managed",
    description:
      "Four clear stages from historical audit to responsible budget scaling.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step process from audit to scale",
    ctaText: "Get a free ad audit",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Audit the Account",
        description: "Review past spend, pixel events, search terms, and landing page drop-offs.",
      },
      {
        number: "02",
        title: "Fix Tracking & Structure",
        description: "Set up server-side conversions and separate prospecting from remarketing.",
      },
      {
        number: "03",
        title: "Test New Creative",
        description: "Rotate video hooks and offers weekly to find ads buyers actually respond to.",
      },
      {
        number: "04",
        title: "Reallocate Budget",
        description: "Move daily spend toward proven campaigns while keeping CPA within target.",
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
    headline: "Campaigns measured by return",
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
          "Every campaign is measured by qualified leads, sales, and ROAS rather than clicks or impressions.",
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
          "Tracking repairs and initial campaigns launch in the first week, while bid and creative testing settle into steady acquisition costs across 30 to 90 days.",
      },
      {
        id: "faq-pm-4",
        number: "04",
        question: "Do you handle ad creative and landing page CRO?",
        answer:
          "Ad copy, video hooks, static designs, and landing page conversion recommendations are handled directly as part of the retainer.",
      },
      {
        id: "faq-pm-5",
        number: "05",
        question: "Is ad spend separate, and do we own the account?",
        answer:
          "Your media budget is paid directly to Google and Meta from your own billing method, and you retain full admin ownership of every ad account and pixel.",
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
  metaTitle: "Google Business Profile & Local SEO in Pune",
  metaDescription:
    "Rank in Google Map Pack and local search in Pune with Google Business Profile optimization, local citations, and review systems built for calls and walk-ins.",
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
      "Start with a live local ranking check for clinics, restaurants, salons, stores, and multi-location brands.",
  },
  marquee: {
    text: "GOOGLE BUSINESS & LOCAL SEO",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Show up when nearby buyers search",
    cards: [
      {
        title: "Profile optimisation",
        description:
          "Your Google Business Profile organized with accurate categories, services, and local photos.",
      },
      {
        title: "Local SEO",
        description:
          "On-site location pages and consistent directory listings so search engines trust your service area.",
      },
      {
        title: "Reviews engine",
        description:
          "Simple post-visit prompts that encourage satisfied customers to leave authentic Google reviews.",
      },
      {
        title: "Posts and photos",
        description:
          "Regular photo uploads and Google updates that keep your listing active in local search.",
      },
    ],
  },
  signature: {
    eyebrow: "LOCAL SEARCH APPROACH",
    methodName: "Local Map & Search Optimization",
    headline: "Found first, chosen first.",
    body: "Most local buyers click one of the top three results on the map without scrolling further. We strengthen your Google Business Profile, clean up local citations, and set up review workflows so nearby customers call or visit you first.",
    oldWay: {
      label: "MOST PROVIDERS",
      text: "Claim the listing once and leave it untouched.",
      points: [
        "Old photos, inaccurate hours, and broad service categories",
        "No simple habit for requesting authentic customer reviews",
        "Keyword-stuffed business names that risk account suspension",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "An active profile, steady customer reviews, and monthly reporting on phone calls and direction clicks.",
      points: [
        "Guideline-safe categories, local citations, and area signals",
        "Automated WhatsApp and QR review links for recent customers",
        "Clear tracking for map views, calls, and direction requests",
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
      description: "Google Business cleanup, categories, and consistent local citations.",
    },
    card2: {
      title: "Reviews Engine",
      description: "Steady authentic customer reviews and fresh profile updates.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "+85%",
      metricLabel: "5-Star Reviews",
      title: "Local Visibility",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "LOCAL SEO PROCESS",
    headline: "How local rankings improve",
    description:
      "Four practical steps from map visibility audit to steady phone and walk-in traffic.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step process from ranking check to holding the top",
    ctaText: "Get a free local ranking check",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Ranking check",
        description: "Measure where your listing currently appears across target suburbs and keywords.",
      },
      {
        number: "02",
        title: "Fix and optimise",
        description: "Update categories, services, citations, and on-site location signals.",
      },
      {
        number: "03",
        title: "Build reviews",
        description: "Put a clean QR and WhatsApp review workflow in place for daily customers.",
      },
      {
        number: "04",
        title: "Maintain momentum",
        description: "Publish regular photos and updates while monitoring calls and map clicks.",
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
          "We set up compliant QR and post-visit message prompts along with reply templates so happy customers review naturally within Google policies.",
      },
      {
        id: "faq-local-3",
        number: "03",
        question: "I have more than one location. Can you manage all of them?",
        answer: "Multi-location businesses are managed together under unified category standards and branch-level reporting.",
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
  metaTitle: "AI UGC Video Ads for Paid Social",
  metaDescription:
    "Human-reviewed AI UGC video ads built for Meta and Reels creative testing. Fast turnaround, multiple hooks, and full commercial usage rights.",
  hero: {
    tag: "AI UGC",
    titleLine1: "Creator-style video ads",
    titleLine2: "made fast for paid testing.",
    headlineHighlight: "paid testing.",
    subtitle:
      "Human-reviewed AI UGC video variations with strong opening hooks so your paid social teams always have fresh ads to test.",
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
      { value: "48 to 72h", label: "AI takes (10 to 14d creator shoots)" },
    ],
    postureNote:
      "Start with a complimentary UGC and hook review. Choose creator shoots, AI presenter variations, or a combined test mix.",
  },
  marquee: {
    text: "AI UGC PERFORMANCE CREATIVE",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Fresh creative testing formats for paid social",
    pricePosture: {
      label: "INITIAL CONTENT PLAN",
      detail:
        "We map the first hooks and angles for your product upfront. Fixed batch packs are available for both filmed UGC and AI presenter takes.",
    },
    cards: [
      {
        title: "Creator UGC",
        description:
          "Real creators filming product demos and honest reactions suited to organic feeds and paid placements.",
      },
      {
        title: "Generated UGC",
        description:
          "Fast presenter-led video variations produced when your media team needs extra hooks between shoots.",
      },
      {
        title: "Ad ready cuts",
        description:
          "Edited exports sized for Reels, Stories, feed placements, and YouTube Shorts with clean safe zones.",
      },
      {
        title: "Hooks and scripts",
        description:
          "Multiple 3-second opening lines written around buyer objections so you can split-test directly.",
      },
    ],
  },
  signature: {
    eyebrow: "CREATIVE TESTING PIPELINE",
    methodName: "Multi-Hook UGC Production",
    headline: "Keep winning ad angles fresh before fatigue hits.",
    body: "Ad performance slows down quickly when the same few videos run for months. We maintain a steady pipeline of filmed creator clips and AI-assisted hook variations so your media buyers always have new openings to test.",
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
      title: "CHECKED BY A PERSON: WHAT NEVER SHIPS",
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
      title: "Testing Output",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "UGC PRODUCTION WORKFLOW",
    headline: "How batches are produced",
    description:
      "Four clear steps from selecting ad angles to rotating top-performing hooks.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step UGC workflow",
    ctaText: "Get a free content plan",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Plan the Hooks",
        description:
          "We choose product angles, opening lines, and visual formats suited to your ad account.",
      },
      {
        number: "02",
        title: "Shoot or Generate",
        description:
          "Depending on timing and budget, we film with creators or generate presenter takes cleanly.",
      },
      {
        number: "03",
        title: "Edit and Check",
        description:
          "Every clip is cut with real product footage, captions, and aspect ratios checked by an editor.",
      },
      {
        number: "04",
        title: "Review Ad Data",
        description:
          "Thumbstop rate and cost per click guide the next set of variations we produce.",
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
    headline: "Ad variations for creative testing",
    subtitle: "Look through the opening hooks, pacing, and formats we run for paid social.",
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
          "Three-second opening hook written to catch cold feed viewers and lower Meta CPC.",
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
          "Platform policies permit synthetic presenter ads when they avoid misleading claims and disclose or portray realistic usage honestly. We review every cut for Meta and Google compliance.",
      },
      {
        id: "faq-ugc-2",
        number: "02",
        question: "Will people tell it is generated?",
        answer:
          "Every generated cut is checked by a human editor for natural pacing, pronunciation, and real product footage. When physical touch or unboxing is essential, we shoot with real creators instead.",
      },
      {
        id: "faq-ugc-3",
        number: "03",
        question: "How fast can I get content?",
        answer:
          "AI-assisted ad batches usually turn around within 48 to 72 hours, while live creator shoots depend on shipping and creator scheduling (typically 10 to 14 days).",
      },
      {
        id: "faq-ugc-4",
        number: "04",
        question: "Do you write the scripts?",
        answer: "Scriptwriting and 3 to 4 interchangeable opening hooks per concept are included.",
      },
      {
        id: "faq-ugc-5",
        number: "05",
        question: "Can I use these for paid ads?",
        answer: "Every file arrives sized for Meta, Reels, and YouTube Shorts with full commercial ad usage rights.",
      },
    ],
  },
  close: {
    eyebrow: "FREE UGC AUDIT",
    headline: "Keep fresh creative moving through your ad account.",
    subline:
      "We review your existing ads, outline 3 to 4 fresh hook angles, and suggest where creator shoots or AI takes fit best.",
    ctaLabel: "Get a free UGC audit",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free UGC audit.",
  },
};

export const PERSONAL_BRANDING_DATA: ServiceData = {
  slug: "personal-branding",
  name: "Personal Branding",
  metaTitle: "Personal Branding Agency for Founders",
  metaDescription:
    "LinkedIn and Instagram personal branding for founders and executives in Pune. Voice-capture interviews, Reels, and profile optimization built for inbound leads.",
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
    headline: "Clear founder positioning and consistent publishing",
    pricePosture: {
      label: "STARTING POINT",
      detail:
        "Begin with a 20-minute positioning call. We clarify your messaging angle and voice before you commit to a monthly partnership.",
    },
    cards: [
      {
        title: "Positioning",
        description:
          "Define the specific industry point of view that helps buyers remember your experience.",
      },
      {
        title: "Content engine",
        description:
          "LinkedIn posts and short videos written and produced weekly from your own ideas.",
      },
      {
        title: "Profile build",
        description:
          "Updated LinkedIn and Instagram bios, pinned posts, and enquiry links so profile visitors know how to reach you.",
      },
      {
        title: "Ghost support",
        description:
          "Drafting, editing, design, and scheduling handled so your weekly commitment stays minimal.",
      },
    ],
  },
  signature: {
    eyebrow: "FOUNDER VOICE PROCESS",
    methodName: "Interview-Based Ghostwriting & Video",
    headline: "Your voice, without the time it takes.",
    body: "Most founders have decades of real operating lessons in their heads, just not two hours a day to write them down. We interview you in short sessions, write in your own phrasing, and publish consistently once you approve.",
    oldWay: {
      label: "DOING IT YOURSELF",
      text: "A burst of posts, then client work gets busy and the page goes quiet.",
      points: [
        "Generic templates that could belong to anyone in your industry",
        "Weeks of silence whenever delivery or travel spikes",
        "High views that never guide visitors toward contacting you",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "Short bi-weekly interviews turned into steady weekly writing and video that sound unmistakably like you.",
      points: [
        "Recorded voice interviews capture your real stories and tone",
        "You approve every draft and video before it goes live",
        "LinkedIn and Instagram profiles updated to support inbound DMs and calls",
      ],
    },
  },
  valueProposition: {
    headline: "Your voice, without the time it takes.",
    card1: {
      title: "Positioning & Voice Capture",
      description: "Real business opinions and experience captured in short interviews.",
    },
    card2: {
      title: "Weekly Content Engine",
      description: "Written posts, Reels, and profile updates working steadily each week.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "100K",
      metricLabel: "Followers Built",
      title: "Founder Credibility",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "FOUNDER WORKFLOW",
    headline: "How founder content gets made",
    description:
      "Four calm steps designed around busy executive calendars.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step personal branding workflow",
    ctaText: "Book a free positioning call",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Positioning call",
        description: "We clarify who you want reaching out and which topics reinforce your credibility.",
      },
      {
        number: "02",
        title: "Voice capture",
        description: "A 30-minute conversation every two weeks gives us raw material in your natural cadence.",
      },
      {
        number: "03",
        title: "Produce and post",
        description: "Posts, carousels, and short videos edited, approved by you, and published weekly.",
      },
      {
        number: "04",
        title: "Track inbound response",
        description: "We monitor profile visits, saves, and direct enquiries to refine topic selection.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Manish Pinjani • Times Restaurateur of the Year 2026",
    metric: "0 to 100K",
    metricLabel: "Organic followers built in 6 months",
    summary:
      "Built an organic personal brand and founder video series from scratch, growing Manish Pinjani from 0 to 100K followers in 6 months across Pune.",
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
        title: "Founder Perspective & Authority Video",
        client: "Executive Authority Series",
        category: "Founder Voice",
        metric: "4.6X Engagement",
        metricLabel: "Save & Share Lift",
        imageSrc: videos.tdpPbReel20?.thumbnailUrl || "/images/services/content-strategy.jpg",
        imageAlt: "Founder perspective authority reel",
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
          "Opinion-led founder videos written to prompt thoughtful DMs and qualified enquiries.",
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
          "We record and study how you speak first, write from your real stories, and send every post and reel to you for approval before publishing.",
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
          "Comment moderation and light DM routing can be included so people asking about your services receive prompt replies.",
      },
      {
        id: "faq-pb-6",
        number: "06",
        question: "When do enquiries start?",
        answer:
          "Profile conversion improves within weeks 2 to 4 once your bio and pinned proof are updated, while organic inbound enquiries usually develop between days 45 and 90.",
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
  metaTitle: "Website Development Company in Pune",
  metaDescription:
    "Custom website development in Pune built on Next.js for fast mobile speed, clean technical SEO, and higher lead conversions.",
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
        alt: "Custom portfolio and digital product design",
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
      { value: "4 to 6 wks", label: "typical launch delivery" },
    ],
    postureNote:
      "Begin with a complimentary homepage conversion review. Fixed-scope custom builds with full source code ownership.",
  },
  marquee: {
    text: "WEBSITES FOCUSED ON ENQUIRIES",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Clear navigation, fast mobile speed, and easy updates",
    pricePosture: {
      label: "PROJECT PLAN FIRST",
      detail:
        "We map your sitemap and conversion layout upfront so you have a fixed quote and launch schedule before development begins.",
    },
    cards: [
      {
        title: "Design",
        description:
          "Original page layouts created around how your customers read, compare services, and request quotes.",
      },
      {
        title: "Build",
        description:
          "Clean frontend code structured for fast loading on mobile connections and reliable browser compatibility.",
      },
      {
        title: "Conversion",
        description:
          "Logical page hierarchy, clear forms, and direct contact paths so qualified visitors take action.",
      },
      {
        title: "Launch and handover",
        description:
          "Analytics and enquiry tracking configured cleanly, with full domain, repository, and CMS control handed to your team.",
      },
    ],
  },
  signature: {
    eyebrow: "WEB ARCHITECTURE",
    methodName: "Conversion-Focused Web Design",
    headline: "Good design supports usability and enquiries together.",
    body: "Visitors leave slow or confusing websites before reading your offer. We organize clear messaging, fast mobile performance, and intuitive enquiry paths first, then dress them in a visual system that matches your positioning.",
    oldWay: {
      label: "THE USUAL (FREELANCER / TEMPLATE)",
      text: "A slow pre-built theme with heavy scripts and unclear navigation.",
      points: [
        "Bloated templates taking 4+ seconds to load on mobile data",
        "Vague headlines with buried contact forms and weak proof",
        "Fragile plugins that make routine text edits difficult after launch",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "Clean custom code focused on speed, readability, and direct enquiries.",
      points: [
        "Sub-second page transitions and clean technical SEO markup",
        "Structured service pages, real client proof, and prominent enquiry paths",
        "Full code, domain, and CMS handover with simple editing documentation",
      ],
    },
  },
  valueProposition: {
    headline: "Usability, speed, and clear messaging in one website.",
    card1: {
      title: "Custom Design & Build",
      description: "Mobile-first pages structured around how customers buy.",
    },
    card2: {
      title: "Conversion & Handover",
      description: "Guided enquiry flows with full code ownership.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "99/100",
      metricLabel: "PageSpeed",
      title: "Site Performance",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "WEB DELIVERY WORKFLOW",
    headline: "How website builds run",
    description:
      "Four clear milestones from sitemap planning to tracked launch handover.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step web development workflow",
    ctaText: "Get a free website plan",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Plan",
        description:
          "We map your site structure, core messaging, and the action each page supports.",
      },
      {
        number: "02",
        title: "Design",
        description: "Interactive desktop and mobile layouts reviewed and approved before engineering starts.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Clean frontend code tested for fast loading, responsive sizing, and technical SEO basics.",
      },
      {
        number: "04",
        title: "Launch",
        description:
          "Forms, analytics, and domain live with full repository access and an editing walkthrough.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Bad House Studio & Royal Tasta",
    metric: "+240% Enquiries",
    metricLabel: "Inquiry velocity lift & 99/100 Lighthouse performance",
    summary:
      "Replaced slow template websites with custom, high-speed Next.js flagships that lifted enquiry velocity by 240% (Bad House) and hit 99/100 performance (Royal Tasta).",
    sectorsLine: "Luxury Couture, Creative Studios, Agencies, Real Estate, Hospitality",
    industryTabs: [
      {
        industry: "Creative & Studios",
        client: "Bad House",
        metric: "+240% Enquiries",
        summary: "Custom portfolio website structured for direct client inquiries.",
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
    subtitle: "Inspect live client websites we designed, built, and launched.",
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
          "Luxury couture website built around clear private appointment bookings.",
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
          "High-impact studio website structured to guide prospective clients directly to project enquiries.",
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
          "Fast, responsive agency site structured around clear service positioning and enquiries.",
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
          "Most company sites launch within 4 to 6 weeks depending on page count and integrations. Exact milestone dates are confirmed in your scope document.",
      },
      {
        id: "faq-wd-2",
        number: "02",
        question: "Will I be able to edit it myself?",
        answer:
          "Every build is structured so your team can update copy, photos, and case studies comfortably without calling a developer, alongside full admin access.",
      },
      {
        id: "faq-wd-3",
        number: "03",
        question: "Do you write the content?",
        answer:
          "We can handle messaging, page copywriting, and visual layout together, or build cleanly around existing copy you already have.",
      },
      {
        id: "faq-wd-4",
        number: "04",
        question: "Is SEO included?",
        answer:
          "Clean HTML hierarchy, metadata setup, mobile speed optimization, and sitemap configuration come standard. Ongoing monthly SEO campaigns are scoped separately.",
      },
      {
        id: "faq-wd-5",
        number: "05",
        question: "How much do custom website development services cost?",
        answer:
          "Most custom builds fall between ₹1.5L and ₹6L+ depending on page scope, interactive calculators, or CMS integrations. Use the estimator above to see an immediate range.",
      },
      {
        id: "faq-wd-6",
        number: "06",
        question: "Do you maintain it after launch?",
        answer: "Ongoing maintenance, speed monitoring, and conversion updates are available on optional monthly plans after launch.",
      },
    ],
  },
  close: {
    eyebrow: "PLAN YOUR WEBSITE",
    headline: "Want a website that earns more enquiries from existing traffic?",
    subline:
      "Share your current site or project brief and we will review your conversion flow within one working day.",
    ctaLabel: "Book A Strategy Session",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to book a website strategy session.",
  },
};

export const AI_AUTOMATION_DATA: ServiceData = {
  slug: "ai-automation",
  name: "AI Automation",
  metaTitle: "AI Workflow & Lead Automation Services",
  metaDescription:
    "Connect WhatsApp, CRM, and booking calendars to respond to every enquiry in under 15 seconds and automate repetitive follow-ups.",
  hero: {
    tag: "AI AUTOMATION & SYSTEMS",
    titleLine1: "We systemize and automate",
    titleLine2: "businesses for profitable scale.",
    headlineHighlight: "for profitable scale.",
    subtitle:
      "We audit your workflows, connect your existing tools, and ship practical automations that reply to enquiries in under 15 seconds and remove repetitive manual work.",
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
      { value: "7 to 14d", label: "live workflow deployment" },
    ],
    postureNote:
      "Begin with a workflow audit. Every automation runs inside your own CRM, cloud, and messaging accounts.",
  },
  marquee: {
    text: "AI AUTOMATION & LEAD SYSTEMS",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Practical automations that save hours and leads",
    pricePosture: {
      label: "WORKFLOW AUDIT FIRST",
      detail:
        "We identify which single bottleneck will save the most team time or recover the most leads first, scoped as a one-time setup with optional ongoing support.",
    },
    cards: [
      {
        title: "Lead response",
        description:
          "Every website form, ad lead, or WhatsApp message gets an immediate, helpful response day or night.",
      },
      {
        title: "Booking flows",
        description:
          "Qualified prospects receive scheduling links directly so calls get booked without email back-and-forth.",
      },
      {
        title: "Follow up",
        description:
          "Timely reminders and check-ins keep interested enquiries active until a sales rep follows up.",
      },
      {
        title: "Internal automation",
        description:
          "Repetitive sheet updates, task handoffs, and daily status summaries happen automatically behind the scenes.",
      },
    ],
  },
  signature: {
    eyebrow: "AUTOMATION ARCHITECTURE",
    methodName: "Connected Lead & Ops Workflows",
    headline: "Answer every enquiry while interest is highest.",
    body: "Businesses rarely lose leads because their service is weak; they lose them when replies take hours instead of seconds. We connect your web forms, ad leads, WhatsApp Business API, and CRM so prospects hear back immediately and sales reps get clean summaries.",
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
        "Built on your own accounts, tested, documented, and owned by you",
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
    tag: "AUTOMATION PROCESS",
    headline: "How automations are shipped",
    description:
      "Four clean steps to map leaks, connect your tools, and hand over a tested workflow.",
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
      "Automated WhatsApp lead responses, table booking sync, and post-visit review capture, cutting response delays to under 15 seconds while lifting 5-star reviews by 85%.",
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
        answer: "None is required. Our team handles all API setup, testing, and error handling, then hands everything over with plain-language documentation.",
      },
      {
        id: "faq-ai-2",
        number: "02",
        question: "Will it work with the tools I already use?",
        answer:
          "Most setups integrate straight into HubSpot, Airtable, Google Sheets, WhatsApp Business, Slack, and calendars you already pay for rather than replacing your software.",
      },
      {
        id: "faq-ai-3",
        number: "03",
        question: "Is this a one time setup or ongoing?",
        answer:
          "Workflow implementation is scoped as a one-time setup, with optional ongoing support if your team adds new steps later.",
      },
      {
        id: "faq-ai-4",
        number: "04",
        question: "Is my data safe?",
        answer:
          "Automations run inside your own accounts, API keys, and permission settings so your customer data stays under your organization's control.",
      },
      {
        id: "faq-ai-5",
        number: "05",
        question: "What is the first thing worth automating?",
        answer:
          "Inbound lead replies and calendar routing usually recover value fastest, which we confirm together during your workflow audit.",
      },
    ],
  },
  close: {
    eyebrow: "WORKFLOW AUDIT",
    headline: "Stop losing interested buyers to slow replies.",
    subline:
      "Walk us through your enquiry channels in a 20-minute review and see which workflow saves the most time.",
    ctaLabel: "Book a free automation audit",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free automation audit.",
  },
};

export const BRANDING_DESIGN_DATA: ServiceData = {
  slug: "branding-design",
  name: "Branding and Design",
  metaTitle: "Brand Identity & Design Agency in Pune",
  metaDescription:
    "Brand identity systems, logo design, packaging, and visual guidelines in Pune that help growing businesses command stronger trust and pricing.",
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
      { value: "120+", label: "brands launched or refreshed" },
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
    headline: "Complete brand systems rather than an isolated logo",
    pricePosture: {
      label: "INITIAL BRAND CONSULTATION",
      detail:
        "We review how customers currently perceive your business and recommend either a focused visual refresh or full identity sprint with a clear timeline.",
    },
    cards: [
      {
        title: "Logo and identity",
        description:
          "Distinctive primary and secondary marks designed to work clearly at every size.",
      },
      {
        title: "Brand system",
        description:
          "Cohesive color palettes, typography pairings, and layout rules so all materials feel connected.",
      },
      {
        title: "Collateral",
        description:
          "Packaging dielines, menus, pitch decks, and social templates matching your visual rules.",
      },
      {
        title: "Brand guide",
        description:
          "A practical reference document your internal team and outside printers can follow easily.",
      },
    ],
  },
  signature: {
    eyebrow: "IDENTITY APPROACH",
    methodName: "Brand System Design",
    headline: "Visual consistency shapes trust before a conversation starts.",
    body: "Prospective clients judge credibility in seconds when visiting your site, holding your packaging, or reviewing a proposal. Providing one complete design system keeps every customer touchpoint unified rather than pieced together from ad-hoc files.",
    oldWay: {
      label: "THE CHEAP ROUTE",
      text: "Commission a single logo file with no system around it.",
      points: [
        "Social posts, brochures, and menus look unrelated to each other",
        "Over-complicated marks that lose clarity at small screen sizes",
        "No documented color, font, or packaging standards",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "A unified identity system and brand book so your business presents consistently across print and digital.",
      points: [
        "Creative direction agreed early before detailed production starts",
        "Packaging, signage, pitch decks, and social templates created together",
        "Clear practical guidelines any designer or vendor can follow",
      ],
    },
  },
  valueProposition: {
    headline: "How you look influences how seriously buyers take your pricing.",
    card1: {
      title: "Logo & Brand System",
      description: "Original marks, color specs, typography, and clear spacing rules.",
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
      title: "Identity Quality",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "DESIGN PROCESS",
    headline: "How identity projects move forward",
    description:
      "Four clear steps from brand audit to print-ready and digital asset handover.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step branding workflow",
    ctaText: "Book a free brand consult",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Consult",
        description:
          "We review your current materials, competitors, and how you want customers to perceive you.",
      },
      {
        number: "02",
        title: "Direction",
        description:
          "We share distinct visual territories and typography concepts before locking final artwork.",
      },
      {
        number: "03",
        title: "Design",
        description: "Logo variations, color hierarchy, typography, and real-world mockups refined together.",
      },
      {
        number: "04",
        title: "Deliver",
        description:
          "Final source files across SVG, EPS, PDF, and PNG packaged alongside your Brand Playbook.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Armani Exchange & Chulbul QSR Rollout",
    metric: "3.1M Impressions",
    metricLabel: "Consistent physical + digital identity across touchpoints",
    summary:
      "Delivered consistent visual systems across physical store environments, packaging, and digital campaigns so every brand touchpoint builds immediate trust.",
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
    headline: "Selected brand identity work",
    subtitle: "Physical and digital brand systems created for hospitality, fashion, and real estate.",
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
          "No. You receive a full identity system with logo variations, color palette, typography rules, graphic motifs, and a practical brand playbook for your team.",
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
          "We regularly handle targeted visual refreshes alongside ground-up rebrands, preserving recognizable elements while modernizing typography, colors, and digital usability.",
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
          "Packaging dielines, store graphics, menus, pitch decks, stationery, and editable social templates are part of our brand collateral scope.",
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
  metaTitle: "Content Creation & Brand Shoots in Pune",
  metaDescription:
    "Content creation, art-directed photo and video shoots, and editorial planning in Pune built to support search visibility, social reach, and leads.",
  showSignature: true,
  showIndustryProofWithBento: true,
  hero: {
    tag: "CONTENT STRATEGY & PRODUCTION",
    titleLine1: "Content strategy",
    titleLine2: "great brands trust.",
    headlineHighlight: "great brands trust.",
    subtitle:
      "Anyone can publish posts. We pair topic prioritization, art-directed photo and video shoots, and buyer-focused messaging so content drives real enquiries.",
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
      "Effective content pairs clear strategy, strong art direction, and buyer intent so reach and enquiries build together.",
    items: [
      {
        title: "KOB (Value-to-Effort) Analysis",
        description:
          "We score content topics by commercial intent and production effort, mapping 50 to 200 priority ideas before filming begins.",
        icon: "target",
        platforms: ["KOB Matrix", "Buyer Intent"],
      },
      {
        title: "Art Direction & Shoot Production",
        description:
          "We replace generic stock visuals with planned Reels, product photography, and brand videos captured in one focused production day.",
        icon: "video",
        platforms: ["Reels & Video", "Brand Stills"],
      },
      {
        title: "Content Hub & UX Design",
        description:
          "We review your content structure, landing pages, and visual hierarchy so high-traffic pages guide visitors toward enquiries.",
        icon: "layers",
        platforms: ["Content Hubs", "CRO & UX"],
      },
      {
        title: "GEO & AI Search Optimization",
        description:
          "Structure brand pages, topic hubs, and scripts clearly so buyers and AI search assistants find accurate answers about your business.",
        icon: "sparkles",
        platforms: ["AI Search", "GEO"],
      },
      {
        title: "Content Audits & Refresh Roadmaps",
        description:
          "We identify where organic traffic has stalled, merge overlapping pages, and update priority content for stronger search performance.",
        icon: "search",
        platforms: ["Content Audit", "Quick Wins"],
      },
      {
        title: "Internal Team Enablement",
        description:
          "Clear post briefs, hook frameworks, and editorial feedback so your internal team can produce consistently on brand.",
        icon: "share",
        platforms: ["Playbooks", "Team Training"],
      },
    ],
  },
  whatYouGet: {
    eyebrow: "WHAT YOU GET",
    headline: "Research, shoots, and delivery under one roof",
    pricePosture: {
      label: "FREE CONTENT ROI ANALYSIS",
      detail:
        "We audit your current content, map priority KOB topics, and scope your strategy and shoot roadmap before you spend a rupee.",
    },
    cards: [
      {
        title: "KOB Topic & Hook Matrix",
        description:
          "50 to 200 prioritized topics scored by traffic value, buyer intent, and ranking or reach feasibility.",
      },
      {
        title: "90-Day Editorial Roadmap",
        description:
          "A practical publishing calendar linking search, social, and ad creative around enquiries rather than random posting.",
      },
      {
        title: "Art-Directed Shoot Library",
        description:
          "15 to 30 Reels and 50+ retouched stills captured in one planned day, sized for ads, social feeds, and web.",
      },
      {
        title: "GEO & Conversion Packaging",
        description:
          "Every asset delivered edited, captioned, and structured for human readability and search discovery.",
      },
    ],
  },
  process: {
    eyebrow: "OUR PROCESS",
    headline: "A 5-Step Process From KOB Research to Measurable ROI",
    subtitle:
      "We identify what moves enquiries first, then plan, shoot, and package a content library built to rank, convert, and scale.",
    ctaText: "Get a free ROI analysis",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "KOB & Buyer Diagnostic",
        description:
          "We audit competitors, search and social demand, and run KOB Analysis to isolate high-value, achievable topics tied to revenue.",
        icon: "audit",
        outcome: "KOB Topic Matrix & Competitor Gap Audit",
      },
      {
        number: "02",
        title: "Content Hub & Art Direction",
        description:
          "Before filming, we define your visual direction, content hub layout, and exact shot list so every asset serves a commercial goal.",
        icon: "creative",
        outcome: "Visual Moodboard & Shot / Hook List",
      },
      {
        number: "03",
        title: "Focused Shoot Sprint",
        description:
          "Our crew captures Reels, commercial cuts, and brand photography in one focused production day, on location or in studio.",
        icon: "launch",
        outcome: "Cinema Video & Product / Brand Stills",
      },
      {
        number: "04",
        title: "Post-Production & GEO Packaging",
        description:
          "Color-graded edits, hook variants, captions, and search structuring delivered in 5 to 7 days, organized by funnel stage.",
        icon: "tracking",
        outcome: "Ad & Reel Cuts + GEO/SEO Outlines",
      },
      {
        number: "05",
        title: "ROI Attribution & Scale",
        description:
          "We track enquiries, qualified leads, and traffic value, expanding winning formats and refreshing priority topics.",
        icon: "scale",
        outcome: "ROI Dashboard & Next-Quarter Roadmap",
      },
    ],
  },
  signature: {
    eyebrow: "FIT CHECK",
    methodName: "KOB Topic Research & Production",
    headline: "Suited for brands that judge content by enquiries rather than vanity views.",
    body: "We pair topic prioritization based on commercial intent with planned in-house photo and video production. Here is how to tell if our structure matches your priorities.",
    oldWay: {
      label: "NOT THE RIGHT FIT IF...",
      text: "You only want high-volume posting with little strategic focus.",
      points: [
        "Your main goal is chasing broad view counts regardless of buyer relevance",
        "You prefer a quick batch of 30 generic posts without customer research",
        "Publishing frequency matters more to you than attracting qualified leads",
      ],
    },
    ourWay: {
      label: "A STRONG FIT IF...",
      text: "You want editorial topics tied to buyer questions and original visuals produced in-house.",
      points: [
        "Qualified demand and sales conversations matter more than empty impressions",
        "You want topic research balancing near-term enquiries with steady category authority",
        "You are ready to replace generic stock photography with real brand shoots",
      ],
    },
  },
  comparison: {
    eyebrow: "HOW WE COMPARE",
    headline: "Coordinated Strategy & Production vs. In-House vs. Typical Agency",
    subtitle:
      "Compare working with a combined research and shoot crew against managing separate freelancers or an internal generalist.",
    usLabel: "The Digital Pillar",
    inHouseLabel: "In-House Team",
    typicalAgencyLabel: "Generic Agency",
    ctaLabel: "Let's Talk",
    rows: [
      {
        feature: "Topic & Hook Prioritization",
        us: "KOB (Value-to-Effort) Matrix scored on buyer intent & ranking difficulty",
        inHouse: "Ad-hoc brainstorming based on internal opinions",
        typicalAgency: "High-volume keyword lists with little commercial intent",
      },
      {
        feature: "Art Direction & Shoot Quality",
        us: "Dedicated Creative Director, camera crew & lighting in-house",
        inHouse: "Phone clips or coordinating external shoot vendors",
        typicalAgency: "Recycled templates and generic stock footage",
      },
      {
        feature: "AI Search & GEO Readiness",
        us: "Structured clearly for Google, Instagram discovery & LLM citations",
        inHouse: "Rarely formatted for search or AI answer engines",
        typicalAgency: "Legacy keyword repetition that AI engines overlook",
      },
      {
        feature: "Turnaround & Delivery",
        us: "Full month shot in 1 day; rough cuts in 5 to 7 business days",
        inHouse: "Bottlenecks across editing and internal approvals",
        typicalAgency: "Weeks of back-and-forth for a handful of assets",
      },
      {
        feature: "ROI & Pipeline Reporting",
        us: "Tied to traffic value, qualified leads & conversion lift",
        inHouse: "Basic platform analytics without attribution",
        typicalAgency: "Impression summaries disconnected from sales",
      },
    ],
  },
  valueProposition: {
    headline: "One editorial plan, weeks of usable photo and video content.",
    card1: {
      title: "KOB Strategy & Roadmaps",
      description: "Prioritized topic scoring and 90-day plans centered on buyer demand.",
    },
    card2: {
      title: "Art-Directed Production",
      description: "Planned photo and video captured in one efficient shoot day.",
      imageSrc: "/images/service-template/card-glass.jpg",
      imageAlt: "Organic sculpted glass artwork",
    },
    card3: {
      metric: "₹14Cr+",
      metricLabel: "Pipeline & Value",
      title: "Measured Return",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "PRODUCTION PROCESS",
    headline: "How strategy and shoots connect",
    description:
      "Four organised stages from KOB topic selection to a ready-to-publish content library.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step content production workflow",
    ctaText: "Let's Talk",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Diagnose",
        description:
          "Run KOB Analysis and competitor audits to identify commercially relevant topics.",
      },
      {
        number: "02",
        title: "Direct",
        description: "Map visual styling, page layout notes, and an exact shot list.",
      },
      {
        number: "03",
        title: "Shoot",
        description: "Capture a month of photography and video in one planned production day.",
      },
      {
        number: "04",
        title: "Distribute",
        description: "Deliver edited, search-ready assets and review lead attribution.",
      },
    ],
  },
  resultsBento: {
    eyebrow: "RECENT CAMPAIGN RESULTS",
    headline: "Selected results from strategy and shoots",
    subtitle:
      "Measured outcomes from combining buyer-focused topic selection with planned studio and location production.",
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
      subStat: "Editorial commercial cuts and lookbook assets formatted for feed and paid social",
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
        subStat: "Macro culinary Reels supplying months of organic and paid campaign assets",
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
        subStat: "Hybrid photo and video sprint producing seasonal collection assets",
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
        subStat: "Studio high-speed pours produced for paid social conversion testing",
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
        subStat: "Sunrise-to-twilight resort video and vertical reel suite",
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
      "We tailor topic selection, art direction, and shoot cadence to the economics of your category, from retail and hospitality to D2C and B2B.",
    sectorsLine: "F&B & Cafes, Fashion & Couture, Luxury Resorts, D2C Consumer, B2B & SaaS",
    industryTabs: [
      {
        industry: "F&B & Cafes",
        client: "Benne Bae Foodstudio",
        metric: "2.1M Views",
        summary: "Culinary video and macro stills fueling months of social and ad momentum from one shoot.",
      },
      {
        industry: "Fashion & Couture",
        client: "Armani Exchange & Ela",
        metric: "3.1M Views",
        summary: "Controlled lighting and editorial framing captured in one focused production sprint.",
      },
      {
        industry: "Luxury Resorts",
        client: "Marbella Grand",
        metric: "100% Occupancy",
        summary: "Sunrise-to-twilight resort film and vertical reel suite supporting direct bookings.",
      },
      {
        industry: "D2C & Consumer",
        client: "Kinetic Energy",
        metric: "12.4% CTR",
        summary: "Studio product visuals produced to outperform generic ad formats.",
      },
    ],
  },
  featuredWork: {
    layout: "cards-inline",
    tag: "SHOOTS WE HAVE PRODUCED",
    headline: "Strategy paired with finished media",
    subtitle: "Fashion, culinary, and product productions created around buyer attention.",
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
        description: "Editorial commercial cuts and lookbook assets prepared for feed and ads.",
      },
      {
        id: "cc-work-2",
        title: "Benne Bae Foodstudio Shoot",
        category: "CULINARY CINEMA",
        metric: "2.1M Views",
        metricLabel: "Organic Reach",
        imageSrc: "/why-choose-us.jpg",
        imageAlt: "Benne Bae Foodstudio",
        videoSrc: videos.benneBaeFoodstudio?.videoUrl,
        poster: videos.benneBaeFoodstudio?.thumbnailUrl,
        client: "Benne Bae",
        deliverables: ["Macro Food Capture", "Sound Design", "Viral Cuts"],
        description: "One planned shoot day producing weeks of culinary reels and stills.",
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
        description: "Combined photo and video shoot delivering seasonal collection assets.",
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
        description: "Studio lighting and high-speed pours shot for paid social campaigns.",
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
          "Standalone Content Strategy + KOB Analysis roadmaps and single-day Shoot Sprints start at ₹45,000, while monthly Strategy + Production retainers range from ₹65,000 to ₹1,50,000+/month depending on shoot frequency, design needs, and channel volume.",
      },
      {
        id: "faq-cc-2",
        number: "02",
        question: "What is KOB Analysis and why does it matter?",
        answer:
          "Keyword Opposition to Benefit (KOB) Analysis is our topic prioritization method. Rather than chasing broad view counts, we score each topic and hook by commercial value against production effort to find 50 to 200 practical opportunities.",
      },
      {
        id: "faq-cc-3",
        number: "03",
        question: "What deliverables are included in a strategy engagement?",
        answer:
          "Every strategy engagement includes a Content & Hub Strategy with competitor and UX recommendations, a KOB Analysis Matrix of 50 to 200 prioritized topics, and a 90-day Project Plan & Shot List, plus optional full shoot production.",
      },
      {
        id: "faq-cc-4",
        number: "04",
        question: "Can we hire you for strategy only if we have an in-house team?",
        answer:
          "Standalone Content Strategy + KOB projects work well for teams with internal creators, providing detailed creative briefs, hook playbooks, and editorial feedback on initial assets.",
      },
      {
        id: "faq-cc-5",
        number: "05",
        question: "Can you shoot both photo and video in a single day?",
        answer:
          "Our Art Direction team plans the shoot schedule around your social, ad, and website needs, typically delivering 15 to 30 edited Reels or ads alongside 50+ retouched stills from one focused shoot day.",
      },
    ],
  },
  close: {
    eyebrow: "CONTENT ROI REVIEW",
    headline: "Plan your next content sprint around real buyer questions.",
    subline:
      "Share your brand details for a Content ROI Analysis and topic preview. We reply within one working day.",
    ctaLabel: "Let's Talk",
    whatsappPrefill: "Hi The Digital Pillar, I'd like a free Content ROI Analysis and strategy call.",
  },
};

export const VIDEO_EDITING_DATA: ServiceData = {
  slug: "video-editing",
  name: "Video Editing",
  metaTitle: "Video Editing Services for Brands in Pune",
  metaDescription:
    "Flat-monthly video editing for F&B, hospitality, and founder brands in Pune. 24-48h turnaround, per-asset pricing, and no annual lock-in.",
  hero: {
    tag: "VIDEO EDITING",
    titleLine1: "Consistent video editing",
    titleLine2: "with 24 to 48h turnaround.",
    headlineHighlight: "24 to 48h turnaround.",
    subtitle:
      "Flat-monthly editing for F&B, hospitality, and founder channels, paced to hold viewer attention without annual contracts.",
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
        badge: "0 to 100K FOLLOWERS",
        src: videos.connectScript1?.videoUrl || "",
        poster: videos.connectScript1?.thumbnailUrl || "/images/service-template/reels/reel-4.jpg",
        alt: "Founder talking-head reel driving 100K followers",
      },
    ],
  },
  proofBar: {
    items: [
      { value: "10M+", label: "views across edited reels" },
      { value: "24 to 48h", label: "dedicated editor turnaround" },
      { value: "88%", label: "repeat work after 1st project" },
      { value: "0%", label: "pricing surprises, cancel anytime" },
    ],
    postureNote:
      "Flat-monthly editing from ₹45,000/mo or per-asset cuts from ₹2,000. Send one raw clip to preview our edit style.",
  },
  marquee: {
    text: "24 TO 48H VIDEO EDITING FOR F&B, HOSPITALITY & FOUNDERS",
    repeat: 6,
  },
  whatYouGet: {
    eyebrow: "PER-ASSET & MONTHLY TRANSPARENCY",
    headline: "Published starting rates across every format",
    pricePosture: {
      label: "UPFRONT PRICING",
      detail:
        "Choose a flat-monthly unlimited request queue or order individual cuts at the per-asset starting rates below.",
    },
    cards: [
      {
        title: "F&B & Hospitality Reels (From ₹2,000)",
        description:
          "Dish pours, chef prep, and venue walkthroughs paced cleanly with crisp sound design to support bookings.",
      },
      {
        title: "Founder & Podcast Cuts (From ₹3,500)",
        description:
          "Tight talking-head edits, clean captions, and supporting B-roll from raw founder recordings.",
      },
      {
        title: "Performance Ad Cuts (From ₹4,500)",
        description:
          "Three-second hook variants sized for Meta and Reels testing with safe caption zones and clear end cards.",
      },
      {
        title: "YouTube & Long-Form (From ₹8,500)",
        description:
          "Full YouTube episodes and podcasts with chapters, clean audio mixing, and weekly short-form clips.",
      },
    ],
  },
  signature: {
    eyebrow: "DEDICATED EDITING POD",
    methodName: "Flat-Rate Video Post-Production",
    headline: "One flat monthly rate, 24 to 48h turnaround, no lock-in.",
    body: "Freelancers often miss deadlines mid-campaign and traditional agencies bill extra for routine tweaks. We document your brand fonts, caption rules, and audio pacing upfront, then return finished edits in 24 to 48 hours.",
    oldWay: {
      label: "FREELANCERS & DIY",
      text: "Missed deadlines, uneven styling, and endless file back-and-forth.",
      points: [
        "Late nights trimming raw clips instead of running your hospitality venue or team",
        "Extra revision fees and inconsistent subtitle fonts week to week",
        "Polished transitions with weak openings that lose viewers in 2 seconds",
      ],
    },
    ourWay: {
      label: "THE DIGITAL PILLAR",
      text: "A dedicated editing team shipping in 24 to 48 hours with unlimited revisions included.",
      points: [
        "Visual style, subtitle fonts, and audio level presets documented in week one",
        "Simple 3-step queue: Upload raw files, leave timecoded feedback, download exports",
        "88% repeat client rate with flexible monthly pause or cancellation",
      ],
    },
  },
  valueProposition: {
    headline: "Fast pacing that holds viewer attention past three seconds.",
    card1: {
      title: "F&B & Hospitality Reels",
      description: "Clean rhythm and sound design suited to dining and travel.",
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
      title: "Reliable Turnaround",
      avatars: DEFAULT_VALUE_PROP_AVATARS,
    },
  },
  framework: {
    tag: "3-STEP WORKFLOW",
    headline: "Request. Review. Download.",
    description:
      "Three straightforward steps from raw footage upload to ready-to-post cuts in 24 to 48 hours.",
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
          "Receive your edited draft within 24 to 48 hours and leave timecoded notes with unlimited revisions.",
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
    metric: "0 to 100K Followers",
    metricLabel: "+150% Watch Time & 7.2X Paid Ad ROAS",
    summary:
      "We judge edits on watch time, subscribers, ROAS, and table enquiries, including helping grow 0 to 100K organic followers in 6 months and supporting a 7.2X return on ad spend.",
    sectorsLine: "F&B & Restaurants, Boutique Hospitality, Founder Brands, D2C Performance Teams",
    industryTabs: [
      {
        industry: "Founder Brands",
        client: "Manish Pinjani",
        metric: "0 to 100K in 6 mo",
        summary: "Short-form founder edits that grew organic reach and inbound conversations.",
      },
      {
        industry: "Performance Ads",
        client: "Qova Ad Edits",
        metric: "7.2X ROAS, ₹48L+ Rev",
        summary: "Three-second opening hook variants edited for Meta and Reels creative testing.",
      },
      {
        industry: "F&B & Hospitality",
        client: "Hospitality & Dining Partners",
        metric: "3.8X Table Inquiries",
        summary: "Food preparation and property walkthrough reels driving weekend reservations.",
      },
    ],
  },
  featuredWork: {
    layout: "phone-scroll",
    tag: "OUTCOME-LED CASE CARDS",
    headline: "Edits measured by revenue, followers & ROAS",
    subtitle: "Each cut is paced around watch time and customer action.",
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
          "Tight breath cuts, clean subtitles, and supporting B-roll turning weekly founder clips into 100K+ followers.",
        deliverables: ["Custom Captions", "Retention Pacing", "24 to 48h Delivery"],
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
          "Multi-hook 3-second opening variations prepared for rapid Meta creative testing and lower CPA.",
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
          "Speed ramps, crisp exhaust audio, and beat-matched cuts encouraging organic replays and shares.",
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
          "Clean foley sound, pour-shot pacing, and direct end cards turning product footage into store clicks.",
        deliverables: ["Foley Sound Mix", "Beat Sync", "Direct-Response CTA"],
      },
    ],
  },
  faq: {
    tag: "FAQ",
    headlineLine1: "Questions,",
    headlineLine2: "Answered.",
    description:
      "Plain answers on 24 to 48h turnaround, flat-monthly vs per-asset pricing, and cancel-anytime terms.",
    ctaText: "Book a Free Strategy Call",
    ctaHref: "#service-booking-form",
    items: [
      {
        id: "faq-ve-1",
        number: "01",
        question: "How does the flat-monthly unlimited editing plan work?",
        answer:
          "Your team submits reels, ad cuts, or YouTube edits into a single queue and receives one active edit at a time (or two on Scale) within 24 to 48 hours, with unlimited revisions and no annual contract.",
      },
      {
        id: "faq-ve-2",
        number: "02",
        question: "Can I buy single per-asset edits instead of a monthly plan?",
        answer:
          "Per-asset rates are available without a monthly plan, starting at ₹2,000 for F&B or hospitality reels, ₹3,500 for founder cuts, ₹4,500 for ad hook packs, and ₹8,500 for YouTube episodes.",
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
          "Those categories rely on sensory pacing, founder credibility, and strong local proof. Our editors know how to pace a pour shot, a property walkthrough, or a founder story so it supports bookings and follower growth.",
      },
      {
        id: "faq-ve-5",
        number: "05",
        question: "What if I want to test your quality before subscribing?",
        answer:
          "Send one raw clip or book a 20-minute call and we will edit a sample clip before you commit to a monthly plan.",
      },
    ],
  },
  close: {
    eyebrow: "SAMPLE EDIT OFFER",
    headline: "Get reliable 24 to 48h video turnaround for your brand.",
    subline:
      "Book a short call or send a raw clip for a sample edit. Pause or cancel monthly plans anytime.",
    ctaLabel: "Book a Free Strategy Call",
    whatsappPrefill: "Hi The Digital Pillar, I'd like to book a strategy call / free sample edit for Video Editing.",
  },
};

export const INFLUENCER_MANAGEMENT_DATA: ServiceData = {
  slug: "influencer-management",
  name: "Influencer Management",
  metaTitle: "Influencer Marketing Agency in Pune",
  metaDescription:
    "Influencer campaign management in Pune and India. Vetted creator sourcing, briefs, ad usage rights, and performance tracking by CPA and ROAS.",
  hero: {
    tag: "INFLUENCER MANAGEMENT",
    titleLine1: "Accelerate your",
    titleLine2: "influencer marketing machine.",
    headlineHighlight: "influencer marketing machine.",
    subtitle:
      "Creator partnerships managed clearly around customer acquisition cost, usage rights, and sales rather than vanity impressions.",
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
    headline: "Creator partnerships managed from vetting through reporting",
    pricePosture: {
      label: "CAMPAIGN PLAN INCLUDED",
      detail:
        "We recommend the right creator mix, deliverables, and usage licensing for your budget before campaigns go live.",
    },
    cards: [
      {
        title: "Creator matching",
        description:
          "Creators are vetted by audience demographics, comment authenticity, and category relevance.",
      },
      {
        title: "Campaign management",
        description:
          "Outreach, rate negotiation, creative briefs, content approvals, and payouts managed in one place.",
      },
      {
        title: "Content rights",
        description:
          "Clear commercial usage and whitelisting agreements included so you can run top videos as paid ads.",
      },
      {
        title: "Reporting",
        description:
          "Creator-by-creator tracking across views, engagement, clicks, and attributed conversions.",
      },
    ],
  },
  signature: {
    eyebrow: "CAMPAIGN GOVERNANCE",
    methodName: "Vetted Creator Campaign Management",
    headline: "Accountability across every creator deliverable.",
    body: "Hiring influencers one by one takes weeks of DMs, follow-ups, and contract chasing. We pair a vetted creator roster with clear briefs, upfront ad rights, and honest attribution so you know which partnerships generate real customers.",
    oldWay: {
      label: "THE USUAL",
      text: "Book a large creator by follower count alone and never see what sales resulted.",
      points: [
        "Inflated follower metrics with low buyer intent",
        "Hours lost chasing drafts, posting dates, and invoices",
        "No permission to reuse winning creator clips in paid ads",
      ],
    },
    ourWay: {
      label: "OUR WAY",
      text: "Curated creators, full campaign logistics, and clear post-campaign reporting on cost and conversions.",
      points: [
        "Audience quality and engagement checked before shortlisting",
        "Briefs, contracts, approvals, and payouts coordinated end to end",
        "Ad reuse terms agreed upfront so top clips support Meta and YouTube ads",
      ],
    },
  },
  valueProposition: {
    headline: "Curated creator selection paired with full logistics.",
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
    tag: "CREATOR WORKFLOW",
    headline: "How creator campaigns run",
    description:
      "Four accountable steps from setting campaign goals to reporting creator ROI.",
    imageSrc: "/images/service-template/framework-discs.jpg",
    imageAlt: "Four step influencer campaign process",
    ctaText: "Book a free campaign plan",
    ctaHref: "#service-booking-form",
    steps: [
      {
        number: "01",
        title: "Plan",
        description: "Confirm your target audience, offer, budget, and preferred creator tiers.",
      },
      {
        number: "02",
        title: "Match",
        description: "Shortlist vetted creators after checking real engagement and past sponsored content.",
      },
      {
        number: "03",
        title: "Run",
        description: "Manage briefs, contracts, product seeding, draft feedback, and live posting dates.",
      },
      {
        number: "04",
        title: "Report",
        description: "Review CPM, clicks, conversions, and ad reuse potential by individual creator.",
      },
    ],
  },
  clientProof: {
    eyebrow: "CLIENT PROOF",
    client: "Virtika Botanicals & Tunics Modern",
    metric: "+620K Views",
    metricLabel: "Organic creator reach & 38% direct web conversion lift",
    summary:
      "Matched wellness and fashion creators with clear creative briefs and ad usage rights, driving 620K+ organic views and a 38% uplift in direct website conversions.",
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
          "We maintain an active roster of 250+ vetted creators across beauty, fashion, tech, finance, and hospitality, and also source fresh niche creators when a brief calls for it.",
      },
      {
        id: "faq-inf-2",
        number: "02",
        question: "How do you vet creators beyond follower count?",
        answer:
          "We review audience demographics, comment authenticity, average view consistency, and past campaign fit so inflated or low-intent accounts never make the shortlist.",
      },
      {
        id: "faq-inf-3",
        number: "03",
        question: "Do you handle outreach, contracts, briefs, and payouts?",
        answer:
          "Every operational step from outreach and fee negotiation to creative briefs, draft reviews, live scheduling, and creator payouts is handled by our campaign team.",
      },
      {
        id: "faq-inf-4",
        number: "04",
        question: "Can we run winning creator videos in our paid ads?",
        answer:
          "Paid whitelisting, Spark Ads, and ad reuse terms are negotiated into contracts upfront so top-performing creator videos can run inside your paid campaigns.",
      },
      {
        id: "faq-inf-5",
        number: "05",
        question: "How do you measure campaign success?",
        answer:
          "We report against your business goal by tracking CPM, engagement, UTM clicks, CAC, CPA, and ROAS so you know which creators to re-book.",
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
