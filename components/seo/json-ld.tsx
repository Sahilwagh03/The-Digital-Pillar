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
      "The Digital Pillar is a premier digital marketing, performance ads, personal branding, video production, and AI automation agency based in Karvenagar, Pune, Maharashtra.",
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
              "High-ROAS Meta & Google ad campaigns engineered for predictable customer acquisition in Pune & Mumbai.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Personal Branding & Executive PR",
            description:
              "Authority-building personal branding for founders, restaurateurs, and industry leaders across Pune.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Luxury Real Estate & Hospitality Marketing",
            description:
              "High-ticket property acquisition funnels and viral culinary media designed for premier Pune venues.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Automations & Intelligent Workflows",
            description:
              "Custom AI lead qualification bots, WhatsApp CRM pipelines, and autonomous sales workflows.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Production & Studio Media",
            description:
              "High-tempo architectural walkthroughs, commercial cinema films, and organic short-form video reels.",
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

export default LocalBusinessJsonLd;
