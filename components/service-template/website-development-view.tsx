"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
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
import { ServicePricingTable } from "./service-pricing-table";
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
      "Looks acceptable on launch day, yet lacks conversion planning",
      "Hard to update or expand once new services launch",
      "Generic templates that make competitors look interchangeable",
      "Little attention paid to search visibility, load speed, or forms",
    ],
  },
  ours: {
    label: "THE DIGITAL PILLAR DIFFERENCE",
    points: [
      "Customer journey guides every layout, headline, and button",
      "Design, development, technical SEO, and copy handled together",
      "Fast mobile performance supporting search visibility and enquiries",
      "Full code & CMS ownership easy for your team to maintain",
    ],
  },
};

const CAPABILITY_PILLARS = [
  {
    icon: Compass,
    title: "Website Strategy",
    description:
      "We identify what slows down your current site and organize page layouts around your sales and enquiry process.",
  },
  {
    icon: Palette,
    title: "Custom Web Design",
    description:
      "We design custom, mobile-first layouts that establish immediate credibility and guide visitors to enquire or book.",
  },
  {
    icon: Rocket,
    title: "Fast Technical Execution",
    description:
      "We combine conversion copywriting, clean Next.js development, and technical SEO basics for reliable post-launch performance.",
  },
];

const PROVIDER_COMPARISON = [
  {
    tier: "Freelancer",
    highlighted: false,
    points: [
      "Helpful for isolated edits, less practical for full site launches",
      "Narrow skill coverage across copy, UI design, SEO, and engineering",
      "One perspective with limited testing bandwidth",
      "Launch dates depend entirely on one schedule",
    ],
  },
  {
    tier: "Traditional Agency",
    highlighted: false,
    points: [
      "Broad service lists with limited specialization in web speed",
      "Strategy, design, and engineering handed between disconnected teams",
      "Focused on visual sign-off over practical enquiry rates",
      "Little speed or conversion tuning after launch",
    ],
  },
  {
    tier: "The Digital Pillar",
    highlighted: true,
    points: [
      "Strategy, messaging, UI/UX, engineering, and SEO under one roof",
      "Every layout decision supports clear enquiry goals",
      "99/100 Lighthouse speed & sub-second mobile loading",
      "Clear post-launch handover and ongoing optimization support",
    ],
  },
];

const BUILD_TYPES = [
  {
    id: "landing",
    label: "Brand Flagship / Landing Site",
    desc: "Focused site for a flagship offer or studio",
    baseMin: 65000,
    baseMax: 120000,
    weeks: "2 to 3 weeks",
  },
  {
    id: "corporate",
    label: "Multi-Page Growth Website",
    desc: "Full service/product site with case studies & CMS",
    baseMin: 250000,
    baseMax: 400000,
    weeks: "5 to 6 weeks",
  },
  {
    id: "custom",
    label: "Custom Web App / Storefront",
    desc: "Custom portals, calculators, or commerce flows",
    baseMin: 400000,
    baseMax: 650000,
    weeks: "6 to 9 weeks",
  },
] as const;

const PAGE_SCOPES = [
  { id: "small", label: "1 to 5 Pages", addMin: 0, addMax: 0, addWeeks: 0 },
  { id: "medium", label: "6 to 12 Pages", addMin: 50000, addMax: 80000, addWeeks: 1 },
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
  const lenis = useLenis();
  // Instant Website Estimate state (defaults to 1 to 5 page entry band: From ₹65,000)
  const [buildTypeId, setBuildTypeId] = useState<string>("landing");
  const [pageScopeId, setPageScopeId] = useState<string>("small");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const targetEl = document.getElementById("service-booking-form");
    if (!targetEl) return;
    e.preventDefault();
    window.history.replaceState(null, "", "#service-booking-form");
    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -96, duration: 1.1 });
    } else {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
              Clear Budget Ranges,{" "}
              <span className="text-[#fdbb11]">No Guesswork</span>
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
                  {estimate.minLabel} to {estimate.maxLabel}
                </p>
                <p className="text-xs font-mono font-semibold text-[#fdbb11] mb-2">
                  Excl. 18% GST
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
                  onClick={handleBookingClick}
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

      {/* 2B. THREE-TIER BASELINE PRICING TABLE (Table 8B + Risk-Reversal Strip) */}
      <ServicePricingTable
        id="pricing"
        eyebrow="TRANSPARENT BUILD TIERS"
        headline="Baseline website packages. Full ownership."
        subtitle="Compare our fixed-scope landing sites, growth websites, and custom web applications."
        gstNote="Excl. 18% GST"
        tiers={[
          {
            name: "Brand Flagship / Landing Site",
            price: "From ₹65,000",
            ctaLabel: "Select Brand Flagship →",
            ctaHref: "/contact?service=website-development&tier=Brand+Flagship",
          },
          {
            name: "Multi-Page Growth Website",
            badge: "Most Popular",
            price: "₹1,50,000 to ₹3,50,000",
            highlighted: true,
            ctaLabel: "Select Growth Website →",
            ctaHref: "/contact?service=website-development&tier=Growth+Website",
          },
          {
            name: "Custom Web App / E-Commerce",
            price: "₹3,50,000+",
            billingCycle: "(custom)",
            ctaLabel: "Get Custom Build Quote →",
            ctaHref: "/contact?service=website-development&tier=Custom+Web+App",
          },
        ]}
        rows={[
          {
            label: "Investment Band",
            values: ["From ₹65,000", "₹1,50,000 to ₹3,50,000", "₹3,50,000+ (custom)"],
          },
          {
            label: "Timeline",
            values: ["2 to 3 weeks", "4 to 6 weeks", "6 to 10+ weeks"],
          },
          {
            label: "Page Scope",
            values: [
              "1 to 5 custom pages",
              "6 to 12 pages plus blog or case study CMS",
              "15+ pages, portals, calculators, or store",
            ],
          },
          {
            label: "Design, Copy, SEO",
            values: [
              "Custom UI/UX plus copy plus basic SEO",
              "Wireframes plus copy plus schema and technical SEO",
              "Design system plus advanced CRO and API",
            ],
          },
          {
            label: "Integrations and Ownership",
            values: [
              "WhatsApp plus lead form plus full code handover",
              "CRM sync plus analytics plus CMS training",
              "Payment gateways, custom backend, SLA support",
            ],
          },
        ]}
        riskReversal={[
          "90+ Google PageSpeed Score Guaranteed",
          "100% Code, Domain & CMS Ownership",
          "30 Days Free Post-Launch Bug & SEO Care",
        ]}
      />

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
                    onClick={handleBookingClick}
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
