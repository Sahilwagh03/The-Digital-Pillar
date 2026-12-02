"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  TrendingUp,
  Calculator,
  Layers,
  Target,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceHero } from "./service-hero";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface ContentStrategyViewProps {
  data: ServiceData;
}

const FUNNEL_STAGES = [
  {
    number: "01",
    title: "KOB & Search Discovery",
    question: "Are you targeting buyers or just vanity clicks?",
    bullets: [
      "Keyword Opposition to Benefit (KOB) topic scoring",
      "High-intent commercial & comparison angles",
      "Passive link & share-worthy hook selection",
    ],
  },
  {
    number: "02",
    title: "Content Hub & UX",
    question: "Does your hub convert visitors or lose them in 5 seconds?",
    bullets: [
      "Above-the-fold clarity matched to search/ad intent",
      "Internal linking architecture & conversion paths",
      "Editorial templates styled for readability",
    ],
  },
  {
    number: "03",
    title: "Art-Directed Shoots",
    question: "Do your visuals look unmistakably yours or like stock?",
    bullets: [
      "15 to 30 Reels + 50+ brand stills in one shoot day",
      "Controlled lighting, set direction & hook variants",
      "Sized cleanly for Reels, Shorts, Ads & Web",
    ],
  },
  {
    number: "04",
    title: "GEO & AI Citations",
    question: "Will ChatGPT & Perplexity recommend your brand?",
    bullets: [
      "Entity-rich structure for answer engines",
      "Clear evidence statements & original insights",
      "Topic clusters that reinforce category authority",
    ],
  },
  {
    number: "05",
    title: "Conversion & Refresh",
    question: "Which existing assets are silently losing enquiries?",
    bullets: [
      "Content decay audits & quick-win refreshes",
      "CTA & lead-magnet alignment per funnel stage",
      "Monthly ROI attribution tied to enquiries",
    ],
  },
];

const RACI_ROWS = [
  {
    stage: "01. KOB & Buyer Audit",
    tdp: "Runs competitor, search & social audits; delivers 50 to 200 scored topics",
    client: "Shares business priorities, margins & past winners",
  },
  {
    stage: "02. Art Direction & Briefs",
    tdp: "Creates visual moodboards, hub UX notes & exact shot/hook lists",
    client: "Approves brand look & priority angles (48h)",
  },
  {
    stage: "03. Production Sprint",
    tdp: "Directs, lights, films & shoots full photo + video library",
    client: "Provides product/location access or founder talent",
  },
  {
    stage: "04. Post-Production & GEO",
    tdp: "Edits, color-grades, captions & packages for search/AI in 5 to 7 days",
    client: "One consolidated round of feedback",
  },
  {
    stage: "05. ROI & Iteration",
    tdp: "Tracks traffic value, reach & pipeline; plans next-quarter wins",
    client: "Shares lead quality & sales feedback",
  },
];

const BUYER_GUIDE_CARDS = [
  {
    number: "01",
    title: "Can they connect search, social, and AI (GEO) into one journey?",
    summary:
      "Most agencies keep blog SEO, Reels, and paid creative in separate silos even though buyers look across all three. We prioritize topics structured to rank well, hold social attention, and answer search questions clearly.",
    points: [
      "Search & KOB intent mapping",
      "Platform-native video & stills",
      "AI / LLM citation readiness",
    ],
  },
  {
    number: "02",
    title: "What evidence should you ask for before signing?",
    summary:
      "Ask for traffic value, lead attribution, and before-and-after conversion changes rather than raw impression screenshots or follower counts.",
    points: [
      "Prioritized KOB topic matrix",
      "Real client views & CTR lifts",
      "Clear attribution to enquiries",
    ],
  },
  {
    number: "03",
    title: "A one-time Strategy + Shoot Sprint, or an ongoing programme?",
    summary:
      "Begin with a fixed-scope Strategy + Shoot Sprint if you have an internal team or want fast campaign media. Select the Monthly Programme when you want consistent research and regular shoot days every month.",
    points: [
      "Sprint: ₹45,000 starting scope",
      "Retainer: ₹65K to ₹1.5L+/month",
      "Transparent production pricing",
    ],
  },
];

