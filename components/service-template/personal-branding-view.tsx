"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Film,
  Layers,
  MessageSquareText,
  Newspaper,
  PlaySquare,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceFaq } from "./service-faq";
import { ServiceFeaturedWork } from "./service-featured-work";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface PersonalBrandingViewProps {
  data: ServiceData;
}

const LIVE_PROOF_LINES = [
  "Live Proof: Grew Manish Pinjani from 0 to 100K organic followers in 6 months",
  "98% Client Retention • 120+ Founders & Brands Advised • 10M+ Organic Views",
  "Free Deliverable: Get a custom 30-day Authority Plan before you commit",
];

const PUBLISHED_RESULTS = [
  {
    metric: "0 → 100K",
    label: "Followers in 6 months",
    client: "Manish Pinjani • Times Restaurateur of the Year 2026",
    detail: "Organic founder reel & authority engine built from scratch.",
  },
  {
    metric: "3X Scale",
    label: "Brand & franchise demand",
    client: "Chulbul QSR • Founder Operations Series",
    detail: "Field inspection & standards reels across 5+ outlets.",
  },
  {
    metric: "+350K",
    label: "Organic executive views",
    client: "Numayan Tech • B2B Thought Leadership",
    detail: "Conversational founder commentary from 30-min voice interviews.",
  },
  {
    metric: "4.2X",
    label: "Watch-time retention lift",
    client: "Consumer Founder • Unit Economics Series",
    detail: "Turned sharp business breakdowns into inbound deal flow.",
  },
];

const AT_A_GLANCE_ROWS = [
  {
    label: "Track record",
    value: "120+ brands & leaders advised • 10M+ organic views delivered",
  },
  {
    label: "Core platforms",
    value: "LinkedIn, Instagram Reels, YouTube Shorts, X/Threads & Newsletters",
  },
  {
    label: "Voice capture",
    value: "30-min bi-weekly founder interviews — zero generic AI fluff",
  },
  {
    label: "Creative engine",
    value: "In-house scripting, cinema-grade shoots, editing & carousel design",
  },
  {
    label: "Conversion focus",
    value: "Profile funnel rebuild, lead magnets, DM workflows & inbound calls",
  },
  {
    label: "Typical scope",
    value: "₹45,000 – ₹1,20,000/month depending on shoot & platform volume",
  },
  {
    label: "Ownership",
    value: "100% yours — accounts, raw footage, scripts, edits & follower base",
  },
  {
    label: "Client retention",
    value: "98% retention rate • 4.9/5 average founder satisfaction",
  },
];

