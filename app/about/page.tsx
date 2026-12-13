import type { Metadata } from "next";
import { AboutHero, AboutStats, AboutTeam, OurValues } from "@/components/about";
import { ServiceFramework } from "@/components/service-template/service-framework";
import { ABOUT_FRAMEWORK_DATA } from "@/constants/about";

export const metadata: Metadata = {
  title: "About Our Pune Digital Marketing Studio",
  description:
    "Meet the team behind The Digital Pillar in Karvenagar, Pune. We bring brand strategy, creative production, paid media, and web engineering under one roof.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Our Pune Digital Marketing Studio | The Digital Pillar",
    description:
      "Based in Karvenagar, Pune, The Digital Pillar combines strategy, creative production, performance ads, and web development to build lasting business growth.",
    images: [
      {
        url: "/images/about/hero-team.jpg",
        width: 1200,
        height: 630,
        alt: "The Digital Pillar studio team in Pune",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <AboutHero />
      <OurValues />
      <ServiceFramework
        id="what-you-can-expect"
        framework={ABOUT_FRAMEWORK_DATA}
        ctaText="EXPLORE OUR SERVICES"
        ctaHref="/services"
      />
      {/* <AboutTeam /> */}
      <AboutStats />
    </main>
  );
}

