import videos, { getVideosByCategory, VideoCategory } from "@/config/media/videos";
import {
  SOCIAL_MEDIA_MARKETING_DATA,
  PERFORMANCE_MARKETING_DATA,
  LOCAL_SEO_DATA,
  UGC_DATA,
  PERSONAL_BRANDING_DATA,
  WEBSITE_DEVELOPMENT_DATA,
  AI_AUTOMATION_DATA,
  BRANDING_DESIGN_DATA,
  CONTENT_CREATION_DATA,
  VIDEO_EDITING_DATA,
  INFLUENCER_MANAGEMENT_DATA,
} from "./services-core";
import { EXTRA_SERVICES_DATA, withServiceSpine } from "./services-verticals";

export type ServiceHeroMediaType = "image" | "video";

export interface ServiceHeroMediaItem {
  id?: string;
  type?: ServiceHeroMediaType;
  src: string;
  alt?: string;
  poster?: string;
  badge?: string;
  width?: number;
  height?: number;
}

export interface ServiceHeroData {
  titleLine1: string;
  titleLine2: string;
  headlineHighlight?: string;
  subtitle: string;
  bannerImage: string;
  bannerAlt: string;
  tag?: string;
  whoThisIsFor?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  media?: ServiceHeroMediaItem[];
  layout?: "default" | "stacked-right" | "centered-statement" | "phone-right";
}

export interface ServiceProofBarItem {
  value: string;
  label: string;
}

export interface ServiceProofBarData {
  items: ServiceProofBarItem[];
  postureNote?: string;
}

export interface ServiceOfferCard {
  title: string;
  description: string;
}

export interface ServiceWhatYouGetData {
  eyebrow?: string;
  headline?: string;
  pricePosture?: {
    label: string;
    detail: string;
  };
  cards: ServiceOfferCard[];
}

export interface ServiceSignatureData {
  eyebrow?: string;
  headline: string;
  body: string;
  methodName?: string;
  oldWay: {
    label?: string;
    text: string;
    points?: string[];
  };
  ourWay: {
    label?: string;
    text: string;
    points?: string[];
  };
  guardrails?: {
    title: string;
    items: string[];
  };
}

export interface ServiceIndustryProofTab {
  industry: string;
  client: string;
  metric: string;
  summary: string;
}

export interface ServiceClientProofData {
  eyebrow?: string;
  client: string;
  summary: string;
  metric: string;
  metricLabel: string;
  sectorsLine?: string;
  industryTabs?: ServiceIndustryProofTab[];
}

export interface ServiceCloseData {
  eyebrow?: string;
  headline: string;
  subline?: string;
  ctaLabel: string;
  whatsappPrefill?: string;
}

export const DEFAULT_SERVICE_HERO_MEDIA: ServiceHeroMediaItem[] = [
  {
    id: "hero-media-left",
    type: "video",
    src: videos.saareeReel0120May?.videoUrl || "",
    poster:
      videos.saareeReel0120May?.thumbnailUrl ||
      "https://i.pinimg.com/1200x/6e/c7/e9/6ec7e93aada2d813a7e8dcfc4a0d3679.jpg",
    alt: "Services Hero Motion Showcase Left",
  },
  {
    id: "hero-media-middle",
    type: "video",
    src:
      videos.ela03?.videoUrl ||
      "https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4",
    poster:
      videos.ela03?.thumbnailUrl ||
      "https://i.pinimg.com/736x/2e/16/f6/2e16f648bce37594a027137d4aaa2ea2.jpg",
    alt: "Services Hero Motion Reel",
  },
  {
    id: "hero-media-right",
    type: "video",
    src: videos.ela01?.videoUrl || "",
    poster:
      videos.ela01?.thumbnailUrl ||
      "https://i.pinimg.com/736x/ea/51/50/ea5150e1203e05d38def50bdce6b56f1.jpg",
    alt: "Services Hero Motion Showcase Right",
  },
];

export interface ServiceMarqueeData {
  text: string;
  repeat?: number;
}