const PLATFORM_SYSTEMS = [
  {
    id: "linkedin",
    name: "LinkedIn",
    tagline: "B2B Authority & Inbound",
    icon: Briefcase,
    headline: "B2B Authority, Inbound Deals & Executive Trust",
    description:
      "We turn your real operating lessons into high-signal posts, carousels, and founder clips that decision-makers read—and reply to.",
    bullets: [
      "Profile rebuilt as a conversion landing page with clear ICP hook & CTA",
      "3–5 voice-matched posts/week: contrarian takes, teardowns & proof stories",
      "Strategic comment & DM workflows that convert profile views into calls",
    ],
    proofMetric: "+350K Reach",
    proofContext: "B2B executive series built from 30-minute monthly voice captures",
  },
  {
    id: "instagram",
    name: "Instagram Reels",
    tagline: "Short Video & Category Fame",
    icon: Film,
    headline: "High-Retention Short Video & Category Fame",
    description:
      "Scroll-stopping talking-head reels, behind-the-scenes founder reality, and sharp visual storytelling engineered for Indian & global feeds.",
    bullets: [
      "Hook-engineered 30–60s scripts tailored to your natural speaking cadence",
      "Planned monthly shoot sprints (12–20 reels in a single half-day)",
      "Bio, Highlights & ManyChat/DM funnels turning views into enquiries",
    ],
    proofMetric: "0 to 100K",
    proofContext: "Manish Pinjani • 100K organic followers in 6 months",
  },
  {
    id: "youtube",
    name: "YouTube & Podcasts",
    tagline: "Long-Form & Search Depth",
    icon: PlaySquare,
    headline: "Long-Form Depth & Evergreen Search Authority",
    description:
      "Deep-dive founder videos, podcast appearances, and Shorts cutdowns that build trust long before a prospect gets on a call with you.",
    bullets: [
      "Long-form episodes sliced into 10+ native Shorts & LinkedIn clips",
      "Search-indexed titles & thumbnails built around buyer-intent questions",
      "Compounding library that warms up high-ticket clients 24/7",
    ],
    proofMetric: "4.2X Retention",
    proofContext: "Watch-time lift on founder business & unit-economics breakdowns",
  },
  {
    id: "x-threads",
    name: "X & Threads",
    tagline: "Real-Time Commentary",
    icon: MessageSquareText,
    headline: "Real-Time Commentary & Peer Network Reach",
    description:
      "Crisp daily observations, frameworks, and industry commentary that put you in front of founders, investors, and media.",
    bullets: [
      "Fast-turnaround commentary on industry shifts in your exact tone",
      "Thread breakdowns of your best case studies and operating playbooks",
      "Cross-pollinated into LinkedIn carousels and newsletter issues",
    ],
    proofMetric: "15 Min/Wk",
    proofContext: "Total founder review time needed to stay active daily",
  },
  {
    id: "newsletter-geo",
    name: "Newsletter & GEO",
    tagline: "Owned List & AI Citations",
    icon: Newspaper,
    headline: "Owned Audience & AI Search Citations",
    description:
      "Convert rented social reach into an owned email list and structured essays that ChatGPT, Perplexity, and Google cite when buyers search your category.",
    bullets: [
      "Bi-weekly founder memo repurposed directly from your voice notes",
      "Entity-rich bio, press & topic clusters for AI answer-engine visibility",
      "Direct lead-magnet capture so algorithm shifts never hurt your pipeline",
    ],
    proofMetric: "10M+ Views",
    proofContext: "Cross-channel organic impressions compounding into owned pipeline",
  },
];

