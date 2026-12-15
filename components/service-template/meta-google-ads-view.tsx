"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Flame,
  Layers,
  LineChart,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Target,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ClientStories } from "@/components/sections/client-stories";
import { ServiceFaq } from "./service-faq";
import { RiskReversalStrip } from "./risk-reversal-strip";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface MetaGoogleAdsViewProps {
  data: ServiceData;
}

const KEY_FACTS = [
  {
    label: "Platforms we run",
    value: "Meta (Facebook, Instagram, Reels) + Google (Search, Shopping, PMax, YouTube)",
  },
  {
    label: "Campaign types",
    value: "Advantage+ & manual Meta setups, high-intent Search, Shopping & PMax",
  },
  {
    label: "Measurement",
    value: "Meta Pixel + Conversions API (CAPI), GA4, Google Enhanced Conversions & CRM",
  },
  {
    label: "Creative cadence",
    value: "Weekly fresh hooks, UGC cuts, statics & carousels produced in-house",
  },
  {
    label: "Who it is for",
    value: "D2C & ecommerce brands, real estate, clinics, B2B & high-ticket services",
  },
  {
    label: "Fee structure",
    value: "Monthly retainer separate from ad spend • 100% client-owned ad accounts",
  },
];

const STALL_PROBLEMS = [
  {
    icon: Flame,
    title: "Creative fatigue",
    description:
      "Meta audiences burn through the same ads in weeks. Without fresh hooks and new angles every cycle, CPMs climb and delivery stalls.",
  },
  {
    icon: ShieldCheck,
    title: "Signal loss",
    description:
      "Browser-only pixels miss conversions. Without Meta CAPI and Google Enhanced Conversions, algorithms bid on guesswork.",
  },
  {
    icon: Target,
    title: "Wrong goal",
    description:
      "Cheap clicks and low-intent leads look good in Ads Manager but choke your sales team and destroy actual return on ad spend.",
  },
];

const READINESS_CHECKS = [
  "Meta Conversions API (CAPI) and Google Enhanced Conversions are live with high match quality.",
  "Campaigns optimize for real purchases or qualified pipeline rather than link clicks or raw leads.",
  "New ad concepts and opening hooks launch every week alongside creative tests.",
  "Search terms, negative keywords, and PMax placements are pruned weekly to cut wasted spend.",
  "Budgets are consolidated so ad sets exit the learning phase and feed the algorithm clean data.",
];

const WHAT_WE_RUN = [
  {
    icon: Layers,
    title: "Meta campaign management",
    description:
      "Account structure, Advantage+ and manual prospecting, retargeting, and daily bid management judged strictly on revenue and CAC.",
  },
  {
    icon: MousePointerClick,
    title: "Google Search, Shopping & PMax",
    description:
      "High-intent Search campaigns with ruthless negative keyword pruning, clean Shopping feeds, and structured Performance Max.",
  },
  {
    icon: Video,
    title: "Performance creative & UGC",
    description:
      "Scroll-stopping Reels, founder/UGC video ads, statics, and carousels scripted, shot, and edited in-house on a weekly testing cadence.",
  },
  {
    icon: BarChart3,
    title: "CAPI, GA4 & server-side tracking",
    description:
      "Full conversion tracking audit first: Meta CAPI, Google Tag Manager, Enhanced Conversions, and CRM offline conversion sync.",
  },
  {
    icon: Sparkles,
    title: "YouTube & Demand Gen",
    description:
      "Top-of-funnel video storytelling and retargeting sequences that warm up buyers before they ever type a brand query into Google.",
  },
  {
    icon: LineChart,
    title: "Landing page & funnel CRO",
    description:
      "More of your paid clicks turned into booked calls and checkouts through sharper above-the-fold offers, speed, and WhatsApp/form flows.",
  },
];