export interface ServiceValuePropositionData {
  headline: string;
  card1: {
    title: string;
    description?: string;
    badge?: string;
  };
  card2: {
    title: string;
    description?: string;
    imageSrc: string;
    imageAlt: string;
  };
  card3: {
    metric: string;
    metricLabel: string;
    title: string;
    avatars: string[];
  };
}

export interface ServiceFrameworkStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFrameworkData {
  tag: string;
  headline: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  ctaText?: string;
  ctaHref?: string;
  steps: ServiceFrameworkStep[];
}

export type ServiceFeaturedWorkLayout =
  | "bento"
  | "phone-scroll"
  | "cards-inline"
  | "laptop-scroll";

export interface ServiceFeaturedWorkItem {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  videoSrc?: string;
  poster?: string;
  href?: string;
  liveUrl?: string;
  objectFit?: "contain" | "cover";
  description?: string;
  metric?: string;
  metricLabel?: string;
  client?: string;
  deliverables?: string[];
  span?: "full" | "half" | "portrait";
}

export interface ServiceFeaturedWorkData {
  layout?: ServiceFeaturedWorkLayout;
  tag?: string;
  headline: string;
  subtitle: string;
  items: ServiceFeaturedWorkItem[];
}

export interface ServiceFaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface ServiceFaqData {
  tag: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  items: ServiceFaqItem[];
}

export interface ServiceSubServiceItem {
  id?: string;
  title: string;
  description: string;
  icon?: string;
  platforms?: string[];
  badge?: string;
}

export interface ServiceSubServicesData {
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  items: ServiceSubServiceItem[];
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
  icon?: string;
  outcome?: string;
  badge?: string;
}

export interface ServiceProcessData {
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  steps: ServiceProcessStep[];
  ctaText?: string;
  ctaHref?: string;
}

export interface ServicePricingTier {
  name: string;
  badge?: string;
  price: string;
  billingCycle?: string;
  description: string;
  cadenceHighlight?: string;
  features: string[];
  ctaLabel?: string;
  ctaHref?: string;
  highlighted?: boolean;
}

export interface ServicePricingData {
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  startingAtNote?: string;
  tiers: ServicePricingTier[];
  riskReversal?: string[];
}

export interface ServiceComparisonRow {
  feature: string;
  us: string;
  inHouse: string;
  typicalAgency: string;
}

export interface ServiceComparisonData {
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  usLabel?: string;
  inHouseLabel?: string;
  typicalAgencyLabel?: string;
  rows: ServiceComparisonRow[];
  ctaLabel?: string;
}

export interface ServiceResultBentoItem {
  client: string;
  direction: "higher" | "lower";
  tags: string[];
  metric: string;
  metricLabel: string;
  beforePercent: number;
  afterPercent: number;
  multiplier?: string;
  subStat: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ServiceResultsBentoData {
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  featured: ServiceResultBentoItem;
  items: ServiceResultBentoItem[];
}

export interface ServiceData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: ServiceHeroData;
  proofBar?: ServiceProofBarData;
  marquee: ServiceMarqueeData;
  subServices?: ServiceSubServicesData;
  whatYouGet?: ServiceWhatYouGetData;
  pricing?: ServicePricingData;
  signature?: ServiceSignatureData;
  valueProposition: ServiceValuePropositionData;
  process?: ServiceProcessData;
  comparison?: ServiceComparisonData;
  resultsBento?: ServiceResultsBentoData;
  framework: ServiceFrameworkData;
  clientProof?: ServiceClientProofData;
  featuredWork: ServiceFeaturedWorkData;
  faq: ServiceFaqData;
  close?: ServiceCloseData;
  /** Optional opt-in to render ServiceSignature even when upgraded spine is active */
  showSignature?: boolean;
  /** Optional opt-in to render ServiceClientProof (industry tabs) below ServiceResultsBento */
  showIndustryProofWithBento?: boolean;
}

export interface CoreServiceSummary {
  id: string;
  number: string;
  slug: string;
  title: string;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  imageSrc: string;
  imageAlt: string;
  metric?: string;
  metricLabel?: string;
}