const SAMPLE_PLAN_TABS = [
  {
    id: "positioning",
    label: "1. Positioning Angle",
    tag: "SAMPLE DELIVERABLE // POSITIONING",
    title: "From 'Another Founder Posting Tips' to Category Authority",
    beforeLabel: "Generic Bio / Old Positioning",
    beforeText:
      '"Founder & CEO | Passionate about scaling businesses | Sharing thoughts on leadership and growth."',
    afterLabel: "TDP Authority Positioning",
    afterText:
      '"Scaling multi-outlet QSR & hospitality brands in India without burning unit economics. 0 → 5+ outlets | Documenting real store audits, P&L truths & franchise systems."',
    notes: [
      "Names the exact category, geography, and hard-won proof upfront",
      "Filters out generic followers and attracts franchise & B2B buyers",
      "Gives every Reel and LinkedIn post a clear recurring narrative",
    ],
  },
  {
    id: "hooks",
    label: "2. Hook Rewrite",
    tag: "SAMPLE DELIVERABLE // HOOK ENGINEERING",
    title: "Same Founder Insight, 4X Higher Stop-Rate",
    beforeLabel: "Weak Original Opener",
    beforeText:
      '"Today I want to talk about why quality control is really important when you open new restaurant outlets."',
    afterLabel: "TDP Engineered Hook",
    afterText:
      '"I walked into my own Hinjewadi outlet unannounced at 11 PM—and found 3 things that would have cost us ₹4L/month if I hadn\'t."',
    notes: [
      "Opens with an immediate, specific scene instead of a lecture",
      "Ties operational rigor to a concrete ₹ number in the first 3 seconds",
      "Builds founder credibility through transparency, not bragging",
    ],
  },
  {
    id: "script",
    label: "3. 60s Script Blueprint",
    tag: "SAMPLE DELIVERABLE // VOICE-CAPTURED SCRIPT",
    title: "Ready-to-Shoot Reel & LinkedIn Clip Structure",
    beforeLabel: "Voice Capture Input (2-min WhatsApp Note)",
    beforeText:
      "Founder shares a quick story about rejecting a bad franchise location despite a ₹25L upfront offer because footfall quality didn't match.",
    afterLabel: "TDP Shot-Ready Script",
    afterText:
      '[0–3s Hook]: "We turned down ₹25 Lakhs on the table this week. Here\'s why." → [4–25s Story]: 3 unit-economics checks the location failed → [26–45s Lesson]: Why short-term franchise fees kill long-term brand equity → [46–60s CTA]: "Comment \'CHECKLIST\' and I\'ll send our 9-point site audit."',
    notes: [
      "Written from your real voice note—zero made-up corporate jargon",
      "Includes visual B-roll cues and on-screen caption pacing",
      "Built-in keyword CTA to capture warm inbound leads in DMs",
    ],
  },
  {
    id: "funnel",
    label: "4. Profile Funnel Audit",
    tag: "SAMPLE DELIVERABLE // CONVERSION SURFACE",
    title: "Turning Profile Visitors into Booked Calls",
    beforeLabel: "Common Leak",
    beforeText:
      "Viral reel gets 150K views → visitor clicks profile → vague bio, no pinned proof, dead Linktree → 0 enquiries.",
    afterLabel: "TDP Profile Architecture",
    afterText:
      "Headline states exact outcome → Pinned #1: 0→100K/revenue proof case → Pinned #2: How we work → Featured link: Free Authority Plan / Direct WhatsApp.",
    notes: [
      "Aligns Instagram Highlights & LinkedIn Featured section with buyer intent",
      "Adds 3 pinned anchor posts so every new visitor sees proof in 5 seconds",
      "Tracks profile-visit-to-DM conversion rate every single week",
    ],
  },
];

const SPRINT_STEPS = [
  {
    number: "01",
    timing: "Week 1",
    title: "Positioning & Audit",
    description:
      "Audit profiles, competitors, and buyer objections—then lock your category angle.",
  },
  {
    number: "02",
    timing: "Week 1",
    title: "Voice Capture",
    description:
      "30-min interview extracting your real stories, opinions, and natural phrasing.",
  },
  {
    number: "03",
    timing: "Week 2",
    title: "Profile Rebuild",
    description:
      "Rewrite LinkedIn & IG bios, banners, pinned proof, and DM/CTA conversion paths.",
  },
  {
    number: "04",
    timing: "Weeks 2–3",
    title: "First Launch",
    description:
      "First batch of scripts, carousels, and edited reels goes live after 5-min approval.",
  },
  {
    number: "05",
    timing: "Monthly",
    title: "Weekly Engine",
    description:
      "Steady weekly publishing fed by one focused monthly shoot or remote capture.",
  },
  {
    number: "06",
    timing: "Day 45+",
    title: "Scale Inbound",
    description:
      "Monthly teardown of profile visits, DMs, and booked calls—scaling winning formats.",
  },
];

const THREE_LEVERS = [
  {
    number: "01",
    icon: Target,
    eyebrow: "POSITIONING",
    title: "Voice & Category Angle",
    description:
      "We don't turn you into a generic 'thought leader'. We capture how you actually think and speak, and anchor you to a specific problem your buyers pay to solve.",
    metric: "100% Your Voice",
  },
  {
    number: "02",
    icon: Video,
    eyebrow: "PRODUCTION",
    title: "High-Velocity Content Engine",
    description:
      "From hook scripting and teleprompter-free direction to cinema-grade editing and LinkedIn carousels—one 2-hour sprint fuels an entire month.",
    metric: "12–20 Assets / Mo",
  },
  {
    number: "03",
    icon: TrendingUp,
    eyebrow: "CONVERSION",
    title: "Profile & Inbound Funnel",
    description:
      "Views mean nothing if they don't convert. We engineer your bio, pinned proof, lead magnets, and DM handoffs to turn attention into pipeline.",
    metric: "Pipeline Tracked",
  },
];

