import type { FC } from "react";

export const LocalBusinessJsonLd: FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": "https://thedigitalpillar.com/#organization",
    name: "The Digital Pillar",
    alternateName: ["The Digital Pillar Growth Agency", "The Digital Pillar Pune"],
    url: "https://thedigitalpillar.com",
    logo: "https://thedigitalpillar.com/logo-main.svg",
    image: "https://thedigitalpillar.com/why-choose-us.jpg",
    description:
      "The Digital Pillar is a digital marketing, paid advertising, personal branding, video production, and AI automation agency based in Karvenagar, Pune, Maharashtra.",
    telephone: "+917770010286",
    email: "info@thedigitalpillar.com",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Flat No - 107, 4th Floor, Sai Malhar, Swastik Colony, Cummins College Rd, near Daate Mandav wale, Karvenagar",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411052",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.4891,
      longitude: 73.8184,
    },
    hasMap: "https://maps.app.goo.gl/2fgWmwCWv5YskkeA9",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/thedigitalpillar/",
      "https://maps.app.goo.gl/2fgWmwCWv5YskkeA9",
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Pune",
        sameAs: "https://en.wikipedia.org/wiki/Pune",
      },
      {
        "@type": "City",
        name: "Mumbai",
        sameAs: "https://en.wikipedia.org/wiki/Mumbai",
      },
      {
        "@type": "State",
        name: "Maharashtra",
        sameAs: "https://en.wikipedia.org/wiki/Maharashtra",
      },
      {
        "@type": "Country",
        name: "India",
        sameAs: "https://en.wikipedia.org/wiki/India",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Marketing & Growth Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Performance Marketing & Meta/Google Paid Ads",
            description:
              "Meta and Google ad campaigns managed around cost per lead and return on ad spend for businesses in Pune and Mumbai.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Personal Branding & Executive Content",
            description:
              "LinkedIn and Instagram personal branding in the founder's own voice for business leaders and industry specialists.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Real Estate & Hospitality Marketing",
            description:
              "Property buyer lead generation, architectural walkthroughs, and local hospitality campaigns across Pune.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Automation & Lead Workflows",
            description:
              "Custom WhatsApp lead response, CRM sync, and automated booking workflows built on your existing tools.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Production & Short-Form Editing",
            description:
              "Brand films, architectural walkthroughs, commercial shoots, and short-form video editing for Reels and ads.",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export interface FaqJsonLdItem {
  question: string;
  answer: string;
}

export const FaqJsonLd: FC<{ items: FaqJsonLdItem[] }> = ({ items }) => {
  if (!items || items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default LocalBusinessJsonLd;