export const CORE_SERVICES: CoreServiceSummary[] = [
  {
    id: "social-media-marketing",
    number: "01",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    tag: "CONTENT & COMMUNITY",
    shortDescription:
      "Consistent content planning, shoots, and channel management so buyers remember your brand when they need your product.",
    fullDescription:
      "We manage your social channels with monthly calendars, original photography and Reels, scheduled publishing, and regular community replies.",
    deliverables: ["Monthly Strategy", "Content Production", "Posting & Community", "Reporting"],
    imageSrc: "/images/services/social-media.jpg",
    imageAlt: "Social Media Marketing Strategy",
    metric: "+120%",
    metricLabel: "Reach Lift in 90 Days",
  },
  {
    id: "performance-marketing",
    number: "02",
    slug: "performance-marketing",
    title: "Performance Marketing",
    tag: "PAID ACQUISITION",
    shortDescription:
      "Paid search and social advertising focused on reducing wasted spend and lowering your cost per qualified lead.",
    fullDescription:
      "We review historical ad spend, verify conversion tracking, test fresh creative angles weekly, and adjust budgets toward profitable campaigns.",
    deliverables: ["Wasted Spend Audit", "Full-Funnel Build", "High-CTR Creative", "Weekly ROAS Tuning"],
    imageSrc: "/images/services/paid-ads.jpg",
    imageAlt: "Performance Marketing & Funnel Optimization",
    metric: "4.5X",
    metricLabel: "Average ROAS",
  },
  {
    id: "local-seo",
    number: "03",
    slug: "local-seo",
    title: "GMB and Local SEO",
    tag: "LOCAL MAPS & SEARCH",
    shortDescription:
      "Appear prominently in Google Maps and local search when customers nearby are looking to visit, call, or book.",
    fullDescription:
      "Google Business Profile setup and optimization, local directory consistency, review generation workflows, and ongoing profile updates.",
    deliverables: ["Profile Optimisation", "Local SEO", "Reviews Engine", "Posts & Photos"],
    imageSrc: "/images/selected-work/benne-bae.jpg",
    imageAlt: "GMB and Local SEO Growth",
    metric: "+85%",
    metricLabel: "5-Star Review Lift",
  },
  {
    id: "ugc",
    number: "04",
    slug: "ugc",
    title: "AI UGC",
    tag: "PAID CREATIVE TESTING",
    shortDescription:
      "AI-assisted creator video ads reviewed by human editors so your media buyers can test more hooks faster.",
    fullDescription:
      "Rapid ad variations combining realistic presenters, real product clips, and multiple opening hooks ready for Meta and Reels.",
    deliverables: ["AI UGC", "Hook Variations", "Ad Ready Cuts", "Hooks & Scripts"],
    imageSrc: "/images/services/ugc.jpg",
    imageAlt: "AI UGC Production",
    metric: "3.8X",
    metricLabel: "Higher Ad CTR",
  },
  {
    id: "personal-branding",
    number: "05",
    slug: "personal-branding",
    title: "Personal Branding",
    tag: "FOUNDER VISIBILITY",
    shortDescription:
      "LinkedIn and Instagram content written from short interviews in your own voice to attract relevant buyers and partners.",
    fullDescription:
      "Positioning, brief bi-weekly interviews, written posts and short videos, profile updates, and ongoing publishing management.",
    deliverables: ["Positioning", "Content Engine", "Profile Build", "Ghost Support"],
    imageSrc: "/images/services/content-strategy.jpg",
    imageAlt: "Personal Branding for Founders",
    metric: "0 to 100K",
    metricLabel: "Followers in 6 Months",
  },
  {
    id: "website-development",
    number: "06",
    slug: "website-development",
    title: "Website Development",
    tag: "SPEED & CONVERSION",
    shortDescription:
      "Fast websites structured around clear navigation, mobile usability, and qualified customer enquiries.",
    fullDescription:
      "Custom interface design, strong mobile load speed, clear service messaging, and full code ownership at launch.",
    deliverables: ["Custom Design", "Mobile-First Build", "Conversion Flow", "Launch & Handover"],
    imageSrc: "/images/services/web-design.jpg",
    imageAlt: "Modern Website Development",
    metric: "99/100",
    metricLabel: "PageSpeed Score",
  },
  {
    id: "ai-automation",
    number: "07",
    slug: "ai-automation",
    title: "AI Automation",
    tag: "WORKFLOW SYSTEMS",
    shortDescription:
      "Workflows that answer incoming enquiries in seconds, sync booking calendars, and reduce manual data entry.",
    fullDescription:
      "WhatsApp and CRM enquiry routing, appointment scheduling links, automated follow-up reminders, and internal team notifications.",
    deliverables: ["Lead Response", "Booking Flows", "Follow Up", "Internal Automation"],
    imageSrc: "/why-choose-us.jpg",
    imageAlt: "AI Automation Workflows",
    metric: "< 15s",
    metricLabel: "Lead Response Speed",
  },
  {
    id: "branding-design",
    number: "08",
    slug: "branding-design",
    title: "Branding and Design",
    tag: "VISUAL IDENTITY",
    shortDescription:
      "Logos, typography, and brand guidelines that keep your website, packaging, and marketing materials consistent.",
    fullDescription:
      "Original logo marks, practical color and typography systems, print and digital collateral, and clear usage documentation.",
    deliverables: ["Logo & Identity", "Brand System", "Collateral", "Brand Guide"],
    imageSrc: "/images/services/branding.jpg",
    imageAlt: "Branding and Design Systems",
    metric: "5/5",
    metricLabel: "Client Rating",
  },
  {
    id: "content-creation",
    number: "09",
    slug: "content-creation",
    title: "Content Strategy",
    tag: "PLANNING & PRODUCTION",
    shortDescription:
      "Planned photo and video production days that supply a full month of usable campaign assets from a single shoot.",
    fullDescription:
      "Topic research and shot lists covering product photography, Reels, and brand video, delivered edited and sized for each platform.",
    deliverables: ["Photography", "Video", "Direction", "Organised Delivery"],
    imageSrc: "/images/services/creator-content.jpg",
    imageAlt: "Content Strategy Shoots",
    metric: "10M+",
    metricLabel: "Organic Views Delivered",
  },
  {
    id: "video-editing",
    number: "10",
    slug: "video-editing",
    title: "Video Editing",
    tag: "SHORT & LONG FORM",
    shortDescription:
      "Consistent editing for Reels, paid video ads, and YouTube episodes with reliable 24 to 48 hour turnaround.",
    fullDescription:
      "Short-form vertical cuts, multi-hook paid social edits, full YouTube and podcast episodes, and reusable short clips.",
    deliverables: ["Short Form", "Performance Ads", "Long Form", "Long-to-Short Clips"],
    imageSrc: "/images/service-template/reels/reel-4.jpg",
    imageAlt: "Video Editing for Reels and Ads",
    metric: "48h",
    metricLabel: "Short-Form Turnaround",
  },
  {
    id: "influencer-management",
    number: "11",
    slug: "influencer-management",
    title: "Influencer Management",
    tag: "CREATOR CAMPAIGNS",
    shortDescription:
      "Creators selected on audience quality and managed end to end with clear usage rights and attribution tracking.",
    fullDescription:
      "Creator vetting, briefs, contracts, content approvals, ad usage licensing, and campaign-level performance reporting.",
    deliverables: ["Creator Matching", "Campaign Management", "Content Rights", "ROI Reporting"],
    imageSrc: "/images/services/influencer-marketing.jpg",
    imageAlt: "Influencer Management Campaigns",
    metric: "250+",
    metricLabel: "Vetted Creator Roster",
  },
];

