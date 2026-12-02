"use client";

import dynamic from "next/dynamic";
import { ServiceData } from "@/constants/services";
import { ServiceHero } from "./service-hero";
import { ServiceProofBar } from "./service-proof-bar";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceSubServices } from "./service-sub-services";
import { ServiceWhatYouGet } from "./service-what-you-get";
import { ServicePricing } from "./service-pricing";
import { ServiceProcess } from "./service-process";
import { ServiceComparison } from "./service-comparison";
import { ServiceResultsBento } from "./service-results-bento";
import { ServiceFramework } from "./service-framework";
import { ServiceSignature } from "./service-signature";
import { ServiceClientProof } from "./service-client-proof";
import { ServiceFeaturedWork } from "./service-featured-work";
import { ServiceValueProposition } from "./service-value-proposition";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
const ContentStrategyView = dynamic(() =>
  import("./content-strategy-view").then((m) => m.ContentStrategyView)
);
const PersonalBrandingView = dynamic(() =>
  import("./personal-branding-view").then((m) => m.PersonalBrandingView)
);
const UgcAiUgcView = dynamic(() =>
  import("./ugc-ai-ugc-view").then((m) => m.UgcAiUgcView)
);
const VideoEditingView = dynamic(() =>
  import("./video-editing-view").then((m) => m.VideoEditingView)
);
const InfluencerManagementView = dynamic(() =>
  import("./influencer-management-view").then((m) => m.InfluencerManagementView)
);
const WebsiteDevelopmentView = dynamic(() =>
  import("./website-development-view").then((m) => m.WebsiteDevelopmentView)
);
const AiAutomationView = dynamic(() =>
  import("./ai-automation-view").then((m) => m.AiAutomationView)
);
const BrandingDesignView = dynamic(() =>
  import("./branding-design-view").then((m) => m.BrandingDesignView)
);
const LocalSeoView = dynamic(() =>
  import("./local-seo-view").then((m) => m.LocalSeoView)
);
const MetaGoogleAdsView = dynamic(() =>
  import("./meta-google-ads-view").then((m) => m.MetaGoogleAdsView)
);

interface ServicePageViewProps {
  data: ServiceData;
}

export function ServicePageView({ data }: ServicePageViewProps) {
  if (data.slug === "content-creation") {
    return <ContentStrategyView data={data} />;
  }
  if (data.slug === "personal-branding") {
    return <PersonalBrandingView data={data} />;
  }
  if (data.slug === "ugc") {
    return <UgcAiUgcView data={data} />;
  }
  if (data.slug === "video-editing") {
    return <VideoEditingView data={data} />;
  }
  if (data.slug === "website-development") {
    return <WebsiteDevelopmentView data={data} />;
  }
  if (data.slug === "ai-automation" || data.slug === "ai-automations") {
    return <AiAutomationView data={data} />;
  }
  if (data.slug === "branding-design" || data.slug === "branding") {
    return <BrandingDesignView data={data} />;
  }
  if (data.slug === "local-seo") {
    return <LocalSeoView data={data} />;
  }
  if (data.slug === "meta-google-ads") {
    return <MetaGoogleAdsView data={data} />;
  }
  if (
    data.slug === "influencer-management" ||
    data.slug === "influencer-marketing" ||
    data.slug === "creator-management"
  ) {
    return <InfluencerManagementView data={data} />;
  }

  const isSocialMediaMarketing = data.slug === "social-media-marketing";

  const hasUpgradedSpine = Boolean(
    data.proofBar || data.whatYouGet || data.signature || data.clientProof || data.close
  );

  return (
    <main className="min-h-screen flex flex-col bg-transparent">
      {/* 1. Hero: eyebrow, H1, subhead, primary + secondary CTA, showcase media */}
      <ServiceHero hero={data.hero} />

      {/* 2. Proof Bar: 3-4 hard numbers in gold directly under hero */}
      {!isSocialMediaMarketing && <ServiceProofBar proofBar={data.proofBar} />}

      {isSocialMediaMarketing && data.resultsBento && (
        <ServiceResultsBento resultsBento={data.resultsBento} />
      )}

      {/* 3. Featured Work / Campaign Results: Showcases portfolio videos early */}
      <ServiceFeaturedWork featuredWork={data.featuredWork} />

      {/* 4. Brand Marquee: Logos of brands we've moved */}
      <BrandsWeMoved compact />

      {/* 5. Sub-Services We Provide (For SEO): Techmagnate reference */}
      {data.subServices && <ServiceSubServices subServices={data.subServices} />}

      {/* 6. What You Get: 4 offer cards + price posture */}
      <ServiceWhatYouGet whatYouGet={data.whatYouGet} />

      {/* 7. Our Process: WebFX / SociallyIn reference (falls back to ServiceFramework if process not provided) */}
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

      {/* 7a. Optional Signature / Fit Qualification Block */}
      {data.showSignature && data.signature && (
        <ServiceSignature
          signature={data.signature}
          primaryCtaLabel={data.hero.primaryCtaLabel}
        />
      )}

      {/* 7b. Comparison Table: TDP vs In-House vs Typical Agency (WebFX-inspired) */}
      {data.comparison && <ServiceComparison comparison={data.comparison} />}

      {/* 8. Proof: Bento Client Results and/or Industry-Tabbed Client Proof */}
      {data.resultsBento ? (
        <>
          {!isSocialMediaMarketing && (
            <ServiceResultsBento resultsBento={data.resultsBento} />
          )}
          {data.showIndustryProofWithBento && (
            <ServiceClientProof clientProof={data.clientProof} />
          )}
        </>
      ) : (
        <ServiceClientProof clientProof={data.clientProof} />
      )}

      {/* Legacy fallback if a service entry lacks upgraded whatYouGet */}
      {!hasUpgradedSpine && (
        <ServiceValueProposition valueProposition={data.valueProposition} />
      )}

      {/* Transparent Pricing Tiers (WebFX-inspired) */}
      {data.pricing && <ServicePricing pricing={data.pricing} />}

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
