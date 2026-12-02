import type { ServiceFrameworkData } from "@/constants/services";

export interface AboutContent {
  tag: string;
  headline: string;
  leftStatements: string[];
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

export const ABOUT_CONTENT: AboutContent = {
  tag: "ABOUT",
  headline:
    "The Digital Pillar is a Pune-based marketing agency helping businesses grow through clear strategy, creative production, and measurable performance.",
  leftStatements: [
    "CLEAR STRATEGY.",
    "IN-HOUSE PRODUCTION.",
    "MEASURABLE GROWTH.",
  ],
  description:
    "By pairing audience research, video production, and performance marketing under one roof, we help businesses get found, earn trust, and convert enquiries.",
  cta: {
    label: "MORE ABOUT US",
    href: "/about",
  },
};

// ============================================================================
// ABOUT PAGE SPECIFIC CONSTANTS (MATCHING UI DESIGNS)
// ============================================================================

export interface AboutHeroData {
  tag: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  scrollLabel: string;
  backgroundImage: string;
}

export const ABOUT_HERO_CONTENT: AboutHeroData = {
  tag: "ABOUT US",
  headlineLine1: "We build brands that",
  headlineLine2: "people remember.",
  description:
    "From brand identity and video shoots to paid ads, web development, and AI workflows, our Pune team brings strategy and execution together so growing businesses get real commercial results.",
  scrollLabel: "Scroll to explore",
  backgroundImage: "/images/about/hero-team.jpg",
};

export interface ValueCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface AboutExpectationsData {
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  cards: ValueCard[];
}

export const ABOUT_EXPECTATIONS_CONTENT: AboutExpectationsData = {
  headlineLine1: "Working with us:",
  headlineLine2: "what to expect",
  description:
    "We operate as an extension of your business. Every project is built on clear communication, practical creativity, and steady tracking against the numbers that matter to your revenue.",
  cta: {
    label: "EXPLORE OUR SERVICES",
    href: "/services",
  },
  cards: [
    {
      id: "collaborate",
      number: "01",
      title: "Close Collaboration",
      subtitle: "Direct Communication",
      description:
        "You work directly with the strategists, editors, and media buyers running your campaigns, with clear weekly updates and zero handoff confusion.",
    },
    {
      id: "pleasure",
      number: "02",
      title: "Practical Creativity",
      subtitle: "Made for Real Buyers",
      description:
        "We care about creative work that holds attention and explains your value clearly, not awards or filler concepts that miss the customer.",
    },
    {
      id: "result",
      number: "03",
      title: "Accountable Results",
      subtitle: "Enquiries & Revenue",
      description:
        "Every campaign, website, and shoot is tracked against qualified leads, cost per acquisition, and return on ad spend.",
    },
  ],
};

export const ABOUT_FRAMEWORK_DATA: ServiceFrameworkData = {
  tag: "HOW WE WORK",
  headline: "Working with us:\nwhat to expect",
  description:
    "We work closely with every client as an extension of their team. Our focus is straightforward: clear communication, thoughtful creative work, and measurable business growth.",
  imageSrc: "",
  imageAlt: "What to expect when working with The Digital Pillar",
  steps: [
    {
      number: "01",
      title: "Close Collaboration",
      description: "Direct access to the team planning, shooting, and managing your campaigns.",
    },
    {
      number: "02",
      title: "Practical Creativity",
      description: "Content and design built around what actually catches your buyers' attention.",
    },
    {
      number: "03",
      title: "Accountable Results",
      description: "Monthly reporting tied to qualified leads, bookings, and return on spend.",
    },
  ],
};

export interface ValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ValuesSectionData {
  tag: string;
  heading: string;
  items: ValueItem[];
}

export const ABOUT_VALUES_DATA: ValuesSectionData = {
  tag: "Values",
  heading: "Our Values",
  items: [
    {
      id: "excellence",
      number: "01",
      title: "Craft & Standards",
      description:
        "Every shoot, ad account, and web page reflects your reputation. We sweat the details on pacing, copy, and tracking before anything goes live.",
      imageSrc: "/assets/star.svg",
      imageAlt: "Craft and Standards icon",
    },
    {
      id: "creativity",
      number: "02",
      title: "Useful Creativity",
      description:
        "Good creative work solves a business problem. We test fresh angles and formats grounded in what your customers actually care about.",
      imageSrc: "/assets/bolt.svg",
      imageAlt: "Useful Creativity icon",
    },
    {
      id: "partnership",
      number: "03",
      title: "Long-Term Partnership",
      description:
        "We build lasting working relationships with our clients and creators, staying focused on steady quarter-over-quarter growth rather than quick wins.",
      imageSrc: "/assets/network-node.svg",
      imageAlt: "Long-Term Partnership icon",
    },
    {
      id: "integrity",
      number: "04",
      title: "Clear Ownership",
      description:
        "You keep full access and ownership of your ad accounts, websites, and raw creative files. Our reporting shows real numbers without hiding behind jargon.",
      imageSrc: "/assets/verified-user.svg",
      imageAlt: "Clear Ownership icon",
    },
    {
      id: "teamwork",
      number: "05",
      title: "One Integrated Team",
      description:
        "Strategists, videographers, editors, designers, and developers work together in our Pune studio so ideas move from brief to launch without vendor delays.",
      imageSrc: "/assets/group-work.svg",
      imageAlt: "One Integrated Team icon",
    },
    {
      id: "tech-driven",
      number: "06",
      title: "Practical Technology",
      description:
        "From server-side ad tracking to WhatsApp lead automation, we use modern tools where they save time, speed up replies, and improve margins.",
      imageSrc: "/assets/rocket-launch.svg",
      imageAlt: "Practical Technology icon",
    },
  ],
};

export interface AboutPillar {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export const ABOUT_PILLARS_CONTENT: {
  tag: string;
  title: string;
  description: string;
  pillars: AboutPillar[];
} = {
  tag: "OUR APPROACH",
  title: "How We Build Lasting Growth",
  description:
    "We combine positioning, creative production, and performance marketing under one roof. Here is how we turn marketing spend into measurable business value.",
  pillars: [
    {
      number: "01",
      title: "Clear Positioning",
      tagline: "Research before production",
      description:
        "We study your offer, competitors, and buyer objections first so every campaign speaks directly to the customers you want to win.",
    },
    {
      number: "02",
      title: "In-House Production",
      tagline: "Built for modern feeds",
      description:
        "Our studio team shoots and edits Reels, brand films, and product visuals built to hold attention and explain your value quickly.",
    },
    {
      number: "03",
      title: "Conversion Systems",
      tagline: "From click to enquiry",
      description:
        "From fast websites to paid ad funnels and WhatsApp lead routing, we remove friction between first impression and booked conversation.",
    },
    {
      number: "04",
      title: "Weekly Optimization",
      tagline: "Guided by real numbers",
      description:
        "We do not set campaigns and forget them. We test creative hooks, cut wasted spend, and refine pages based on lead quality and ROI.",
    },
  ],
};

export const ABOUT_STATS_CONTENT = {
  tag: "TRACK RECORD",
  title: "Results Across Our Client Work",
  stats: [
    {
      value: 250,
      suffix: "+",
      label: "Projects Delivered",
      detail: "Across real estate, hospitality, D2C, and founder brands",
    },
    {
      value: 12,
      suffix: "x",
      label: "Average Reach Multiplier",
      detail: "Through short-form video and paid social campaigns",
    },
    {
      value: 120,
      prefix: "₹",
      suffix: "Cr+",
      label: "Client Pipeline Influenced",
      detail: "Across property, hospitality, and growth retainers",
    },
    {
      value: 98,
      suffix: "%",
      label: "Client Retention Rate",
      detail: "Partners who continue scaling with us quarter after quarter",
    },
  ],
};

export const ABOUT_CTA_CONTENT = {
  tag: "GET IN TOUCH",
  title: "Ready to build marketing that brings steady enquiries?",
  description:
    "Tell us about your business goals and current bottlenecks. Our team will walk you through a practical plan for your next quarter.",
  primaryCta: {
    label: "Work With Us",
    href: "/contact",
  },
  secondaryCta: {
    label: "View Selected Work",
    href: "/#selected-work",
  },
};

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
  size?: "portrait" | "wide";
}

export interface AboutTeamData {
  tag: string;
  headlineLine1: string;
  headlineLine2: string;
  members: TeamMember[];
}

export const ABOUT_TEAM_DATA: AboutTeamData = {
  tag: "OUR TEAM",
  headlineLine1: "The people behind",
  headlineLine2: "your brand's growth",
  members: [
    {
      id: "mehul-garud-1",
      name: "Mehul Garud",
      role: "Founder & CEO",
      imageSrc: "/images/about/team-1.jpg",
      imageAlt: "Mehul Garud, Founder and CEO at The Digital Pillar",
      size: "portrait",
    },
    {
      id: "mehul-garud-2",
      name: "Mehul Garud",
      role: "Founder & CEO",
      imageSrc: "/images/about/team-2.jpg",
      imageAlt: "Mehul Garud in the Pune studio",
      size: "portrait",
    },
    {
      id: "mehul-garud-3",
      name: "Mehul Garud",
      role: "Founder & CEO",
      imageSrc: "/images/about/team-3.jpg",
      imageAlt: "Mehul Garud leading client strategy",
      size: "portrait",
    },
    {
      id: "team-collab",
      name: "Strategy & Creative Team",
      role: "Campaign Planning & Production",
      imageSrc: "/images/about/team-4-wide.jpg",
      imageAlt: "The Digital Pillar team during a campaign planning session",
      size: "wide",
    },
    {
      id: "leadership-team",
      name: "The Digital Pillar Studio",
      role: "Karvenagar, Pune",
      imageSrc: "/images/about/team-5-wide.jpg",
      imageAlt: "The Digital Pillar creative and marketing workspace in Pune",
      size: "wide",
    },
  ],
};