export const SERVICES_DATA: Record<string, ServiceData> = {
  // 11 Core PDF Service Pages
  "social-media-marketing": SOCIAL_MEDIA_MARKETING_DATA,
  "performance-marketing": PERFORMANCE_MARKETING_DATA,
  "local-seo": LOCAL_SEO_DATA,
  ugc: UGC_DATA,
  "personal-branding": PERSONAL_BRANDING_DATA,
  "website-development": WEBSITE_DEVELOPMENT_DATA,
  "ai-automation": AI_AUTOMATION_DATA,
  "branding-design": BRANDING_DESIGN_DATA,
  "content-creation": CONTENT_CREATION_DATA,
  "video-editing": VIDEO_EDITING_DATA,
  "influencer-management": INFLUENCER_MANAGEMENT_DATA,

  // Legacy / Alias Keys Preserved for Seamless Route Continuity
  "social-media": { ...SOCIAL_MEDIA_MARKETING_DATA, slug: "social-media" },
  "web-design": { ...WEBSITE_DEVELOPMENT_DATA, slug: "web-design" },
  "ai-automations": { ...AI_AUTOMATION_DATA, slug: "ai-automations" },
  branding: { ...BRANDING_DESIGN_DATA, slug: "branding" },
  "influencer-marketing": {
    ...INFLUENCER_MANAGEMENT_DATA,
    slug: "influencer-marketing",
  },
  "creator-management": {
    ...INFLUENCER_MANAGEMENT_DATA,
    slug: "creator-management",
  },
  "paid-ads": { ...PERFORMANCE_MARKETING_DATA, slug: "paid-ads" },
  "creator-content": { ...CONTENT_CREATION_DATA, slug: "creator-content" },

  // Additional Strategy, Channel & Industry Vertical Pages
  ...EXTRA_SERVICES_DATA,
};

