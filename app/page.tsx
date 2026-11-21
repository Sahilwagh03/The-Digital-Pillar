import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { About } from "@/components/sections/about";
import { SelectedWork } from "@/components/sections/selected-work";
import { ClientStories } from "@/components/sections/client-stories";
import { ScrollStopper } from "@/components/sections/scroll-stopper";
import { FAQ } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "The Digital Pillar | Premier Digital Marketing & Performance Agency in Pune",
  description:
    "Top-rated digital marketing agency in Pune. Specializing in high-ticket real estate acquisition, hospitality scaling, personal branding, Meta/Google ads, and AI automations across Pune & Mumbai.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Hero />
      <WhyChooseUs />
      <BrandsWeMoved />
      <SelectedWork />
      <ClientStories />
      <ScrollStopper />
      <About />
      <FAQ />
    </main>
  );
}
