"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Palette,
  Rocket,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceHero } from "./service-hero";
import { ServiceFramework } from "./service-framework";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface WebsiteDevelopmentViewProps {
  data: ServiceData;
}

const STRATEGY_OUTCOMES = [
  "Build trust from the very first visit",
  "Turn more visitors into qualified leads",
  "Clearly communicate what sets your business apart",
  "Improve engagement across every stage of the buyer journey",
];

const TRADITIONAL_VS_OURS = {
  traditional: {
    label: "TRADITIONAL WEB DESIGN",
    points: [
      "Looks good on launch day, but lacks conversion strategy",
      "Built to launch, not to grow or adapt with your offer",
      "Generic templates and experiences that blend into competitors",
      "Little focus on search visibility, speed, or lead capture",
    ],
  },
  ours: {
    label: "THE DIGITAL PILLAR DIFFERENCE",
    points: [
      "Strategy guides every layout, headline, and interaction",
      "Design, development, SEO, and GEO working together",
      "Sub-second performance built for visibility and conversions",
      "Full code & CMS ownership designed to scale with your business",
    ],
  },
};

const CAPABILITY_PILLARS = [
  {
    icon: Compass,
    title: "Website Strategy",
    description:
      "We identify what's holding your current site back and build a conversion architecture that aligns every page with your revenue goals.",
  },
  {
    icon: Palette,
    title: "Custom Web Design",
    description:
      "We design bespoke, mobile-first interfaces that build instant authority, elevate your brand, and inspire visitors to take action.",
  },
  {
    icon: Rocket,
    title: "Built to Perform",
    description:
      "We unite conversion copywriting, clean Next.js engineering, and technical SEO to deliver a fast flagship that compounds long after launch.",
  },
];

const PROVIDER_COMPARISON = [
  {
    tier: "Freelancer",
    highlighted: false,
    points: [
      "Great for small tasks, not long-term business growth",
      "Limited expertise across strategy, design, SEO, and dev",
      "One perspective with limited bandwidth and capacity",
      "Your launch timeline depends on a single person",
    ],
  },
  {
    tier: "Traditional Agency",
    highlighted: false,
    points: [
      "Broad service offerings with limited web specialization",
      "Strategy, design, and development often work in silos",
      "Focused on launching projects instead of driving enquiries",
      "Limited conversion or speed optimization after launch",
    ],
  },
  {
    tier: "The Digital Pillar",
    highlighted: true,
    points: [
      "Strategy, messaging, UI/UX, engineering, and SEO under one roof",
      "Every layout decision supports measurable enquiry & pipeline goals",
      "99/100 Lighthouse speed & sub-second mobile performance",
      "A long-term growth partner invested in your post-launch ROI",
    ],
  },
];

const BUILD_TYPES = [
  {
    id: "landing",
    label: "Growth Landing / Brand Flagship",
    desc: "High-converting flagship for a core offer or studio",
    baseMin: 150000,
    baseMax: 220000,
    weeks: "3–4 weeks",
  },
  {
    id: "corporate",
    label: "Multi-Page Growth Website",
    desc: "Full service/product site with case studies & CMS",
    baseMin: 250000,
    baseMax: 400000,
    weeks: "5–6 weeks",
  },
  {
    id: "custom",
    label: "Custom Web App / Storefront",
    desc: "Bespoke portals, calculators, or commerce flows",
    baseMin: 400000,
    baseMax: 650000,
    weeks: "6–9 weeks",
  },
] as const;

const PAGE_SCOPES = [
  { id: "small", label: "1–5 Pages", addMin: 0, addMax: 0, addWeeks: 0 },
  { id: "medium", label: "6–12 Pages", addMin: 50000, addMax: 80000, addWeeks: 1 },
  { id: "large", label: "15+ Pages & CMS", addMin: 100000, addMax: 160000, addWeeks: 2 },
] as const;

const ADDON_OPTIONS = [
  {
    id: "copy",
    label: "Conversion Copywriting & Messaging",
    addMin: 35000,
    addMax: 55000,
  },
  {
    id: "seo",
    label: "Technical SEO & GEO Foundations",
    addMin: 30000,
    addMax: 50000,
  },
  {
    id: "crm",
    label: "CRM, Booking & Payment Integration",
    addMin: 25000,
    addMax: 45000,
  },
  {
    id: "motion",
    label: "Custom Motion & Interactive UI",
    addMin: 40000,
    addMax: 70000,
  },
] as const;

