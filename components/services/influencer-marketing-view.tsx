"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Play,
  Sparkles,
  CheckCircle2,
  Quote,
  Plus,
  Minus,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface InfluencerMarketingViewProps {
  data: ServiceData;
}

const PORTFOLIO_CATEGORIES = [
  "All",
  "Beauty & Wellness",
  "Fashion & Lifestyle",
  "B2B & Tech",
  "Heritage & D2C",
] as const;

const METRICS_STRIP = [
  { value: "4.2X", label: "Average Blended ROAS" },
  { value: "250+", label: "Vetted Creator Roster" },
  { value: "15M+", label: "Organic & Paid Views" },
  { value: "48 hrs", label: "Campaign Launch Velocity" },
];

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Creator Vetting & Casting",
    description:
      "We audit audience authenticity, engagement velocity, and aesthetic fit to handpick creators your target buyers actually trust.",
  },
  {
    number: "02",
    title: "Hook & Script Engineering",
    description:
      "Every brief is built around thumb-stopping 3-second hooks, native storytelling, and clear conversion triggers.",
  },
  {
    number: "03",
    title: "Production & Seeding Ops",
    description:
      "End-to-end logistics, contracts, usage rights, and creative quality control—without you chasing a single DM.",
  },
  {
    number: "04",
    title: "Whitelisting & Paid Scale",
    description:
      "We turn top-performing organic creator reels into whitelisted Meta & Google ad creatives to drive down CAC.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Their creator seeding and whitelisted ad hooks lifted our direct web conversions by 38% in the very first month.",
    author: "Growth Lead",
    brand: "Virtika Botanicals",
    metric: "+38% Conversions",
  },
  {
    quote:
      "Our premiere capsule collection sold out in under 48 hours. The creator casting felt 100% native to our brand.",
    author: "Founder",
    brand: "Tunics Modern",
    metric: "Sold Out in 48h",
  },
  {
    quote:
      "From scripting to final delivery, The Digital Pillar turned executive & creator collaborations into our #1 inbound channel.",
    author: "Head of Marketing",
    brand: "Connect Platform",
    metric: "+280% Inbound",
  },
];

