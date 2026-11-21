"use client";

import { ServiceData } from "@/constants/services";
import { ServiceHero } from "./service-hero";
import { ServiceMarquee } from "./service-marquee";
import { ServiceValueProposition } from "./service-value-proposition";
import { ServiceFramework } from "./service-framework";
import { ServiceFeaturedWork } from "./service-featured-work";
import { ServiceFaq } from "./service-faq";

interface ServicePageViewProps {
  data: ServiceData;
}

export function ServicePageView({ data }: ServicePageViewProps) {
  return (
    <main className="min-h-screen flex flex-col bg-transparent">
      <ServiceHero hero={data.hero} />
      <ServiceMarquee marquee={data.marquee} />
      <ServiceFeaturedWork featuredWork={data.featuredWork} />
      <ServiceFramework framework={data.framework} />
      <ServiceValueProposition valueProposition={data.valueProposition} />
      <ServiceFaq faq={data.faq} />
    </main>
  );
}

export default ServicePageView;