const CLIENT_RESULTS = [
  {
    client: "Pune Real Estate Developer",
    channel: "Meta + Google Search",
    metric: "35 Deals",
    subMetric: "Closed in 90 days • ₹120Cr+ pipeline",
    beforeLabel: "High CPL, unqualified inquiries",
    afterLabel: "35 closed units at 4.5X ROAS",
    barBefore: 28,
    barAfter: 92,
    direction: "up" as const,
  },
  {
    client: "D2C Consumer Brand",
    channel: "Meta Advantage+ & Reels",
    metric: "-48% CAC",
    subMetric: "4.8X blended ROAS across Meta & Search",
    beforeLabel: "Rising CPA & creative fatigue",
    afterLabel: "Weekly UGC testing cut CAC nearly in half",
    barBefore: 88,
    barAfter: 44,
    direction: "down" as const,
  },
  {
    client: "Multi-Specialty Clinic",
    channel: "Google Search + Meta Lead Gen",
    metric: "+280%",
    subMetric: "Qualified patient bookings in 60 days",
    beforeLabel: "Wasted broad-match search spend",
    afterLabel: "High-intent local search + retargeting",
    barBefore: 24,
    barAfter: 86,
    direction: "up" as const,
  },
  {
    client: "Hospitality & F&B Brand",
    channel: "Instagram Reels + Local Search",
    metric: "3.4X",
    subMetric: "Increase in weekend footfall & bookings",
    beforeLabel: "Boosted posts with zero attribution",
    afterLabel: "Full-funnel offer ads + map intent capture",
    barBefore: 30,
    barAfter: 84,
    direction: "up" as const,
  },
  {
    client: "B2B SaaS & Services",
    channel: "Google Search + Meta Retargeting",
    metric: "-41% CPL",
    subMetric: "2.6X increase in sales-qualified demos",
    beforeLabel: "Siloed agencies & broken GA4",
    afterLabel: "Unified CRM feedback & negative pruning",
    barBefore: 82,
    barAfter: 48,
    direction: "down" as const,
  },
];

const COMPARISON_ROWS = [
  {
    dimension: "Creative volume",
    tdp: "New hooks, UGC & statics tested every week",
    inHouse: "Limited by internal designer bandwidth",
    generalist: "Resized templates recycled across months",
  },
  {
    dimension: "Signal & tracking",
    tdp: "Meta CAPI, GA4 & Enhanced Conversions audited first",
    inHouse: "Depends on dev backlog & engineering time",
    generalist: "Often relies on default platform numbers",
  },
  {
    dimension: "Cross-channel view",
    tdp: "Meta demand & Google intent managed as one funnel",
    inHouse: "Siloed if different specialists own each ad account",
    generalist: "Channels run separately with competing attribution",
  },
  {
    dimension: "Media + creative sync",
    tdp: "Same senior team writes briefs, edits & buys media",
    inHouse: "Handoff delays between media buyer & studio",
    generalist: "Outsourced creative with slow feedback loops",
  },
  {
    dimension: "Cost structure",
    tdp: "Transparent retainer, zero lock-in, you own the accounts",
    inHouse: "Full-time salaries, tools & hiring overhead",
    generalist: "Long lock-in contracts or hidden % markups",
  },
];

const RECOGNITION_STATS = [
  { value: "4.5X", label: "Average ROAS delivered" },
  { value: "₹120Cr+", label: "Client pipeline & sales" },
  { value: "98%", label: "Client retention rate" },
  { value: "48h", label: "Creative iteration cycle" },
];

const TESTIMONIALS = [
  {
    quote:
      "The Digital Pillar rebuilt our Google Search and Meta funnel from scratch. Within 90 days we closed 35 units and built over ₹120Cr in qualified pipeline.",
    author: "Real Estate Growth Partner",
    company: "Punawale & West Pune Projects",
  },
  {
    quote:
      "Their team shipped fresh UGC hooks every week and repaired our CAPI tracking. Within weeks our cost per acquisition dropped by 48%.",
    author: "Founder",
    company: "D2C Lifestyle Brand",
  },
  {
    quote:
      "Having one senior team own both our Meta creative and Google high-intent search stopped the finger-pointing and doubled our qualified demo rate.",
    author: "Head of Marketing",
    company: "B2B Services Group",
  },
];

