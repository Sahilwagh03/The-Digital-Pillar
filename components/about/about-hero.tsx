"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
      {/* Full-Bleed Studio Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src={backgroundImage}
          alt="The Digital Pillar studio workspace in Pune"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft left-side scrim for text readability while keeping the studio bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080d]/85 via-[#07080d]/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080d]/80 to-transparent" />
      </div>

      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 z-[1] w-[460px] h-[460px] rounded-full bg-[#fdbb11]/[0.06] blur-[130px]"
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

            <p className="mt-5 text-sm sm:text-base lg:text-[1.0625rem] text-neutral-100 font-normal leading-relaxed max-w-xl font-primary drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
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
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#07080d]/60 backdrop-blur-md px-6 py-3.5 text-xs sm:text-sm font-semibold text-white hover:border-[#fdbb11]/55 hover:text-[#fdbb11] active:scale-95 transition-all duration-300 font-primary"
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
        </div>
      </Container>
    </section>
  );
}

export default AboutHero;
