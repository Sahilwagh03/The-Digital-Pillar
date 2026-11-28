"use client";

import Link from "next/link";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ServiceHeroData } from "@/constants/services";
import { ServiceHeroMedia } from "./service-hero-media";
import { ServiceHeroStackedCards } from "./service-hero-stacked-cards";
import { cn } from "@/lib/utils";

interface ServiceHeroProps {
  hero: ServiceHeroData;
}

export function ServiceHero({ hero }: ServiceHeroProps) {
  const fullHeadline = `${hero.titleLine1} ${hero.titleLine2}`.trim();
  const primaryCtaLabel = hero.primaryCtaLabel || "Book a free call";
  const secondaryCtaLabel = hero.secondaryCtaLabel || "See our work";
  const secondaryCtaHref = hero.secondaryCtaHref || "#featured-work";
  const isStackedLayout = hero.layout === "stacked-right";

  const renderHeadline = () => {
    if (hero.headlineHighlight && fullHeadline.includes(hero.headlineHighlight)) {
      const idx = fullHeadline.indexOf(hero.headlineHighlight);
      const before = fullHeadline.slice(0, idx);
      const match = hero.headlineHighlight;
      const after = fullHeadline.slice(idx + match.length);
      return (
        <>
          {before}
          <span className="text-[#fdbb11]">{match}</span>
          {after}
        </>
      );
    }

    return (
      <>
        <span className="block">{hero.titleLine1}</span>
        {hero.titleLine2 && (
          <span className="block text-white/95">{hero.titleLine2}</span>
        )}
      </>
    );
  };

  const renderContentColumn = () => (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex flex-col items-start",
        isStackedLayout ? "lg:col-span-5" : "flex-1 max-w-4xl"
      )}
    >
      {hero.tag && (
        <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
          {hero.tag}
        </span>
      )}

      <h1
        className={cn(
          "font-bold text-white tracking-[-0.03em] font-primary pb-2 text-balance",
          isStackedLayout
            ? "text-4xl sm:text-6xl md:text-7xl lg:text-[4rem] xl:text-[4.5rem] leading-[1.08]"
            : "text-4xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[5.25rem] leading-[1.06]"
        )}
      >
        {renderHeadline()}
      </h1>

      {isStackedLayout && (
        <p className="mt-4 sm:mt-5 text-base sm:text-lg text-neutral-300 font-normal leading-relaxed font-primary max-w-xl">
          {hero.subtitle}
        </p>
      )}

      {isStackedLayout && (
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-7 sm:mt-9">
          <Link
            href="#service-booking-form"
            className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 sm:px-7 py-3.5 shadow-[0_0_24px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href={secondaryCtaHref}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3.5 hover:border-[#fdbb11]/55 hover:text-[#fdbb11] active:scale-95 transition-all duration-300"
          >
            <span>{secondaryCtaLabel}</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>
        </div>
      )}
    </motion.div>
  );

  return (
    <section
      data-nav-theme="dark"
      className={cn(
        "relative w-full bg-transparent text-white overflow-hidden",
        isStackedLayout
          ? "pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 lg:pb-14"
          : "pt-24 sm:pt-28 lg:pt-36 pb-8 sm:pb-10 lg:pb-12"
      )}
    >
      <Container size="lg" className="relative z-10">
        {isStackedLayout ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
            {renderContentColumn()}

            {/* Right Column: Stacked Fan Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex justify-center lg:justify-center w-full"
            >
              {hero.media && hero.media.length > 0 && (
                <ServiceHeroStackedCards
                  media={hero.media}
                  title={fullHeadline}
                />
              )}
            </motion.div>
          </div>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 pb-8 sm:pb-10 lg:pb-12">
              {renderContentColumn()}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="lg:max-w-md xl:max-w-lg flex flex-col items-start gap-5 pt-1 lg:pt-0"
              >
                <p className="text-sm sm:text-[0.9375rem] md:text-base text-neutral-300 font-normal leading-relaxed font-primary">
                  {hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="#service-booking-form"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 py-3 shadow-[0_0_24px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300"
                  >
                    <span>{primaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={secondaryCtaHref}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] text-white font-semibold text-xs sm:text-sm px-5 py-3 hover:border-[#fdbb11]/55 hover:text-[#fdbb11] active:scale-95 transition-all duration-300"
                  >
                    <span>{secondaryCtaLabel}</span>
                    <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            </div>

            <ServiceHeroMedia
              media={hero.media}
              title={fullHeadline}
            />
          </>
        )}
      </Container>
    </section>
  );
}

export { ServiceHeroMedia } from "./service-hero-media";
export { ServiceHeroStackedCards } from "./service-hero-stacked-cards";

