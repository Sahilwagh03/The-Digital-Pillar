import { Menu } from "lucide-react";
import { NavActionItem, NavTheme } from "@/types";

export const NAV_ACTIONS: readonly NavActionItem[] = [
  {
    id: "contact",
    label: "Work With Us",
    href: "/contact",
    variant: "primary",
    hideOnMobile: true,
  },
  {
    id: "menu",
    label: "Menu",
    variant: "outline",
    icon: Menu,
    iconPosition: "before",
  },
] as const;

export const NAV_THEME_BUTTON_STYLES: Record<
  "primary" | "outline",
  Record<NavTheme, string>
> = {
  primary: {
    dark: "bg-[#fdbb11] text-black font-bold shadow-[0_0_20px_rgba(253,187,17,0.35)]",
    light: "bg-black text-[#fdbb11] font-bold hover:bg-neutral-900 shadow-md",
  },
  outline: {
    dark: "border-white/20 bg-black/40 backdrop-blur-md text-white hover:bg-white/10 hover:border-[#fdbb11]/60 hover:text-[#fdbb11]",
    light: "border-black/20 bg-black/80 backdrop-blur-md text-white hover:bg-black hover:border-black/40",
  },
} as const;

export interface MenuItem {
  index: string;
  label: string;
  href: string;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    index: "01",
    label: "HOME",
    href: "/",
  },
  {
    index: "02",
    label: "ABOUT",
    href: "/about",
  },
  {
    index: "03",
    label: "SERVICES",
    href: "/services",
  },
  {
    index: "04",
    label: "CAREERS",
    href: "/careers",
  },
  {
    index: "05",
    label: "CONTACT",
    href: "/contact",
  },
] as const;

export interface ServiceNavItem {
  title: string;
  description: string;
  href: string;
  iconName:
    | "TrendingUp"
    | "Target"
    | "Film"
    | "Sparkles"
    | "Compass"
    | "Share2"
    | "Users"
    | "Globe"
    | "Bot"
    | "MapPin"
    | "Scissors"
    | "Palette"
    | "UserCheck";
}

export interface ServiceCategoryGroup {
  category: string;
  items: readonly ServiceNavItem[];
}

export const SERVICE_MENU_CATEGORIES: readonly ServiceCategoryGroup[] = [
  {
    category: "Growth & Paid Media",
    items: [
      {
        title: "Performance Marketing",
        description: "Paid acquisition built for lower CPA and measurable ROAS",
        href: "/services/performance-marketing",
        iconName: "TrendingUp",
      },
      {
        title: "GMB & Local SEO",
        description: "Rank in the top 3 local map and search results",
        href: "/services/local-seo",
        iconName: "MapPin",
      },
      {
        title: "Meta & Google Ads",
        description: "High-intent search capture and paid social scale",
        href: "/services/meta-google-ads",
        iconName: "Target",
      },
    ],
  },
  {
    category: "Content & Video",
    items: [
      {
        title: "Content Strategy",
        description: "A full month of photo and video content planned and shot in one day",
        href: "/services/content-creation",
        iconName: "Film",
      },
      {
        title: "Video Editing",
        description: "Paced, sharp cuts for reels, paid ads, and long-form video",
        href: "/services/video-editing",
        iconName: "Scissors",
      },
      {
        title: "AI UGC",
        description: "Creator-style ad variations produced fast for testing",
        href: "/services/ugc",
        iconName: "Sparkles",
      },
    ],
  },
  {
    category: "Social, Brand & Creators",
    items: [
      {
        title: "Social Media Marketing",
        description: "Consistent content and community management that drives demand",
        href: "/services/social-media-marketing",
        iconName: "Share2",
      },
      {
        title: "Personal Branding",
        description: "Founder positioning on LinkedIn and Instagram in your voice",
        href: "/services/personal-branding",
        iconName: "UserCheck",
      },
      {
        title: "Influencer Management",
        description: "Vetted creator campaigns managed end to end with clear reporting",
        href: "/services/influencer-management",
        iconName: "Users",
      },
    ],
  },
  {
    category: "Brand, Web & AI Systems",
    items: [
      {
        title: "Branding & Design",
        description: "Logos, visual identity, and practical brand systems built to last",
        href: "/services/branding-design",
        iconName: "Palette",
      },
      {
        title: "Website Development",
        description: "Fast, conversion-focused websites built to turn visits into enquiries",
        href: "/services/website-development",
        iconName: "Globe",
      },
      {
        title: "AI Automation",
        description: "Instant lead follow-up and automated team workflows",
        href: "/services/ai-automation",
        iconName: "Bot",
      },
    ],
  },
] as const;
