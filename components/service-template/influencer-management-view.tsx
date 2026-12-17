"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ClientStories } from "@/components/sections/client-stories";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Loader2,
  MessageCircle,
  Mic,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { MediaCard } from "@/components/ui/media-card";
import { ServiceProofBar } from "./service-proof-bar";
import { ServiceFaq } from "./service-faq";
import { RiskReversalStrip } from "./risk-reversal-strip";
import { ServiceData } from "@/constants/services";
import { FOOTER_CONTENT } from "@/constants/footer";
import { submitLead, type LeadAudience } from "@/lib/leads";
import { cn } from "@/lib/utils";

interface InfluencerManagementViewProps {
  data: ServiceData;
}

const OPERATING_PILLARS = [
  {
    number: "01",
    title: "Strategy",
    subtitle: "Audience-first creator mapping & brief architecture",
    icon: Compass,
    description:
      "We map audience, message, and channel to your revenue goals, then select creators by real engagement and buyer fit rather than vanity follower counts.",
    bullets: [
      "Audience overlap & comment authenticity audit",
      "Angle-specific creative briefs & hook direction",
      "Tier mix across nano, micro, macro & celebrity",
    ],
  },
  {
    number: "02",
    title: "Logistics",
    subtitle: "Zero chasing. End-to-end campaign execution",
    icon: ClipboardCheck,
    description:
      "From first outreach to final invoice, we own the entire workflow: rate negotiation, contracts, ad usage rights, draft approvals, posting schedules, and payouts.",
    bullets: [
      "Contracts & paid whitelisting rights secured upfront",
      "Product seeding, shoot coordination & QA checks",
      "Single point of contact with no messy creator threads",
    ],
  },
  {
    number: "03",
    title: "Performance",
    subtitle: "Full-funnel tracking built around CAC, CPA & ROAS",
    icon: BarChart3,
    description:
      "We track from on-platform views and CPM through to site conversions, then amplify your best creator videos in paid social for steady ROAS.",
    bullets: [
      "Creator-by-creator CPM, CTR, CPA & ROAS attribution",
      "Spark Ads & Meta Partnership Ads amplification",
      "Scale winning creators into repeatable retainers",
    ],
  },
];

type PlatformKey = "instagram" | "youtube" | "podcasts" | "whitelisting";

const PLATFORMS: {
  id: PlatformKey;
  name: string;
  tagline: string;
  role: string;
  deliverables: string[];
  metricFocus: string;
}[] = [
  {
    id: "instagram",
    name: "Instagram Reels & Stories",
    tagline: "Reels and Stories that convert without feeling like ads.",
    role: "High-velocity discovery, product seeding, and Story link conversions for D2C and local brands.",
    deliverables: [
      "Feed-native 9:16 Reels with 3-second pattern-interrupt hooks",
      "Sequential Story frames with UTM tracking & promo codes",
      "Collab posts & creator whitelisting handles",
    ],
    metricFocus: "CPM · Save Rate · Story Link CTR",
  },
  {
    id: "youtube",
    name: "YouTube Integrations",
    tagline: "Long-form integrations that compound over months.",
    role: "High-intent mid-roll integrations and dedicated reviews that rank in search and drive qualified traffic.",
    deliverables: [
      "60 to 90s native mid-roll integrations & dedicated deep dives",
      "YouTube Shorts cutdowns for top-of-funnel reach",
      "Pinned comment links & custom landing page attribution",
    ],
    metricFocus: "CPV · Assisted Conversions · Search Lift",
  },
  {
    id: "podcasts",
    name: "Podcast & Founder Features",
    tagline: "Authority-building placements on high-trust shows.",
    role: "Credibility and category leadership across CXO, finance, tech, and culture podcasts.",
    deliverables: [
      "Host-read sponsorships & guest founder appearances",
      "Vertical video clip packages for Reels & LinkedIn",
      "Custom offer codes to isolate podcast-driven revenue",
    ],
    metricFocus: "Brand Search Lift · High-Ticket Leads",
  },
  {
    id: "whitelisting",
    name: "Paid Whitelisting & UGC",
    tagline: "Turn organic creator winners into your best-performing ads.",
    role: "Bridge organic trust with paid media scale using Partnership Ads, Spark Ads, and hook variations.",
    deliverables: [
      "Full commercial & ad reuse rights negotiated upfront",
      "Raw footage + 3 to 4 hook variations for media buyers",
      "Creator handle whitelisting for lower Meta & TikTok CPA",
    ],
    metricFocus: "Thumbstop Rate · CPA · Blended ROAS",
  },
];

