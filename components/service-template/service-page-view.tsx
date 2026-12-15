"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ServiceData } from "@/constants/services";
import { ServiceHero } from "./service-hero";
import { ServiceProofBar } from "./service-proof-bar";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceSubServices } from "./service-sub-services";
import { ServiceWhatYouGet } from "./service-what-you-get";
import { ServicePricing } from "./service-pricing";
import { ServicePricingTable } from "./service-pricing-table";
import { RiskReversalStrip } from "./risk-reversal-strip";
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

      {/* For Performance Marketing: Budget Anchor, Contextual Cross-Link to Meta & Google Ads, and Risk-Reversal Strip above Campaign Results */}
      {data.slug === "performance-marketing" && (
        <section className="w-full py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#fdbb11] block mb-1">
                  FULL-FUNNEL ACQUISITION &amp; LANDING PAGE CRO
                </span>
                <p className="text-sm sm:text-base text-white font-primary font-medium">
                  Retainers from <span className="text-[#fdbb11] font-bold">₹35,000/mo</span> or 15% of spend, for brands investing ₹1,00,000+/month across paid channels.
                </p>
              </div>
              <Link
                href="/services/meta-google-ads"
                className="inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/40 bg-[#fdbb11]/10 px-4 py-2 text-xs font-semibold text-[#fdbb11] hover:bg-[#fdbb11] hover:text-black transition-colors shrink-0"
              >
                <span>Need tactical Meta &amp; Google Ads only? →</span>
              </Link>
            </div>
            <RiskReversalStrip
              compact
              items={[
                "100% ad account ownership",
                "Free wasted-spend audit",
                "Zero lock-in",
              ]}
            />
          </div>
        </section>
      )}

      {/* 3. Featured Work / Campaign Results: Showcases portfolio videos early */}
      <ServiceFeaturedWork featuredWork={data.featuredWork} />

      {/* 4. For Social Media Marketing: Move Transparent Pricing UP to position 4 with full collapsible 28-point deliverable table (Table 2B) */}
      {isSocialMediaMarketing && (
        <ServicePricingTable
          eyebrow="TRANSPARENT PRICING & 28-POINT CHECKLIST"
          headline="Clear monthly retainers. Zero hidden charges."
          subtitle="Includes shoots, Reels, DM handling, and GMB updates. Expand below to inspect all 17 deliverable categories."
          gstNote="Excl. 18% GST"
          tiers={[
            {
              name: "Growth Engine",
              badge: "Starter",
              price: "₹35,000",
              billingCycle: "/ month",
              ctaLabel: "Select Growth Engine →",
              ctaHref: "/contact?service=social-media-marketing&tier=Growth+Engine",
            },
            {
              name: "Scale Engine",
              badge: "Most Popular",
              price: "₹65,000",
              billingCycle: "/ month",
              highlighted: true,
              ctaLabel: "Select Scale Engine →",
              ctaHref: "/contact?service=social-media-marketing&tier=Scale+Engine",
            },
            {
              name: "Market Leader",
              badge: "Enterprise",
              price: "₹1,10,000",
              billingCycle: "/ month",
              ctaLabel: "Select Market Leader →",
              ctaHref: "/contact?service=social-media-marketing&tier=Market+Leader",
            },
          ]}
          rows={[
            {
              label: "Monthly Retainer (Excl. 18% GST)",
              values: ["₹35,000 / month", "₹65,000 / month", "₹1,10,000 / month"],
            },
            {
              label: "Minimum Commitment",
              values: ["3 Months (30-Day Pilot available)", "3–6 Months", "6 Months"],
            },
            {
              label: "Platforms Managed",
              values: [
                "2 Platforms (IG + FB + GMB)",
                "3 Platforms (IG, FB, GMB + LinkedIn/YT)",
                "All Channels (IG, FB, GMB, LinkedIn, YT, X)",
              ],
            },
            {
              label: "Static Posts & Carousels",
              values: [
                "12 / month (Templated + Branded)",
                "20 / month (Custom Design)",
                "30+ / month (Custom + Motion)",
              ],
            },
            {
              label: "Short-Form Videos (Reels / Shorts)",
              values: [
                "4 / month (Edited from client clips)",
                "8–10 / month (1 Monthly Shoot Day)",
                "15 / month (2 Monthly Shoot Days)",
              ],
            },
            {
              label: "Stories, Calendar, Hashtags & Trends",
              values: [
                "12 Stories/mo + Calendar + Trends",
                "20 Stories/mo + Calendar + Trends",
                "Daily Stories (30/mo) + Trend Sprints",
              ],
            },
            {
              label: "Revisions Included",
              values: ["2 rounds per creative", "2 rounds per creative", "Priority iterations"],
            },
            {
              label: "Instagram Profile & Bio Optimization",
              values: ["Included", "Included", "Included"],
            },
            {
              label: "Comment & Reply Management",
              values: ["Scheduled (3x / week)", "Active Daily Monitoring", "Priority Same-Day Response"],
            },
            {
              label: "DM & Mention Handling",
              values: [
                "Basic Inquiry Routing",
                "Active DM Lead Triage (Mon–Sat)",
                "Full Community & Lead Qualification",
              ],
            },
            {
              label: "Customer / Sales Coordination",
              values: [
                "Weekly Lead Summary Sheet",
                "Daily WhatsApp / Sheet Handover",
                "Real-Time CRM / WhatsApp Sync",
              ],
            },
            {
              label: "Blogger & Influencer Coordination",
              values: [
                "Available as Add-On",
                "Up to 3 Barter / Micro-Creators",
                "Full Creator Campaign Management",
              ],
            },
            {
              label: "GMB Setup, Optimization & Location Pin",
              values: ["Included", "Included", "Included"],
            },
            {
              label: "GMB Posts (Valid CTAs) & Updates",
              values: ["2 Posts / month + Updates", "4 Posts / month + Updates", "8 Posts / month + Updates"],
            },
            {
              label: "Citation Check, NAP & UTM Links",
              values: [
                "Initial Audit + UTM Links",
                "Quarterly Citations + UTM Links",
                "Monthly Local SEO + UTM Links",
              ],
            },
            {
              label: "Online Reputation Management (ORM)",
              values: [
                "Review Reply Templates",
                "Weekly Review Responses",
                "Active Review Engine + Daily ORM",
              ],
            },
            {
              label: "Meta Ad Setup & Management",
              values: [
                "Profile Setup + Post Boosts",
                "Boosts + Retargeting Setup",
                "Full Meta & LinkedIn Ad Management",
              ],
            },
          ]}
          riskReversal={[
            "100% Raw Footage and Account Ownership",
            "30-Day Pilot Option",
            "Ad Spend Paid Directly with Zero Markup",
          ]}
        />
      )}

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
      {!isSocialMediaMarketing && data.pricing && <ServicePricing pricing={data.pricing} />}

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
