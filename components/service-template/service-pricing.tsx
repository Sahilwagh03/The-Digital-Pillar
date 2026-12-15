"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { useLenis } from "lenis/react";
import { Container } from "@/components/ui/container";
import { ServicePricingData } from "@/constants/services";
import { RiskReversalStrip } from "./risk-reversal-strip";
import { cn } from "@/lib/utils";

const COLLAPSE_THRESHOLD = 7;

interface ServicePricingProps {
  pricing?: ServicePricingData;
}

export function ServicePricing({ pricing }: ServicePricingProps) {
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<Record<string, number>>({});
  const lenis = useLenis();

  if (!pricing || !pricing.tiers || pricing.tiers.length === 0) {
    return null;
  }

  const {
    eyebrow = "TRANSPARENT PRICING",
    headline,
    subtitle,
    startingAtNote,
    tiers,
    riskReversal,
  } = pricing;

  const toggleTierFeatures = (tierName: string) => {
    const nextExpanded = !expandedTiers[tierName];
    if (nextExpanded && typeof window !== "undefined") {
      savedScrollYRef.current[tierName] = window.scrollY;
    }

    setExpandedTiers((prev) => ({
      ...prev,
      [tierName]: nextExpanded,
    }));

    if (!nextExpanded) {
      const targetY = savedScrollYRef.current[tierName];
      requestAnimationFrame(() => {
        if (targetY !== undefined) {
          if (lenis) {
            lenis.scrollTo(targetY, { duration: 0.55 });
          } else {
            window.scrollTo({ top: targetY, behavior: "smooth" });
          }
        } else if (sectionRef.current) {
          if (lenis) {
            lenis.scrollTo(sectionRef.current, { offset: -96, duration: 0.55 });
          } else {
            sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden scroll-mt-24"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            {eyebrow && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_12px_rgba(253,187,17,0.35)]"
              >
                {eyebrow}
              </motion.span>
            )}

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-4"
            >
              {headline}
            </motion.h2>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed font-primary"
              >
                {subtitle}
              </motion.p>
            )}
          </div>

          {startingAtNote && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-[#fdbb11]/25 bg-[#fdbb11]/[0.05] px-5 py-3.5 max-w-sm shrink-0 shadow-[inset_0_1px_0_rgba(253,187,17,0.12)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#fdbb11] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Zero Hidden Fees
              </span>
              <p className="text-xs sm:text-sm text-neutral-200 font-primary leading-relaxed">
                {startingAtNote}
              </p>
            </motion.div>
          )}
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {tiers.map((tier, idx) => {
            const isHighlighted = Boolean(tier.highlighted);

            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300",
                  isHighlighted
                    ? "border border-[#fdbb11]/50 bg-gradient-to-b from-[#fdbb11]/[0.09] via-white/[0.03] to-white/[0.015] shadow-[0_0_40px_rgba(253,187,17,0.12),inset_0_1px_0_rgba(253,187,17,0.2)]"
                    : "border border-white/10 bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/20"
                )}
              >
                <div>
                  {/* Tier Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-primary tracking-tight">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider shrink-0",
                          isHighlighted
                            ? "bg-[#fdbb11] text-black"
                            : "border border-white/15 bg-white/[0.05] text-neutral-300"
                        )}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span
                      className={cn(
                        "text-3xl sm:text-4xl font-bold tracking-tight font-primary",
                        isHighlighted ? "text-[#fdbb11]" : "text-white"
                      )}
                    >
                      {tier.price}
                    </span>
                    {tier.billingCycle && (
                      <span className="text-xs sm:text-sm text-neutral-400 font-primary">
                        {tier.billingCycle}
                      </span>
                    )}
                  </div>

                  {/* Cadence Highlight */}
                  {tier.cadenceHighlight && (
                    <div className="mb-4 rounded-xl border border-[#fdbb11]/20 bg-[#fdbb11]/[0.06] px-3.5 py-2 text-xs font-mono font-semibold text-[#fdbb11]">
                      {tier.cadenceHighlight}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-neutral-400 font-primary leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  {/* Features List (collapsible with fade-out peek if > 5 items) */}
                  {(() => {
                    const isCollapsible = tier.features.length > COLLAPSE_THRESHOLD;
                    const isExpanded = Boolean(expandedTiers[tier.name]);
                    const visibleFeatures =
                      isCollapsible && !isExpanded
                        ? tier.features.slice(0, COLLAPSE_THRESHOLD + 1)
                        : tier.features;

                    return (
                      <div className="relative border-t border-white/[0.08] pt-6 mb-8">
                        <ul className="space-y-3">
                          {visibleFeatures.map((feature, fIdx) => {
                            const isPeek = isCollapsible && !isExpanded && fIdx === COLLAPSE_THRESHOLD;
                            return (
                              <li
                                key={feature}
                                className={cn(
                                  "flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 font-primary leading-snug",
                                  isPeek && "opacity-40 select-none pointer-events-none"
                                )}
                              >
                                <Check
                                  className={cn(
                                    "w-4 h-4 shrink-0 mt-0.5",
                                    isHighlighted ? "text-[#fdbb11]" : "text-[#fdbb11]/80"
                                  )}
                                />
                                <span>{feature}</span>
                              </li>
                            );
                          })}
                        </ul>

                        {isCollapsible && (
                          <div
                            className={cn(
                              "flex justify-center",
                              !isExpanded
                                ? "-mt-8 pt-8 pb-1 bg-gradient-to-b from-transparent via-[#0b0e17]/90 to-[#0b0e17]"
                                : "mt-4 pt-2"
                            )}
                          >
                            <button
                              type="button"
                              onClick={() => toggleTierFeatures(tier.name)}
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#fdbb11]/40 bg-[#0b0e17] px-4 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#fdbb11] hover:bg-[#fdbb11] hover:text-black transition-all cursor-pointer"
                            >
                              {isExpanded ? (
                                <>
                                  <span>Show less</span>
                                  <ChevronUp className="w-3.5 h-3.5" />
                                </>
                              ) : (
                                <>
                                  <span>View all</span>
                                  <ChevronDown className="w-3.5 h-3.5" />
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* CTA */}
                <Link
                  href={tier.ctaHref || "#service-booking-form"}
                  className={cn(
                    "w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 font-primary",
                    isHighlighted
                      ? "bg-[#fdbb11] text-black hover:bg-[#e5a70b] shadow-[0_0_24px_rgba(253,187,17,0.3)]"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-[#fdbb11]/50 hover:bg-[#fdbb11]/10 hover:text-[#fdbb11]"
                  )}
                >
                  <span>{tier.ctaLabel || "Send Me a Proposal"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {riskReversal && riskReversal.length > 0 && (
          <RiskReversalStrip items={riskReversal} compact className="mt-8" />
        )}
      </Container>
    </section>
  );
}

export default ServicePricing;