const SOLUTION_CARDS = [
  {
    title: "Influencer Collaborations",
    description:
      "Meticulous creator selection, detailed briefs, and authentic storytelling across nano, micro, and macro tiers.",
    icon: Users,
  },
  {
    title: "UGC & Ad Amplification",
    description:
      "Ad-ready creator assets produced for Meta and YouTube paid social with upfront usage rights.",
    icon: Video,
  },
  {
    title: "Podcast & CXO Features",
    description:
      "Targeted placements on high-trust podcasts that build authority and drive high-intent brand searches.",
    icon: Mic,
  },
  {
    title: "Launch & Celebrity Seeding",
    description:
      "Synchronized capsule drops, store visits, and macro talent partnerships negotiated end to end.",
    icon: Sparkles,
  },
];

const NAMED_REVIEWS = [
  {
    quote:
      "They turned creator seeding into a predictable acquisition channel. Every brief was sharp, every creator hit deadlines, and we walked away with ad-ready videos that lifted web conversions by 38%.",
    name: "Marketing Lead",
    company: "Virtika Botanicals",
    tag: "BEAUTY & WELLNESS",
  },
  {
    quote:
      "Our capsule drop sold out its premiere run in 48 hours. Having one team handle creator vetting, styling briefs, and tracking links saved our internal team weeks of manual follow-up.",
    name: "Brand Founder",
    company: "Tunics Modern",
    tag: "FASHION & APPAREL",
  },
  {
    quote:
      "Unlike agencies that just send a spreadsheet of follower counts, The Digital Pillar vetted local creators who actually drove footfall and 3X outlet revenue across launches.",
    name: "Growth Director",
    company: "RMH Foods Group",
    tag: "HOSPITALITY & F&B",
  },
];

const OLD_WAY_POINTS = [
  "Selecting creators solely by follower count over real audience fit",
  "Chasing creators manually for contracts, drafts, and invoices",
  "No upfront ad reuse or whitelisting rights on winning videos",
  "Vanity recap decks with impressions and zero CAC, CPA, or ROAS tracking",
];

const TDP_WAY_POINTS = [
  "250+ vetted creators audited for engagement quality and niche fit",
  "End-to-end logistics: briefs, contracts, approvals & payouts handled",
  "Paid ad reuse & whitelisting rights negotiated before shoot day",
  "Creator-by-creator ROI reporting in CPM, CPA, and blended ROAS",
];

const INDUSTRIES = [
  "D2C & Beauty",
  "Fashion & Apparel",
  "BFSI & FinTech",
  "Food & Hospitality",
  "SaaS & Apps",
  "Health & Wellness",
  "Home & Lifestyle",
];

const REP_TYPES = ["Brand", "Agency", "Creator"] as const;
type RepType = (typeof REP_TYPES)[number];

const BUDGET_TIERS = [
  "Under ₹1.5L / mo",
  "₹1.5L to ₹5L / mo",
  "₹5L to ₹15L / mo",
  "₹15L+ / mo",
] as const;

const HERO_METRIC_BADGES = [
  { metric: "14.8% Eng.", label: "48h Drop Sell-Out" },
  { metric: "+620K Views", label: "38% Conv. Lift" },
  { metric: "3X Revenue", label: "Local Launch Scale" },
];

