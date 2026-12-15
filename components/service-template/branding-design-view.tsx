"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  Compass,
  Crown,
  Gem,
  Layers,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { BrandsWeMoved } from "@/components/sections/brands-we-moved";
import { ServiceFeaturedWork } from "./service-featured-work";
import { ServiceFaq } from "./service-faq";
import { RiskReversalStrip } from "./risk-reversal-strip";
import { ServiceCloseAndForm } from "./service-close-form";
import { ServiceData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface BrandingDesignViewProps {
  data: ServiceData;
}

const HERO_STATS = [
  { value: "10+ yrs", label: "Designing cohesive brands" },
  { value: "120+", label: "Identities launched & refreshed" },
  { value: "5/5", label: "Average client rating" },
  { value: "250+", label: "Brand systems & rollouts" },
];

const FEATURED_CLIENT_PROOF = [
  {
    client: "Ela Couture",
    sector: "Luxury Fashion",
    stat: "3.1M editorial reach across campaign touchpoints",
    scope: "Visual direction & editorial identity",
  },
  {
    client: "Paradise Group",
    sector: "Real Estate",
    stat: "₹120Cr+ inventory presented with high-trust brand architecture",
    scope: "Township identity & buyer collateral",
  },
  {
    client: "Chulbul QSR",
    sector: "Hospitality & QSR",
    stat: "5+ outlets unified under one turnkey physical + digital system",
    scope: "Storefront signage, packaging & brand book",
  },
  {
    client: "Royal Tasta",
    sector: "D2C & Culinary",
    stat: "Flagship visual identity & conversion-ready digital experience",
    scope: "Brand system, packaging & web flagship",
  },
  {
    client: "Bad House",
    sector: "Hospitality & Nightlife",
    stat: "Cohesive experiential identity across venue, social & web",
    scope: "Creative platform & visual universe",
  },
];

type CapabilityCategory = "All" | "Strategy" | "Visual System" | "Collateral & Portals";

const CAPABILITIES: {
  title: string;
  timeline: string;
  spanStart: number;
  spanWidth: number;
  category: Exclude<CapabilityCategory, "All">;
  description: string;
  deliverables: string[];
}[] = [
    {
      title: "Brand Strategy & Positioning",
      timeline: "2 to 4 weeks",
      spanStart: 0,
      spanWidth: 38,
      category: "Strategy",
      description:
        "We review your market, competitors, and buyer perception to define clear positioning that supports stronger pricing.",
      deliverables: ["Category & competitor audit", "Positioning statement", "Audience persona map"],
    },
    {
      title: "Naming & Verbal Identity",
      timeline: "2 to 5 weeks",
      spanStart: 8,
      spanWidth: 42,
      category: "Strategy",
      description:
        "Memorable brand naming, taglines, and a practical tone-of-voice guide so headlines, decks, and posts read clearly.",
      deliverables: ["Name & domain exploration", "Tagline & messaging pillars", "Voice & tone rules"],
    },
    {
      title: "Brand Idea & Creative Platform",
      timeline: "1 to 3 weeks",
      spanStart: 12,
      spanWidth: 28,
      category: "Strategy",
      description:
        "The visual direction and creative concept that anchors campaigns, packaging, and spaces before final production.",
      deliverables: ["Word mapping", "Visual moodboards", "Creative territory lock"],
    },
    {
      title: "Logo Design & Mark Architecture",
      timeline: "2 to 6 weeks",
      spanStart: 22,
      spanWidth: 48,
      category: "Visual System",
      description:
        "Distinct primary logos, secondary lockups, and clear-space grids tested to stay readable from favicons to signage.",
      deliverables: ["3 curated directions", "Primary & icon lockups", "Print + digital vector suite"],
    },
    {
      title: "Visual Language & Design System",
      timeline: "3 to 8 weeks",
      spanStart: 32,
      spanWidth: 58,
      category: "Visual System",
      description:
        "Color choices, typography hierarchy, grid rules, and graphic motifs unified into one practical system across web, social, and print.",
      deliverables: ["RGB / HEX / CMYK palette", "Typography scale & pairings", "Layout & grid templates"],
    },
    {
      title: "Illustrations, Iconography & Motion",
      timeline: "2 to 4 weeks",
      spanStart: 44,
      spanWidth: 34,
      category: "Visual System",
      description:
        "Custom icon sets, brand illustrations, and animated logo stings that give your digital product and reels a recognizable look.",
      deliverables: ["Custom icon set", "Editorial graphics", "Animated logo & motion rules"],
    },
    {
      title: "Packaging, Print & Social Collateral",
      timeline: "2 to 5 weeks",
      spanStart: 54,
      spanWidth: 40,
      category: "Collateral & Portals",
      description:
        "The daily assets your customers hold and see, from packaging dielines and menus to pitch decks, business cards, and social kit templates.",
      deliverables: ["Packaging & store graphics", "Pitch deck & stationery", "Editable social templates"],
    },
    {
      title: "Brand Playbook & Ongoing Support",
      timeline: "1 to 2 weeks / Ongoing",
      spanStart: 72,
      spanWidth: 28,
      category: "Collateral & Portals",
      description:
        "A clear, practical brand book with do's, don'ts, and real-world mockups so internal teams and vendors stay consistent.",
      deliverables: ["Interactive / PDF brand book", "Usage do's & don'ts", "Optional design retainer"],
    },
  ];

const CRAFT_PROCESS = [
  {
    step: "01",
    lollypopTitle: "Discover",
    ramotionTitle: "Identify the core",
    subtitle: "Audit your market, story & perception before sketching a line.",
    description:
      "We study your existing brand touchpoints, interview key stakeholders, and review what your audience notices in the first 3 seconds so every visual choice starts from a clear brief.",
    artifacts: ["Brand perception audit", "Logo & tone questionnaire", "Word mapping & moodboards"],
  },
  {
    step: "02",
    lollypopTitle: "The Rough-Cuts",
    ramotionTitle: "Align objectives & vision",
    subtitle: "Explore distinct creative territories before committing.",
    description:
      "Discovery insights become 3 distinct visual directions. We share raw sketches, typography pairings, and conceptual options early so you lock the right direction with zero surprises.",
    artifacts: ["Creative brief lock", "3 distinct concept territories", "Early mark & palette trials"],
  },
  {
    step: "03",
    lollypopTitle: "The Final Finished Gems",
    ramotionTitle: "Unravel distinctiveness",
    subtitle: "Refine the chosen direction into a clean visual identity.",
    description:
      "We refine your chosen territory until every curve, kerning pair, and color contrast holds up, then test the identity across real-world mockups, mobile screens, signage, and packaging.",
    artifacts: ["Finalized logo suite", "Refined color & type system", "Real-world application mockups"],
  },
  {
    step: "04",
    lollypopTitle: "Brand Playbook & Rollout",
    ramotionTitle: "Craft a cohesive identity",
    subtitle: "Everything documented so anyone on your team can apply it.",
    description:
      "Marks, colors, typography, iconography, do's & don'ts, and daily collateral are packaged into your Brand Playbook and production-ready files for printers, developers, and marketing teams.",
    artifacts: ["Complete Brand Playbook", "Print & digital master files", "Social & pitch deck kits"],
  },
];

const INDUSTRIES = [
  {
    icon: Crown,
    name: "Luxury Fashion & Couture",
    detail: "Editorial visual universes, lookbooks, and garment-to-digital storytelling.",
  },
  {
    icon: Sparkles,
    name: "Hospitality & QSR",
    detail: "Turnkey outlet signage, packaging systems, menus, and high-recall marks.",
  },
  {
    icon: Building2,
    name: "Real Estate & Developments",
    detail: "High-trust project identities, experience centers, and investor collateral.",
  },
  {
    icon: Palette,
    name: "D2C & Consumer Brands",
    detail: "Shelf-stopping packaging, unboxing moments, and scroll-native brand kits.",
  },
  {
    icon: Layers,
    name: "B2B & SaaS",
    detail: "Clear positioning, design systems, and product-led visual credibility.",
  },
  {
    icon: Users,
    name: "Founders & Personal Brands",
    detail: "Authority-first visual systems that turn founder expertise into category trust.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Within weeks of rolling out our unified outlet signage, packaging, and digital identity, every touchpoint finally felt like one established brand across all five locations.",
    author: "Founder & Managing Partner",
    company: "Chulbul QSR",
    result: "5+ outlets unified",
  },
  {
    quote:
      "The Digital Pillar didn't just hand us a logo. They gave us a clear visual language and brand playbook our whole team can follow without second-guessing.",
    author: "Brand & Creative Lead",
    company: "Ela Couture",
    result: "1.8M collection reach",
  },
  {
    quote:
      "Our township and buyer touchpoints needed to signal trust from the first glance. Their brand presentation lifted how prospects viewed our entire inventory.",
    author: "Marketing Director",
    company: "Paradise Group",
    result: "₹120Cr+ inventory",
  },
  {
    quote:
      "From brand strategy to our flagship website and packaging, everything works as one cohesive system. Clients notice the difference before we even pitch.",
    author: "Co-Founder",
    company: "Royal Tasta",
    result: "Full brand + web rollout",
  },
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Boost Recognition",
    description:
      "A distinctive visual system makes your business instantly memorable across feeds, packaging, and storefronts.",
  },
  {
    icon: ShieldCheck,
    title: "Build Instant Trust",
    description:
      "Buyers judge credibility in seconds. Cohesive typography, color, and craft signal authority before a word is read.",
  },
  {
    icon: Gem,
    title: "Command Higher Margins",
    description:
      "Strong brand equity reduces price sensitivity and makes premium pricing feel natural to your ideal customers.",
  },
  {
    icon: Award,
    title: "Attract Better Talent & Partners",
    description:
      "An unmistakable brand personality draws higher-caliber team members, creators, and enterprise partners.",
  },
  {
    icon: Users,
    title: "Increase Customer Loyalty",
    description:
      "Consistent experiences across every touchpoint turn first-time buyers into repeat advocates.",
  },
  {
    icon: BookOpen,
    title: "Scale Without Drift",
    description:
      "With a clear Brand Playbook and reusable templates, new campaigns and outlets launch faster without losing consistency.",
  },
];

