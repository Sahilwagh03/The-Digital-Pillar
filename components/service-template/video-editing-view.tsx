"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, Minus, Volume2, VolumeX, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceProofBar } from "./service-proof-bar";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface VideoEditingViewProps {
  data: ServiceData;
}

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Request",
    description:
      "Drop your raw footage into your shared folder and pick your format or hook angle.",
  },
  {
    number: "02",
    title: "Review",
    description:
      "Get your edit back in 24–48 hours. Leave notes directly on the cut—unlimited revisions included.",
  },
  {
    number: "03",
    title: "Download",
    description:
      "Approve and download ready-to-post exports in 9:16, 4:5, or 16:9 with captions and source files.",
  },
];

const FORMAT_PRICING_BLOCKS = [
  {
    id: "fb-hospitality",
    tag: "F&B & HOSPITALITY",
    title: "Sensory Reels That Fill Tables & Rooms",
    price: "From ₹2,000 / reel",
    description:
      "Pour shots, plating sequences, and property walkthroughs cut with crisp foley sound to drive weekend bookings.",
  },
  {
    id: "founder-cuts",
    tag: "FOUNDER & PODCAST",
    title: "Authority Cuts That Grow Subscribers",
    price: "From ₹3,500 / cut",
    description:
      "Tight breath cuts, dynamic B-roll, and locked brand captions that turn raw talking-head clips into high-retention reels.",
  },
  {
    id: "performance-ads",
    tag: "PAID SOCIAL ADS",
    title: "Multi-Hook Ad Cuts Built for ROAS",
    price: "From ₹4,500 / pack",
    description:
      "Three interchangeable 3-second opening hooks around one core body so your media buyers can test and scale winners fast.",
  },
  {
    id: "youtube-longform",
    tag: "YOUTUBE & LONG-FORM",
    title: "Full Episodes + Weekly Short Clips",
    price: "From ₹8,500 / video",
    description:
      "Narrative YouTube episodes and podcasts edited with chapters, pacing, and 5–7 vertical cutdowns ready for daily posting.",
  },
];

const MONTHLY_PLANS = [
  {
    name: "Growth Pod",
    price: "₹45,000",
    period: "/mo",
    subline: "24–48h turnaround • Cancel anytime",
    deliverables: [
      "Unlimited editing queue (1 active request)",
      "Unlimited revisions + locked brand kit",
      "Dedicated editor + Creative QC",
    ],
    highlighted: true,
  },
  {
    name: "Scale Studio Pod",
    price: "₹75,000",
    period: "/mo",
    subline: "24h priority turnaround • Cancel anytime",
    deliverables: [
      "2 active requests simultaneously",
      "Includes long-form YouTube + short-clip packs",
      "Direct Slack channel with your editing pod",
    ],
    highlighted: false,
  },
  {
    name: "Per-Asset Packs",
    price: "From ₹2,000",
    period: "/asset",
    subline: "0% pricing surprises • No retainer",
    deliverables: [
      "Reels from ₹2,000 • Founder cuts from ₹3,500",
      "Ad hook packs from ₹4,500 • YouTube from ₹8,500",
      "Free sample edit on 1 raw clip",
    ],
    highlighted: false,
  },
];

const EXECUTIVE_TESTIMONIALS = [
  {
    quote:
      "Consistent hook-first editing took our founder reels from 3K views to 100K+ followers in six months—without me ever opening Premiere.",
    name: "Manish Pinjani",
    role: "Founder, Connect Media • 0 → 100K Followers",
  },
  {
    quote:
      "Their 3-second hook swap packs gave our media buyers fresh winners every 48 hours and pushed cold Meta ROAS to 7.2X.",
    name: "Qova Growth Team",
    role: "Performance Marketing • 7.2X Ad ROAS",
  },
  {
    quote:
      "Every pour shot and chef reel feels intentional. Weekend table inquiries jumped immediately once we locked our monthly editing pod.",
    name: "Hospitality Partner",
    role: "F&B & Dining Group • 3.8X Table Inquiries",
  },
  {
    quote:
      "Zero revision drama and 24–48h delivery. Having a dedicated pod that already knows our fonts and pacing saves us 15+ hours a week.",
    name: "Apex Supermoto",
    role: "Automotive & Lifestyle • +410% Shares",
  },
];