/**
 * Normalizes slug and retrieves service data.
 * Fallbacks gracefully for any arbitrary slug so that template never breaks!
 */
export function getServiceBySlug(rawSlug: string): ServiceData {
  const normalized = rawSlug.toLowerCase().trim();

  if (SERVICES_DATA[normalized]) {
    return SERVICES_DATA[normalized];
  }

  // Canonical PDF & legacy aliases
  if (normalized === "social" || normalized === "smm" || normalized === "social-media") {
    return SERVICES_DATA["social-media-marketing"];
  }
  if (
    normalized === "ads" ||
    normalized === "performance" ||
    normalized === "paid-media" ||
    normalized === "paid-ads"
  ) {
    return SERVICES_DATA["performance-marketing"];
  }
  if (
    normalized === "meta-google-ads" ||
    normalized === "meta-and-google-ads" ||
    normalized === "google-ads" ||
    normalized === "meta-ads"
  ) {
    return SERVICES_DATA["meta-google-ads"];
  }
  if (
    normalized === "gmb" ||
    normalized === "gmb-local-seo" ||
    normalized === "google-business" ||
    normalized === "google-business-profile" ||
    normalized === "seo"
  ) {
    return SERVICES_DATA["local-seo"];
  }
  if (
    normalized === "ugc-videos" ||
    normalized === "ai-ugc" ||
    normalized === "ugc-ai" ||
    normalized === "ugc-creator" ||
    normalized === "performance-creative"
  ) {
    return SERVICES_DATA["ugc"];
  }
  if (
    normalized === "strategy" ||
    normalized === "personal-branding-and-strategy" ||
    normalized === "thought-leadership" ||
    normalized === "speaking" ||
    normalized === "executive"
  ) {
    return SERVICES_DATA["personal-branding"];
  }
  if (
    normalized === "web" ||
    normalized === "web-development" ||
    normalized === "website" ||
    normalized === "web-design"
  ) {
    return SERVICES_DATA["website-development"];
  }
  if (normalized === "automations" || normalized === "ai-automations") {
    return SERVICES_DATA["ai-automation"];
  }
  if (normalized === "identity" || normalized === "brand-identity" || normalized === "branding") {
    return SERVICES_DATA["branding-design"];
  }
  if (normalized === "creator" || normalized === "studio" || normalized === "creator-content") {
    return SERVICES_DATA["content-creation"];
  }
  if (normalized === "content" || normalized === "editorial") {
    return SERVICES_DATA["content-strategy"];
  }
  if (normalized === "video" || normalized === "editing" || normalized === "reels-editing") {
    return SERVICES_DATA["video-editing"];
  }
  if (
    normalized === "influencer" ||
    normalized === "pr" ||
    normalized === "creator-management" ||
    normalized === "creator-managment" ||
    normalized === "influencer-marketing"
  ) {
    return SERVICES_DATA["influencer-management"];
  }

  // Industry vertical aliases
  if (normalized === "restaurants") return SERVICES_DATA["restaurant"];
  if (
    normalized === "food-and-beverage" ||
    normalized === "f-and-b" ||
    normalized === "fb" ||
    normalized === "cafe" ||
    normalized === "cafes" ||
    normalized === "gastronomy"
  ) {
    return SERVICES_DATA["food-beverage"];
  }
  if (
    normalized === "realestate" ||
    normalized === "property" ||
    normalized === "properties" ||
    normalized === "luxury-living" ||
    normalized === "architecture"
  ) {
    return SERVICES_DATA["real-estate"];
  }
  if (
    normalized === "resort" ||
    normalized === "luxury-resorts" ||
    normalized === "luxury-stays" ||
    normalized === "stays" ||
    normalized === "villas"
  ) {
    return SERVICES_DATA["resorts"];
  }
  if (
    normalized === "product" ||
    normalized === "commercial" ||
    normalized === "commercial-motion" ||
    normalized === "commercial-films"
  ) {
    return SERVICES_DATA["products"];
  }
  if (
    normalized === "wellness" ||
    normalized === "beauty" ||
    normalized === "haircare" ||
    normalized === "skincare"
  ) {
    return SERVICES_DATA["lifestyle"];
  }
  if (normalized === "couture" || normalized === "apparel" || normalized === "runway") {
    return SERVICES_DATA["fashion"];
  }

  // Dynamic fallback for any other slug passed in URL
  const formattedTitle = normalized
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const matchedCategory: VideoCategory =
    normalized.includes("fashion") ||
      normalized.includes("couture") ||
      normalized.includes("wear") ||
      normalized.includes("apparel")
      ? "fashion"
      : normalized.includes("food") ||
        normalized.includes("beverage") ||
        normalized.includes("cafe") ||
        normalized.includes("drink")
        ? "food-beverage"
        : normalized.includes("restaurant") ||
          normalized.includes("dining") ||
          normalized.includes("chef")
          ? "restaurant"
          : normalized.includes("resort") ||
            normalized.includes("hotel") ||
            normalized.includes("stay") ||
            normalized.includes("vacation")
            ? "resorts"
            : normalized.includes("estate") ||
              normalized.includes("property") ||
              normalized.includes("villa") ||
              normalized.includes("home")
              ? "real-estate"
              : normalized.includes("product") ||
                normalized.includes("hardware") ||
                normalized.includes("tech")
                ? "products"
                : normalized.includes("ugc") ||
                  normalized.includes("ad") ||
                  normalized.includes("creative")
                  ? "ai-ugc"
                  : normalized.includes("talk") ||
                    normalized.includes("lead") ||
                    normalized.includes("speak")
                    ? "talking-head"
                    : "showreels";

  const fallbackVideos = getVideosByCategory(matchedCategory);
  const v1 = fallbackVideos[0] || videos.ela03;
  const v2 = fallbackVideos[1] || videos.benneBaeFoodstudio;
  const v3 = fallbackVideos[2] || videos.productEnergy;
  const v4 = fallbackVideos[3] || videos.paradisePunawale;

  return withServiceSpine({
    slug: normalized,
    name: formattedTitle,
    metaTitle: `${formattedTitle} Services in Pune`,
    metaDescription: `Practical ${formattedTitle} services from The Digital Pillar in Pune, built around qualified enquiries, clear reporting, and steady growth.`,
    hero: {
      tag: formattedTitle.toUpperCase(),
      titleLine1: formattedTitle,
      titleLine2: "tailored to your goals.",
      headlineHighlight: "to your goals.",
      subtitle: `We plan and run ${formattedTitle} campaigns focused on reaching the right audience and generating steady enquiries.`,
      bannerImage: "/images/service-template/hero-discs.jpg",
      bannerAlt: `Visual concept representing ${formattedTitle}`,
      primaryCtaLabel: "Book a free call",
      secondaryCtaLabel: "See our work",
      media: [
        {
          id: "dyn-hero-left",
          type: "video",
          src: v2?.videoUrl || "",
          poster:
            v2?.thumbnailUrl ||
            "https://i.pinimg.com/1200x/6e/c7/e9/6ec7e93aada2d813a7e8dcfc4a0d3679.jpg",
          alt: `${formattedTitle} Visual Showcase`,
        },
        {
          id: "dyn-hero-middle",
          type: "video",
          src: v1?.videoUrl || "",
          poster: v1?.thumbnailUrl || "",
          alt: `${formattedTitle} Motion Cinema`,
        },
        {
          id: "dyn-hero-right",
          type: "video",
          src: v3?.videoUrl || "",
          poster:
            v3?.thumbnailUrl ||
            "https://i.pinimg.com/736x/ea/51/50/ea5150e1203e05d38def50bdce6b56f1.jpg",
          alt: `${formattedTitle} Detail Showcase`,
        },
      ],
    },
    marquee: {
      text: formattedTitle.toUpperCase(),
      repeat: 6,
    },
    valueProposition: {
      headline: `We work with businesses to improve visibility, strengthen customer trust, and generate consistent enquiries through ${formattedTitle}.`,
      card1: {
        title: `Custom ${formattedTitle}`,
        description: `Practical ${formattedTitle} deliverables aligned with clear commercial targets.`,
      },
      card2: {
        title: "Direction and Strategy",
        description: "Consistent execution tailored to your audience and market.",
        imageSrc: "/images/service-template/card-glass.jpg",
        imageAlt: "Organic sculpted glass artwork",
      },
      card3: {
        metric: "98%",
        metricLabel: "Client Retention",
        title: "Consistent Delivery",
        avatars: [
          "/avatars/avatar-1.jpg",
          "/avatars/avatar-2.jpg",
          "/avatars/avatar-3.jpg",
          "/avatars/avatar-4.jpg",
        ],
      },
    },
    framework: {
      tag: "OUR PROCESS",
      headline: "How we work",
      description:
        "A straightforward four-step workflow from initial review through execution and monthly reporting.",
      imageSrc: "/images/service-template/framework-discs.jpg",
      imageAlt: "Four step process",
      steps: [
        {
          number: "01",
          title: "Understand Your Business",
          description: `Reviewing your current ${formattedTitle} presence, competitors, and customer goals.`,
        },
        {
          number: "02",
          title: "Agree on the Plan",
          description: "Mapping the exact deliverables, creative direction, and schedule before launch.",
        },
        {
          number: "03",
          title: "Produce and Launch",
          description: "Creating and publishing assets tailored to how your buyers evaluate options.",
        },
        {
          number: "04",
          title: "Review and Refine",
          description: "Tracking enquiries and performance data each month to strengthen what works.",
        },
      ],
    },
    featuredWork: {
      layout: "phone-scroll",
      tag: "PORTFOLIO HIGHLIGHTS",
      headline: "Our featured work",
      subtitle: "See how our campaigns help businesses turn visibility into real customer demand.",
      items: [
        {
          id: "dyn-work-1",
          title: v1?.title || `${formattedTitle} Campaign Showcase`,
          category: v1?.category ? v1.category.toUpperCase() : "Campaign Production",
          metric: "3.1M Views",
          metricLabel: "Campaign Reach",
          imageSrc: v1?.thumbnailUrl || "/stichora-stone.jpg",
          imageAlt: v1?.title || `${formattedTitle} production showcase`,
          videoSrc: v1?.videoUrl,
          poster: v1?.thumbnailUrl,
          href: "/services",
          description: `Original ${formattedTitle} assets produced to capture buyer attention and support qualified enquiries.`,
          deliverables: ["Creative Direction", "Production", "Multi-Platform Cuts"],
        },
        {
          id: "dyn-work-2",
          title: v2?.title || `${formattedTitle} Visual Direction`,
          category: v2?.category ? v2.category.toUpperCase() : "Brand Identity",
          metric: "2.1M Views",
          metricLabel: "Organic Reach",
          imageSrc: v2?.thumbnailUrl || "/stichora.jpg",
          imageAlt: v2?.title || `${formattedTitle} design showcase`,
          videoSrc: v2?.videoUrl,
          poster: v2?.thumbnailUrl,
          href: "/services",
          description: `Clear presentation focused on building customer credibility across ${formattedTitle}.`,
          deliverables: ["Visual Identity", "Sound Design", "Motion Kits"],
        },
        {
          id: "dyn-work-3",
          title: v3?.title || `${formattedTitle} Campaign Showcase`,
          category: v3?.category ? v3.category.toUpperCase() : "Creative Direction",
          metric: "12.4% CTR",
          metricLabel: "Click-Through Rate",
          imageSrc: v3?.thumbnailUrl || "/stichora-dark.jpg",
          imageAlt: v3?.title || `${formattedTitle} creative showcase`,
          videoSrc: v3?.videoUrl,
          poster: v3?.thumbnailUrl,
          href: "/services",
          description: "Structured short-form edits paced to keep viewers watching through the call to action.",
          deliverables: ["Retention Edits", "Hook Testing", "Strategy"],
        },
        {
          id: "dyn-work-4",
          title: v4?.title || `${formattedTitle} Lead Acquisition`,
          category: v4?.category ? v4.category.toUpperCase() : "Digital Growth",
          metric: "₹120Cr+",
          metricLabel: "Pipeline Impact",
          imageSrc: v4?.thumbnailUrl || "/stichora-app.jpg",
          imageAlt: v4?.title || `${formattedTitle} interactive showcase`,
          videoSrc: v4?.videoUrl,
          poster: v4?.thumbnailUrl,
          href: "/services",
          description: "Connected campaign and landing assets organized to move prospects toward an enquiry.",
          deliverables: ["Multi-Channel Delivery", "Ad Assets", "Conversion Systems"],
        },
      ],
    },
    faq: {
      tag: "FAQ",
      headlineLine1: "Questions,",
      headlineLine2: "Answered.",
      description: `Need more clarity? Find answers about our ${formattedTitle} service.`,
      ctaText: "Book a free call",
      ctaHref: "#service-booking-form",
      items: [
        {
          id: "faq-dyn-1",
          number: "01",
          question: `What is included in your ${formattedTitle} service?`,
          answer: `Our ${formattedTitle} service covers initial audit and strategy, creative execution, launch, and clear monthly reporting.`,
        },
        {
          id: "faq-dyn-2",
          number: "02",
          question: "Who is this service designed for?",
          answer:
            "Ambitious founders, hospitality groups, real estate developers, and consumer brands seeking measurable growth.",
        },
        {
          id: "faq-dyn-3",
          number: "03",
          question: "How long does it take to launch?",
          answer: "Most engagements kick off within 7 to 10 days after our alignment call.",
        },
        {
          id: "faq-dyn-4",
          number: "04",
          question: "How do we get started?",
          answer:
            "Book a free 20-minute call below. We review your goals and reply within one working day.",
        },
      ],
    },
  });
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICES_DATA);
}