export function ContentStrategyView({ data }: ContentStrategyViewProps) {
  // Interactive Traffic & Content ROI Calculator state
  const [monthlyVisitors, setMonthlyVisitors] = useState(25000);
  const [convRate, setConvRate] = useState(1.8);
  const [dealValue, setDealValue] = useState(12000);

  // Industry proof tabs state
  const [selectedIndustry, setSelectedIndustry] = useState(0);

  const roiCalc = useMemo(() => {
    const currentLeads = Math.round((monthlyVisitors * convRate) / 100);
    const projectedLeads = Math.round(currentLeads * 2.4);
    const addedLeads = projectedLeads - currentLeads;
    // Assume 18% close rate on qualified content leads
    const addedPipeline = Math.round(addedLeads * 0.18 * dealValue);
    let verdict = "Strong KOB & shoot-sprint fit: quick wins available in 30 to 60 days.";
    if (monthlyVisitors < 10000) {
      verdict = "Start with a Strategy + Shoot Sprint to establish baseline traffic & ad assets.";
    } else if (monthlyVisitors >= 50000) {
      verdict = "High-leverage scale: full Monthly Programme fits active publishing volume.";
    }
    return { currentLeads, projectedLeads, addedLeads, addedPipeline, verdict };
  }, [monthlyVisitors, convRate, dealValue]);

  const industryTabs = data.clientProof?.industryTabs || [];
  const activeTab = industryTabs[selectedIndustry] || industryTabs[0];

  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. HERO: Phone-Right Story Showcase */}
      <ServiceHero
        hero={{
          ...data.hero,
          layout: "phone-right",
          secondaryCtaHref: "#roi-calculator",
          secondaryCtaLabel: "Get a free ROI analysis",
        }}
        phoneStoriesBadge={{
          title: "KOB + Art-Directed Shoots",
          subtitle: "Cinema-grade content engine",
        }}
        phoneStoriesMeta={[
          {
            pill: "ELA COUTURE · EDITORIAL",
            headline: "1.8M+ organic views from luxury fashion films",
            metric: "3.4X",
            metricLabel: "content ROI, 6 mos",
          },
          {
            pill: "TUNICS MODERN · COMMERCIAL",
            headline: "Planned campaign reels supporting seasonal drops",
            metric: "10M+",
            metricLabel: "organic views",
          },
          {
            pill: "HERITAGE · BRAND FILM",
            headline: "Story-driven visual production supporting enquiries",
            metric: "₹14Cr+",
            metricLabel: "pipeline driven",
          },
        ]}
        leftBottom={
          <div className="mt-8 sm:mt-10 pt-6 border-t border-white/10 w-full max-w-xl">
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#fdbb11] font-primary">
                  ₹14Cr+
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                  Pipeline driven
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-primary">
                  10M+
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                  Organic views
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-primary">
                  3.4X
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                  Avg. content ROI
                </p>
              </div>
            </div>
          </div>
        }
      />

      {/* 2. TRUST STRIP */}
      <BrandsWeMoved compact />

      {/* 3. WHAT IT DOES: 2-Column Editorial + Dominant Money Metric */}
      <section
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 lg:py-24"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
                STRATEGY THAT PAYS THE BILLS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] font-primary mb-5">
                Anybody can create content. We engineer strategic results.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-primary mb-4">
                Generic agencies measure success by how many posts they ship. We start with{" "}
                <span className="text-white font-semibold">Keyword Opposition to Benefit (KOB) Analysis</span>{" "}
                and buyer economics to isolate the topics, hooks, and visual formats that drive enquiries.
              </p>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-primary">
                Then our creative directors, filmmakers, and search copywriters turn that roadmap into a
                ready-to-publish library in days so you stop spending twice on attention that does not convert.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
              {data.proofBar?.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-[#fdbb11] font-primary leading-none mb-2">
                    {item.value}
                  </div>
                  <div className="text-xs text-neutral-300 font-primary leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. FIVE FUNNEL STAGES, ONE STRATEGIC SYSTEM */}
      <section
        id="stages"
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 lg:py-24 border-t border-white/[0.08] bg-white/[0.015]"
      >
        <Container size="lg">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              FULL-FUNNEL ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-tight leading-[1.12] font-primary mb-4">
              Five content stages, one testing &amp; production system.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 font-primary">
              Generic content stops at publishing. Brands lose buyers across five distinct stages, each needing its own data, format, and metric.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FUNNEL_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="rounded-2xl border border-white/10 bg-[#07080d]/80 p-6 flex flex-col justify-between hover:border-[#fdbb11]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 text-xs font-mono font-bold text-[#fdbb11]">
                      {stage.number}
                    </span>
                    <Layers className="w-4 h-4 text-neutral-500" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-primary mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#fdbb11] italic font-primary mb-4">
                    &ldquo;{stage.question}&rdquo;
                  </p>
                </div>

                <ul className="space-y-2 border-t border-white/[0.08] pt-4">
                  {stage.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300 font-primary">
                      <Check className="w-3.5 h-3.5 text-[#fdbb11] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. TWO-PATH OFFERS: Strategy Sprint vs Monthly Programme */}
      <section
        id="offers"
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 lg:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              TRANSPARENT ENGAGEMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-tight leading-[1.12] font-primary mb-4">
              Start with a Strategy &amp; Shoot Sprint, or go full-retainer.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 font-primary">
              Both options are scoped clearly in your proposal before you sign, with no surprise add-ons.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Path 1: Sprint */}
            <div className="rounded-3xl border border-white/12 bg-white/[0.025] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                    FIXED-SCOPE SPRINT
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-mono font-semibold text-white">
                    From ₹45,000
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white font-primary mb-2">
                  KOB Strategy &amp; Shoot Sprint
                </h3>
                <p className="text-sm text-neutral-400 font-primary mb-6">
                  Ideal for teams with internal editors or brands that want a 90-day roadmap plus a month of cinema assets shot in one day.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "KOB Analysis matrix (50 to 200 prioritized topics & hooks)",
                    "Competitor & content hub UX recommendations",
                    "1-day art-directed shoot (15 to 30 Reels + 50+ stills)",
                    "Post outlines & editorial QA for your internal team",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-200 font-primary">
                      <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#service-booking-form"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white hover:border-[#fdbb11] hover:text-[#fdbb11] transition-colors font-primary"
              >
                <span>Book a Strategy Sprint</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Path 2: Monthly Programme */}
            <div className="rounded-3xl border border-[#fdbb11]/40 bg-gradient-to-br from-[#fdbb11]/[0.1] via-white/[0.02] to-transparent p-7 sm:p-9 flex flex-col justify-between shadow-[0_0_40px_rgba(253,187,17,0.08)]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#fdbb11]">
                    FULL-SERVICE ENGINE
                  </span>
                  <span className="rounded-full bg-[#fdbb11] px-3 py-1 text-xs font-mono font-bold text-black">
                    ₹65K to ₹1.5L+/mo
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white font-primary mb-2">
                  Monthly Content &amp; Strategy Programme
                </h3>
                <p className="text-sm text-neutral-300 font-primary mb-6">
                  End-to-end KOB strategy, recurring shoot days, post-production, GEO optimization, and monthly pipeline ROI reporting.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Dedicated Strategist, Creative Director, Shoot Crew & Editors",
                    "Monthly KOB topic refreshes & AI/GEO optimization",
                    "Recurring studio/on-location shoots + 5 to 7d edit turnaround",
                    "Conversion-focused content hub & landing page tweaks",
                    "Monthly traffic value & pipeline attribution dashboard",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-100 font-primary">
                      <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#service-booking-form"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fdbb11] px-6 py-3.5 text-sm font-bold text-black hover:bg-[#e5a70b] transition-colors shadow-[0_0_24px_rgba(253,187,17,0.28)] font-primary"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. PROCESS + WHO DOES WHAT (RACI) TABLE */}
      <section
        id="process"
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 lg:py-24 border-t border-white/[0.08] bg-white/[0.015]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              HOW WE EXECUTE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-tight leading-[1.12] font-primary mb-3">
              From KOB research to live library in five steps.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 font-primary">
              Clear ownership at every step so your marketing team never has to micromanage shoots or edits.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#07080d]/90">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                  <th className="py-4 px-5">Stage</th>
                  <th className="py-4 px-5 text-[#fdbb11]">The Digital Pillar Owns</th>
                  <th className="py-4 px-5">Your Team Owns</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07] text-xs sm:text-sm font-primary">
                {RACI_ROWS.map((row) => (
                  <tr key={row.stage} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">{row.stage}</td>
                    <td className="py-4 px-5 text-neutral-200">{row.tdp}</td>
                    <td className="py-4 px-5 text-neutral-400">{row.client}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 7. INTERACTIVE CONTENT ROI CALCULATOR */}
      <section
        id="roi-calculator"
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 lg:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.04] via-white/[0.015] to-transparent p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#fdbb11] mb-3">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>CONTENT ROI ESTIMATOR</span>
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-primary mb-3">
                  Check your upside before you invest.
                </h2>
                <p className="text-sm text-neutral-400 font-primary mb-6">
                  Adjust your current monthly audience and conversion baseline to estimate what a 2.4x KOB + art-directed content lift adds to your pipeline.
                </p>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="text-neutral-300">MONTHLY SITE / PROFILE VISITORS</span>
                      <span className="text-[#fdbb11] font-bold">{monthlyVisitors.toLocaleString("en-IN")}</span>
                    </div>
                    <input
                      type="range"
                      min={5000}
                      max={150000}
                      step={5000}
                      value={monthlyVisitors}
                      onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
                      className="w-full accent-[#fdbb11] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="text-neutral-300">CURRENT VISITOR-TO-LEAD RATE</span>
                      <span className="text-[#fdbb11] font-bold">{convRate.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={5.0}
                      step={0.1}
                      value={convRate}
                      onChange={(e) => setConvRate(Number(e.target.value))}
                      className="w-full accent-[#fdbb11] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2">
                      <span className="text-neutral-300">AVERAGE CUSTOMER VALUE (₹)</span>
                      <span className="text-[#fdbb11] font-bold">₹{dealValue.toLocaleString("en-IN")}</span>
                    </div>
                    <input
                      type="range"
                      min={3000}
                      max={100000}
                      step={1000}
                      value={dealValue}
                      onChange={(e) => setDealValue(Number(e.target.value))}
                      className="w-full accent-[#fdbb11] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-[#fdbb11]/30 bg-black/40 p-6 sm:p-8">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <span className="block text-[11px] font-mono uppercase text-neutral-400 mb-1">
                      Current Leads / Mo
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold text-white font-primary">
                      {roiCalc.currentLeads.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#fdbb11]/30 bg-[#fdbb11]/10 p-4">
                    <span className="block text-[11px] font-mono uppercase text-[#fdbb11] mb-1">
                      Projected With KOB
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold text-[#fdbb11] font-primary">
                      {roiCalc.projectedLeads.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5 mb-5">
                  <span className="block text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                    ESTIMATED MONTHLY ADDED PIPELINE
                  </span>
                  <div className="text-3xl sm:text-4xl font-bold text-[#fdbb11] font-primary">
                    +₹{roiCalc.addedPipeline.toLocaleString("en-IN")}/mo
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 font-primary bg-white/[0.04] rounded-xl p-3.5 border border-white/10">
                  <span className="text-[#fdbb11] font-semibold">Verdict: </span>
                  {roiCalc.verdict}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. BUYER GUIDE (3 WIDE STRUCTURED CARDS) */}
      <section
        id="guide"
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 border-t border-white/[0.08] bg-white/[0.015]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              BUYER&apos;S GUIDE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-primary">
              How to choose a content strategy partner.
            </h2>
          </div>

          <div className="space-y-5">
            {BUYER_GUIDE_CARDS.map((card) => (
              <div
                key={card.number}
                className="rounded-2xl border border-white/10 bg-[#07080d]/85 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7">
                  <span className="text-xs font-mono font-bold text-[#fdbb11] mb-2 block">
                    {card.number} DECISION CRITERION
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-primary mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-neutral-300 font-primary leading-relaxed">
                    {card.summary}
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-1 gap-2.5">
                  {card.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-neutral-200 font-primary"
                    >
                      <Target className="w-3.5 h-3.5 text-[#fdbb11] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. PUBLISHED WORK + INDUSTRY-TABBED PROOF WALL */}
      <section
        id="featured-work"
        data-nav-theme="dark"
        className="relative w-full py-14 sm:py-20 lg:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
                CONTENT WORK WE CAN SHOW
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-tight font-primary">
                {data.featuredWork.headline}
              </h2>
            </div>
            <Link
              href="#service-booking-form"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#fdbb11] hover:underline shrink-0"
            >
              <span>Request full case logs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Case Study Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {data.featuredWork.items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/[0.025] overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[9/12] bg-black/50 overflow-hidden">
                  {item.videoSrc ? (
                    <video
                      src={item.videoSrc}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur-sm border border-white/15 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#fdbb11]">
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-2xl font-bold text-[#fdbb11] font-primary leading-none mb-2">
                    {item.metric}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <ClientLogo name={item.client} size="xs" showFallbackMonogram />
                    <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                      {item.client}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 font-primary leading-snug">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Industry-Tabbed Proof Bar */}
          {industryTabs.length > 0 && activeTab && (
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#fdbb11]/[0.07] via-white/[0.02] to-transparent p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#fdbb11]">
                  <TrendingUp className="w-4 h-4" />
                  <span>PROOF BY INDUSTRY</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {industryTabs.map((tab, idx) => (
                    <button
                      key={tab.industry}
                      type="button"
                      onClick={() => setSelectedIndustry(idx)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                        selectedIndustry === idx
                          ? "bg-[#fdbb11] text-black shadow-[0_0_14px_rgba(253,187,17,0.35)]"
                          : "border border-white/15 bg-white/[0.03] text-neutral-300 hover:border-[#fdbb11]/50"
                      )}
                    >
                      {tab.industry}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <ClientLogo name={activeTab.client} size="xs" showFallbackMonogram />
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                      {activeTab.client}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-200 font-primary">
                    {activeTab.summary}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <span className="text-2xl sm:text-3xl font-bold text-[#fdbb11] font-primary">
                    {activeTab.metric}
                  </span>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 10. FAQ (WITH TRANSPARENT PRICING) */}
      <ServiceFaq faq={data.faq} />

      {/* 11. CLOSE & BOOKING FORM */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}

export default ContentStrategyView;
