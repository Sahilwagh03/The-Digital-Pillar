"use client";

import Link from "next/link";
import { ArrowRight, ArrowUp, CheckCircle2, FileSearch, MapPin, MessageSquareHeart, Radar, Search, Star } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceProofBar } from "./service-proof-bar";
import { ServiceFeaturedWork } from "./service-featured-work";
import { ServiceWhatYouGet } from "./service-what-you-get";
import { ServiceFramework } from "./service-framework";
import { ServiceSignature } from "./service-signature";
import { ServiceClientProof } from "./service-client-proof";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface LocalSeoViewProps {
  data: ServiceData;
}

const FREE_CHECKERS = [
  {
    step: "01",
    title: "Local Ranking Grid Check",
    description:
      "See where your business appears across your neighbourhood today for high-intent local searches.",
    cta: "Run free check",
    icon: Radar,
  },
  {
    step: "02",
    title: "GBP Health & Category Audit",
    description:
      "Spot missing categories, duplicate listings, and NAP inconsistencies holding your map pack spot back.",
    cta: "Audit my profile",
    icon: FileSearch,
  },
  {
    step: "03",
    title: "Review Velocity Benchmark",
    description:
      "Compare your 5-star review count and recency against the top three map competitors in your area.",
    cta: "Check review gap",
    icon: MessageSquareHeart,
  },
];

const LOCAL_PACKAGES = [
  {
    name: "Single Location",
    badge: "Starter",
    price: "₹15,000",
    billing: "/month",
    note: "No setup fees • No lock-in",
    description:
      "Built for clinics, cafes, salons, and local stores looking to break into the top three Google Map Pack spots.",
    highlighted: false,
    features: [
      "Full Google Business Profile audit & optimisation",
      "Primary & secondary category and attribute tuning",
      "Weekly GMB posts & geo-tagged venue photos",
      "NAP consistency & core local directory citations",
      "Compliant WhatsApp & QR 5-star review funnel",
      "Monthly report on map views, calls & directions",
    ],
  },
  {
    name: "Map Pack Growth",
    badge: "Most Popular",
    price: "₹28,000",
    billing: "/month",
    note: "No setup fees • No lock-in",
    description:
      "For competitive local markets needing steady review capture, active profile media, and on-site local SEO.",
    highlighted: true,
    features: [
      "Everything in Single Location, plus:",
      "Bi-weekly GMB offers, updates & short-form media",
      "Managed 5-star review replies & Q&A monitoring",
      "Expanded authority & industry-specific citations",
      "On-site local SEO signals & LocalBusiness schema",
      "Competitor map-pack tracking & spam reporting",
    ],
  },
  {
    name: "Multi-Location",
    badge: "2–10+ Outlets",
    price: "Custom",
    billing: " / month",
    note: "No setup fees • No lock-in",
    description:
      "Centralised map dominance, duplicate cleanup, and outlet-by-outlet call & review tracking for growing brands.",
    highlighted: false,
    features: [
      "Dedicated management across all outlets",
      "Uniform brand categories, hours & menu/service sync",
      "Duplicate listing suppression & verification support",
      "Location-specific landing pages & local schema",
      "Outlet-level call, direction & review scorecards",
      "Monthly strategy call with our local SEO lead",
    ],
  },
];

const LOCAL_TESTIMONIALS = [
  {
    quote:
      "Our outlets started showing up consistently in the top three map results, and our automated post-visit review flow lifted 5-star reviews by 85% across Pune.",
    client: "RMH Foods Group",
    sector: "Restaurants & Dining • 5+ Outlets",
  },
  {
    quote:
      "Pairing local search signals with fresh venue media turned neighbourhood curiosity into packed opening weeks and steady weekend walk-ins.",
    client: "It's Street Cafe",
    sector: "Specialty Cafe • 850K Local Reach",
  },
  {
    quote:
      "Instead of relying only on paid boosts, our neighbourhood discovery and walk-in footfall grew organically through consistent profile updates and real customer reviews.",
    client: "Third Place Cafe",
    sector: "Local Destination • +180% Footfall",
  },
  {
    quote:
      "Consistent local visibility and clean business profile trust signals brought steady parent enquiries directly from neighbourhood map searches.",
    client: "AFC Academy",
    sector: "Sports & Academies • Top Map Presence",
  },
  {
    quote:
      "Unifying our outlet profiles, menus, and local search categories made it effortless for nearby customers to find and visit every branch.",
    client: "Chulbul QSR",
    sector: "Hospitality & QSR • Multi-Location",
  },
  {
    quote:
      "Clear monthly reporting on actual calls and direction clicks—not vanity impressions—made local SEO our most reliable organic channel.",
    client: "Paradise Group",
    sector: "Real Estate • Local Discovery",
  },
  {
    quote:
      "Month-to-month flexibility with zero setup fees meant we could test their ranking check first and scale once walk-ins proved it.",
    client: "Royal Tasta",
    sector: "Culinary & D2C • Local Search",
  },
];

