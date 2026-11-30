"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Film,
  Layers,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCheck,
  Video,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { MediaCard } from "@/components/ui/media-card";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceProofBar } from "./service-proof-bar";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface UgcAiUgcViewProps {
  data: ServiceData;
}

type AdFilter = "all" | "creator" | "ai" | "hooks";

const AD_FILTER_TABS: { id: AdFilter; label: string }[] = [
  { id: "all", label: "All Formats" },
  { id: "creator", label: "Creator UGC" },
  { id: "ai", label: "AI UGC & Hybrid" },
  { id: "hooks", label: "Hook & Objection Cuts" },
];

const ANATOMY_STAGES = [
  {
    id: "hook",
    step: "01",
    time: "0 – 3s",
    title: "Stop the Thumb",
    subtitle: "Pattern-interrupt opening built for cold feeds",
    description:
      "We open with a specific visual action, bold claim, or lived objection—never a slow logo intro. Every concept ships with 3–4 interchangeable opening hooks so media buyers can isolate what wins.",
    checks: [
      "3–4 hook variations per core body script",
      "Visual pattern interrupt + native caption hook",
      "Tested for 3-second thumbstop rate on Meta & TikTok",
    ],
  },
  {
    id: "body",
    step: "02",
    time: "4 – 18s",
    title: "Prove It with the Real Product",
    subtitle: "Zero fake UI or generic stock claims",
    description:
      "Whether shot by a vetted creator or fronted by an AI presenter, the middle frame always cuts to real product footage, real app screens, or real texture—checked frame-by-frame by a human editor.",
    checks: [
      "Real product shots, unboxings, or live screen recordings",
      "Objection-crushing proof stacked every 3–4 seconds",
      "Pacing cut to eliminate dead air and retention drop-off",
    ],
  },
  {
    id: "endcard",
    step: "03",
    time: "19 – 30s",
    title: "Make the Next Step Obvious",
    subtitle: "Direct-response end card engineered for CTR",
    description:
      "We close with a clear offer, risk-reversal, and native CTA matched to your funnel—delivered in 9:16, 4:5, and 1:1 with clean safe zones for Meta, Reels, Shorts, and TikTok.",
    checks: [
      "Offer-led CTA aligned with landing page headline",
      "Delivered in 9:16, 4:5 & 1:1 with platform safe zones",
      "Multiple end-card variants for retargeting vs. cold",
    ],
  },
];

const PROVEN_HOOKS = [
  {
    name: "Pattern Interrupt",
    example: '"Stop scrolling if your Meta ROAS dropped after day 7."',
    useCase: "Cold prospecting & creative fatigue resets",
  },
  {
    name: "Objection Crusher",
    example: '"I thought generated UGC looked fake—until we tested this take."',
    useCase: "Overcoming skepticism in the first 3 seconds",
  },
  {
    name: "Myth Bust",
    example: '"3 things we stopped doing before scaling to 50+ ads/month."',
    useCase: "Educating high-intent buyers & lowering CPA",
  },
  {
    name: "Reaction First",
    example: "Split-screen creator reaction to real product result or review.",
    useCase: "Social proof & high thumbstop on Reels/TikTok",
  },
  {
    name: "POV Routine",
    example: '"Day 14 using this—here is what actually changed."',
    useCase: "Skincare, wellness, apparel & daily-use DTC",
  },
  {
    name: "Expert / Founder List",
    example: '"The 3 numbers every media buyer checks before scaling a winner."',
    useCase: "B2B SaaS, apps & high-ticket lead generation",
  },
];

const DECISION_MATRIX = [
  {
    job: "Test 10+ hooks for one winning offer fast",
    winner: "AI UGC",
    reason: "Spin up multiple presenters, openings, and angles in days without reshoot delays.",
  },
  {
    job: "Show product texture, fit, unboxing, or in-hand demo",
    winner: "Real Creator",
    reason: "Physical touch, real lighting, and authentic environment still convert best on camera.",
  },
  {
    job: "Localize a winning ad into new languages or accents",
    winner: "AI UGC",
    reason: "Translate proven scripts with lip-sync and human pronunciation QA in a fraction of the time.",
  },
  {
    job: "Tell a real customer transformation or founder story",
    winner: "Real Creator",
    reason: "Lived credibility under a real person's name builds trust for high-ticket offers.",
  },
  {
    job: "Run an always-on paid testing pipeline without fatigue",
    winner: "Hybrid Engine",
    reason: "Pair real creator hero shoots with AI hook & end-card variations in one testing calendar.",
  },
];

