"use client";

import Link from "next/link";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Container } from "@/components/ui/container";
import { ServiceHeroData } from "@/constants/services";
import { ServiceHeroMedia } from "./service-hero-media";
import { ServiceHeroStackedCards } from "./service-hero-stacked-cards";
import {
  ServiceHeroPhoneStories,
  type PhoneStoryMetaItem,
} from "./service-hero-phone-stories";
import { cn } from "@/lib/utils";

interface ServiceHeroProps {
  hero: ServiceHeroData;
  compact?: boolean;
  leftBottom?: React.ReactNode;
  phoneStoriesMeta?: PhoneStoryMetaItem[];
  phoneStoriesBadge?: {
    title: string;
    subtitle: string;
  };
}

export function ServiceHero({
  hero,
  compact = false,
  leftBottom,
  phoneStoriesMeta,
  phoneStoriesBadge,
}: ServiceHeroProps) {
  const fullHeadline = `${hero.titleLine1} ${hero.titleLine2}`.trim();
  const primaryCtaLabel = hero.primaryCtaLabel || "Book a free call";
  const secondaryCtaLabel = hero.secondaryCtaLabel || "See our work";
  const secondaryCtaHref = hero.secondaryCtaHref || "#featured-work";
  const isStackedLayout = hero.layout === "stacked-right";
  const isPhoneRightLayout = hero.layout === "phone-right";
  const isSplitLayout = isStackedLayout || isPhoneRightLayout;
  const isCenteredLayout = hero.layout === "centered-statement";
  const lenis = useLenis();

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const targetEl = document.getElementById(href.slice(1));
    if (!targetEl) return;

    e.preventDefault();
    window.history.replaceState(null, "", href);
    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -96, duration: 1.1 });
    } else {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderHeadline = (withUnderline = false) => {
    if (hero.headlineHighlight && fullHeadline.includes(hero.headlineHighlight)) {
      const idx = fullHeadline.indexOf(hero.headlineHighlight);
      const before = fullHeadline.slice(0, idx);
      const match = hero.headlineHighlight;
      const after = fullHeadline.slice(idx + match.length);
      return (
        <>
          {before}
          <span className="relative inline-block text-[#fdbb11]">
            {match}
            {withUnderline && (
              <svg
                aria-hidden="true"
                viewBox="0 0 320 18"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 w-full h-3 sm:h-4 text-[#fdbb11]"
              >
                <path
                  d="M4 13C78 4 210 2 316 11"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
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
        isPhoneRightLayout
          ? "lg:col-span-7"
          : isStackedLayout
            ? "lg:col-span-5"
            : "flex-1 max-w-4xl"
      )}
    >
      {hero.tag && (
        <span
          className={cn(
            "inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]",
            hero.whoThisIsFor ? "mb-2" : compact ? "mb-2" : "mb-3 sm:mb-4"
          )}
        >
          {hero.tag}
        </span>
      )}

      {hero.whoThisIsFor && (
        <p className="text-xs sm:text-sm text-neutral-300 font-primary mb-3 max-w-xl">
          {hero.whoThisIsFor}
        </p>
      )}

      <h1
        className={cn(
          "font-bold text-white tracking-[-0.03em] font-primary pb-2 text-balance",
          isPhoneRightLayout
            ? "text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] leading-[1.08]"
            : isStackedLayout
              ? "text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] xl:text-[3.5rem] leading-[1.08]"
              : compact
                ? "text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] leading-[1.06]"
                : "text-4xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[5.25rem] leading-[1.06]"
        )}
      >
        {renderHeadline()}
      </h1>

      {isSplitLayout && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-[1.0625rem] text-neutral-300 font-normal leading-relaxed font-primary max-w-xl">
          {hero.subtitle}
        </p>
      )}

      {isSplitLayout && (
        <div className="relative z-20 flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-7">
          <Link
            href="#service-booking-form"
            onClick={(e) => handleHashClick(e, "#service-booking-form")}
            className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 sm:px-7 py-3.5 shadow-[0_0_24px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href={secondaryCtaHref}
            onClick={(e) => handleHashClick(e, secondaryCtaHref)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3.5 hover:border-[#fdbb11]/55 hover:text-[#fdbb11] active:scale-95 transition-all duration-300"
          >
            <span>{secondaryCtaLabel}</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>
        </div>
      )}

      {isSplitLayout && leftBottom}
    </motion.div>
  );

  return (
    <section
      data-nav-theme="dark"
      className={cn(
        "relative w-full bg-transparent text-white overflow-hidden",
        isCenteredLayout
          ? "pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12"
          : isPhoneRightLayout
            ? "pt-16 sm:pt-20 lg:pt-20 pb-6 sm:pb-8 lg:pb-10"
            : isStackedLayout
              ? "pt-16 sm:pt-20 lg:pt-22 pb-6 sm:pb-8 lg:pb-10"
              : compact
                ? "pt-24 sm:pt-28 lg:pt-24 pb-8 sm:pb-10 lg:pb-10"
                : "pt-24 sm:pt-28 lg:pt-36 pb-8 sm:pb-10 lg:pb-12"
      )}
    >
      {isCenteredLayout && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[22rem] rounded-full bg-[#fdbb11]/[0.07] blur-[110px]"
        />
      )}

      <Container size="lg" className="relative z-10">
        {isCenteredLayout ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center max-w-4xl mx-auto"
          >
            {hero.tag && (
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.22em] text-[#fdbb11] uppercase font-primary mb-2.5 sm:mb-3 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
                {hero.tag}
              </span>
            )}

            {hero.whoThisIsFor && (
              <p className="text-xs sm:text-sm text-neutral-300 font-primary mb-3 max-w-2xl">
                {hero.whoThisIsFor}
              </p>
            )}

            <h1 className="font-bold text-white tracking-[-0.03em] font-primary text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] leading-[1.08] pb-2 text-balance">
              {renderHeadline(true)}
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-neutral-300 font-normal leading-relaxed font-primary max-w-2xl">
              {hero.subtitle}
            </p>

            <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-7">
              <Link
                href="#service-booking-form"
                onClick={(e) => handleHashClick(e, "#service-booking-form")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 sm:px-7 py-3.5 shadow-[0_0_28px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              {secondaryCtaLabel && (
                <Link
                  href={secondaryCtaHref}
                  onClick={(e) => handleHashClick(e, secondaryCtaHref)}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3.5 hover:border-[#fdbb11]/55 hover:text-[#fdbb11] active:scale-95 transition-all duration-300"
                >
                  <span>{secondaryCtaLabel}</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </Link>
              )}
            </div>
          </motion.div>
        ) : isSplitLayout ? (
          <div
            className={cn(
              "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6",
              isPhoneRightLayout ? "lg:items-start" : "items-center"
            )}
          >
            <div className={cn(isPhoneRightLayout ? "lg:col-span-7 lg:pt-4" : "contents")}>
              {renderContentColumn()}
            </div>

            {/* Right Column: Instagram Stories Phone or Stacked Fan Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "flex justify-center w-full",
                isPhoneRightLayout ? "lg:col-span-5" : "lg:col-span-7"
              )}
            >
              {hero.media && hero.media.length > 0 && (
                isPhoneRightLayout ? (
                  <ServiceHeroPhoneStories
                    media={hero.media}
                    storyMeta={phoneStoriesMeta}
                    partnerBadge={phoneStoriesBadge}
                  />
                ) : (
                  <ServiceHeroStackedCards
                    media={hero.media}
                    title={fullHeadline}
                  />
                )
              )}
            </motion.div>
          </div>
        ) : (
          <>
            <div
              className={cn(
                "relative z-20 flex flex-col",
                compact
                  ? "items-start gap-6 lg:gap-3 pb-8 sm:pb-10 lg:pb-6"
                  : "lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 pb-8 sm:pb-10 lg:pb-12"
              )}
            >
              {renderContentColumn()}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "flex flex-col items-start",
                  compact
                    ? "max-w-2xl gap-4"
                    : "lg:max-w-md xl:max-w-lg gap-5 pt-1 lg:pt-0"
                )}
              >
                <p className="text-sm sm:text-[0.9375rem] md:text-base text-neutral-300 font-normal leading-relaxed font-primary">
                  {hero.subtitle}
                </p>

                <div className="relative z-20 flex flex-wrap items-center gap-3">
                  <Link
                    href="#service-booking-form"
                    onClick={(e) => handleHashClick(e, "#service-booking-form")}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 py-3 shadow-[0_0_24px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300"
                  >
                    <span>{primaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={secondaryCtaHref}
                    onClick={(e) => handleHashClick(e, secondaryCtaHref)}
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
              ascendingSteps={compact}
              className="relative z-10"
            />
          </>
        )}
      </Container>
    </section>
  );
}

export { ServiceHeroMedia } from "./service-hero-media";
export { ServiceHeroStackedCards } from "./service-hero-stacked-cards";