/**
 * Canonical service slugs only — these are the URLs that go in the sitemap
 * and get their own canonical tag pointing to themselves.
 * Legacy alias keys in SERVICES_DATA are excluded here.
 */
export const CANONICAL_SERVICE_SLUGS: readonly string[] = [
  "social-media-marketing",
  "performance-marketing",
  "local-seo",
  "ugc",
  "personal-branding",
  "website-development",
  "ai-automation",
  "branding-design",
  "content-creation",
  "video-editing",
  "influencer-management",
  "meta-google-ads",
  // Industry verticals
  "fashion",
  "restaurant",
  "food-beverage",
  "real-estate",
  "resorts",
  "products",
  "lifestyle",
] as const;

export function getCanonicalServiceSlugs(): string[] {
  return [...CANONICAL_SERVICE_SLUGS];
}

/**
 * Maps duplicate/alias slugs to their canonical counterpart.
 * Used to issue 301 redirects at the Next.js routing layer.
 */
export const SERVICE_SLUG_REDIRECTS: Record<string, string> = {
  "social-media": "social-media-marketing",
  "web-design": "website-development",
  "ai-automations": "ai-automation",
  branding: "branding-design",
  "influencer-marketing": "influencer-management",
  "creator-management": "influencer-management",
  "paid-ads": "performance-marketing",
  "creator-content": "content-creation",
};