const NEVER_SHIPS = [
  "Uncanny lip-sync, robotic cadence, or unnatural hand artifacts",
  "Made-up app screens or fabricated product demonstrations",
  "Generic claims that trigger Meta, TikTok, or Google ad rejections",
  "Raw unedited clips shipped without 3-second hooks and safe-zone captions",
];

const TDP_MODEL_POINTS = [
  "Structured around ROAS, CPA, and creative testing velocity",
  "3–4 hook variations per concept so media buyers can split-test",
  "Human-checked AI takes + vetted real creators in one pipeline",
  "Performance feedback loop: winners inform next month's scripts",
  "100% commercial ad & whitelisting rights included",
];

const TRADITIONAL_AGENCY_POINTS = [
  "Treats UGC like one-off lifestyle videos with no ad-buying lens",
  "Single hook per video—if the first 3 seconds miss, the budget is wasted",
  "Weeks of back-and-forth creator casting and shipping delays",
  "No post-launch iteration or creative fatigue replacement plan",
  "Hidden usage-rights fees or restrictive licensing windows",
];

const TESTING_LOOP = [
  {
    number: "01",
    title: "Audit & Hook Matrix",
    description:
      "We audit your ad account's current winners, drop-off points, and buyer objections to map a multi-angle testing matrix.",
  },
  {
    number: "02",
    title: "Cast or Generate",
    description:
      "We match niche-vetted creators for physical shoots, or produce rapid AI presenter & scene takes for speed and hook volume.",
  },
  {
    number: "03",
    title: "Edit & Human QA",
    description:
      "Every take is edited with real product footage, native captions, and checked frame-by-frame by a human editor before delivery.",
  },
  {
    number: "04",
    title: "ROAS Feedback Loop",
    description:
      "We track thumbstop, hold rate, and CPA with your media team—then iterate winning hooks into the next batch.",
  },
];

const PLATFORMS = [
  { name: "Meta (FB + IG)", specs: "9:16 Reels, 4:5 Feed, Partnership Ads" },
  { name: "TikTok", specs: "9:16 Native, Spark Ads, Hook Variants" },
  { name: "YouTube Shorts", specs: "9:16 Vertical + Demand Gen Cuts" },
  { name: "Google & App Ads", specs: "9:16, 1:1 & 16:9 Performance Suites" },
  { name: "Snapchat", specs: "Fast-Paced 9:16 Direct-Response" },
  { name: "LinkedIn", specs: "4:5 & 1:1 B2B Founder/Presenter Cuts" },
];

const CREATIVE_PACKS = [
  {
    name: "AI Creative Factory",
    badge: "FASTEST TURNAROUND",
    turnaround: "48–72 Hour Delivery",
    idealFor: "Apps, SaaS & DTC teams needing rapid hook testing without shoot logistics.",
    deliverables: [
      "8–12 AI UGC video concepts/month with multi-hook intros",
      "Real product / app screen integration + native captions",
      "Human editor QA on lip-sync, pacing & ad policy",
      "Delivered in 9:16, 4:5 & 1:1 ad-ready ratios",
    ],
    highlighted: false,
  },
  {
    name: "Hybrid Performance Engine",
    badge: "MOST POPULAR",
    turnaround: "Weekly Testing Drops",
    idealFor: "Scaling paid social brands combining real creator trust with AI hook volume.",
    deliverables: [
      "Vetted real creator shoots + AI hook & localization variants",
      "16–24 ad-ready video cuts/month built around ROAS targets",
      "3–4 hook variations per winning angle for split-testing",
      "Monthly creative performance review & iteration roadmap",
    ],
    highlighted: true,
  },
  {
    name: "Creator UGC Batch",
    badge: "100% HUMAN CREATORS",
    turnaround: "10–14 Day Production",
    idealFor: "Brands where physical texture, unboxing, or real customer stories lead.",
    deliverables: [
      "End-to-end creator sourcing, scripting & brief management",
      "6–10 shot & edited creator videos with raw B-roll",
      "Whitelisting / Spark Ad readiness + full commercial rights",
      "Multiple CTA end-cards for cold and retargeting funnels",
    ],
    highlighted: false,
  },
];

