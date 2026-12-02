import type { Metadata } from "next";
import {
  ContactHero,
  ContactCards,
} from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact Our Pune Marketing Team",
  description:
    "Visit our office in Karvenagar, Pune or contact +91 7770010286 and info@thedigitalpillar.com to discuss social media, paid ads, branding, or web development.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Our Pune Marketing Team | The Digital Pillar",
    description:
      "Get in touch with The Digital Pillar in Karvenagar, Pune to plan your next paid ads, branding, content, or website project.",
    images: [
      {
        url: "/images/contact/hero-eyes.jpg",
        width: 1200,
        height: 630,
        alt: "Contact The Digital Pillar in Pune",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      <ContactHero />
      <ContactCards />
    </main>
  );
}
