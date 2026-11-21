import type { Metadata } from "next";
import {
  ContactHero,
  ContactFormSection,
  ContactCards,
} from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact Us | The Digital Pillar - Growth Agency in Pune",
  description:
    "Visit our office at Karvenagar, Pune or reach us at +91 7770010286 / info@thedigitalpillar.com. Let's explore how The Digital Pillar can accelerate your brand's growth online.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | The Digital Pillar - Growth Agency in Pune",
    description:
      "Reach out to The Digital Pillar team in Karvenagar, Pune for consultations, brand scaling, performance marketing, and digital strategy.",
    images: [
      {
        url: "/images/contact/hero-eyes.jpg",
        width: 1200,
        height: 630,
        alt: "The Digital Pillar Contact",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      <ContactHero />
      <ContactFormSection />
      <ContactCards />
    </main>
  );
}
