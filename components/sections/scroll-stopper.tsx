"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { SCROLL_STOPPER_CONTENT } from "@/constants/scroll-stopper";
import videos from "@/config/media/videos";
import { useRingDimensions } from "@/hooks/useRingDimensions";
import { useRingAnimation } from "@/hooks/useRingAnimation";
import { StopperCardItem, CardSpec } from "./scroll-stopper-card";
import {
  scrollStopperHeaderVariants,
  scrollStopperTitleVariants,
  scrollStopperStageVariants,
  scrollStopperBottomRowVariants,
  scrollStopperDescVariants,
  scrollStopperCtaTitleVariants,
} from "@/animation/scroll-stopper";

/**
 * Toggle between the 3-Card Fanned Showcase (current reference UI)
 * and the 3D Rotating Wheel.
 * Set to true to switch back to the 3D rotating wheel at any time.
 */
const SHOW_ROTATING_WHEEL = false;

const CARDS: CardSpec[] = [
  {
    id: "c1",
    image:
      videos.saareeReel0220May?.thumbnailUrl ||
      "/images/services/fashion.jpg",
    alt: "Fashion & Luxury Couture Reel",
    type: "reel",
    caption: "FASHION",
  },
  {
    id: "c2",
    image: "/images/scroll-stopper/burger-eating.jpg",
    alt: "Food and Lifestyle Meal",
    type: "photo",
  },
  {
    id: "c3",
    image:
      videos.elements?.thumbnailUrl ||
      "/images/services/food-beverage.jpg",
    alt: "Food & Beverage Gastronomy Reel",
    type: "reel",
    caption: "F&B",
  },
  {
    id: "c4",
    image:
      videos.paradisePunawale?.thumbnailUrl ||
      "/images/services/real-estate.jpg",
    alt: "Real Estate Architecture Tour",
    type: "reel",
    caption: "REAL ESTATE",
  },
  {
    id: "c5",
    image: "/images/services/social-media.jpg",
    alt: "Team in Studio",
    type: "photo",
  },
  {
    id: "c6",
    image: "/stichora-dark.jpg",
    alt: "Dark Sparks Flares",
    type: "photo",
  },
  {
    id: "c7",
    image: "/images/services/paid-ads.jpg",
    alt: "Yellow Highlight Document",
    type: "wireframe",
  },
  {
    id: "c8",
    image: "/stichora-stone.jpg",
    alt: "McDonald's Red M Card",
    type: "brand",
    badge: "M",
  },
  {
    id: "c9",
    image: "/why-choose-us.jpg",
    alt: "Perforated Mesh Texture",
    type: "pattern",
  },
  {
    id: "c10",
    image: "/images/services/content-strategy.jpg",
    alt: "Minimalist Document",
    type: "pattern",
  },
  {
    id: "c11",
    image: "/stichora.jpg",
    alt: "Red Dress Portrait",
    type: "photo",
  },
  {
    id: "c12",
    image: "/images/services/branding.jpg",
    alt: "Editorial Tailoring",
    type: "photo",
  },
];

/**
 * 3-Card Fanned Showcase Component
 * Showcases multi-category creative excellence across three distinct high-impact verticals:
 * - Left Card: Fashion & Couture (Heritage Silk Saaree)
 * - Center Card: Food & Beverage (Elements Gastronomy & Mixology)
 * - Right Card: Real Estate (Penthouse Sky Terrace Living)
 */
