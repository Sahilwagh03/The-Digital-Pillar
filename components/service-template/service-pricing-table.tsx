"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { useLenis } from "lenis/react";
import { Container } from "@/components/ui/container";
import { RiskReversalStrip } from "./risk-reversal-strip";
import { cn } from "@/lib/utils";

export interface PricingTableTier {
  name: string;
  badge?: string;
  price: string;
  billingCycle?: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface PricingTableRow {
  label: string;
  values: string[];
}

export interface ServicePricingTableProps {
  id?: string;
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  gstNote?: string;
  tiers: PricingTableTier[];
  rows: PricingTableRow[];
  riskReversal?: string[];
  collapsibleThreshold?: number;
}

/**
 * Structured multi-tier pricing & deliverable comparison table.
 * Collapses deliverable rows when there are more than `collapsibleThreshold` (default 5) items,
 * showing a fade-out peek + centered expand button above the CTA row, and scrolls back to the
 * section when collapsed so the user is never stranded below.
 */
export function ServicePricingTable({
  id = "pricing",
  eyebrow = "TRANSPARENT PRICING",
  headline,
  subtitle,
  gstNote = "All prices exclude 18% GST.",
  tiers,
  rows,
  riskReversal,
  collapsibleThreshold = 7,
}: ServicePricingTableProps) {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number | null>(null);
  const lenis = useLenis();

  if (!tiers.length || !rows.length) return null;

  const isCollapsible = rows.length > collapsibleThreshold;
  const visibleRows =
    isCollapsible && !expanded ? rows.slice(0, collapsibleThreshold + 1) : rows;

  const handleToggleExpand = () => {
    const nextExpanded = !expanded;

    if (nextExpanded) {
      savedScrollYRef.current = typeof window !== "undefined" ? window.scrollY : null;
      setExpanded(true);
      return;
    }

    setExpanded(false);
    const targetY = savedScrollYRef.current;
    requestAnimationFrame(() => {
      if (targetY !== null) {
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
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden scroll-mt-24"
    >
      <Container size="lg">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            {eyebrow && (
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_12px_rgba(253,187,17,0.35)]">
                {eyebrow}
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-3">
              {headline}
            </h2>
            {subtitle && (
              <p className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed font-primary">
                {subtitle}
              </p>
            )}
          </div>

          {gstNote && (
            <div className="rounded-2xl border border-[#fdbb11]/25 bg-[#fdbb11]/[0.05] px-4 py-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#fdbb11]">
                <Sparkles className="w-3.5 h-3.5" />
                {gstNote}
              </span>
            </div>
          )}
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden lg:block rounded-3xl border border-white/10 bg-[#0b0e17]/90 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div
            className="grid border-b border-white/10"
            style={{
              gridTemplateColumns: `minmax(220px, 1.1fr) repeat(${tiers.length}, minmax(0, 1fr))`,
            }}
          >
            <div className="p-6 flex flex-col justify-end bg-white/[0.02]">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                Deliverable / Feature
              </span>
            </div>

            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "p-6 flex flex-col justify-between gap-4 border-l border-white/10",
                  tier.highlighted
                    ? "bg-gradient-to-b from-[#fdbb11]/[0.12] to-[#fdbb11]/[0.03]"
                    : "bg-white/[0.015]"
                )}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <h3 className="text-base xl:text-lg font-bold text-white font-primary leading-snug">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0 whitespace-nowrap mt-0.5",
                        tier.highlighted
                          ? "bg-[#fdbb11] text-black"
                          : "border border-white/15 bg-white/[0.05] text-neutral-300"
                      )}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span
                    className={cn(
                      "text-2xl xl:text-[1.65rem] font-bold font-primary tracking-tight whitespace-nowrap",
                      tier.highlighted ? "text-[#fdbb11]" : "text-white"
                    )}
                  >
                    {tier.price}
                  </span>
                  {tier.billingCycle && (
                    <span className="text-xs text-neutral-400 font-primary whitespace-nowrap">
                      {tier.billingCycle}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Deliverable Rows + Fade-out Peek */}
          <div className="relative">
            {visibleRows.map((row, rIdx) => {
              const isPeekRow = isCollapsible && !expanded && rIdx === collapsibleThreshold;
              return (
                <div
                  key={row.label}
                  className={cn(
                    "grid border-b border-white/[0.07] last:border-b-0 transition-colors hover:bg-white/[0.02]",
                    rIdx % 2 === 1 && "bg-white/[0.01]",
                    isPeekRow && "opacity-45 select-none pointer-events-none"
                  )}
                  style={{
                    gridTemplateColumns: `minmax(220px, 1.1fr) repeat(${tiers.length}, minmax(0, 1fr))`,
                  }}
                >
                  <div className="px-6 py-4 text-sm font-medium text-neutral-200 font-primary flex items-center">
                    {row.label}
                  </div>
                  {tiers.map((tier, tIdx) => (
                    <div
                      key={`${row.label}-${tier.name}`}
                      className={cn(
                        "px-6 py-4 text-sm text-neutral-300 font-primary border-l border-white/[0.07] flex items-center",
                        tier.highlighted && "bg-[#fdbb11]/[0.025] text-white"
                      )}
                    >
                      {row.values[tIdx] ?? "—"}
                    </div>
                  ))}
                </div>
              );
            })}

            {/* Bottom Fade Overlay + Centered Expand Button above Plan CTAs */}
            {isCollapsible && !expanded && (
              <div className="relative -mt-14 pt-12 pb-5 flex justify-center bg-gradient-to-b from-transparent via-[#0b0e17]/90 to-[#0b0e17] z-10">
                <button
                  type="button"
                  onClick={handleToggleExpand}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/45 bg-[#0b0e17] px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#fdbb11] shadow-[0_8px_28px_rgba(0,0,0,0.65)] hover:bg-[#fdbb11] hover:text-black transition-all cursor-pointer"
                >
                  <span>View all</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            )}

            {isCollapsible && expanded && (
              <div className="py-4 flex justify-center border-t border-white/[0.07] bg-white/[0.015]">
                <button
                  type="button"
                  onClick={handleToggleExpand}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#fdbb11] hover:border-[#fdbb11]/50 hover:bg-[#fdbb11]/10 transition-all cursor-pointer"
                >
                  <span>Show less</span>
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Plan CTA Footer Row (always cleanly anchored below the fade/expand control) */}
          <div
            className="grid border-t border-white/10 bg-white/[0.025]"
            style={{
              gridTemplateColumns: `minmax(220px, 1.1fr) repeat(${tiers.length}, minmax(0, 1fr))`,
            }}
          >
            <div className="p-6 flex items-center">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                Choose Your Plan
              </span>
            </div>

            {tiers.map((tier) => (
              <div
                key={`cta-${tier.name}`}
                className={cn(
                  "p-6 border-l border-white/10 flex items-center",
                  tier.highlighted && "bg-[#fdbb11]/[0.04]"
                )}
              >
                <Link
                  href={tier.ctaHref}
                  className={cn(
                    "group w-full inline-flex items-center justify-center gap-2 rounded-full font-bold text-xs px-5 py-3 transition-all duration-300 active:scale-95",
                    tier.highlighted
                      ? "bg-[#fdbb11] text-black shadow-[0_0_24px_rgba(253,187,17,0.3)] hover:bg-[#e5a70b]"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-[#fdbb11]/50 hover:text-[#fdbb11]"
                  )}
                >
                  <span>{tier.ctaLabel.replace(/\s*→$/, "")}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Cards */}
        <div className="lg:hidden space-y-5">
          {tiers.map((tier, tIdx) => (
            <div
              key={tier.name}
              className={cn(
                "rounded-2xl p-6 border",
                tier.highlighted
                  ? "border-[#fdbb11]/50 bg-gradient-to-b from-[#fdbb11]/[0.1] to-white/[0.02]"
                  : "border-white/10 bg-white/[0.02]"
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-xl font-bold text-white font-primary">
                  {tier.name}
                </h3>
                {tier.badge && (
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0",
                      tier.highlighted
                        ? "bg-[#fdbb11] text-black"
                        : "border border-white/15 bg-white/[0.05] text-neutral-300"
                    )}
                  >
                    {tier.badge}
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-1.5 mb-5">
                <span
                  className={cn(
                    "text-3xl font-bold font-primary",
                    tier.highlighted ? "text-[#fdbb11]" : "text-white"
                  )}
                >
                  {tier.price}
                </span>
                {tier.billingCycle && (
                  <span className="text-xs text-neutral-400 font-primary">
                    {tier.billingCycle}
                  </span>
                )}
              </div>

              <div className="relative border-t border-white/10 pt-4 mb-5">
                <dl className="space-y-3">
                  {visibleRows.map((row, rIdx) => {
                    const isPeekRow = isCollapsible && !expanded && rIdx === collapsibleThreshold;
                    return (
                      <div
                        key={`${tier.name}-${row.label}`}
                        className={cn(
                          "flex flex-col gap-0.5 text-xs sm:text-sm",
                          isPeekRow && "opacity-40 select-none pointer-events-none"
                        )}
                      >
                        <dt className="text-neutral-400 font-primary">{row.label}</dt>
                        <dd className="text-neutral-100 font-medium font-primary">
                          {row.values[tIdx] ?? "—"}
                        </dd>
                      </div>
                    );
                  })}
                </dl>

                {isCollapsible && (
                  <div
                    className={cn(
                      "flex justify-center",
                      !expanded
                        ? "-mt-10 pt-10 pb-2 bg-gradient-to-b from-transparent via-[#0b0e17]/90 to-[#0b0e17]"
                        : "mt-4 pt-3 border-t border-white/10"
                    )}
                  >
                    <button
                      type="button"
                      onClick={handleToggleExpand}
                      aria-expanded={expanded}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#fdbb11]/40 bg-[#0b0e17] px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#fdbb11] hover:bg-[#fdbb11] hover:text-black transition-all cursor-pointer"
                    >
                      {expanded ? (
                        <>
                          <span>Show fewer</span>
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

              <Link
                href={tier.ctaHref}
                className={cn(
                  "group w-full inline-flex items-center justify-center gap-2 rounded-full font-bold text-xs sm:text-sm px-6 py-3.5 transition-all duration-300",
                  tier.highlighted
                    ? "bg-[#fdbb11] text-black shadow-[0_0_24px_rgba(253,187,17,0.3)] hover:bg-[#e5a70b]"
                    : "border border-white/15 bg-white/[0.04] text-white hover:border-[#fdbb11]/50 hover:text-[#fdbb11]"
                )}
              >
                <span>{tier.ctaLabel.replace(/\s*→$/, "")}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

        {/* Risk-Reversal Strip */}
        {riskReversal && riskReversal.length > 0 && (
          <RiskReversalStrip items={riskReversal} compact className="mt-6 sm:mt-8" />
        )}
      </Container>
    </section>
  );
}

export default ServicePricingTable;
