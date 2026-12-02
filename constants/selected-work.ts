export interface FeaturedProject {
  id: string;
  title: string;
  category?: string;
  description: string;
  imageSrc: string;
  href: string;
  ctaLabel?: string;
}

export interface SelectedWorkContent {
  headlineLine1: string;
  headlineLine2: string;
  viewAllCta: {
    label: string;
    href: string;
  };
  featuredProject: FeaturedProject;
  projects: FeaturedProject[];
  endCta: {
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    ctaLabel?: string;
    href: string;
  };
}

export const SELECTED_WORK_CONTENT: SelectedWorkContent = {
  headlineLine1: "Work that speaks",
  headlineLine2: "through results.",
  viewAllCta: {
    label: "EXPLORE ALL SERVICES",
    href: "/services",
  },
  featuredProject: {
    id: "manish-pinjani-personal-branding",
    category: "PERSONAL BRAND",
    title: "Manish Pinjani",
    description:
      "Grew from 0 to 100K followers in 6 months for Times Restaurateur of the Year 2026 through a consistent personal branding and video content system in Pune.",
    imageSrc:
      "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/thumbnails/work_show_case_1",
    href: "https://www.instagram.com/p/Dft1ZC_xX6D/",
    ctaLabel: "VIEW CASE STUDY",
  },
  projects: [
    {
      id: "manish-pinjani-personal-branding",
      category: "PERSONAL BRAND",
      title: "Manish Pinjani",
      description:
        "Grew from 0 to 100K followers in 6 months for Times Restaurateur of the Year 2026 through a consistent personal branding and video content system in Pune.",
      imageSrc:
        "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/thumbnails/work_show_case_1",
      href: "https://www.instagram.com/p/Dft1ZC_xX6D/",
      ctaLabel: "VIEW CASE STUDY",
    },
    {
      id: "rmh-foods-growth",
      category: "HOSPITALITY GROWTH",
      title: "RMH Foods",
      description:
        "Scaled 5+ dining venues including Chulbul Kebabs, Chulbul Dhaba, and Lehza Veg Divine to 3X revenue using local food storytelling and targeted paid campaigns.",
      imageSrc:
        "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/thumbnails/work_show_case_2",
      href: "https://www.instagram.com/p/Dft1XRVRMht/",
      ctaLabel: "VIEW CASE STUDY",
    },
    {
      id: "pune-real-estate-performance",
      category: "PERFORMANCE MARKETING",
      title: "Pune Real Estate",
      description:
        "Generated 100 qualified buyer leads and closed 35 property deals in 3 months across 4 residential projects covering 75K+ sq.ft in Pune.",
      imageSrc:
        "https://ik.imagekit.io/bnpgvsevn/the-digital-pillar/thumbnails/work_show_case_3",
      href: "https://www.instagram.com/p/Dft1VfjxqpQ/",
      ctaLabel: "VIEW CASE STUDY",
    },
    {
      id: "paradise-real-estate",
      category: "REAL ESTATE",
      title: "Paradise Punawale",
      description:
        "Produced architectural walkthrough videos and buyer lead funnels built to attract serious property buyers and generate site visit bookings.",
      imageSrc: "/images/selected-work/paradise-real-estate.jpg",
      href: "/services/real-estate",
      ctaLabel: "VIEW CASE STUDY",
    },
  ],
  endCta: {
    headlineLine1: "Explore how our marketing,",
    headlineLine2: "creative, and web teams",
    headlineLine3: "work together.",
    ctaLabel: "EXPLORE ALL SERVICES",
    href: "/services",
  },
};