type CompareCell = {
  text: string;
  status: "good" | "mid" | "bad";
};

const COMPARISON_ROWS: {
  dimension: string;
  diy: CompareCell;
  ai: CompareCell;
  inHouse: CompareCell;
  tdp: CompareCell;
}[] = [
  {
    dimension: "Turnaround",
    diy: { text: "Hours lost after work", status: "bad" },
    ai: { text: "Needs manual cleanup", status: "mid" },
    inHouse: { text: "3–5 days per cut", status: "mid" },
    tdp: { text: "24–48h SLA", status: "good" },
  },
  {
    dimension: "Hook & Retention",
    diy: { text: "Flat pacing", status: "bad" },
    ai: { text: "Generic auto-captions", status: "bad" },
    inHouse: { text: "Varies by hire", status: "mid" },
    tdp: { text: "3-sec hook engineered", status: "good" },
  },
  {
    dimension: "Revisions & QC",
    diy: { text: "You are the bottleneck", status: "bad" },
    ai: { text: "No creative judgment", status: "bad" },
    inHouse: { text: "Single-editor bandwidth", status: "mid" },
    tdp: { text: "Unlimited + QC", status: "good" },
  },
  {
    dimension: "Cost & Lock-In",
    diy: { text: "Your founder time", status: "bad" },
    ai: { text: "Low cost, low retention", status: "mid" },
    inHouse: { text: "₹60k–₹1.2L/mo payroll", status: "bad" },
    tdp: { text: "₹45k/mo • Cancel anytime", status: "good" },
  },
];