const HERO_TAKE_LABELS = [
  { shortTitle: "Pattern Hook", takeLabel: "Take 1" },
  { shortTitle: "Problem Cut", takeLabel: "Take 2" },
  { shortTitle: "Social Proof", takeLabel: "Take 3" },
  { shortTitle: "Objection", takeLabel: "Take 4" },
];

export function UgcAiUgcView({ data }: UgcAiUgcViewProps) {
  const [adFilter, setAdFilter] = useState<AdFilter>("all");
  const [activeAnatomyId, setActiveAnatomyId] = useState<string>("hook");
  const [activeTakeIdx, setActiveTakeIdx] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const featuredItems = data.featuredWork?.items || [];
  const heroTakes = featuredItems.slice(0, 4);
  const safeTakeIdx = heroTakes.length > 0 ? activeTakeIdx % heroTakes.length : 0;
  const activeTake = heroTakes[safeTakeIdx];
  const prevTake =
    heroTakes.length > 1
      ? heroTakes[(safeTakeIdx - 1 + heroTakes.length) % heroTakes.length]
      : undefined;
  const nextTake =
    heroTakes.length > 1 ? heroTakes[(safeTakeIdx + 1) % heroTakes.length] : undefined;

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [safeTakeIdx, isMuted, isPlaying]);

  const handleSelectTake = (idx: number) => {
    setActiveTakeIdx(idx);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const filteredAds = featuredItems.filter((item, idx) => {
    if (adFilter === "all") return true;
    if (adFilter === "creator") return idx % 2 === 1 || item.category.toLowerCase().includes("lifestyle");
    if (adFilter === "ai") return idx % 2 === 0 || item.category.toLowerCase().includes("direct-response");
    return item.category.toLowerCase().includes("conversion") || item.title.toLowerCase().includes("hook");
  });

  const activeAnatomy =
    ANATOMY_STAGES.find((stage) => stage.id === activeAnatomyId) || ANATOMY_STAGES[0];

  const fullHeadline = `${data.hero.titleLine1} ${data.hero.titleLine2}`.trim();
  const highlight = data.hero.headlineHighlight;
  const highlightIdx = highlight ? fullHeadline.indexOf(highlight) : -1;

  return (
    <main className="min-h-screen flex flex-col bg-transparent">
      {/* 1. Split Hero: Left Copy + Right Multi-Take Phone Switcher */}
      <section className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#fdbb11]/[0.07] blur-[120px]"
        />
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
            {/* Left Column: Performance Copy + CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col items-start lg:pt-2"
            >
              <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight text-white leading-[1.06]">
                {highlight && highlightIdx !== -1 ? (
                  <>
                    {fullHeadline.slice(0, highlightIdx)}
                    <span className="relative inline-block text-[#fdbb11]">
                      {highlight}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 18"
                        fill="none"
                        preserveAspectRatio="none"
                        className="absolute -bottom-1.5 left-0 w-full h-3 text-[#fdbb11]"
                      >
                        <path
                          d="M4 13C78 4 210 2 316 11"
                          stroke="currentColor"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    {fullHeadline.slice(highlightIdx + highlight.length)}
                  </>
                ) : (
                  fullHeadline
                )}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                {data.hero.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#07080d] hover:bg-[#e5a70b] transition-all shadow-[0_0_30px_rgba(253,187,17,0.25)]"
                >
                  {data.hero.primaryCtaLabel || "Get a free UGC audit"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={data.hero.secondaryCtaHref || "#featured-work"}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm sm:text-base font-medium text-white hover:border-[#fdbb11]/40 hover:bg-white/[0.08] transition-all"
                >
                  {data.hero.secondaryCtaLabel || "See the ad library"}
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Fanned Multi-Take Phone Switcher */}
            {activeTake && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 flex flex-col items-center"
              >
                {/* Stacked Fanned Cards Stage */}
                <div className="relative w-full max-w-[460px] h-[380px] sm:h-[420px] flex items-center justify-center">
                  {/* Left Flanking Card */}
                  {prevTake && (
                    <motion.button
                      type="button"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      whileHover={{ y: -8, scale: 1.03, opacity: 0.9 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        handleSelectTake(
                          (safeTakeIdx - 1 + heroTakes.length) % heroTakes.length
                        )
                      }
                      aria-label={`Switch to ${prevTake.title}`}
                      className="hidden sm:block absolute left-3 md:left-5 w-[165px] sm:w-[185px] h-[295px] sm:h-[330px] -rotate-6 rounded-[2rem] p-[5px] bg-black/90 border border-white/10 opacity-55 shadow-2xl cursor-pointer z-0"
                    >
                      <div className="w-full h-full rounded-[1.7rem] overflow-hidden bg-[#07080d]">
                        <img
                          src={prevTake.poster || prevTake.imageSrc}
                          alt={prevTake.imageAlt}
                          className="w-full h-full object-cover brightness-75"
                        />
                      </div>
                    </motion.button>
                  )}

                  {/* Right Flanking Card */}
                  {nextTake && (
                    <motion.button
                      type="button"
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                      whileHover={{ y: -8, scale: 1.03, opacity: 0.9 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectTake((safeTakeIdx + 1) % heroTakes.length)}
                      aria-label={`Switch to ${nextTake.title}`}
                      className="hidden sm:block absolute right-3 md:right-5 w-[165px] sm:w-[185px] h-[295px] sm:h-[330px] rotate-6 rounded-[2rem] p-[5px] bg-black/90 border border-white/10 opacity-55 shadow-2xl cursor-pointer z-0"
                    >
                      <div className="w-full h-full rounded-[1.7rem] overflow-hidden bg-[#07080d]">
                        <img
                          src={nextTake.poster || nextTake.imageSrc}
                          alt={nextTake.imageAlt}
                          className="w-full h-full object-cover brightness-75"
                        />
                      </div>
                    </motion.button>
                  )}

                  {/* Center Active Smartphone Frame */}
                  <div className="relative z-10 w-[210px] sm:w-[232px] aspect-[9/17.2] rounded-[2.4rem] p-[6px] bg-black shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.14)]">
                    {/* Inner Phone Screen */}
                    <div className="relative w-full h-full rounded-[2.15rem] overflow-hidden bg-[#07080d]">
                      {/* Dynamic Island / Speaker Notch */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-black/90 border border-white/10 z-30"
                      />

                      {activeTake.videoSrc ? (
                        <video
                          key={activeTake.id}
                          ref={heroVideoRef}
                          src={activeTake.videoSrc}
                          poster={activeTake.poster || activeTake.imageSrc}
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={activeTake.imageSrc}
                          alt={activeTake.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      )}

                      {/* Top Take Indicator Pill */}
                      <div className="absolute top-9 left-3.5 z-20 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#07080d]/80 backdrop-blur-md border border-white/15">
                        <span className="w-2 h-2 rounded-full bg-[#fdbb11] shadow-[0_0_8px_#fdbb11] animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                          TAKE {safeTakeIdx + 1} OF {heroTakes.length}
                        </span>
                      </div>

                      {/* Bottom Video Controls */}
                      <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/35 to-transparent z-20">
                        <button
                          type="button"
                          onClick={() => setIsMuted((m) => !m)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#07080d]/80 hover:bg-[#07080d] backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="w-3.5 h-3.5 text-[#fdbb11]" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 text-[#fdbb11]" />
                          )}
                          <span>{isMuted ? "Sound" : "Muted"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? "Pause video" : "Play video"}
                          className="w-9 h-9 rounded-full bg-[#07080d]/80 hover:bg-[#07080d] backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 ml-0.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom 4-Take Selector Strip */}
                <div className="mt-5 w-full max-w-[500px] grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {heroTakes.map((take, idx) => {
                    const isActive = idx === safeTakeIdx;
                    const meta = HERO_TAKE_LABELS[idx] || {
                      shortTitle: take.category,
                      takeLabel: `Take ${idx + 1}`,
                    };
                    return (
                      <button
                        key={take.id}
                        type="button"
                        onClick={() => handleSelectTake(idx)}
                        className={cn(
                          "relative overflow-hidden flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer",
                          isActive
                            ? "bg-[#0d0e15] border-[#fdbb11]/70 shadow-[0_0_20px_rgba(253,187,17,0.12)]"
                            : "bg-[#0d0e15]/80 border-white/[0.08] hover:border-white/25"
                        )}
                      >
                        <div className="w-9 h-12 rounded-lg overflow-hidden bg-neutral-900 shrink-0 border border-white/10">
                          <img
                            src={take.poster || take.imageSrc}
                            alt={take.imageAlt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            {meta.shortTitle}
                          </div>
                          <div className="text-[11px] text-neutral-400">{meta.takeLabel}</div>
                        </div>
                        {isActive && (
                          <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#fdbb11]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </Container>
      </section>

      {/* 2. Proof Bar: Hard ROAS & Turnaround Numbers */}
      <ServiceProofBar proofBar={data.proofBar} />

      {/* 3. Brand Marquee */}
      <BrandsWeMoved compact />

      {/* 4. Filterable UGC & AI UGC Ad Library (Admiral Media inspired) */}
      <section id="featured-work" className="py-16 md:py-24 border-t border-white/[0.06]">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11] mb-3">
                <Film className="w-3.5 h-3.5" />
                LIVE AD LIBRARY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Ads &amp; takes built to convert
              </h2>
              <p className="mt-3 text-base sm:text-lg text-neutral-400 max-w-2xl">
                Filter real creator shoots, AI-assisted takes, and hook-engineered cuts built for
                paid social testing.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {AD_FILTER_TABS.map((tab) => {
                const isActive = adFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAdFilter(tab.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border cursor-pointer",
                      isActive
                        ? "bg-[#fdbb11] text-[#07080d] border-[#fdbb11] font-semibold"
                        : "bg-white/[0.03] text-neutral-300 border-white/[0.08] hover:border-[#fdbb11]/40 hover:text-white"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredAds.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="group rounded-2xl border border-white/[0.08] bg-[#0d0e15] overflow-hidden flex flex-col hover:border-[#fdbb11]/40 transition-colors"
              >
                <div className="relative aspect-[9/14] w-full bg-neutral-950 overflow-hidden">
                  <MediaCard
                    type={item.videoSrc ? "video" : "image"}
                    src={item.videoSrc || item.imageSrc}
                    poster={item.poster || item.imageSrc}
                    alt={item.imageAlt}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full"
                    mediaClassName="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/75 via-black/30 to-transparent">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/60 text-white/90 border border-white/10 backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#fdbb11] text-[#07080d]">
                      {item.metric}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#fdbb11] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  {item.deliverables && item.deliverables.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                      {item.deliverables.map((del) => (
                        <span
                          key={del}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] text-neutral-300 border border-white/[0.06]"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Frame-by-Frame Ad Anatomy + Proven Hooks */}
      <section className="py-16 md:py-24 border-t border-white/[0.06] bg-white/[0.015]">
        <Container>
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11] mb-3">
              <Layers className="w-3.5 h-3.5" />
              ANATOMY OF A WINNING AD
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Hook, body, end card: an ad taken apart
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-400">
              Change one thing per take. Learn something every time. Every piece we produce follows
              a strict direct-response structure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3">
              {ANATOMY_STAGES.map((stage) => {
                const isSelected = stage.id === activeAnatomy.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveAnatomyId(stage.id)}
                    className={cn(
                      "text-left p-5 rounded-2xl border transition-all cursor-pointer",
                      isSelected
                        ? "bg-[#fdbb11]/10 border-[#fdbb11]/50 shadow-[0_0_30px_rgba(253,187,17,0.08)]"
                        : "bg-[#0d0e15] border-white/[0.08] hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-mono font-semibold text-[#fdbb11]">
                        PART {stage.step} · {stage.time}
                      </span>
                      <ArrowRight
                        className={cn(
                          "w-4 h-4 transition-transform",
                          isSelected ? "text-[#fdbb11] translate-x-0.5" : "text-neutral-500"
                        )}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white">{stage.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-400 mt-1">{stage.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-white/[0.08] bg-[#0d0e15] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 text-[#fdbb11] text-xs font-semibold mb-4">
                  <span>{activeAnatomy.time}</span>
                  <span>•</span>
                  <span>{activeAnatomy.title}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {activeAnatomy.subtitle}
                </h3>
                <p className="text-neutral-300 text-base leading-relaxed mb-6">
                  {activeAnatomy.description}
                </p>
                <div className="space-y-3">
                  {activeAnatomy.checks.map((check) => (
                    <div
                      key={check}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                    >
                      <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                      <span className="text-sm text-neutral-200">{check}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-neutral-400">
                  Want us to map 3–4 hook variations for your top product?
                </span>
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#fdbb11] hover:underline"
                >
                  Get a free UGC audit <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 6 Proven Hook Archetypes */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROVEN_HOOKS.map((hook, idx) => (
              <div
                key={hook.name}
                className="rounded-2xl border border-white/[0.08] bg-[#0d0e15] p-5 flex flex-col justify-between hover:border-white/20 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-white">{hook.name}</span>
                    <span className="text-[11px] font-mono text-neutral-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-200 leading-relaxed border-l-2 border-[#fdbb11]/50 pl-3 py-0.5 mb-3">
                    {hook.example}
                  </p>
                </div>
                <p className="text-xs text-neutral-400">{hook.useCase}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. AI UGC vs. Real Creator Decision Matrix + What Never Ships */}
      <section className="py-16 md:py-24 border-t border-white/[0.06]">
        <Container>
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11] mb-3">
              <Target className="w-3.5 h-3.5" />
              PICK BY THE JOB
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              AI UGC or a real creator? Pick by the job.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-400">
              AI UGC does not replace real creators. It covers the jobs creators are slow or
              expensive for—and we run both inside one performance test plan.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#0d0e15] overflow-hidden">
            <div className="grid grid-cols-12 px-5 sm:px-7 py-4 border-b border-white/[0.08] bg-white/[0.02] text-xs font-semibold uppercase tracking-wider text-neutral-400">
              <div className="col-span-12 sm:col-span-5">Creative Job</div>
              <div className="col-span-5 sm:col-span-2 hidden sm:block">Best Fit</div>
              <div className="col-span-12 sm:col-span-5 hidden sm:block">Why It Wins</div>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {DECISION_MATRIX.map((row) => (
                <div
                  key={row.job}
                  className="grid grid-cols-12 gap-3 px-5 sm:px-7 py-5 items-center hover:bg-white/[0.02] transition-colors"
                >
                  <div className="col-span-12 sm:col-span-5 text-sm sm:text-base font-semibold text-white">
                    {row.job}
                  </div>
                  <div className="col-span-12 sm:col-span-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold",
                        row.winner === "AI UGC"
                          ? "bg-[#fdbb11]/15 text-[#fdbb11] border border-[#fdbb11]/30"
                          : row.winner === "Real Creator"
                            ? "bg-white/10 text-white border border-white/15"
                            : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      )}
                    >
                      {row.winner === "Real Creator" ? (
                        <UserCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Video className="w-3.5 h-3.5" />
                      )}
                      {row.winner}
                    </span>
                  </div>
                  <div className="col-span-12 sm:col-span-5 text-xs sm:text-sm text-neutral-400">
                    {row.reason}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Human QA Guardrails: Checked by a person / What never ships */}
          <div className="mt-8 rounded-3xl border border-[#fdbb11]/25 bg-gradient-to-br from-[#fdbb11]/[0.07] via-[#0d0e15] to-[#0d0e15] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#fdbb11] mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  CHECKED BY A PERSON ON EVERY STEP
                </span>
                <h3 className="text-2xl font-bold text-white">What never ships from our studio</h3>
                <p className="mt-2 text-sm text-neutral-300">
                  The biggest objection to AI UGC is &ldquo;it looks fake.&rdquo; Every generated
                  and creator cut passes a human editor review before it ever touches your ad
                  account.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:max-w-xl w-full">
                {NEVER_SHIPS.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-black/40 border border-white/[0.08]"
                  >
                    <ShieldAlert className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-neutral-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Two-Column Comparison: TDP Model vs. Traditional UGC Agency (inBeat inspired) */}
      <section className="py-16 md:py-24 border-t border-white/[0.06] bg-white/[0.015]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11] mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              WHY PERFORMANCE TEAMS SWITCH
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              The Digital Pillar vs. traditional UGC agencies
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#fdbb11]/40 bg-[#0d0e15] p-6 sm:p-8 shadow-[0_0_40px_rgba(253,187,17,0.06)]">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#fdbb11]">
                    THE TDP MODEL
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    Performance Creative System
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#fdbb11] text-[#07080d]">
                  ROAS-First
                </span>
              </div>
              <ul className="space-y-4">
                {TDP_MODEL_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#fdbb11]/15 text-[#fdbb11] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-neutral-200">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[#0a0b10] p-6 sm:p-8 opacity-90">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                    THE OLD WAY
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-300 mt-1">
                    Traditional UGC Agency
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] text-neutral-400">
                  One-Off Shoots
                </span>
              </div>
              <ul className="space-y-4">
                {TRADITIONAL_AGENCY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-white/[0.05] text-neutral-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-neutral-400">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. 4-Step Creative Testing Loop + Platforms */}
      <section className="py-16 md:py-24 border-t border-white/[0.06]">
        <Container>
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11] block mb-3">
              HOW WE OPERATE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              From audit to live testing in 4 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTING_LOOP.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/[0.08] bg-[#0d0e15] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-bold font-mono text-[#fdbb11]">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-4 mb-2">{step.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Platforms Strip */}
          <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#0d0e15] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400 mb-4">
              FORMATTED &amp; SAFE-ZONED FOR EVERY PAID CHANNEL
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {PLATFORMS.map((platform) => (
                <div
                  key={platform.name}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                >
                  <div className="text-sm font-semibold text-white">{platform.name}</div>
                  <div className="text-xs text-neutral-400 mt-1">{platform.specs}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Creative Packs & Offer Posture */}
      <section className="py-16 md:py-24 border-t border-white/[0.06] bg-white/[0.015]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11] block mb-3">
              CREATIVE PACKS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Pick the production track that fits your spend
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-400">
              Start with a free UGC audit—we&apos;ll recommend the exact mix of creator shoots and
              AI takes for your target CPA.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CREATIVE_PACKS.map((pack) => (
              <div
                key={pack.name}
                className={cn(
                  "rounded-3xl p-6 sm:p-8 flex flex-col justify-between border",
                  pack.highlighted
                    ? "bg-[#0d0e15] border-[#fdbb11]/50 shadow-[0_0_40px_rgba(253,187,17,0.08)]"
                    : "bg-[#0d0e15] border-white/[0.08]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={cn(
                        "text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full",
                        pack.highlighted
                          ? "bg-[#fdbb11] text-[#07080d]"
                          : "bg-white/[0.06] text-neutral-300"
                      )}
                    >
                      {pack.badge}
                    </span>
                    <span className="text-xs text-[#fdbb11] font-medium">{pack.turnaround}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{pack.name}</h3>
                  <p className="mt-2 text-sm text-neutral-400">{pack.idealFor}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                    {pack.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2.5 text-sm text-neutral-200">
                        <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#service-booking-form"
                  className={cn(
                    "mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all",
                    pack.highlighted
                      ? "bg-[#fdbb11] text-[#07080d] hover:bg-[#e5a70b]"
                      : "bg-white/[0.06] text-white hover:bg-white/[0.12] border border-white/10"
                  )}
                >
                  Get a free UGC audit <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. FAQ */}
      <ServiceFaq faq={data.faq} />

      {/* 11. Final Close + Free UGC Audit Form */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}

export default UgcAiUgcView;