export function ThreeCardsShowcase() {
  return (
    <motion.div
      variants={scrollStopperStageVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="relative my-8 sm:my-10 lg:my-0 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-20 w-full max-w-4xl mx-auto flex items-center justify-center pointer-events-auto"
    >
      {/* Subtle gold ambient glow in center */}
      <div
        className="absolute w-[300px] sm:w-[450px] h-[250px] sm:h-[350px] bg-[#fdbb11]/8 blur-[100px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-center">
        {/* Left Card - Fashion & Couture (Black & Gold Editorial Funnel Poster) */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: -6, y: -4, zIndex: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative -rotate-[13deg] translate-y-4 sm:translate-y-6 md:translate-y-7 lg:translate-y-8 -mr-6 sm:-mr-10 md:-mr-14 lg:-mr-16 z-10 w-[138px] sm:w-[200px] md:w-[240px] lg:w-[264px] aspect-[9/13] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#090b12] border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.75)] cursor-pointer select-none group"
        >
          <Link href="/services/fashion" className="flex flex-col justify-between w-full h-full p-3 sm:p-4 lg:p-5 relative" aria-label="Explore Fashion Films">
            {/* Subtle background watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 top-10 text-5xl sm:text-7xl font-black tracking-tighter text-white/[0.04] leading-none select-none"
            >
              1.8M
            </span>

            <div className="flex items-center justify-between gap-1.5 relative z-10">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-wider bg-[#fdbb11] text-black">
                Fashion
              </span>
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded border border-white/20 flex items-center justify-center text-[8px] text-white/70 font-mono">
                01
              </span>
            </div>

            {/* Bold Editorial Headline + Funnel Graphic */}
            <div className="my-auto relative z-10">
              <p className="text-[11px] sm:text-base lg:text-lg font-black uppercase tracking-tight leading-[0.95] text-white font-primary">
                STORIES THAT
                <span className="block text-[#fdbb11]">SELL COUTURE</span>
              </p>

              {/* Editorial Funnel SVG */}
              <svg viewBox="0 0 160 88" className="w-full h-14 sm:h-20 mt-2 sm:mt-3" aria-hidden="true">
                <defs>
                  <linearGradient id="funnelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#fdbb11" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <path d="M26 10 L134 10 L92 48 L92 72 L68 78 L68 48 Z" fill="url(#funnelGrad)" opacity="0.9" />
                <ellipse cx="80" cy="10" rx="54" ry="7" fill="#fdbb11" />
                <rect x="6" y="22" width="42" height="14" rx="7" fill="#151926" stroke="#fdbb11" strokeWidth="1" />
                <text x="27" y="31.5" textAnchor="middle" fill="#fdbb11" fontSize="6.5" fontWeight="700" fontFamily="monospace">HOOKS</text>
                <rect x="112" y="34" width="42" height="14" rx="7" fill="#151926" stroke="#fdbb11" strokeWidth="1" />
                <text x="133" y="43.5" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="700" fontFamily="monospace">REELS</text>
                <circle cx="80" cy="82" r="3.5" fill="#fdbb11" />
              </svg>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[8px] sm:text-[10px] font-mono relative z-10">
              <span className="font-bold text-white">1.8M+ · 3.4X ROI</span>
              <span className="text-[#fdbb11] group-hover:translate-x-0.5 transition-transform">→</span>
            </div>
          </Link>
        </motion.div>

        {/* Center Card - Food & Beverage (Bold Gold Poster with Black Condensed Typography) */}
        <motion.div
          whileHover={{ scale: 1.05, y: -6, zIndex: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative rotate-0 z-20 w-[138px] sm:w-[200px] md:w-[240px] lg:w-[264px] aspect-[9/13] rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#ffd043] via-[#fdbb11] to-[#e5a200] border border-[#ffe17d]/60 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(253,187,17,0.22)] cursor-pointer select-none group"
        >
          <Link href="/services/food-beverage" className="flex flex-col justify-between w-full h-full p-3 sm:p-4 lg:p-5 relative" aria-label="Explore Food & Beverage Films">
            {/* Oversized watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none -right-2 bottom-10 absolute text-6xl sm:text-8xl font-black tracking-tighter text-black/[0.08] leading-none select-none"
            >
              3.8X
            </span>

            <div className="flex items-center justify-between gap-1.5 relative z-10">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider bg-black text-[#fdbb11]">
                F&amp;B
              </span>
              <span className="inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-mono font-bold text-black/80">
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                +145%
              </span>
            </div>

            {/* Bold Black Poster Headline + Ascending Graphic */}
            <div className="my-auto relative z-10">
              <p className="text-[12px] sm:text-lg lg:text-[1.35rem] font-black uppercase tracking-tight leading-[0.94] text-black font-primary">
                TURN REELS INTO
                <span className="block underline decoration-black/40 decoration-2 underline-offset-2">
                  FULL TABLES
                </span>
              </p>

              {/* Bold Ascending Arrow & Step Bars SVG */}
              <svg viewBox="0 0 160 80" className="w-full h-12 sm:h-18 mt-2.5 sm:mt-3" aria-hidden="true">
                <rect x="8" y="56" width="18" height="20" rx="4" fill="#07080d" opacity="0.22" />
                <rect x="34" y="44" width="18" height="32" rx="4" fill="#07080d" opacity="0.4" />
                <rect x="60" y="32" width="18" height="44" rx="4" fill="#07080d" opacity="0.65" />
                <rect x="86" y="18" width="18" height="58" rx="4" fill="#07080d" />
                <path
                  d="M12 52 Q 62 46, 134 10"
                  fill="none"
                  stroke="#07080d"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <polygon points="142,6 126,8 135,20" fill="#07080d" />
                <rect x="106" y="46" width="48" height="18" rx="9" fill="#07080d" />
                <text x="130" y="58" textAnchor="middle" fill="#fdbb11" fontSize="8" fontWeight="800" fontFamily="monospace">3.8X</text>
              </svg>
            </div>

            <div className="rounded-xl bg-black px-2.5 py-1.5 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-white relative z-10">
              <span className="font-bold text-[#fdbb11]">WALK-IN GROWTH</span>
              <span className="text-white group-hover:translate-x-0.5 transition-transform">→</span>
            </div>
          </Link>
        </motion.div>

        {/* Right Card - Real Estate (Crisp Architectural Light Poster with Growth Curve) */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 6, y: -4, zIndex: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative rotate-[13deg] translate-y-4 sm:translate-y-6 md:translate-y-7 lg:translate-y-8 -ml-6 sm:-ml-10 md:-ml-14 lg:-ml-16 z-10 w-[138px] sm:w-[200px] md:w-[240px] lg:w-[264px] aspect-[9/13] rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-b from-[#f7f8fc] via-[#eef1f8] to-[#e2e8f4] border border-white/60 shadow-[0_18px_40px_rgba(0,0,0,0.65)] cursor-pointer select-none group"
        >
          <Link href="/services/real-estate" className="flex flex-col justify-between w-full h-full p-3 sm:p-4 lg:p-5 relative text-[#07080d]" aria-label="Explore Real Estate Media">
            {/* Subtle blueprint grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="flex items-center justify-between gap-1.5 relative z-10">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-wider bg-[#07080d] text-white">
                Real Estate
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-mono font-bold bg-emerald-500/15 text-emerald-700 border border-emerald-500/30">
                4.5X ROAS
              </span>
            </div>

            {/* Clean Architectural Headline + Tower & Curve Graphic */}
            <div className="my-auto relative z-10">
              <p className="text-[11px] sm:text-base lg:text-lg font-black uppercase tracking-tight leading-[0.95] text-[#07080d] font-primary">
                BUILD YOUR
                <span className="block text-[#c58b00]">BUYER PIPELINE</span>
              </p>

              {/* Architectural Skyline + Trend SVG */}
              <svg viewBox="0 0 160 80" className="w-full h-12 sm:h-18 mt-2 sm:mt-3" aria-hidden="true">
                <rect x="16" y="42" width="22" height="34" rx="3" fill="#cbd5e1" />
                <rect x="44" y="28" width="24" height="48" rx="3" fill="#94a3b8" />
                <rect x="74" y="14" width="28" height="62" rx="3" fill="#0f172a" />
                <rect x="81" y="22" width="5" height="5" rx="1" fill="#fdbb11" />
                <rect x="90" y="22" width="5" height="5" rx="1" fill="#fdbb11" />
                <rect x="81" y="32" width="5" height="5" rx="1" fill="#fdbb11" />
                <rect x="90" y="32" width="5" height="5" rx="1" fill="#fdbb11" />
                <path
                  d="M12 62 C 42 54, 72 34, 142 12"
                  fill="none"
                  stroke="#e09f00"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="142" cy="12" r="4" fill="#07080d" stroke="#fdbb11" strokeWidth="2" />
                <rect x="108" y="46" width="46" height="18" rx="9" fill="#07080d" />
                <text x="131" y="58" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="800" fontFamily="monospace">₹120Cr+</text>
              </svg>
            </div>

            <div className="rounded-xl bg-[#07080d] px-2.5 py-1.5 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-white relative z-10">
              <span className="font-bold">35+ DEALS CLOSED</span>
              <span className="text-[#fdbb11] group-hover:translate-x-0.5 transition-transform">→</span>
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * Preserved Rotating 3D Wheel Component
 * -------------------------------------------------------------
 * NOTE: Preserved 100% intact per user request for future re-enablement.
 * Simply set SHOW_ROTATING_WHEEL = true to switch back to this rotating cylinder.
 */
export function ScrollStopperRotatingWheel() {
  const totalCards = CARDS.length;
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { cardWidth, cardHeight, radius } = useRingDimensions(totalCards);

  useRingAnimation({
    totalCards,
    radius,
    cardElementsRef,
    initialRotation: -30,
    speed: 0.038,
  });

  return (
    <motion.div
      variants={scrollStopperStageVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-40px" }}
      className="relative my-6 sm:my-8 lg:my-0 lg:absolute lg:left-[51%] lg:top-[51%] lg:-translate-x-1/2 lg:-translate-y-1/2 z-20 w-full max-w-[340px] sm:max-w-[440px] md:max-w-[540px] lg:max-w-[760px] xl:max-w-[820px] h-[260px] sm:h-[300px] md:h-[360px] lg:h-[460px] xl:h-[500px] mx-auto flex items-center justify-center pointer-events-none"
    >
      <div
        className="relative flex items-center justify-center w-full h-full pointer-events-none"
        style={{ perspective: "1100px" }}
      >
        <div
          className="relative flex items-center justify-center w-0 h-0"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateZ(19deg) rotateX(-37deg)",
          }}
        >
          <div
            className="relative flex items-center justify-center w-0 h-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            {CARDS.map((card, idx) => {
              const angle = (idx * 360) / totalCards - 30;
              return (
                <StopperCardItem
                  key={card.id}
                  card={card}
                  idx={idx}
                  width={cardWidth}
                  height={cardHeight}
                  radius={radius}
                  angle={angle}
                  setRef={(el) => {
                    cardElementsRef.current[idx] = el;
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ScrollStopper() {
  const { topHeadline, description, bottomHeadline, ctaHref = "/contact" } =
    SCROLL_STOPPER_CONTENT;

  return (
    <section
      id="scroll-stopper"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-10 sm:py-14 lg:py-16 overflow-hidden select-none border-t border-white/10 scroll-mt-20 sm:scroll-mt-24"
    >
      {/* Subtle Gold Ambient Glow in Stage */}
      <div
        className="absolute bottom-10 right-1/4 w-[350px] h-[250px] bg-[#fdbb11]/5 blur-[120px] rounded-full pointer-events-none -z-0"
        aria-hidden="true"
      />

      <Container
        size="lg"
        className="relative flex flex-col justify-between lg:min-h-175 xl:min-h-185 z-10"
      >
        {/* Top Headline with Masked Reveals */}
        <motion.div
          variants={scrollStopperHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
          className="relative z-30 pointer-events-none mb-4 lg:mb-0"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tight text-white leading-[1.14] font-primary pointer-events-auto">
            <span className="block overflow-hidden pt-1 pb-3 sm:pb-4 -mb-3 sm:-mb-4">
              <motion.span
                variants={scrollStopperTitleVariants}
                className="block origin-bottom-left"
              >
                {topHeadline.line1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pt-1 pb-3 sm:pb-4 -mb-3 sm:-mb-4">
              <motion.span
                variants={scrollStopperTitleVariants}
                className="block origin-bottom-left"
              >
                {topHeadline.line2}
              </motion.span>
            </span>
          </h2>
        </motion.div>

        {/* Center Stage: Renders 3-Card Fanned Showcase by default; Rotating Wheel preserved via toggle */}
        {SHOW_ROTATING_WHEEL ? (
          <ScrollStopperRotatingWheel />
        ) : (
          <ThreeCardsShowcase />
        )}

        {/* Bottom Row: Clear hierarchy with enlarged, readable copy */}
        <motion.div
          variants={scrollStopperBottomRowVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-40px" }}
          className="relative z-30 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 sm:gap-8 pt-4 lg:pt-6"
        >
          <div className="w-full md:max-w-sm lg:max-w-[380px] xl:max-w-[420px] pointer-events-none">
            <motion.p
              variants={scrollStopperDescVariants}
              className="text-sm sm:text-[0.9375rem] lg:text-base text-neutral-400 font-primary leading-relaxed sm:leading-relaxed font-normal pointer-events-auto"
            >
              {description}
            </motion.p>
          </div>

          <div className="w-full md:w-auto flex justify-start md:justify-end">
            <Link
              href={ctaHref}
              className="group block text-left md:text-right"
              aria-label="Let's create something big"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tight text-white leading-[1.14] font-primary group-hover:text-[#fdbb11] transition-colors">
                <span className="block overflow-hidden pt-1 pb-3 sm:pb-4 -mb-3 sm:-mb-4">
                  <motion.span
                    variants={scrollStopperCtaTitleVariants}
                    className="block origin-bottom-right"
                  >
                    {bottomHeadline.line1}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pt-1 pb-3 sm:pb-4 -mb-3 sm:-mb-4">
                  <motion.span
                    variants={scrollStopperCtaTitleVariants}
                    className="block origin-bottom-right"
                  >
                    {bottomHeadline.line2}
                  </motion.span>
                </span>
              </h2>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default ScrollStopper;
