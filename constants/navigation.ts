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
    | "Bot";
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
        description: "Data-driven acquisition & scalable ROI engines",
        href: "/services/performance-marketing",
        iconName: "TrendingUp",
      },
      {
        title: "Meta & Google Ads",
        description: "Hyper-targeted paid social & search campaigns",
        href: "/services/meta-google-ads",
        iconName: "Target",
      },
    ],
  },
  {
    category: "Content & Creative",
    items: [
      {
        title: "Content Creation",
        description: "Cinema-grade video production & storytelling",
        href: "/services/content-creation",
        iconName: "Film",
      },
      {
        title: "UGC Videos / AI UGC",
        description: "High-converting creator & AI video assets",
        href: "/services/ugc",
        iconName: "Sparkles",
      },
      {
        title: "Content Strategy",
        description: "Category authority roadmaps & blueprints",
        href: "/services/content-strategy",
        iconName: "Compass",
      },
    ],
  },
  {
    category: "Social & Talent",
    items: [
      {
        title: "Social Media Marketing",
        description: "Viral distribution & community building",
        href: "/services/social-media",
        iconName: "Share2",
      },
      {
        title: "Influencer Marketing",
        description: "Strategic creator partnerships & campaigns",
        href: "/services/creator-management",
        iconName: "Users",
      },
    ],
  },
  {
    category: "Web & AI Systems",
    items: [
      {
        title: "Web Design & Development",
        description: "Bespoke digital architecture & storefronts",
        href: "/services/web-design",
        iconName: "Globe",
      },
      {
        title: "AI Automations",
        description: "Autonomous lead routing & smart workflows",
        href: "/services/ai-automations",
        iconName: "Bot",
      },
    ],
  },
] as const;