const PROCESS_STEPS = [
  {
    step: "Week 1",
    title: "Account & tracking review",
    description:
      "We audit your Meta & Google accounts, wasted search terms, creative history, CAPI match quality, and conversion tracking.",
  },
  {
    step: "Week 2",
    title: "Media & creative test plan",
    description:
      "Campaign structure, budget split between Meta and Search or Performance Max, negative keyword lists, and your first creative batch agreed upfront.",
  },
  {
    step: "Weeks 3 to 4",
    title: "Controlled launch",
    description:
      "Consolidated campaigns go live and clear the learning phase cleanly without knee-jerk edits that reset optimization.",
  },
  {
    step: "Ongoing",
    title: "Scale winners, cut waste",
    description:
      "Fresh weekly creative keeps CPMs low while budget shifts relentlessly toward the campaigns and keywords driving real revenue.",
  },
];

export function MetaGoogleAdsView({ data }: MetaGoogleAdsViewProps) {
  const [withAdsEngine, setWithAdsEngine] = useState(true);
  const [checkedItems, setCheckedItems] = useState<boolean[]>(
    () => READINESS_CHECKS.map(() => false)
  );

  const adFunnelMetrics = useMemo(() => {
    const clicks = withAdsEngine ? 4800 : 2400;
    const engaged = withAdsEngine ? 3450 : 1150;
    const leads = withAdsEngine ? 240 : 68;
    const revenue = withAdsEngine ? "₹4,50,000" : "₹1,40,000";
    return { clicks, engaged, leads, revenue };
  }, [withAdsEngine]);

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const score = checkedItems.filter(Boolean).length;

  const scoreSummary =
    score <= 1
      ? "High upside: fixing tracking and creative cadence first will unlock immediate efficiency."
      : score <= 3
        ? "Solid foundation, but signal gaps or creative fatigue are likely capping your scale."
        : "Strong setup: you are ready for aggressive budget scaling and cross-channel expansion.";

  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. HERO SECTION — 2-Column Split with Interactive Paid Acquisition Funnel Lift Card */}
      <section
        data-nav-theme="dark"
        className="relative w-full pt-20 sm:pt-24 lg:pt-24 pb-10 sm:pb-14 overflow-hidden"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-7 lg:pt-2">
              {data.hero.tag && (
                <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
                  {data.hero.tag}
                </span>
              )}

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.06] font-primary mb-4">
                {data.hero.titleLine1}{" "}
                <span className="text-[#fdbb11] drop-shadow-[0_0_24px_rgba(253,187,17,0.28)]">
                  {data.hero.titleLine2}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 font-primary leading-relaxed max-w-2xl mb-7">
                {data.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm font-bold text-black hover:bg-[#e5a70b] transition-colors shadow-[0_0_28px_rgba(253,187,17,0.32)] font-primary"
                >
                  <span>{data.hero.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#results-we-can-show"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white hover:border-[#fdbb11]/50 hover:text-[#fdbb11] transition-colors font-primary"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>{data.hero.secondaryCtaLabel || "See client results"}</span>
                </Link>
              </div>

              {/* Hero Proof Strip + Platform Capabilities */}
              <div className="mt-8 pt-6 border-t border-white/10 w-full max-w-xl">
                <div className="grid grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#fdbb11] font-primary">
                      4.5X
                    </p>
                    <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                      Avg. blended ROAS
                    </p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-white font-primary">
                      ₹120Cr+
                    </p>
                    <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                      Pipeline &amp; sales
                    </p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-white font-primary">
                      -48%
                    </p>
                    <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                      Avg. CPA reduction
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Paid Acquisition Funnel Lift Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/12 bg-white/[0.03] p-6 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-widest text-[#fdbb11]">
                      WHAT PAID ACQUISITION IS WORTH
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-white font-primary mt-0.5">
                      Per ₹1,00,000 monthly ad spend
                    </h2>
                  </div>
                  <div className="inline-flex rounded-full border border-white/15 bg-black/40 p-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setWithAdsEngine(false)}
                      className={cn(
                        "rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                        !withAdsEngine ? "bg-white/15 text-white" : "text-neutral-400 hover:text-white"
                      )}
                    >
                      Boosted
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithAdsEngine(true)}
                      className={cn(
                        "rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                        withAdsEngine ? "bg-[#fdbb11] text-black" : "text-neutral-400 hover:text-white"
                      )}
                    >
                      TDP Engine
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: "Qualified Ad Clicks",
                      val: adFunnelMetrics.clicks.toLocaleString("en-IN"),
                      pct: withAdsEngine ? 100 : 52,
                    },
                    {
                      label: "High-Intent Landing Views",
                      val: adFunnelMetrics.engaged.toLocaleString("en-IN"),
                      pct: withAdsEngine ? 74 : 34,
                    },
                    {
                      label: "Qualified Leads / Orders",
                      val: adFunnelMetrics.leads.toLocaleString("en-IN"),
                      pct: withAdsEngine ? 58 : 20,
                    },
                    {
                      label: "Blended Revenue / Pipeline",
                      val: adFunnelMetrics.revenue,
                      pct: withAdsEngine ? 84 : 26,
                    },
                  ].map((step) => (
                    <div key={step.label} className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                        <span className="text-neutral-300 font-primary">{step.label}</span>
                        <span className="font-mono font-bold text-[#fdbb11]">{step.val}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#e5a70b] to-[#fdbb11] transition-all duration-500"
                          style={{ width: `${step.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-neutral-400 font-primary">
                  {withAdsEngine
                    ? "Weekly hook testing + server-side CAPI + bid discipline turns the same ad spend into 3.2x more pipeline."
                    : "Running unsegmented broad ads without CAPI or creative testing leaks 65%+ of your budget."}
                </p>
              </div>
            </div>
          </div>

          {/* Starting Fee Anchor & Risk-Reversal Strip */}
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-white font-primary">
                Meta CAPI and Google Search management from{" "}
                <span className="text-[#fdbb11] font-bold">₹25,000/mo</span>, ad spend paid directly to platforms, recommended minimum spend ₹60,000+/mo.
              </p>
              <Link
                href="/contact?service=meta-google-ads&tier=Meta+%26+Google+Ads"
                className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-5 py-2.5 text-xs font-bold text-black hover:bg-[#e5a70b] transition-colors shrink-0"
              >
                <span>Start Paid Ads Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <RiskReversalStrip
              compact
              items={[
                "Server-side CAPI included",
                "Weekly creative testing",
                "Direct billing",
              ]}
            />
          </div>
        </Container>
      </section>

      {/* 2. BRAND MARQUEE */}
      <BrandsWeMoved compact />

      {/* 3. THE SHORT ANSWER + KEY FACTS CARD (2-Column Split) */}
      <section
        id="what-we-do"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Short Answer */}
            <div className="lg:col-span-6">
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
                THE SHORT ANSWER
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-5">
                What a Meta &amp; Google ads agency actually does
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed font-primary mb-4">
                A performance ads agency plans, buys, and scales campaigns across{" "}
                <strong className="text-white font-semibold">
                  Meta (Facebook, Instagram, Reels)
                </strong>{" "}
                and{" "}
                <strong className="text-white font-semibold">
                  Google (Search, Shopping, Performance Max, YouTube)
                </strong>{" "}
                for measurable business outcomes, including purchases, qualified leads, or booked revenue.
              </p>
              <p className="text-base text-neutral-400 leading-relaxed font-primary mb-6">
                That includes account architecture, weekly creative production and testing, negative
                keyword hygiene, and clean server-side tracking through Meta CAPI and Google Enhanced
                Conversions. At The Digital Pillar, one senior team owns all of it.
              </p>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs text-neutral-300 font-primary">
                <CheckCircle2 className="w-4 h-4 text-[#fdbb11] shrink-0" />
                <span>Every benchmark on this page comes from live client campaigns we manage.</span>
              </div>
            </div>

            {/* Right Column: Structured Key Facts Table */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/12 bg-white/[0.02] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#fdbb11] font-primary mb-5">
                  KEY FACTS
                </p>
                <dl className="divide-y divide-white/[0.08]">
                  {KEY_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold text-neutral-400 font-primary">
                        {fact.label}
                      </dt>
                      <dd className="sm:col-span-8 text-xs sm:text-sm text-white font-primary leading-relaxed">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. WHERE GROWTH STALLS + INTERACTIVE 5-POINT SELF-CHECK */}
      <section
        id="where-growth-stalls"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
              THE PROBLEM
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
              Where growth usually stalls
            </h2>
          </div>

          {/* 3-Column Problem Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12">
            {STALL_PROBLEMS.map((problem) => {
              const Icon = problem.icon;
              return (
                <div
                  key={problem.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 hover:border-[#fdbb11]/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl border border-[#fdbb11]/30 bg-[#fdbb11]/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#fdbb11]" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-primary mb-2.5">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed font-primary">
                    {problem.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive 2-Minute Self-Check */}
          <div className="rounded-3xl border border-[#fdbb11]/25 bg-gradient-to-br from-[#fdbb11]/[0.06] via-white/[0.02] to-transparent p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-white/10">
              <div>
                <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#fdbb11] font-primary mb-2">
                  TWO-MINUTE SELF-CHECK
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-primary">
                  Is your Meta &amp; Google account ready to scale?
                </h3>
                <p className="text-sm text-neutral-400 font-primary mt-1">
                  Tick what is true for your account today. Nothing is sent anywhere.
                </p>
              </div>
              <div className="shrink-0 rounded-2xl border border-[#fdbb11]/40 bg-[#07080d]/80 px-5 py-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-primary">
                  Readiness Score
                </p>
                <p className="text-3xl font-bold text-[#fdbb11] font-primary">
                  {score} <span className="text-lg text-neutral-400">/ 5</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {READINESS_CHECKS.map((item, idx) => {
                const isChecked = checkedItems[idx];
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    className={cn(
                      "w-full text-left flex items-start gap-3.5 rounded-xl border px-4 py-3.5 transition-all font-primary cursor-pointer",
                      isChecked
                        ? "border-[#fdbb11]/50 bg-[#fdbb11]/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-neutral-300 hover:border-white/25"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                        isChecked
                          ? "border-[#fdbb11] bg-[#fdbb11] text-[#07080d]"
                          : "border-white/25 bg-transparent"
                      )}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className="text-sm leading-relaxed">{item}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-sm text-neutral-300 font-primary">{scoreSummary}</p>
              <a
                href="#service-booking-form"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#fdbb11] px-6 py-3 text-sm font-bold text-[#07080d] hover:bg-[#e5a70b] transition-colors font-primary"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. WHAT WE RUN (6-Card 3x2 Grid) */}
      <section
        id="what-we-run"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
              WHAT WE RUN
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-4">
              One team for media, creative and measurement
            </h2>
            <p className="text-base text-neutral-400 leading-relaxed font-primary">
              The same senior team plans the budget, makes the ads, and reads the attribution data,
              so nothing gets lost between agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {WHAT_WE_RUN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 flex flex-col justify-between hover:border-[#fdbb11]/40 hover:bg-white/[0.04] transition-all"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center mb-5 group-hover:border-[#fdbb11]/40 group-hover:bg-[#fdbb11]/10 transition-colors">
                      <Icon className="w-5 h-5 text-[#fdbb11]" />
                    </div>
                    <h3 className="text-lg font-bold text-white font-primary mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed font-primary mb-5">
                      {item.description}
                    </p>
                  </div>
                  <a
                    href="#service-booking-form"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fdbb11] group-hover:gap-2.5 transition-all font-primary"
                  >
                    <span>Explore scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. PUBLISHED CLIENT RESULTS (Before/After Bar Cards) */}
      <section
        id="results-we-can-show"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
                PUBLISHED CLIENT RESULTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-3">
                Results we can show you
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 font-primary">
                Reported performance shifts from real Meta &amp; Google accounts we manage. Bars
                show directional Before vs. After impact.
              </p>
            </div>
            <a
              href="#service-booking-form"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-[#fdbb11] hover:underline font-primary"
            >
              <span>Request full case breakdown</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10">
            {CLIENT_RESULTS.map((result) => (
              <div
                key={result.client}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between hover:border-[#fdbb11]/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 font-primary">
                      {result.channel}
                    </span>
                    <span className="rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#fdbb11]">
                      {result.direction === "down" ? "Cost Reduced" : "Scaled"}
                    </span>
                  </div>

                  <p className="text-3xl sm:text-4xl font-bold text-[#fdbb11] font-primary mb-2">
                    {result.metric}
                  </p>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <ClientLogo name={result.client} size="xs" showFallbackMonogram />
                    <p className="text-sm font-semibold text-white font-primary">
                      {result.client}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-400 font-primary mb-6">{result.subMetric}</p>
                </div>

                {/* Before / After Visual Bars */}
                <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                  <div>
                    <div className="flex justify-between text-[11px] text-neutral-400 font-primary mb-1">
                      <span>Before</span>
                      <span className="truncate max-w-[190px]">{result.beforeLabel}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-neutral-500"
                        style={{ width: `${result.barBefore}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-white font-primary mb-1">
                      <span className="text-[#fdbb11] font-semibold">After</span>
                      <span className="truncate max-w-[190px]">{result.afterLabel}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#fdbb11]"
                        style={{ width: `${result.barAfter}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Second Opinion Callout Strip */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.03] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base font-semibold text-white font-primary">
              Ad costs climbing while results stall? Ask us for a senior second opinion.
            </p>
            <a
              href="#service-booking-form"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#07080d] hover:bg-[#e5a70b] transition-colors font-primary"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Container>
      </section>

      {/* 7. HOW THE OPTIONS COMPARE (3-Column Comparison Table) */}
      <section
        id="comparison"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
              AGENCY, IN-HOUSE OR BOTH
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-3">
              How the options compare
            </h2>
            <p className="text-base text-neutral-400 font-primary">
              Many clients keep an internal marketing lead and partner with us for creative volume,
              cross-channel buying, and clean attribution.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/12 bg-white/[0.02]">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-neutral-400 font-primary">
                    Dimension
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#fdbb11] font-primary bg-[#fdbb11]/[0.06]">
                    The Digital Pillar
                  </th>
                  <th className="py-4 px-5 text-sm font-semibold text-white font-primary">
                    In-house team
                  </th>
                  <th className="py-4 px-5 text-sm font-semibold text-white font-primary">
                    Generalist agency
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-sm font-primary">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 font-semibold text-white">{row.dimension}</td>
                    <td className="py-4 px-5 text-white bg-[#fdbb11]/[0.04]">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                        <span>{row.tdp}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-neutral-400">{row.inHouse}</td>
                    <td className="py-4 px-5 text-neutral-400">{row.generalist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 8. CLIENTS AND RECOGNITION (Stats + Video Client Reviews) */}
      <section
        id="trusted-by-growth-teams"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
              CLIENTS AND RECOGNITION
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
              Trusted by growth teams
            </h2>
          </div>

          {/* 4-Column Stat Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {RECOGNITION_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
              >
                <p className="text-3xl sm:text-4xl font-bold text-[#fdbb11] font-primary mb-1">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 font-primary">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClientStories />

      {/* 9. HOW WE WORK (4-Step Timeline) */}
      <section
        id="how-we-work"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-24 bg-transparent text-white border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
              HOW WE WORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
              From first call to scale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center rounded-full border border-[#fdbb11]/30 bg-[#fdbb11]/10 px-3 py-1 text-xs font-bold text-[#fdbb11] font-primary">
                      {item.step}
                    </span>
                    <span className="text-xs font-mono text-neutral-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white font-primary mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed font-primary">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. FAQ */}
      {data.faq && <ServiceFaq faq={data.faq} />}

      {/* 11. CLOSE & ENQUIRY FORM */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
