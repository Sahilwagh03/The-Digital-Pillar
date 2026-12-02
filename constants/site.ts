import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "The Digital Pillar",
  description:
    "Digital marketing agency in Pune specializing in performance marketing, social media, branding, web development, and AI automation.",
  url: "https://thedigitalpillar.com",
  navItems: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Work", href: "/#selected-work" },
    { label: "Contact", href: "/contact" },
  ],
  footerNavItems: [
    {
      title: "Solutions",
      items: [
        { label: "Branding & Design", href: "/services/branding-design" },
        { label: "Influencer Management", href: "/services/influencer-management" },
        { label: "Performance Marketing", href: "/services/performance-marketing" },
        { label: "Website Development", href: "/services/website-development" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
      ],
    },
  ],
  socials: [
    { platform: "Instagram", href: "https://www.instagram.com/thedigitalpillar/" },
    { platform: "LinkedIn", href: "https://www.linkedin.com/company/thedigitalpillar/" },
    { platform: "Facebook", href: "https://www.facebook.com/thedigitalpillar" },
  ],
};
