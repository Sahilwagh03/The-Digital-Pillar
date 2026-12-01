"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ABOUT_HERO_CONTENT } from "@/constants/about";

export function AboutHero() {
  const {
    tag,
    headlineLine1,
    headlineLine2,
    description,
    backgroundImage,
  } = ABOUT_HERO_CONTENT;

  return (
    <section
      id="about-hero"
      data-nav-theme="dark"
      className="relative w-full overflow-hidden bg-transparent text-white pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#fdbb11]/[0.06] blur-[130px]"
      />

      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Typography + CTAs + Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.22em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
              {tag}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold tracking-[-0.03em] text-white leading-[1.06] font-primary text-balance">
              <span className="block">{headlineLine1}</span>
              <span className="block text-[#fdbb11] drop-shadow-[0_0_24px_rgba(253,187,17,0.22)]">
                {headlineLine2}
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base lg:text-[1.0625rem] text-neutral-300 font-normal leading-relaxed max-w-xl font-primary">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-7 py-3.5 text-xs sm:text-sm font-bold text-black shadow-[0_0_26px_rgba(253,187,17,0.32)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300 font-primary"
              >
                <span>Work with us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white hover:border-[#fdbb11]/55 hover:text-[#fdbb11] active:scale-95 transition-all duration-300 font-primary"
              >
                <span>Explore services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Bottom Proof Strip */}
            <div className="mt-9 pt-6 border-t border-white/10 w-full max-w-xl grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#fdbb11] font-primary">
                  120+
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                  Brands scaled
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
                  ₹120Cr+
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5">
                  Client pipeline
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Framed Studio Visual + Floating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Top-Left Floating Location Pill */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="hidden sm:flex items-center gap-2.5 absolute -top-4 -left-6 z-20 rounded-2xl bg-white text-neutral-900 px-3.5 py-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-white/80 cursor-default"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fdbb11] text-black shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-neutral-900 font-primary whitespace-nowrap">
                  Pune &bull; Mumbai
                </p>
                <p className="text-[10px] text-neutral-500 font-primary whitespace-nowrap">
                  Full-stack growth studio
                </p>
              </div>
            </motion.div>

            {/* Main Framed Team Photo */}
            <div className="relative rounded-3xl border border-white/10 bg-[#0c0e17] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.35rem] bg-[#11131f]">
                <Image
                  src={backgroundImage}
                  alt="The Digital Pillar creative team collaborating"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[center_30%] select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#fdbb11]">
                      STRATEGY &bull; CREATIVE &bull; TECH
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5 font-primary">
                      Built in-house, zero agency relay
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default AboutHero;
