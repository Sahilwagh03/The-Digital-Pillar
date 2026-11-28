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
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "Content Creation", href: "/services/content-creation" },
      { label: "Social Media Marketing", href: "/services/social-media" },
      { label: "UGC Videos / AI UGC", href: "/services/ugc" },
      { label: "Web Design & Development", href: "/services/web-design" },
      { label: "Content Strategy", href: "/services/content-strategy" },
      { label: "Influencer Marketing", href: "/services/creator-management" },
      { label: "Meta & Google Ads", href: "/services/meta-google-ads" },
      { label: "AI Automations", href: "/services/ai-automations" },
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