const FOUNDER_CATEGORIES = [
  {
    title: "Hospitality & F&B Founders",
    description:
      "Outlet launches, standards inspections, unit-economics storytelling, and franchise-demand reels.",
  },
  {
    title: "B2B & SaaS Executives",
    description:
      "LinkedIn authority, category-defining POVs, product teardowns, and outbound-warming executive content.",
  },
  {
    title: "Doctors & Healthcare Leaders",
    description:
      "Trust-first patient education, ethical myth-busting, and clinic authority without clickbait.",
  },
  {
    title: "Coaches & Consultants",
    description:
      "Framework breakdowns, client transformation stories, and DM-to-call qualification funnels.",
  },
  {
    title: "D2C & Retail Founders",
    description:
      "Founder-led brand story, product craft transparency, and organic reach that lowers paid CAC.",
  },
  {
    title: "Real Estate & Finance",
    description:
      "High-trust market commentary, deal breakdowns, and HNI-ready executive presence.",
  },
];

const WHY_CHOOSE_TDP = [
  {
    icon: UserCheck,
    title: "Senior strategists write your voice",
    description:
      "No handing your reputation to junior copywriters or raw ChatGPT prompts. Strategists who understand business run your narrative.",
  },
  {
    icon: Layers,
    title: "Strategy, shoot & edit under one roof",
    description:
      "The same team that studies your analytics writes your next hook and directs your next shoot—zero agency relay.",
  },
  {
    icon: Sparkles,
    title: "Built for busy founders (minutes/week)",
    description:
      "You spend 30 minutes on voice capture and 5 minutes approving the batch. We handle scripting, editing, design, and scheduling.",
  },
  {
    icon: ShieldCheck,
    title: "Judged on inbound & trust, not vanity",
    description:
      "We track qualified DMs, profile-to-call conversion, speaking invites, and inbound deal flow alongside reach.",
  },
];

const SHORTLIST_QUESTIONS = [
  {
    q: "How will you make sure the content actually sounds like me—not like AI?",
    a: "Ask to see their voice-capture process. We run recorded 30-minute interviews and extract your exact phrasing, stories, and opinions before writing a single word.",
  },
  {
    q: "What happens if a post goes viral—how does that turn into business?",
    a: "Most agencies stop at views. Ask how they rebuild your bio, pinned posts, lead magnets, and DM triggers to capture warm buyers.",
  },
  {
    q: "How many hours of my time will this take every week?",
    a: "A founder-ready partner needs ~30–60 minutes twice a month for capture/filming and 5 minutes a week for async approval.",
  },
  {
    q: "Who owns the raw footage, scripts, and social accounts if we stop?",
    a: "You must retain 100% admin access to your accounts and full ownership of all raw footage, project files, and written IP.",
  },
  {
    q: "Can you show a sample of the strategy work before I sign a retainer?",
    a: "That's why we give you a Free Authority Plan—custom positioning, hook rewrites, and a 30-day roadmap—before you commit.",
  },
  {
    q: "How long before personal branding drives real inbound?",
    a: "Profile conversion lifts immediately in weeks 2–4; compounding inbound enquiries typically accelerate between days 45 and 90.",
  },
];

const OWNERSHIP_GUARANTEES = [
  {
    title: "100% Account & Admin Ownership",
    detail: "Your LinkedIn, Instagram, and YouTube stay in your control with zero lock-in.",
  },
  {
    title: "Raw Footage & Source Files",
    detail: "Every shoot clip, edited reel, and design template is delivered to your shared Drive.",
  },
  {
    title: "Your Voice & IP Playbook",
    detail: "Your positioning doc, hook bank, and content calendar belong to you permanently.",
  },
  {
    title: "Transparent Performance Log",
    detail: "Weekly tracking of reach, watch time, profile visits, and inbound enquiries.",
  },
];

