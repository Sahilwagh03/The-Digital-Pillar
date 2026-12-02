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
  title: {
    absolute: "Digital Marketing Agency in Pune | The Digital Pillar",
  },
  description:
    "Full-service digital marketing agency in Pune helping real estate, hospitality, and consumer brands grow with Meta and Google Ads, social media, web design, and AI automation.",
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
