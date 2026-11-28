export interface ServiceFocusItem {
  id: string;
  number: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  descriptionLines: string[];
}

export interface OurFocusContent {
  tag: string;
  title: string;
  description: string;
  services: ServiceFocusItem[];
}

export const OUR_FOCUS_CONTENT: OurFocusContent = {
  tag: "SERVICES",
  title: "Our Focus",
  description:
    "Eleven specialised growth, creative, and automation services engineered to compound inbound leads, authority, and revenue.",
  services: [
    {
      id: "social-media-marketing",
      number: "01",
      title: "Social Media Marketing",
      imageSrc: "/images/services/social-media.jpg",
      imageAlt: "Social Media Marketing and daily presence engine",
      descriptionLines: [
        "THE DAILY PRESENCE ENGINE",
        "STRATEGY, PRODUCTION & COMMUNITY,",
        "REVIEWED ON REAL NUMBERS.",
      ],
    },
    {
      id: "performance-marketing",
      number: "02",
      title: "Performance Marketing",
      imageSrc: "/images/services/paid-ads.jpg",
      imageAlt: "Performance marketing and paid acquisition campaigns",
      descriptionLines: [
        "BUILT AROUND COST PER RESULT",
        "FULL-FUNNEL PAID ACQUISITION,",
        "WEEKLY ROAS OPTIMISATION.",
      ],
    },
    {
      id: "local-seo",
      number: "03",
      title: "GMB and Local SEO",
      imageSrc: "/images/selected-work/benne-bae.jpg",
      imageAlt: "Google Business Profile and local map SEO",
      descriptionLines: [
        "TOP THREE ON LOCAL MAPS",
        "PROFILE OPTIMISATION & REVIEWS,",
        "WALK-INS & DIRECT CALLS.",
      ],
    },
    {
      id: "ugc",
      number: "04",
      title: "UGC and AI UGC",
      imageSrc: "/images/services/ugc.jpg",
      imageAlt: "Creator UGC and generated AI UGC ad content",
      descriptionLines: [
        "CREATOR STYLE THAT SELLS",
        "SHOT OR GENERATED AT SPEED,",
        "HOOKS & AD-READY CUTS.",
      ],
    },
    {
      id: "personal-branding",
      number: "05",
      title: "Personal Branding",
      imageSrc: "/images/services/content-strategy.jpg",
      imageAlt: "Founder and executive personal branding",
      descriptionLines: [
        "AUTHORITY THAT BRINGS INBOUND",
        "LINKEDIN & INSTAGRAM ENGINE,",
        "WRITTEN IN YOUR VOICE.",
      ],
    },
    {
      id: "website-development",
      number: "06",
      title: "Website Development",
      imageSrc: "/images/services/web-design.jpg",
      imageAlt: "Custom high-conversion website development",
      descriptionLines: [
        "BUILT TO CONVERT",
        "FAST MOBILE-FIRST ARCHITECTURE,",
        "DESIGNED AROUND ENQUIRIES.",
      ],
    },
    {
      id: "ai-automation",
      number: "07",
      title: "AI Automation",
      imageSrc: "/why-choose-us.jpg",
      imageAlt: "AI automation and instant lead response workflows",
      descriptionLines: [
        "NO LEAD LEFT WAITING",
        "INSTANT WHATSAPP & CRM REPLIES,",
        "BOOKED CALLS ON AUTOPILOT.",
      ],
    },
    {
      id: "branding-design",
      number: "08",
      title: "Branding and Design",
      imageSrc: "/images/services/branding.jpg",
      imageAlt: "Brand identity and visual design systems",
      descriptionLines: [
        "LOOK LIKE YOU BELONG AT THE TOP",
        "LOGOS, SYSTEMS & COLLATERAL,",
        "CONSISTENT BRAND PLAYBOOK.",
      ],
    },
    {
      id: "content-creation",
      number: "09",
      title: "Content Creation",
      imageSrc: "/images/services/creator-content.jpg",
      imageAlt: "Photo and video shoots for brands",
      descriptionLines: [
        "A MONTH SHOT IN A DAY",
        "PLANNED PHOTO & VIDEO SHOOTS,",
        "READY-TO-PUBLISH LIBRARY.",
      ],
    },
    {
      id: "video-editing",
      number: "10",
      title: "Video Editing",
      imageSrc: "/images/service-template/reels/reel-4.jpg",
      imageAlt: "Retention-focused video editing for reels and ads",
      descriptionLines: [
        "BUILT FOR FIRST THREE SECONDS",
        "REELS, ADS & LONG-FORM CUTS,",
        "FAST 48H TURNAROUND.",
      ],
    },
    {
      id: "influencer-management",
      number: "11",
      title: "Influencer Management",
      imageSrc: "/images/services/influencer-marketing.jpg",
      imageAlt: "End-to-end influencer campaign management",
      descriptionLines: [
        "ACCESS PLUS ACCOUNTABILITY",
        "VETTED ROSTER & AD RIGHTS,",
        "REPORTED ON REAL RETURNS.",
      ],
    },
  ],
};