const LOCAL_SPECIALISTS = [
  "Local SEO Lead",
  "GBP Strategist",
  "Citation Specialist",
  "Review Ops Lead",
  "Category & Schema SEO",
  "Multi-Location Lead",
  "Geo-Media Producer",
  "Q&A & Reputation",
  "NAP Audit Specialist",
  "Local Content Writer",
  "Map Grid Analyst",
  "Suspension Recovery",
  "Call Tracking Lead",
  "Account Strategist",
];

export function LocalSeoView({ data }: LocalSeoViewProps) {
  const heroMedia = data.hero.media?.[0];

  return (
    <main className="min-h-screen flex flex-col bg-transparent">
      {/* 1. Hero: Whitespark-Inspired Floating Proof Collage in TDP Theme */}
      <section
        data-nav-theme="dark"
        className="relative w-full bg-transparent text-white pt-20 sm:pt-24 lg:pt-24 pb-12 sm:pb-16 overflow-hidden"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy Column (Native TDP Typography & CTAs) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-start"
            >
              {data.hero.tag && (
                <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4">
                  {data.hero.tag}
                </span>
              )}

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-white tracking-[-0.03em] leading-[1.08] font-primary mb-5 text-balance">
                Be the <span className="text-[#fdbb11]">first name</span> they find nearby.
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-primary max-w-xl mb-8">
                {data.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm font-bold text-[#07080d] hover:bg-[#facc15] transition-colors"
                >
                  {data.hero.primaryCtaLabel || "Get a free local ranking check"}
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href={data.hero.secondaryCtaHref || "#pricing"}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white hover:border-white/40 transition-colors"
                >
                  {data.hero.secondaryCtaLabel || "See plans & pricing"}
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Reference-Inspired Floating Proof Collage */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative flex items-center justify-center pt-2 pb-10 sm:pt-4 sm:pb-12"
            >
              <div className="relative w-full max-w-[620px] mx-auto">
                {/* Subtle geometric sunburst wedges behind centerpiece (matching reference silhouette) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 300"
                  className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[380px] sm:w-[470px] h-auto text-white/[0.05]"
                  fill="currentColor"
                >
                  <polygon points="200,190 95,35 135,22" />
                  <polygon points="200,190 175,15 215,15" />
                  <polygon points="200,190 255,22 295,38" />
                  <polygon points="200,190 325,70 350,102" />
                  <polygon points="200,190 365,140 372,175" />
                </svg>

                {/* Dashed connector frame */}
                <div className="pointer-events-none hidden sm:block absolute inset-4 rounded-2xl border border-dashed border-white/15" />

                {/* Top-right Map Pin accent */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.12, rotate: -8 }}
                  className="hidden sm:flex absolute -top-4 right-10 h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0c0e17] text-[#fdbb11] shadow-lg"
                >
                  <MapPin className="w-4 h-4" />
                </motion.div>

                {/* Centerpiece Client / Venue Media (Primary Visual Focus) */}
                <div className="relative z-10 mx-auto w-full sm:w-[86%]">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0c0e17] aspect-[16/10] shadow-2xl">
                    {heroMedia?.type === "video" && heroMedia.src ? (
                      <video
                        src={heroMedia.src}
                        poster={heroMedia.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={heroMedia?.poster || "/images/services/social-media.jpg"}
                        alt={heroMedia?.alt || "Local business discovery showcase"}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="mt-2.5 sm:pl-[185px]">
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      RMH Foods Group <span className="font-normal text-neutral-400">• 5+ Pune Outlets</span>
                    </p>
                  </div>
                </div>

                {/* Floating Card 1 (Top Right): Compact Revenue Growth + Mini Area Chart */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  className="relative sm:absolute z-20 mt-4 sm:mt-0 sm:-top-5 sm:-right-1 w-full sm:w-[168px] rounded-xl bg-white text-[#07080d] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.45)] cursor-default"
                >
                  <p className="text-[10px] font-bold text-neutral-700 mb-0.5">
                    Local Revenue
                  </p>
                  <div className="flex items-center justify-between gap-1.5 mb-1.5">
                    <span className="inline-flex items-center gap-0.5 text-base font-extrabold text-[#07080d]">
                      <ArrowUp className="w-3.5 h-3.5 text-[#fdbb11]" />
                      3X
                    </span>
                    <span className="rounded border border-neutral-200 px-1.5 py-0.5 text-[8px] font-mono text-neutral-600">
                      Since TDP
                    </span>
                  </div>
                  <svg viewBox="0 0 180 54" className="w-full h-8 overflow-visible" fill="none">
                    <defs>
                      <linearGradient id="tdpChartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fdbb11" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#fdbb11" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 44 L34 32 L64 38 L98 22 L134 26 L176 8 L176 52 L4 52 Z"
                      fill="url(#tdpChartFill)"
                    />
                    <path
                      d="M4 44 L34 32 L64 38 L98 22 L134 26 L176 8"
                      stroke="#fdbb11"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="flex items-center justify-between text-[8px] font-mono text-neutral-400 mt-0.5">
                    <span>Month 1</span>
                    <span>Month 6</span>
                  </div>
                </motion.div>

                {/* Floating Card 2 (Middle Left): Compact Local Search Autocomplete */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="relative sm:absolute z-20 mt-3 sm:mt-0 sm:top-[30%] sm:-left-3 w-full sm:w-[180px] rounded-xl bg-white text-[#07080d] shadow-[0_16px_40px_rgba(0,0,0,0.45)] overflow-hidden cursor-default"
                >
                  <div className="flex items-center gap-1.5 border-b border-neutral-100 bg-neutral-50 px-2.5 py-2 text-[10px]">
                    <Search className="w-3 h-3 text-neutral-400 shrink-0" />
                    <span className="font-bold text-[#07080d]">best cafe</span>
                    <span className="text-neutral-500">near me</span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
                      className="h-3 w-[1.5px] bg-[#fdbb11]"
                    />
                  </div>
                  <div className="divide-y divide-neutral-100 text-[10px] text-neutral-600">
                    <div className="px-2.5 py-1.5">
                      <span className="font-semibold text-[#07080d]">best cafe</span> in Pune
                    </div>
                    <div className="px-2.5 py-1.5">
                      <span className="font-semibold text-[#07080d]">best restaurant</span> open now
                    </div>
                  </div>
                </motion.div>

                {/* Floating Card 3 (Bottom Left): Compact Google Reviews Lift */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.65 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  className="relative sm:absolute z-30 mt-3 sm:mt-0 sm:-bottom-6 sm:left-4 w-full sm:w-[168px] rounded-xl bg-white text-[#07080d] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)] cursor-default"
                >
                  <div className="flex flex-col items-center text-center">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-extrabold text-[#07080d] mb-0.5">
                      G
                    </span>
                    <p className="text-[10px] font-bold text-neutral-800">Google Reviews</p>
                    <div className="flex items-center gap-0.5 my-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-[#fdbb11] text-[#fdbb11]" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="inline-flex items-center gap-0.5 text-base font-extrabold text-[#07080d]">
                        <ArrowUp className="w-3.5 h-3.5 text-[#fdbb11]" />
                        +85%
                      </span>
                      <span className="rounded border border-neutral-200 px-1.5 py-0.5 text-[8px] font-mono text-neutral-600">
                        5-Star Lift
                      </span>
                    </div>
                    <p className="text-[9px] text-neutral-500 mt-0.5">
                      Real customer reviews
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Proof Bar: Native TDP ServiceProofBar */}
      <ServiceProofBar proofBar={data.proofBar} />

      {/* 3. Named Case Studies / Featured Local Work */}
      <ServiceFeaturedWork featuredWork={data.featuredWork} />

      {/* 4. Brand Marquee */}
      <BrandsWeMoved compact />

      {/* 5. Free Local Checker Entry Points (Whitespark Layout Pattern) */}
      <section
        id="free-checkers"
        data-nav-theme="dark"
        className="w-full bg-transparent text-white py-14 sm:py-20 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
                FREE FIRST STEP
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
                See where you rank before you commit
              </h2>
            </div>
            <p className="text-sm text-neutral-400 max-w-md font-primary">
              We run a live local check for your neighbourhood and reply within one working day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {FREE_CHECKERS.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono text-[#fdbb11] tracking-wider">
                        {tool.step}
                      </span>
                      <Icon className="w-4 h-4 text-neutral-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white font-primary mb-2">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed font-primary mb-6">
                      {tool.description}
                    </p>
                  </div>

                  <Link
                    href="#service-booking-form"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#fdbb11] hover:text-white transition-colors"
                  >
                    {tool.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. What You Get: Native TDP 4-Card Deliverables */}
      <ServiceWhatYouGet whatYouGet={data.whatYouGet} />

      {/* 7. Transparent Monthly Pricing (Whitespark + W3era Structure, Native TDP Styling) */}
      <section
        id="pricing"
        data-nav-theme="dark"
        className="w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
                TRANSPARENT PLANS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-3">
                Clear monthly plans. No lock-in.
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 font-primary leading-relaxed">
                Month-to-month GMB and local SEO management with zero setup traps—stay because
                calls and walk-ins grow.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {LOCAL_PACKAGES.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300",
                  tier.highlighted
                    ? "border border-[#fdbb11]/45 bg-white/[0.035]"
                    : "border border-white/10 bg-white/[0.02] hover:border-white/20"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-primary tracking-tight">
                      {tier.name}
                    </h3>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider shrink-0",
                        tier.highlighted
                          ? "bg-[#fdbb11] text-[#07080d]"
                          : "border border-white/15 bg-white/[0.03] text-neutral-300"
                      )}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl sm:text-4xl font-bold text-white font-primary">
                      {tier.price}
                    </span>
                    <span className="text-sm text-neutral-400 font-mono">{tier.billing}</span>
                  </div>
                  <p className="text-xs font-mono text-[#fdbb11] mb-3">{tier.note}</p>
                  <p className="text-sm text-neutral-400 font-primary leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-neutral-200 font-primary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#service-booking-form"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
                    tier.highlighted
                      ? "bg-[#fdbb11] text-[#07080d] hover:bg-[#facc15]"
                      : "border border-white/20 bg-white/[0.04] text-white hover:border-white/40"
                  )}
                >
                  Book a call
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. How We Work (4-Step Framework) */}
      <ServiceFramework
        framework={data.framework}
        ctaText={data.framework.ctaText || "Book a call"}
        ctaHref={data.framework.ctaHref || "#service-booking-form"}
      />

      {/* 9. Signature System & Guardrails */}
      <ServiceSignature signature={data.signature} />

      {/* 10. Client Proof & Local Testimonials */}
      <ServiceClientProof clientProof={data.clientProof} />

      <section
        id="testimonials"
        data-nav-theme="dark"
        className="w-full bg-transparent text-white pb-14 sm:pb-20"
      >
        <Container size="lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {LOCAL_TESTIMONIALS.map((item, idx) => (
              <div
                key={item.client}
                className={cn(
                  "rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between",
                  idx === 0 && "lg:col-span-2"
                )}
              >
                <p className="text-sm text-neutral-300 leading-relaxed font-primary mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-white/[0.08]">
                  <p className="text-sm font-bold text-white font-primary">{item.client}</p>
                  <p className="text-xs text-neutral-400 font-primary">{item.sector}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 11. Dedicated Local SEO Team Grid (Whitespark 14-Specialist Layout) */}
      <section
        id="team"
        data-nav-theme="dark"
        className="w-full bg-transparent text-white py-14 sm:py-20 border-t border-white/[0.08]"
      >
        <Container size="lg">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3">
              DEDICATED SPECIALISTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
              14 specialist functions behind your local rankings
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {LOCAL_SPECIALISTS.map((role, idx) => (
              <div
                key={role}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between"
              >
                <span className="text-[11px] font-mono text-[#fdbb11] mb-2">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white font-primary leading-snug">
                  {role}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 12. FAQ */}
      {data.faq && <ServiceFaq faq={data.faq} />}

      {/* 12. Final Close & Booking Form */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