export function BrandingDesignView({ data }: BrandingDesignViewProps) {
  const [activeCategory, setActiveCategory] = useState<CapabilityCategory>("All");
  const [activeStep, setActiveStep] = useState(0);

  const filteredCapabilities =
    activeCategory === "All"
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.category === activeCategory);

  const currentProcess = CRAFT_PROCESS[activeStep];
  const heroMedia = data.hero.media ?? [];

  return (
    <main className="min-h-screen flex flex-col bg-[#07080d] text-white">
      {/* 1. HERO: Editorial Split + Single "Let's talk" CTA + Stat Proof Strip (Ramotion + Lollypop) */}
      <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#fdbb11]/[0.06] blur-[140px]"
        />

        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/30 bg-[#fdbb11]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                <PenTool className="h-3.5 w-3.5" />
                BRANDING &amp; IDENTITY STUDIO
              </span>

              <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white">
                Brand identity agency crafting{" "}
                <span className="text-[#fdbb11]">cohesive, memorable</span>{" "}
                brands.
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg text-white/70 leading-relaxed">
                Visual identities designed to express your positioning clearly,
                combining brand strategy, distinctive marks, color rules, and
                practical guidelines for everyday marketing.
              </p>

              {/* Single Primary CTA + Section Anchor Pills */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#service-booking-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm font-bold text-[#07080d] transition-all hover:bg-[#ffc93c] hover:scale-[1.02] shadow-[0_0_30px_rgba(253,187,17,0.25)]"
                >
                  Let&apos;s talk
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60">
                  <a
                    href="#featured-clients"
                    className="rounded-full border border-white/10 px-3.5 py-2 hover:border-[#fdbb11]/40 hover:text-white transition-colors"
                  >
                    Featured clients
                  </a>
                  <a
                    href="#capabilities"
                    className="rounded-full border border-white/10 px-3.5 py-2 hover:border-[#fdbb11]/40 hover:text-white transition-colors"
                  >
                    Capabilities
                  </a>
                  <a
                    href="#craft-process"
                    className="rounded-full border border-white/10 px-3.5 py-2 hover:border-[#fdbb11]/40 hover:text-white transition-colors"
                  >
                    Process
                  </a>
                  <a
                    href="#featured-work"
                    className="rounded-full border border-white/10 px-3.5 py-2 hover:border-[#fdbb11]/40 hover:text-white transition-colors"
                  >
                    Case studies
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Identity Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-white/10 bg-[#0c0e17] p-3 shadow-2xl">
                <div className="grid grid-cols-2 gap-3">
                  {heroMedia.slice(0, 2).map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className={cn(
                        "relative overflow-hidden rounded-2xl bg-[#11131f] border border-white/[0.06]",
                        idx === 0 ? "aspect-[4/5]" : "aspect-[4/5] mt-6"
                      )}
                    >
                      {item.type === "video" && item.src ? (
                        <video
                          src={item.src}
                          poster={item.poster}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={item.poster || item.src || "/stichora-stone.jpg"}
                          alt={item.alt}
                          className="h-full w-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080d]/80 via-transparent to-transparent" />
                    </div>
                  ))}
                </div>

                {/* Floating Craft Badge */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="group mt-3 flex items-center justify-between rounded-2xl border border-white/[0.08] hover:border-[#fdbb11]/35 bg-[#07080d]/90 px-4 py-3 transition-colors duration-300"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#fdbb11] font-semibold">
                      Full Identity Systems
                    </p>
                    <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                      Strategy + Marks + Collateral + Brand Playbook
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fdbb11]/15 text-[#fdbb11] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                    <Gem className="h-4 w-4" />
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Hero Stat Strip */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/[0.08] pt-8">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-heading text-2xl sm:text-3xl font-bold text-[#fdbb11]">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm text-white/60">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. FEATURED CLIENTS LOGO WALL + EMBEDDED STATS (Ramotion Row 2) */}
      <section id="featured-clients" className="py-16 lg:py-20 border-b border-white/[0.06]">
        <BrandsWeMoved compact />

        <Container className="mt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                FEATURED CLIENTS
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold tracking-tight">
                Proof across luxury, hospitality, real estate &amp; D2C
              </h2>
            </div>
            <p className="max-w-md text-sm text-white/60">
              Every visual system we build is tied to measurable market perception,
              rollout scale, and commercial growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_CLIENT_PROOF.map((item) => (
              <div
                key={item.client}
                className="group rounded-2xl border border-white/[0.08] bg-[#0c0e17] p-6 transition-all hover:border-[#fdbb11]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ClientLogo name={item.client} size="sm" showFallbackMonogram />
                    <h3 className="font-heading text-xl font-bold text-white">
                      {item.client}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/65">
                    {item.sector}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold text-[#fdbb11]">
                  {item.stat}
                </p>
                <p className="mt-2 text-xs text-white/55">{item.scope}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2B. THREE-COLUMN STARTING INVESTMENT STRIP + RISK-REVERSAL */}
      <section className="py-10 sm:py-12 border-b border-white/[0.06]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-5">
            <Link
              href="/contact?service=branding-design&tier=Launch+Identity+Kit"
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:border-[#fdbb11]/50 transition-colors"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                2 to 3 weeks
              </span>
              <h3 className="text-lg font-bold text-white font-primary mt-1">
                Launch Identity Kit
              </h3>
              <p className="text-xl font-bold text-[#fdbb11] font-primary mt-1">
                From ₹35,000
              </p>
            </Link>
            <Link
              href="/contact?service=branding-design&tier=Complete+Brand+System"
              className="rounded-2xl border border-[#fdbb11]/45 bg-[#fdbb11]/[0.06] p-5 hover:border-[#fdbb11] transition-colors"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#fdbb11]">
                Most Popular · 4 to 6 weeks
              </span>
              <h3 className="text-lg font-bold text-white font-primary mt-1">
                Complete Brand System &amp; Playbook
              </h3>
              <p className="text-xl font-bold text-[#fdbb11] font-primary mt-1">
                From ₹75,000
              </p>
            </Link>
            <Link
              href="/contact?service=branding-design&tier=Packaging+%26+Full+Rebrand"
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:border-[#fdbb11]/50 transition-colors"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                Enterprise / Multi-SKU
              </span>
              <h3 className="text-lg font-bold text-white font-primary mt-1">
                Packaging &amp; Full Rebrand
              </h3>
              <p className="text-xl font-bold text-white font-primary mt-1">
                Custom Scope
              </p>
            </Link>
          </div>

          <RiskReversalStrip
            compact
            items={[
              "3 curated creative directions",
              "100% vector and source ownership",
              "Brand playbook included",
            ]}
          />
        </Container>
      </section>

      {/* 3. CAPABILITIES WITH REALISTIC TIMELINES (Ramotion Row 3 + Lollypop Deliverables) */}
      <section id="capabilities" className="py-16 lg:py-24 border-b border-white/[0.06]">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
                CAPABILITIES &amp; TIMELINES
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Everything required to build a category-leading brand
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(["All", "Strategy", "Visual System", "Collateral & Portals"] as const).map(
                (category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                      activeCategory === category
                        ? "bg-[#fdbb11] text-[#07080d]"
                        : "border border-white/10 bg-[#0c0e17] text-white/70 hover:border-white/25 hover:text-white"
                    )}
                  >
                    {category}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Visual Studio Sprint Roadmap & Capability Matrix */}
          <div className="rounded-3xl border border-white/[0.08] bg-[#0c0e17]/80 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            {/* Desktop 8-Week Sprint Ruler */}
            <div className="hidden lg:grid lg:grid-cols-12 items-center border-b border-white/[0.08] bg-white/[0.02] px-7 py-3.5 text-[11px] font-mono uppercase tracking-[0.16em] text-white/45">
              <div className="col-span-5">Capability Track</div>
              <div className="col-span-4 grid grid-cols-4 text-center">
                <span>W1 to W2</span>
                <span>W3 to W4</span>
                <span>W5 to W6</span>
                <span>W7 to W8</span>
              </div>
              <div className="col-span-3 text-right">Key Deliverables</div>
            </div>

            {/* Interactive Capability Tracks */}
            <div className="divide-y divide-white/[0.07]">
              <AnimatePresence mode="popLayout">
                {filteredCapabilities.map((cap, idx) => (
                  <motion.div
                    layout
                    key={cap.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center px-5 sm:px-7 py-6 transition-colors duration-300 hover:bg-white/[0.025]"
                  >
                    {/* Left: Index + Category + Title + Description */}
                    <div className="lg:col-span-5 flex items-start gap-4">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#07080d] font-mono text-xs font-bold text-[#fdbb11] transition-colors group-hover:border-[#fdbb11]/50 group-hover:bg-[#fdbb11]/10">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fdbb11]/80">
                          {cap.category}
                        </span>
                        <h3 className="mt-1 font-heading text-lg sm:text-xl font-bold text-white group-hover:text-[#fdbb11] transition-colors">
                          {cap.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-white/60 leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    </div>

                    {/* Middle: Visual Gantt Timeline Track */}
                    <div className="lg:col-span-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 lg:hidden">
                          Timeline
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fdbb11]/30 bg-[#fdbb11]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#fdbb11] ml-auto lg:ml-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#fdbb11] group-hover:animate-ping" />
                          {cap.timeline}
                        </span>
                      </div>

                      <div className="relative h-3 w-full rounded-full bg-white/[0.05] border border-white/[0.06] overflow-hidden">
                        {/* Subtle quarter gridlines */}
                        <div className="pointer-events-none absolute inset-0 grid grid-cols-4 divide-x divide-white/[0.06]">
                          <div />
                          <div />
                          <div />
                          <div />
                        </div>
                        {/* Proportional Duration Bar */}
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            left: `${cap.spanStart}%`,
                            width: `${cap.spanWidth}%`,
                            transformOrigin: "left",
                          }}
                          className="absolute inset-y-0.5 rounded-full bg-gradient-to-r from-[#e5a70b] via-[#fdbb11] to-[#ffe07d] shadow-[0_0_12px_rgba(253,187,17,0.45)] group-hover:brightness-110 transition-all"
                        />
                      </div>
                    </div>

                    {/* Right: Deliverables */}
                    <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
                      {cap.deliverables.map((del) => (
                        <span
                          key={del}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/75 group-hover:border-[#fdbb11]/25 transition-colors"
                        >
                          <Check className="h-3 w-3 shrink-0 text-[#fdbb11]" />
                          {del}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="#service-booking-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-7 py-3.5 text-sm font-bold text-[#07080d] transition-all hover:bg-[#ffc93c]"
            >
              Let&apos;s talk about your scope
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 4. 4-STAGE CRAFT PROCESS (Lollypop Process + Ramotion Strategy) */}
      <section id="craft-process" className="py-16 lg:py-24 bg-[#0c0e17]/50 border-b border-white/[0.06]">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
              OUR CRAFT PROCESS
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              From raw discovery to a finished Brand Playbook
            </h2>
            <p className="mt-3 text-base text-white/65">
              Zero black-box reveals. You approve the strategic core and creative
              direction before any final mark or collateral is locked.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step Selector List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {CRAFT_PROCESS.map((stage, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={cn(
                      "text-left rounded-2xl border p-5 transition-all cursor-pointer",
                      isActive
                        ? "border-[#fdbb11] bg-[#0c0e17] shadow-[0_0_25px_rgba(253,187,17,0.12)]"
                        : "border-white/[0.08] bg-[#07080d]/70 hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "text-xs font-bold uppercase tracking-[0.18em]",
                          isActive ? "text-[#fdbb11]" : "text-white/45"
                        )}
                      >
                        Step {stage.step}
                      </span>
                      <span className="text-[11px] text-white/45">
                        {stage.ramotionTitle}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-lg sm:text-xl font-bold text-white">
                      {stage.lollypopTitle}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#07080d] p-7 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/30 bg-[#fdbb11]/10 px-3 py-1 text-xs font-semibold text-[#fdbb11]">
                <Compass className="h-3.5 w-3.5" />
                Step {currentProcess.step}: {currentProcess.ramotionTitle}
              </div>

              <h3 className="mt-5 font-heading text-2xl sm:text-3xl font-bold text-white">
                {currentProcess.lollypopTitle}
              </h3>
              <p className="mt-2 text-base font-medium text-[#fdbb11]/90">
                {currentProcess.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                {currentProcess.description}
              </p>

              <div className="mt-8 pt-6 border-t border-white/[0.08]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-3">
                  Tangible Outputs in This Stage
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentProcess.artifacts.map((artifact) => (
                    <div
                      key={artifact}
                      className="rounded-xl border border-white/[0.08] bg-[#0c0e17] px-3.5 py-3 text-xs sm:text-sm font-medium text-white/85 flex items-center gap-2"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#fdbb11]" />
                      <span>{artifact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. INDUSTRIES WE ELEVATE (Ramotion Row 5) */}
      <section id="industries" className="py-16 lg:py-20 border-b border-white/[0.06]">
        <Container>
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fdbb11]">
              INDUSTRIES
            </p>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold tracking-tight">
              Visual systems across high-trust categories
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="rounded-2xl border border-white/[0.08] bg-[#0c0e17] p-6 hover:border-[#fdbb11]/35 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fdbb11]/10 text-[#fdbb11]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed">
                    {ind.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. CASE STUDIES / GEMS FROM OUR PAST */}
      <ServiceFeaturedWork featuredWork={data.featuredWork} />

      {/* 9. FAQ (Timelines & Deliverables — No Price Table) */}
      <ServiceFaq faq={data.faq} />

      {/* 10. FINAL CLOSE & BOOKING FORM */}
      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