function StatusBadge({ cell }: { cell: CompareCell }) {
  if (cell.status === "good") {
    return (
      <span className="inline-flex items-center gap-2 text-white font-medium">
        <Check className="w-3.5 h-3.5 text-[#fdbb11] shrink-0" />
        <span>{cell.text}</span>
      </span>
    );
  }
  if (cell.status === "mid") {
    return (
      <span className="inline-flex items-center gap-2 text-neutral-400">
        <Minus className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
        <span>{cell.text}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 text-neutral-500">
      <X className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
      <span>{cell.text}</span>
    </span>
  );
}

export function VideoEditingView({ data }: VideoEditingViewProps) {
  const heroMedia = data.hero.media || [];
  const [isMuted, setIsMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const activeMedia = heroMedia[0];

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    vid.play().catch(() => {});
  }, [isMuted]);

  const caseItems = data.featuredWork?.items || [];

  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. MINIMALIST HERO — Clean Editorial Split, CTAs Immediately in View */}
      <section
        data-nav-theme="dark"
        className="relative w-full pt-28 sm:pt-32 pb-14 sm:pb-20"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Pure Typography + CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-4"
              >
                {data.hero.tag || "VIDEO EDITING"}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] font-primary mb-5"
              >
                <span className="block text-white">{data.hero.titleLine1}</span>
                <span className="block text-[#fdbb11]">{data.hero.titleLine2}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-base text-neutral-400 leading-relaxed max-w-lg mb-8 font-primary"
              >
                {data.hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm font-semibold text-black hover:bg-[#e5a70b] transition-colors font-primary"
                >
                  <span>{data.hero.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#pricing-formats"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white hover:border-white/40 transition-colors font-primary"
                >
                  <span>{data.hero.secondaryCtaLabel}</span>
                </Link>
              </motion.div>
            </div>

            {/* Right: Clean Single Widescreen Showreel Frame */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="lg:col-span-6"
            >
              <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 hover:border-[#fdbb11]/35 bg-black transition-all duration-300 hover:shadow-[0_20px_50px_rgba(253,187,17,0.1)]">
                {activeMedia?.src ? (
                  <video
                    ref={heroVideoRef}
                    key={activeMedia.id}
                    src={activeMedia.src}
                    poster={activeMedia.poster}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-neutral-600 text-xs">
                    Showreel
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:text-[#fdbb11] hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. PROOF BAR */}
      <ServiceProofBar proofBar={data.proofBar} />

      {/* 3. BRAND MARQUEE */}
      <BrandsWeMoved compact />

      {/* 4. 3-STEP HOW IT WORKS */}
      <section
        id="how-it-works"
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              HOW IT WORKS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] font-primary">
              Request. Review. Download.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="border-t border-white/15 pt-6">
                <span className="block text-xs font-mono text-[#fdbb11] mb-3">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-2 font-primary">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. FORMATS & PER-ASSET STARTING PRICES */}
      <section
        id="pricing-formats"
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              PER-ASSET PRICING
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] font-primary">
              Every format. Clear starting prices.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-400">
              Built for F&amp;B, hospitality, and founder brands—with 0% pricing surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FORMAT_PRICING_BLOCKS.map((block) => (
              <div
                key={block.id}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400">
                      {block.tag}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#fdbb11]">
                      {block.price}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 font-primary">
                    {block.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {block.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.07]">
                  <Link
                    href="#service-booking-form"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fdbb11] hover:underline"
                  >
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. OUTCOME-LED CASE CARDS */}
      <section
        id="case-outcomes"
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              {data.featuredWork.tag}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] font-primary">
              {data.featuredWork.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {caseItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-square w-full bg-black overflow-hidden">
                  {item.videoSrc ? (
                    <video
                      src={item.videoSrc}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-neutral-900" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-sm font-mono font-bold text-[#fdbb11]">
                      {item.metric}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-bold text-white mb-1 font-primary">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. FLAT-MONTHLY PLANS + PER-ASSET */}
      <section
        id="monthly-plans"
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              PLANS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] font-primary">
              Pick a plan. Cancel anytime.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MONTHLY_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "rounded-2xl p-7 flex flex-col justify-between border",
                  plan.highlighted
                    ? "border-[#fdbb11]/50 bg-[#fdbb11]/[0.04]"
                    : "border-white/10 bg-white/[0.02]"
                )}
              >
                <div>
                  <h3 className="text-lg font-bold text-white font-primary mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold text-white font-primary">
                      {plan.price}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">{plan.period}</span>
                  </div>
                  <p className="text-xs font-mono text-[#fdbb11] mb-6">{plan.subline}</p>

                  <ul className="space-y-2.5 mb-8">
                    {plan.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-neutral-300">
                        <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#service-booking-form"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors",
                    plan.highlighted
                      ? "bg-[#fdbb11] text-black hover:bg-[#e5a70b]"
                      : "border border-white/15 text-white hover:border-white/40"
                  )}
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              88% REPEAT WORK
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] font-primary">
              No lock-ins. Yet brands stay.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXECUTIVE_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="text-xs">
                  <span className="font-semibold text-white">{t.name}</span>
                  <span className="text-neutral-500"> — {t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. COMPARISON TABLE (DIY vs AI vs In-House vs TDP) */}
      <section
        id="comparison"
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-24 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#fdbb11] mb-3">
              DIY VS AI VS IN-HOUSE VS US
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] font-primary">
              Why teams switch to productized editing.
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-neutral-400">
                      Factor
                    </th>
                    <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-neutral-400">
                      DIY
                    </th>
                    <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-neutral-400">
                      AI Tools
                    </th>
                    <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-neutral-400">
                      In-House
                    </th>
                    <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#fdbb11] bg-[#fdbb11]/[0.05]">
                      The Digital Pillar
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-4 px-5 font-medium text-white">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-5">
                        <StatusBadge cell={row.diy} />
                      </td>
                      <td className="py-4 px-5">
                        <StatusBadge cell={row.ai} />
                      </td>
                      <td className="py-4 px-5">
                        <StatusBadge cell={row.inHouse} />
                      </td>
                      <td className="py-4 px-5 bg-[#fdbb11]/[0.04]">
                        <StatusBadge cell={row.tdp} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. FAQ */}
      <ServiceFaq faq={data.faq} />

      {/* 11. CLOSE + BOOKING FORM */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
