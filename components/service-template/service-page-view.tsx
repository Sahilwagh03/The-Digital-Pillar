"use client";

import { ServiceData } from "@/constants/services";
import { ServiceHero } from "./service-hero";
import { ServiceProofBar } from "./service-proof-bar";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceSubServices } from "./service-sub-services";
import { ServiceWhatYouGet } from "./service-what-you-get";
import { ServiceProcess } from "./service-process";
import { ServiceFramework } from "./service-framework";
import { ServiceClientProof } from "./service-client-proof";
import { ServiceFeaturedWork } from "./service-featured-work";
import { ServiceValueProposition } from "./service-value-proposition";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";

interface ServicePageViewProps {
  data: ServiceData;
}

export function ServicePageView({ data }: ServicePageViewProps) {
  const hasUpgradedSpine = Boolean(
    data.proofBar || data.whatYouGet || data.signature || data.clientProof || data.close
  );

  return (
    <main className="min-h-screen flex flex-col bg-transparent">
      {/* 1. Hero: eyebrow, H1, subhead, primary + secondary CTA, showcase media */}
      <ServiceHero hero={data.hero} />

      {/* 2. Proof Bar: 3-4 hard numbers in gold directly under hero */}
      <ServiceProofBar proofBar={data.proofBar} />

      {/* 3. Featured Work / Campaign Results: Showcases portfolio videos early */}
      <ServiceFeaturedWork featuredWork={data.featuredWork} />

      {/* 4. Brand Marquee: Logos of brands we've moved */}
      <BrandsWeMoved />

      {/* 5. Sub-Services We Provide (For SEO): Techmagnate reference */}
      {data.subServices && <ServiceSubServices subServices={data.subServices} />}

      {/* 6. What You Get: 4 offer cards + price posture */}
      <ServiceWhatYouGet whatYouGet={data.whatYouGet} />

      {/* 7. Our Process: WebFX reference (falls back to ServiceFramework if process not provided) */}
      {data.process ? (
        <ServiceProcess
          process={data.process}
          ctaText={data.hero.primaryCtaLabel}
          ctaHref="#service-booking-form"
        />
      ) : (
        <ServiceFramework
          framework={data.framework}
          ctaText={data.framework.ctaText || data.hero.primaryCtaLabel}
          ctaHref={data.framework.ctaHref || "#service-booking-form"}
        />
      )}

      {/* 8. Proof: One hard number per case + Industry Proof */}
      <ServiceClientProof clientProof={data.clientProof} />

      {/* Legacy fallback if a service entry lacks upgraded whatYouGet */}
      {!hasUpgradedSpine && (
        <ServiceValueProposition valueProposition={data.valueProposition} />
      )}

      {/* 9. FAQ: 4-6 real questions, answered */}
      <ServiceFaq faq={data.faq} />

      {/* 10. Close + Short Booking Form + WhatsApp option */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}

export default ServicePageView;
