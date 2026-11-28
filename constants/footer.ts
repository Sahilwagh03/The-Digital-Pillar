export interface FooterContent {
  tagline: string;
  headlineLine1: string;
  headlineLine2: string;
  ctaText: string;
  ctaHref: string;
  handle: string;
  businessEnquiry: {
    title: string;
    email: string;
    phone: string;
    address?: string;
    mapUrl?: string;
  };
  social: {
    title: string;
    links: { label: string; href: string }[];
  };
  servicesLinks: {
    title: string;
    links: { label: string; href: string }[];
  };
  companyLinks: {
    title: string;
    links: { label: string; href: string }[];
  };
  legalLinks: {
    title: string;
    links: { label: string; href: string }[];
  };
  watermark: string;
}

export const FOOTER_CONTENT: FooterContent = {
  tagline: "Let's build work that inspires",
  headlineLine1: "Ready to build",
  headlineLine2: "something great?",
  ctaText: "START A COLLABORATION",
  ctaHref: "/contact",
  handle: "@thedigitalpillar",
  businessEnquiry: {
    title: "BUSINESS ENQUIRY",
    email: "info@thedigitalpillar.com",
    phone: "+91 7770010286",
    address:
      "Flat No - 107, 4th Floor, Sai Malhar, Swastik Colony, Cummins College Rd, near Daate Mandav wale, Karvenagar, Pune, Maharashtra 411052",
    mapUrl: "https://maps.app.goo.gl/2fgWmwCWv5YskkeA9",
  },
  social: {
    title: "SOCIAL",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/thedigitalpillar/" },
      { label: "Instagram", href: "https://www.instagram.com/thedigitalpillar/" },
      { label: "Facebook", href: "https://www.facebook.com/thedigitalpillar" },
    ],
  },
  servicesLinks: {
    title: "SERVICES",
    links: [
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "GMB & Local SEO", href: "/services/local-seo" },
      { label: "UGC & AI UGC", href: "/services/ugc" },
      { label: "Personal Branding", href: "/services/personal-branding" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Branding & Design", href: "/services/branding-design" },
      { label: "Content Creation", href: "/services/content-creation" },
      { label: "Video Editing", href: "/services/video-editing" },
      { label: "Influencer Management", href: "/services/influencer-management" },
    ],
  },
  companyLinks: {
    title: "NAVIGATION",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  legalLinks: {
    title: "LEGAL",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
  watermark: "THE DIGITAL PILLAR",
};