export function InfluencerManagementView({ data }: InfluencerManagementViewProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>("instagram");
  const [heroMuted, setHeroMuted] = useState(true);
  const [activeHeroCard, setActiveHeroCard] = useState(1);

  const [repType, setRepType] = useState<RepType>("Brand");
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_TIERS[1]);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
    brandUrl: "",
    goal: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPlatform =
    PLATFORMS.find((p) => p.id === activePlatform) || PLATFORMS[0];

  const cleanPhone = FOOTER_CONTENT.businessEnquiry.phone.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    data.close?.whatsappPrefill ||
      "Hi The Digital Pillar, I'd like to talk to an expert about Influencer Management."
  )}`;

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const audienceMap: Record<RepType, LeadAudience> = {
      Brand: "brands",
      Creator: "creator",
      Agency: "agency",
    };

    try {
      await submitLead({
        audience: audienceMap[repType],
        service: "Influencer Management",
        budget: selectedBudget,
        businessType: repType,
        goal: formData.goal,
        name: formData.name,
        email: formData.email,
        phone: formData.whatsapp,
        websiteOrHandle: formData.brandUrl,
        message: [
          `Type: ${repType}`,
          `Budget: ${selectedBudget}`,
          formData.brandUrl ? `Brand/URL: ${formData.brandUrl}` : "",
          formData.goal ? `Goal: ${formData.goal}` : "",
        ]
          .filter(Boolean)
          .join(" | "),
        sourcePage: "/services/influencer-management",
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Influencer lead submission failed:", error);
      alert(
        "There was an issue sending your request. Please try again or reach us directly on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. NEW HERO SECTION: Profit-First Split Layout + Interactive 3-Card Creator Reel Stack */}
      <section
        id="influencer-hero"
        data-nav-theme="dark"
        className="relative w-full overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 lg:pb-24"
      >
        {/* Subtle ambient gold & slate glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-[#fdbb11]/10 blur-[140px]"
        />

        <Container size="lg" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/30 bg-[#fdbb11]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fdbb11] mb-5">
                <TrendingUp className="w-3.5 h-3.5" />
                {data.hero.tag}
              </span>

              <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-[-0.03em] leading-[1.03] text-white mb-5">
                {data.hero.titleLine1}{" "}
                <span className="text-[#fdbb11]">{data.hero.titleLine2}</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed max-w-2xl mb-8">
                {data.hero.subtitle}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm sm:text-base font-bold text-[#07080d] transition-all hover:bg-[#e5a70b] hover:shadow-[0_0_28px_rgba(253,187,17,0.35)]"
                >
                  {data.hero.primaryCtaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#case-studies"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:border-[#fdbb11]/40 hover:bg-white/[0.08]"
                >
                  {data.hero.secondaryCtaLabel}
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#fdbb11]" />
                  250+ Vetted Creators
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#fdbb11]" />
                  Ad Reuse Rights Upfront
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-[#fdbb11]" />
                  CAC, CPA &amp; ROAS Reporting
                </span>
              </div>
            </div>

            {/* Right Column: 3-Card Creator Campaign Proof Stack */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-3 sm:gap-4 items-center">
                {(data.hero.media ?? []).slice(0, 3).map((item, idx) => {
                  const isCenter = idx === activeHeroCard;
                  const badge = HERO_METRIC_BADGES[idx] || HERO_METRIC_BADGES[0];

                  return (
                    <motion.div
                      key={item.id}
                      onMouseEnter={() => setActiveHeroCard(idx)}
                      whileHover={{ y: -6 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      className={cn(
                        "group relative overflow-hidden rounded-2xl border bg-[#0d0f17] transition-colors duration-300 cursor-pointer",
                        isCenter
                          ? "border-[#fdbb11]/60 shadow-[0_0_30px_rgba(253,187,17,0.18)] scale-[1.03] z-10 aspect-[9/15]"
                          : "border-white/10 opacity-85 hover:opacity-100 aspect-[9/14]"
                      )}
                    >
                      {item.src ? (
                        <video
                          src={item.src}
                          poster={item.poster}
                          autoPlay
                          loop
                          muted={heroMuted}
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={item.poster || "/images/services/influencer-marketing.jpg"}
                          alt={item.alt}
                          className="h-full w-full object-cover"
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/25 to-transparent" />

                      <div className="absolute bottom-2.5 left-2.5 right-2.5">
                        <div className="text-xs sm:text-sm font-bold text-[#fdbb11] leading-tight">
                          {badge.metric}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-white/80 leading-tight mt-0.5">
                          {badge.label}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between px-1 text-xs text-white/50">
                <span>Live creator campaign reels</span>
                <button
                  type="button"
                  onClick={() => setHeroMuted((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-white/75 hover:border-[#fdbb11]/40 hover:text-white transition-colors"
                >
                  {heroMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" /> Unmute
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#fdbb11]" /> Sound On
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. PROOF BAR */}
      <ServiceProofBar proofBar={data.proofBar} />

      {/* 4. 3-PILLAR OPERATING SYSTEM (Ubiquitous: Strategy, Logistics, Performance) */}
      <section
        id="operating-pillars"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#fdbb11] mb-3">
              THE OPERATING SYSTEM
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
              Three pillars. One accountable{" "}
              <span className="text-[#fdbb11]">creator channel.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/70">
              Influencer marketing works when you build it like a repeatable performance channel, not a one-off experiment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OPERATING_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0f17] p-6 sm:p-8 hover:border-[#fdbb11]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono font-semibold tracking-widest text-[#fdbb11] bg-[#fdbb11]/10 border border-[#fdbb11]/25 px-3 py-1 rounded-full">
                        PILLAR {pillar.number}
                      </span>
                      <div className="h-10 w-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#fdbb11]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm font-medium text-[#fdbb11]/90 mb-3">
                      {pillar.subtitle}
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed mb-6">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 border-t border-white/10 pt-5">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80"
                      >
                        <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. PLATFORMS & CREATOR SOLUTIONS (Ubiquitous Platforms + Confluencr Solutions) */}
      <section
        id="platforms-solutions"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#0a0c12]/60"
      >
        <Container size="lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#fdbb11] mb-3">
                PLATFORMS &amp; FORMATS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Many platforms.{" "}
                <span className="text-[#fdbb11]">One operating team.</span>
              </h2>
            </div>
            <Link
              href="#service-booking-form"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#fdbb11] hover:underline"
            >
              Talk to an Expert <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Platform Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {PLATFORMS.map((platform) => {
              const active = platform.id === activePlatform;
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => setActivePlatform(platform.id)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all border",
                    active
                      ? "bg-[#fdbb11] text-[#07080d] border-[#fdbb11]"
                      : "bg-white/[0.03] text-white/75 border-white/10 hover:border-white/25 hover:text-white"
                  )}
                >
                  {platform.name}
                </button>
              );
            })}
          </div>

          {/* Active Platform Detail Panel */}
          <div className="rounded-2xl border border-[#fdbb11]/25 bg-[#0d0f17] p-6 sm:p-8 lg:p-10 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="text-xs font-mono uppercase tracking-wider text-[#fdbb11] mb-2">
                  {currentPlatform.metricFocus}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {currentPlatform.tagline}
                </h3>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  {currentPlatform.role}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-8">
                {currentPlatform.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#fdbb11] shrink-0 mt-1" />
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Card Creator-Led Solutions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOLUTION_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#0d0f17]/80 p-6 hover:border-[#fdbb11]/35 transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#fdbb11]/10 border border-[#fdbb11]/25 flex items-center justify-center text-[#fdbb11] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. HARD-NUMBER CASE STUDIES */}
      <section
        id="case-studies"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          {/* Campaign Floor Anchor & Risk-Reversal Strip */}
          <div className="mb-10 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-white font-primary">
                Turnkey creator campaigns from{" "}
                <span className="text-[#fdbb11] font-bold">₹1,50,000 total budget</span>, inclusive of vetted creator fees, seeding, ad rights, and management.
              </p>
              <Link
                href="/contact?service=influencer-management&tier=Turnkey+Creator+Campaign"
                className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-5 py-2.5 text-xs font-bold text-black hover:bg-[#e5a70b] transition-colors shrink-0"
              >
                <span>Plan Creator Campaign</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <RiskReversalStrip
              compact
              items={[
                "Fake-follower vetting",
                "Paid whitelisting rights upfront",
                "CPA and ROAS tracking",
              ]}
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#fdbb11] mb-3">
                CASE STUDIES
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Proof first. Campaigns led by{" "}
                <span className="text-[#fdbb11]">hard numbers.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/65 max-w-md">
              Real creator campaigns managed end to end and measured on reach, engagement rate, conversion lift, and revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {data.featuredWork.items.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-white/10 bg-[#0d0f17] overflow-hidden flex flex-col hover:border-[#fdbb11]/40 transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <MediaCard
                    src={item.videoSrc || item.imageSrc}
                    poster={item.poster || item.imageSrc}
                    alt={item.imageAlt}
                    type={item.videoSrc ? "video" : "image"}
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#07080d]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90">
                      {item.category}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute top-4 right-4 rounded-xl bg-[#fdbb11] px-3.5 py-1.5 text-right shadow-lg">
                    <div className="text-sm sm:text-base font-extrabold text-[#07080d] leading-none">
                      {item.metric}
                    </div>
                    {item.metricLabel && (
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#07080d]/80 mt-0.5">
                        {item.metricLabel}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <ClientLogo name={item.client} size="xs" showFallbackMonogram />
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#fdbb11]">
                        {item.client}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  {item.deliverables && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {item.deliverables.map((del) => (
                        <span
                          key={del}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/75"
                        >
                          {del}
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

      {/* 7. CLIENT VIDEO REVIEWS & TRADITIONAL VS TDP COMPARISON */}
      <ClientStories />

      <section
        id="reviews-comparison"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#0a0c12]/60"
      >
        <Container size="lg">
          {/* 2-Column Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#0d0f17]/70 p-6 sm:p-8">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
                THE USUAL AGENCY
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white/80 mb-5">
                Vanity reach &amp; manual chaos
              </h3>
              <ul className="space-y-3.5">
                {OLD_WAY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-white/60"
                  >
                    <X className="w-4 h-4 text-red-400/80 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#fdbb11]/45 bg-[#121624] p-6 sm:p-8 shadow-[0_0_40px_rgba(253,187,17,0.08)]">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#fdbb11] mb-2">
                THE DIGITAL PILLAR WAY
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-5">
                A repeatable creator profit engine
              </h3>
              <ul className="space-y-3.5">
                {TDP_WAY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-white/90"
                  >
                    <Check className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Industries Strip */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#0d0f17] px-6 py-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#fdbb11]">
              INDUSTRIES WE SCALE
            </span>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-white/80"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 8. FAQ */}
      <ServiceFaq faq={data.faq} />

      {/* 9. SELF-QUALIFYING LEAD & AUDIT FORM (Confluencr Branching + Ubiquitous CTA) */}
      <section
        id="service-booking-form"
        data-nav-theme="dark"
        className="relative w-full py-16 sm:py-20 lg:py-28 border-t border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[360px] w-[720px] rounded-full bg-[#fdbb11]/10 blur-[140px]"
        />

        <Container size="lg" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Pitch */}
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#fdbb11] mb-3">
                {data.close?.eyebrow || "START YOUR CAMPAIGN"}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5">
                {data.close?.headline ||
                  "Ready to turn creator partnerships into a profit channel?"}
              </h2>
              <p className="text-base text-white/70 leading-relaxed mb-8">
                {data.close?.subline ||
                  "Tell us who you are and your target monthly budget. We will reply within one working day with a tailored creator shortlist & campaign plan."}
              </p>

              <div className="space-y-3 text-sm text-white/80 mb-8">
                <div className="flex items-center gap-2.5">
                  <Play className="w-4 h-4 text-[#fdbb11]" />
                  <span>Free creator shortlist &amp; CPM/ROAS projection</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#fdbb11]" />
                  <span>Upfront ad reuse &amp; whitelisting structure</span>
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#fdbb11]/40 bg-[#fdbb11]/10 px-5 py-3 text-sm font-semibold text-[#fdbb11] hover:bg-[#fdbb11]/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat directly on WhatsApp
              </a>
            </div>

            {/* Right Interactive Branching Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/15 bg-[#0d0f17] p-6 sm:p-8 lg:p-10 shadow-2xl">
                {isSubmitted ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#fdbb11]/15 text-[#fdbb11]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Campaign brief received
                    </h3>
                    <p className="text-sm sm:text-base text-white/70 max-w-md mx-auto">
                      Our influencer partnerships lead will review your {repType.toLowerCase()} brief ({selectedBudget}) and reply within one working day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Representative Type Branching */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2.5">
                        I am reaching out as a
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {REP_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setRepType(type)}
                            className={cn(
                              "rounded-xl py-2.5 text-xs sm:text-sm font-semibold border transition-all",
                              repType === type
                                ? "bg-[#fdbb11] text-[#07080d] border-[#fdbb11]"
                                : "bg-white/[0.03] text-white/75 border-white/10 hover:border-white/25"
                            )}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget Tier Selector */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2.5">
                        Monthly Campaign Budget
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {BUDGET_TIERS.map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setSelectedBudget(tier)}
                            className={cn(
                              "rounded-xl px-3 py-2 text-xs font-semibold border transition-all text-center",
                              selectedBudget === tier
                                ? "bg-[#fdbb11]/15 text-[#fdbb11] border-[#fdbb11]"
                                : "bg-white/[0.03] text-white/70 border-white/10 hover:border-white/25"
                            )}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Rohan Mehta"
                          className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#fdbb11] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-1.5">
                          WhatsApp / Phone *
                        </label>
                        <input
                          type="tel"
                          name="whatsapp"
                          required
                          value={formData.whatsapp}
                          onChange={handleInputChange}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#fdbb11] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-1.5">
                          Work Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="you@brand.com"
                          className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#fdbb11] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-1.5">
                          {repType === "Creator"
                            ? "Instagram / YouTube Handle"
                            : "Brand / Website URL"}
                        </label>
                        <input
                          type="text"
                          name="brandUrl"
                          value={formData.brandUrl}
                          onChange={handleInputChange}
                          placeholder={
                            repType === "Creator"
                              ? "@yourhandle"
                              : "https://yourbrand.com"
                          }
                          className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#fdbb11] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-1.5">
                        Campaign Goal / Brief
                      </label>
                      <textarea
                        name="goal"
                        rows={3}
                        value={formData.goal}
                        onChange={handleInputChange}
                        placeholder="E.g. Launch 15 micro-creator Reels for our skincare SKU with paid whitelisting rights..."
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#fdbb11] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#fdbb11] px-7 py-4 text-sm sm:text-base font-bold text-[#07080d] transition-all hover:bg-[#e5a70b] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending brief...
                        </>
                      ) : (
                        <>
                          {data.close?.ctaLabel || "Talk to an Expert"}
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