export function PersonalBrandingView({ data }: PersonalBrandingViewProps) {
  const [proofIdx, setProofIdx] = useState(0);
  const [activePlatformId, setActivePlatformId] = useState(PLATFORM_SYSTEMS[0].id);
  const [activeSampleId, setActiveSampleId] = useState(SAMPLE_PLAN_TABS[0].id);
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProofIdx((prev) => (prev + 1) % LIVE_PROOF_LINES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const activePlatform =
    PLATFORM_SYSTEMS.find((p) => p.id === activePlatformId) || PLATFORM_SYSTEMS[0];
  const activeSample =
    SAMPLE_PLAN_TABS.find((t) => t.id === activeSampleId) || SAMPLE_PLAN_TABS[0];

  const heroMedia = data.hero.media?.slice(0, 3) || [];

  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. Editorial Hero: Clean Asymmetric Split + Flush 1+2 Reel Frame */}
      <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-32 pb-12 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(253,187,17,0.08),transparent_55%)]" />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3 text-xs tracking-wide text-white/65">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#fdbb11]">
                    <Star className="h-3.5 w-3.5 fill-[#fdbb11]" /> 4.9/5
                  </span>
                  <span className="text-white/25">/</span>
                  <span>120+ Founders Advised</span>
                  <span className="text-white/25">/</span>
                  <span className="uppercase tracking-[0.18em] text-[#fdbb11]/90 font-semibold">
                    {data.hero.tag || "PERSONAL BRANDING"}
                  </span>
                </div>

                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] leading-[1.06]">
                  {data.hero.titleLine1}{" "}
                  <span className="block text-[#fdbb11] mt-1">
                    {data.hero.titleLine2}
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
                  {data.hero.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm font-semibold text-[#07080d] shadow-[0_0_28px_rgba(253,187,17,0.25)] transition-all hover:bg-[#fec93d] hover:-translate-y-0.5"
                  >
                    {data.hero.primaryCtaLabel || "Get Your Free Authority Plan"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#sample-authority-plan"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("sample-authority-plan")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white/80 underline-offset-4 hover:text-[#fdbb11] hover:underline transition-colors px-2 py-2 cursor-pointer"
                  >
                    <FileText className="h-4 w-4 text-[#fdbb11]" />
                    See a sample Authority Plan
                  </a>
                </div>
              </div>

              {/* Integrated Hairline Live Proof Strip at bottom of hero left */}
              <div className="mt-8 border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#fdbb11] animate-pulse" />
                  <span className="text-white/85 font-medium">
                    {LIVE_PROOF_LINES[proofIdx]}
                  </span>
                </div>
                <span className="text-white/45">
                  Senior strategist replies in 1 business day
                </span>
              </div>
            </div>

            {/* Right Flush Architectural Media Grid (1 Lead Reel + 2 Stacked Reels) */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-12 gap-2.5 h-[300px] sm:h-[340px] lg:h-[360px] overflow-hidden">
                {/* Primary Lead Reel */}
                {heroMedia[1] && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="col-span-7 relative h-full min-h-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f18]"
                  >
                    {heroMedia[1].src ? (
                      <video
                        src={heroMedia[1].src}
                        poster={heroMedia[1].poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={heroMedia[1].poster || data.hero.bannerImage}
                        alt={heroMedia[1].alt || "Founder authority reel"}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#fdbb11]">
                          0 → 100K in 6 Months
                        </div>
                        <div className="text-sm font-medium text-white">
                          Manish Pinjani • Founder Engine
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Secondary 2 Stacked Reels */}
                <div className="col-span-5 grid grid-rows-2 gap-2.5 h-full min-h-0">
                  {[heroMedia[0], heroMedia[2]].map((item, idx) =>
                    item ? (
                      <motion.div
                        key={item.id || idx}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.08 * (idx + 1) }}
                        className="relative h-full min-h-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f18]"
                      >
                        {item.src ? (
                          <video
                            src={item.src}
                            poster={item.poster}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        ) : (
                          <img
                            src={item.poster || data.hero.bannerImage}
                            alt={item.alt || "Founder authority video"}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#fdbb11]">
                            {idx === 0 ? "Operations Series" : "Executive POV"}
                          </span>
                        </div>
                      </motion.div>
                    ) : null
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Published Founder Results — Editorial Border-Divided Stat Strip (No Cards) */}
      <section className="border-y border-white/10 bg-white/[0.015] py-14 sm:py-16">
        <Container>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                PUBLISHED FOUNDER RESULTS
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                What authority content did for leaders we scaled
              </h2>
            </div>
            <p className="text-xs text-white/55 max-w-sm">
              Each figure comes from a published Digital Pillar engagement. Real client results, not a forecast for your profile.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {PUBLISHED_RESULTS.map((item, idx) => (
              <div
                key={item.client}
                className={cn(
                  "py-6 sm:px-6",
                  idx === 0 && "sm:pl-0",
                  idx === PUBLISHED_RESULTS.length - 1 && "lg:pr-0"
                )}
              >
                <div className="text-4xl font-semibold tracking-tight text-[#fdbb11]">
                  {item.metric}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-white">
                  {item.label}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  {item.detail}
                </p>
                <div className="mt-4 text-[11px] font-medium text-white/45">
                  {item.client}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3b. Mobile View Scroll Showcase with Personal Branding Videos */}
      <ServiceFeaturedWork featuredWork={data.featuredWork} />

      {/* 4. What a Personal Branding Agency Does + At-a-Glance Specification Table */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                THE SYSTEM
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                What a personal branding agency actually does
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                A personal branding partner turns your lived expertise into a compounding inbound asset. We define your positioning, extract your real voice through short interviews, produce platform-native video and writing, and rebuild your profiles to convert attention into calls.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                The Digital Pillar runs all of it in one senior team—strategy, scripting, cinema-grade shoots, editing, and profile funnel optimization—so you spend minutes a week, not hours.
              </p>

              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-6 py-3 text-sm font-semibold text-[#07080d] transition-all hover:bg-[#fec93d]"
                >
                  Get Your Free Authority Plan
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border-y border-white/15">
                <div className="flex items-center justify-between border-b border-white/15 py-3.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fdbb11]">
                    AT A GLANCE
                  </span>
                  <span className="text-xs text-white/50">Done-For-You Engine</span>
                </div>
                <div className="divide-y divide-white/10">
                  {AT_A_GLANCE_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-white/50">
                        {row.label}
                      </div>
                      <div className="sm:col-span-8 text-sm text-white/90">
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Multi-Platform Authority System — Vertical Channel Rail + Live Playbook Panel */}
      <section className="border-y border-white/10 bg-white/[0.015] py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
              MULTI-PLATFORM ENGINE
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Every platform that builds founder authority, run as one system
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70">
              Select a channel to see how we run it from a single voice capture—and a published benchmark.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Vertical Channel Rail */}
            <div className="lg:col-span-4 divide-y divide-white/10 border-y border-white/10">
              {PLATFORM_SYSTEMS.map((platform) => {
                const Icon = platform.icon;
                const isActive = platform.id === activePlatform.id;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => setActivePlatformId(platform.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 py-4 px-3 text-left transition-all cursor-pointer border-l-2",
                      isActive
                        ? "border-l-[#fdbb11] bg-[#fdbb11]/[0.07] text-white"
                        : "border-l-transparent text-white/65 hover:text-white hover:bg-white/[0.02]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          isActive ? "text-[#fdbb11]" : "text-white/45"
                        )}
                      />
                      <div>
                        <div className="text-sm font-semibold">{platform.name}</div>
                        <div className="text-xs text-white/50">{platform.tagline}</div>
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isActive ? "text-[#fdbb11] translate-x-0.5" : "text-white/25"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Playbook Surface */}
            <div className="lg:col-span-8 lg:pl-6 lg:border-l lg:border-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fdbb11]">
                {activePlatform.name} PLAYBOOK
              </div>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
                {activePlatform.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
                {activePlatform.description}
              </p>

              <ul className="mt-6 space-y-3 border-y border-white/10 py-5">
                {activePlatform.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-white/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#fdbb11]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-l-2 border-[#fdbb11] pl-5">
                <div>
                  <div className="text-2xl font-semibold text-[#fdbb11]">
                    {activePlatform.proofMetric}
                  </div>
                  <p className="text-xs text-white/65 mt-0.5">
                    {activePlatform.proofContext}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#fdbb11] transition-colors"
                >
                  Include {activePlatform.name} in my Free Plan <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. KlientBoost-inspired Sample Deliverable Workbench (Underline Tabs + Split Comparison) */}
      <section id="sample-authority-plan" className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                SEE THE WORK BEFORE YOU BUY
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Inside your Free Authority Plan
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/70">
                Instead of a generic sales call, we build a custom 30-day Authority Plan for your profile. Inspect an actual sample below.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#fdbb11] px-6 py-3 text-sm font-semibold text-[#07080d] transition-all hover:bg-[#fec93d]"
            >
              Get Your Free Authority Plan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Underline Tab Bar */}
          <div className="mt-8 flex flex-wrap gap-6 border-b border-white/10">
            {SAMPLE_PLAN_TABS.map((tab) => {
              const isActive = tab.id === activeSample.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSampleId(tab.id)}
                  className={cn(
                    "pb-3.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer border-b-2 -mb-px",
                    isActive
                      ? "border-[#fdbb11] text-[#fdbb11] font-semibold"
                      : "border-transparent text-white/55 hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="pt-8">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fdbb11]">
              {activeSample.tag}
            </div>
            <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-white">
              {activeSample.title}
            </h3>

            {/* Side-by-Side Split Comparison */}
            <div className="mt-6 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 lg:grid-cols-2 lg:divide-y-0 lg:divide-x">
              <div className="py-6 lg:pr-8">
                <div className="text-xs font-semibold uppercase tracking-wider text-white/45">
                  {activeSample.beforeLabel}
                </div>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/60 italic">
                  {activeSample.beforeText}
                </p>
              </div>
              <div className="py-6 lg:pl-8 bg-[#fdbb11]/[0.03]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#fdbb11]">
                  {activeSample.afterLabel}
                </div>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-white font-medium">
                  {activeSample.afterText}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeSample.notes.map((note) => (
                <div key={note} className="flex items-start gap-2 text-xs text-white/75">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fdbb11]" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. 6-Step Horizontal Connected Timeline (Admiral Media-inspired) */}
      <section className="border-y border-white/10 bg-white/[0.015] py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
              HOW WE LAUNCH
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From positioning call to inbound in six steps
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70">
              Your rebuilt profiles and first voice-captured content go live in weeks two to three—without eating your calendar.
            </p>
          </div>

          {/* Horizontal Timeline on Desktop / Vertical Rail on Mobile */}
          <div className="relative mt-12">
            <div className="grid grid-cols-1 gap-8 border-l border-white/15 pl-6 lg:grid-cols-6 lg:gap-5 lg:border-l-0 lg:pl-0">
              {SPRINT_STEPS.map((step, idx) => (
                <div key={step.number} className="relative">
                  {/* Connector line between nodes on desktop (stops at 06) */}
                  {idx < SPRINT_STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-4 left-8 -right-5 h-px bg-white/15" />
                  )}

                  {/* Node dot */}
                  <div className="relative z-10 hidden lg:flex h-8 w-8 items-center justify-center rounded-full border border-[#fdbb11] bg-[#07080d] text-xs font-semibold text-[#fdbb11]">
                    {step.number}
                  </div>
                  <div className="lg:hidden absolute -left-[31px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#fdbb11] bg-[#07080d]" />

                  <div className="lg:mt-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#fdbb11]">
                      {step.timing}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/65">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Sticky Left + Stacked Editorial Rows (Three Levers) + Hairline Category Matrix */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                THE THREE LEVERS
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Voice, production, and profile conversion
              </h2>
              <p className="mt-3 text-sm text-white/65 leading-relaxed">
                Every founder authority engine rests on three levers working together—remove one and reach never turns into revenue.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#fdbb11] hover:underline"
                >
                  Get Your Free Authority Plan <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
              {THREE_LEVERS.map((lever) => {
                const Icon = lever.icon;
                return (
                  <div
                    key={lever.title}
                    className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="sm:col-span-2 flex items-center gap-2 text-[#fdbb11]">
                      <span className="text-lg font-semibold font-mono">{lever.number}</span>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="sm:col-span-7">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
                        {lever.eyebrow}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-white">
                        {lever.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {lever.description}
                      </p>
                    </div>
                    <div className="sm:col-span-3 sm:text-right">
                      <span className="inline-block border-b border-[#fdbb11]/50 pb-0.5 text-xs font-semibold text-[#fdbb11]">
                        {lever.metric}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Architectural Hairline Matrix: Built for Your Category */}
          <div className="mt-20">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                BUILT FOR YOUR CATEGORY
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Authority playbooks by founder vertical
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
              {FOUNDER_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="border-r border-b border-white/10 p-6 sm:p-7 transition-colors hover:bg-white/[0.02]"
                >
                  <h4 className="text-base font-semibold text-white">{cat.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Why Leaders Choose Us (Left-Accented List) + 6 Shortlist Questions + Ownership Ledger */}
      <section className="border-y border-white/10 bg-white/[0.015] py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
              WHY LEADERS CHOOSE US
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for founders who can&apos;t afford generic content
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {WHY_CHOOSE_TDP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-l-2 border-[#fdbb11]/60 pl-5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#fdbb11]" />
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 6 Shortlist Questions Accordion + Ownership Ledger */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-xl sm:text-2xl font-semibold text-white">
                6 questions to ask before hiring any personal branding agency
              </h3>
              <p className="mt-2 text-sm text-white/65">
                Use this checklist on every agency call—including ours.
              </p>

              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {SHORTLIST_QUESTIONS.map((item, idx) => {
                  const isOpen = openQuestionIdx === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenQuestionIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-white cursor-pointer"
                      >
                        <span>
                          <span className="mr-2 font-mono text-[#fdbb11]">0{idx + 1}.</span>
                          {item.q}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-white/60 transition-transform",
                            isOpen && "rotate-180 text-[#fdbb11]"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-4 pl-7 text-sm leading-relaxed text-white/70">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#fdbb11]/30 bg-[#fdbb11]/[0.04] p-6 sm:p-8 rounded-2xl">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fdbb11]">
                  OWNERSHIP &amp; HANDOVER GUARANTEE
                </div>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  What stays 100% yours
                </h3>
                <div className="mt-5 divide-y divide-white/10">
                  {OWNERSHIP_GUARANTEES.map((g) => (
                    <div key={g.title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fdbb11]" />
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {g.title}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-white/65">
                          {g.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#fdbb11] px-6 py-3 text-sm font-semibold text-[#07080d] transition-all hover:bg-[#fec93d]"
                  >
                    Get Your Free Authority Plan <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. Brand Marquee */}
      <BrandsWeMoved />

      {/* 11. FAQ (with Honest INR Market Ranges) */}
      <ServiceFaq faq={data.faq} />

      {/* 12. Close + Booking Form + WhatsApp Instant Connect */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