function formatINR(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1)}L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function WebsiteDevelopmentView({ data }: WebsiteDevelopmentViewProps) {
  // Instant Website Estimate state
  const [buildTypeId, setBuildTypeId] = useState<string>("corporate");
  const [pageScopeId, setPageScopeId] = useState<string>("medium");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["copy", "seo"]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const build = BUILD_TYPES.find((b) => b.id === buildTypeId) || BUILD_TYPES[1];
    const scope = PAGE_SCOPES.find((p) => p.id === pageScopeId) || PAGE_SCOPES[1];
    const addons = ADDON_OPTIONS.filter((a) => selectedAddons.includes(a.id));

    const minTotal =
      build.baseMin +
      scope.addMin +
      addons.reduce((sum, item) => sum + item.addMin, 0);
    const maxTotal =
      build.baseMax +
      scope.addMax +
      addons.reduce((sum, item) => sum + item.addMax, 0);

    return {
      minLabel: formatINR(minTotal),
      maxLabel: formatINR(maxTotal),
      timeline: build.weeks,
      buildLabel: build.label,
      scopeLabel: scope.label,
      addonCount: addons.length,
    };
  }, [buildTypeId, pageScopeId, selectedAddons]);

  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. HERO — Original ServiceHero (compact so website previews are visible above the fold) */}
      <ServiceHero hero={data.hero} compact />

      {/* 2. INSTANT WEBSITE ESTIMATE — Self-Serve Estimator to remove price friction */}
      <section
        id="website-estimator"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11] mb-3">
              INSTANT WEBSITE ESTIMATE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12] mb-3">
              Transparent Investment,{" "}
              <span className="text-[#fdbb11]">Zero Guesswork</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-primary">
              Select your build type, page scope, and growth add-ons to see a
              realistic budget band and launch timeline before we ever get on a
              call.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Configurator */}
            <div className="lg:col-span-7 h-full flex flex-col justify-between space-y-7 rounded-3xl bg-[#0c0e17]/80 border border-white/10 p-6 sm:p-8">
              {/* Step 1: Build Type */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#fdbb11] mb-3">
                  1. Website Type
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BUILD_TYPES.map((type) => {
                    const active = buildTypeId === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setBuildTypeId(type.id)}
                        className={cn(
                          "text-left rounded-2xl p-4 border transition-all cursor-pointer",
                          active
                            ? "bg-[#fdbb11]/10 border-[#fdbb11] text-white"
                            : "bg-white/[0.02] border-white/10 text-neutral-300 hover:border-white/25"
                        )}
                      >
                        <p className="text-sm font-bold font-primary mb-1">
                          {type.label}
                        </p>
                        <p className="text-xs text-neutral-400 leading-snug">
                          {type.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Page Scope */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#fdbb11] mb-3">
                  2. Page Scope
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {PAGE_SCOPES.map((scope) => {
                    const active = pageScopeId === scope.id;
                    return (
                      <button
                        key={scope.id}
                        type="button"
                        onClick={() => setPageScopeId(scope.id)}
                        className={cn(
                          "rounded-2xl py-3 px-4 border text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                          active
                            ? "bg-[#fdbb11] border-[#fdbb11] text-[#07080d]"
                            : "bg-white/[0.02] border-white/10 text-neutral-300 hover:border-white/25"
                        )}
                      >
                        {scope.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Add-ons */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#fdbb11] mb-3">
                  3. Growth & Conversion Add-Ons
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ADDON_OPTIONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-2xl p-3.5 border text-left transition-all cursor-pointer",
                          active
                            ? "bg-[#fdbb11]/10 border-[#fdbb11]/60 text-white"
                            : "bg-white/[0.02] border-white/10 text-neutral-300 hover:border-white/25"
                        )}
                      >
                        <span className="text-xs sm:text-sm font-medium">
                          {addon.label}
                        </span>
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                            active
                              ? "bg-[#fdbb11] border-[#fdbb11] text-[#07080d]"
                              : "border-white/20 text-transparent"
                          )}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Output */}
            <div className="lg:col-span-5 h-full flex flex-col justify-between rounded-3xl bg-[#0c0e17]/95 border border-[#fdbb11]/40 p-7 sm:p-8 shadow-[0_0_40px_rgba(253,187,17,0.08)]">
              <div>
                <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11] mb-2">
                  ESTIMATED INVESTMENT BAND
                </span>
                <p className="text-4xl sm:text-5xl font-bold text-white font-primary mb-2">
                  {estimate.minLabel} – {estimate.maxLabel}
                </p>
                <p className="text-sm text-neutral-400 mb-6">
                  Estimated launch timeline:{" "}
                  <span className="text-white font-semibold">
                    {estimate.timeline}
                  </span>
                </p>

                <div className="space-y-3 border-t border-white/10 pt-5 mb-7 text-sm">
                  <div className="flex items-center justify-between text-neutral-300">
                    <span>Selected tier</span>
                    <span className="font-semibold text-white">
                      {estimate.buildLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-300">
                    <span>Page scope</span>
                    <span className="font-semibold text-white">
                      {estimate.scopeLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-300">
                    <span>Growth add-ons</span>
                    <span className="font-semibold text-white">
                      {estimate.addonCount} selected
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-300">
                    <span>Ownership</span>
                    <span className="font-semibold text-[#fdbb11]">
                      100% Code & CMS Handover
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-full bg-[#fdbb11] hover:bg-[#e5a800] text-[#07080d] font-bold text-sm sm:text-base transition-colors"
                >
                  Book A Strategy Session
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[11px] text-neutral-400 text-center mt-3">
                  Includes a free site structure & conversion plan before you
                  commit.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. BETTER STRATEGY DIAGNOSIS — Huemor Row 4 */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11]">
                WHY WEBSITES STALL
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
                A Better Website Starts With a{" "}
                <span className="text-[#fdbb11]">Better Strategy</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 font-primary leading-relaxed">
                If your website isn&apos;t helping your business grow, the
                problem usually runs deeper than the design. We uncover
                what&apos;s holding your site back and build websites that:
              </p>

              <ul className="space-y-3.5 pt-1">
                {STRATEGY_OUTCOMES.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fdbb11]/15 text-[#fdbb11]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-neutral-200 font-primary">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm font-semibold text-[#fdbb11] pt-2">
                Because better websites create better business outcomes.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                {(data.proofBar?.items || []).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl bg-[#0c0e17]/80 border border-white/10 p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <p className="text-3xl sm:text-4xl font-bold text-[#fdbb11] font-primary mb-2">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-300 font-primary leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. TRADITIONAL VS OUR WAY — Huemor Row 5 */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11] mb-3">
              THE DIFFERENCE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              Good Designs Get Attention.{" "}
              <span className="text-[#fdbb11]">Great Strategies Get Results.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Traditional Web Design */}
            <div className="rounded-3xl bg-[#0c0e17]/70 border border-white/10 p-7 sm:p-9">
              <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-neutral-400 mb-5">
                {TRADITIONAL_VS_OURS.traditional.label}
              </span>
              <ul className="space-y-4">
                {TRADITIONAL_VS_OURS.traditional.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-neutral-400 font-primary">
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The Digital Pillar Difference */}
            <div className="rounded-3xl bg-[#0c0e17]/90 border border-[#fdbb11]/40 p-7 sm:p-9 shadow-[0_0_40px_rgba(253,187,17,0.08)]">
              <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11] mb-5">
                {TRADITIONAL_VS_OURS.ours.label}
              </span>
              <ul className="space-y-4">
                {TRADITIONAL_VS_OURS.ours.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fdbb11]/15 text-[#fdbb11]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-white font-primary">
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. 3-PILLAR CAPABILITIES — Huemor Row 6 */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11] mb-3">
              CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              Everything You Need to Build a{" "}
              <span className="text-[#fdbb11]">High-Performing Website</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl bg-[#0c0e17]/80 border border-white/10 hover:border-[#fdbb11]/35 p-7 sm:p-8 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#fdbb11]/10 border border-[#fdbb11]/25 flex items-center justify-center text-[#fdbb11] mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-primary mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-neutral-300 font-primary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 7. FREELANCER VS AGENCY VS US — Huemor Row 8 */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.08em] uppercase text-[#fdbb11] mb-3">
              HOW WE COMPARE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              You Need a Team of Experts, Not an Agency That{" "}
              <span className="text-[#fdbb11]">&ldquo;Only Builds Websites&rdquo;</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROVIDER_COMPARISON.map((col) => (
              <div
                key={col.tier}
                className={cn(
                  "rounded-3xl p-7 sm:p-8 flex flex-col justify-between",
                  col.highlighted
                    ? "bg-[#0c0e17]/95 border-2 border-[#fdbb11]/60 shadow-[0_0_40px_rgba(253,187,17,0.1)]"
                    : "bg-[#0c0e17]/70 border border-white/10"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <h3 className="text-2xl font-bold text-white font-primary">
                      {col.tier}
                    </h3>
                    {col.highlighted && (
                      <span className="px-3 py-1 rounded-full bg-[#fdbb11]/15 text-[#fdbb11] text-[11px] font-bold uppercase tracking-wider">
                        Best Fit
                      </span>
                    )}
                  </div>

                  <ul className="space-y-4">
                    {col.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3">
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            col.highlighted
                              ? "bg-[#fdbb11]/15 text-[#fdbb11]"
                              : "bg-white/5 text-neutral-400"
                          )}
                        >
                          {col.highlighted ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <X className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <span
                          className={cn(
                            "text-sm font-primary leading-relaxed",
                            col.highlighted ? "text-neutral-100" : "text-neutral-400"
                          )}
                        >
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {col.highlighted && (
                  <Link
                    href="#service-booking-form"
                    className="mt-8 inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#fdbb11] hover:bg-[#e5a800] text-[#07080d] font-bold text-sm transition-colors"
                  >
                    Book A Strategy Session
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. HOW WE WORK — Animated White Sculptural Cards */}
      <ServiceFramework
        framework={data.framework}
        ctaText={data.framework.ctaText || data.hero.primaryCtaLabel}
        ctaHref={data.framework.ctaHref || "#service-booking-form"}
      />

      {/* 10. WEB DESIGN FAQ */}
      <ServiceFaq faq={data.faq} />

      {/* 11. READY FOR A WEBSITE THAT WORKS HARDER? */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