export function InfluencerMarketingView({
  data,
}: InfluencerMarketingViewProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PORTFOLIO_CATEGORIES)[number]>("All");
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    data.faq?.items?.[0]?.id ?? null
  );

  // Map existing featuredWork items into categorized showcase cards
  const showcaseItems = (data.featuredWork?.items ?? []).map((item, idx) => {
    const mappedCategory: (typeof PORTFOLIO_CATEGORIES)[number] =
      idx === 0
        ? "Beauty & Wellness"
        : idx === 1
          ? "Fashion & Lifestyle"
          : idx === 2
            ? "B2B & Tech"
            : "Heritage & D2C";

    return {
      ...item,
      filterCategory: mappedCategory,
    };
  });

  const filteredItems =
    selectedCategory === "All"
      ? showcaseItems
      : showcaseItems.filter(
          (item) => item.filterCategory === selectedCategory
        );

  return (
    <main
      data-nav-theme="dark"
      className="min-h-screen flex flex-col bg-transparent text-white overflow-hidden"
    >
      {/* 1. HERO SECTION (CreativeHooks-style split: Value Prop + CTAs | Vertical Reel Showcase) */}
      <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div
          className="absolute top-16 left-1/2 -translate-x-1/2 w-[90vw] max-w-5xl h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(253,187,17,0.08)_0%,transparent_75%)] blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <Container size="lg" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Value Proposition & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/30 bg-[#fdbb11]/10 px-4 py-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#fdbb11]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>INFLUENCER &amp; CREATOR MARKETING</span>
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.08] font-primary">
                Creator Partnerships That{" "}
                <span className="text-[#fdbb11]">Lower CAC</span> &amp; Scale
                ROAS.
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                {data.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#fdbb11] text-black px-7 py-3.5 text-xs font-bold uppercase tracking-wider shadow-[0_0_25px_rgba(253,187,17,0.35)] hover:bg-[#fdbb11]/90 transition-all"
                >
                  <span>Book a Free Strategy Call</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 backdrop-blur-md px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#fdbb11]/60 hover:text-[#fdbb11] transition-all"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Watch Creator Work</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#fdbb11]" />
                  End-to-end creator sourcing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#fdbb11]" />
                  Full usage rights &amp; whitelisting
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#fdbb11]" />
                  Performance-first hooks
                </span>
              </div>
            </motion.div>

            {/* Right: 3-Card Vertical Reel Preview */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-4 items-center"
            >
              {(data.hero.media ?? []).slice(0, 3).map((item, idx) => (
                <div
                  key={item.id ?? idx}
                  className={cn(
                    "relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/15 bg-white/[0.03] shadow-2xl",
                    idx === 1 && "-translate-y-4 border-[#fdbb11]/40"
                  )}
                >
                  {item.src ? (
                    <video
                      src={item.src}
                      poster={item.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.poster || "/images/services/influencer-marketing.jpg"}
                      alt={item.alt || "Creator campaign"}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                </div>
              ))}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. SOCIAL PROOF / METRICS STRIP */}
      <section className="py-10 sm:py-14 border-y border-white/10 bg-white/[0.02]">
        <Container size="lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {METRICS_STRIP.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#fdbb11] font-primary tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-neutral-400 font-mono uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. CATEGORIZED CREATOR PORTFOLIO SHOWCASE */}
      <section id="portfolio" className="py-20 sm:py-28 scroll-mt-24">
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#fdbb11]">
                CREATOR PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
                Campaigns Built to Convert
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer",
                      active
                        ? "bg-[#fdbb11] text-black border-[#fdbb11]"
                        : "bg-white/[0.03] text-neutral-300 border-white/15 hover:border-[#fdbb11]/50 hover:text-white"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden hover:border-[#fdbb11]/45 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[9/14] bg-black/50 overflow-hidden">
                  {item.videoSrc ? (
                    <video
                      src={item.videoSrc}
                      poster={item.poster || item.imageSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent pointer-events-none" />

                  {item.metric && (
                    <div className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-md border border-[#fdbb11]/40 px-3 py-1 text-[11px] font-mono font-bold text-[#fdbb11]">
                      {item.metric}
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#fdbb11]">
                      {item.filterCategory}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1 leading-snug">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {item.deliverables && item.deliverables.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                      {item.deliverables.slice(0, 2).map((d) => (
                        <span
                          key={d}
                          className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 text-neutral-300 border border-white/10"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. CREATOR WORKFLOW (4-STEP ENGINE) */}
      <section className="py-20 sm:py-24 border-t border-white/10 bg-white/[0.015]">
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#fdbb11]">
              OUR WORKFLOW
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
              From Creator Casting to Paid Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 hover:border-[#fdbb11]/40 transition-colors"
              >
                <span className="text-xs font-mono font-bold text-[#fdbb11]">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-white mt-3 mb-2">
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

      {/* 5. TESTIMONIALS / CLIENT PROOF */}
      <section className="py-20 sm:py-24">
        <Container size="lg">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#fdbb11]">
              CLIENT RESULTS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
              Trusted by High-Growth Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.brand}
                className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <Quote className="h-6 w-6 text-[#fdbb11]/80" />
                  <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <div className="text-sm font-bold text-white">
                      {t.brand}
                    </div>
                    <div className="text-xs text-neutral-400">{t.author}</div>
                  </div>
                  <span className="rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 px-3 py-1 text-[11px] font-mono font-bold text-[#fdbb11]">
                    {t.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. FAQ + FINAL CTA */}
      <section className="py-20 sm:py-24 border-t border-white/10">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#fdbb11]">
                FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Questions, Answered.
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {data.faq?.description}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black px-7 py-3.5 text-xs font-bold uppercase tracking-wider shadow-[0_0_25px_rgba(253,187,17,0.35)] hover:bg-[#fdbb11]/90 transition-all"
              >
                <span>Scale With Influencers</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {(data.faq?.items ?? []).map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId(isOpen ? null : item.id)
                      }
                      className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-mono font-bold text-[#fdbb11]">
                          {item.number}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-white">
                          {item.question}
                        </span>
                      </div>
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#fdbb11] shrink-0" />
                      ) : (
                        <Plus className="h-4 w-4 text-neutral-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pl-14 text-sm sm:text-base text-neutral-300 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
