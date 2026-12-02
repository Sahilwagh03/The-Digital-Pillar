"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { ServiceResultsBentoData, ServiceResultBentoItem } from "@/constants/services";

interface ServiceResultsBentoProps {
  resultsBento?: ServiceResultsBentoData;
}

function DirectionBadge({ direction }: { direction: "higher" | "lower" }) {
  const isHigher = direction === "higher";
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 border bg-[#fdbb11]/15 text-[#fdbb11] border-[#fdbb11]/30">
      {isHigher ? (
        <ArrowUpRight className="w-3 h-3" />
      ) : (
        <ArrowDownRight className="w-3 h-3" />
      )}
      <span>{isHigher ? "Higher" : "Lower"}</span>
    </span>
  );
}

function SmallResultCard({
  item,
  index,
}: {
  item: ServiceResultBentoItem;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#fdbb11]/30 transition-colors"
    >
      <div>
        {/* Top Row: Client + Direction */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ClientLogo name={item.client} size="xs" showFallbackMonogram />
            <h3 className="text-base sm:text-lg font-bold text-white font-primary tracking-tight">
              {item.client}
            </h3>
          </div>
          <DirectionBadge direction={item.direction} />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mb-5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Metric */}
        <div className="mb-4">
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#fdbb11] font-primary leading-none">
            {item.metric}
          </div>
          <span className="mt-1.5 block text-xs sm:text-sm font-medium text-neutral-200 font-primary">
            {item.metricLabel}
          </span>
        </div>

        {/* Before / After Horizontal Bars */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-3">
            <span className="w-12 text-[10px] font-mono uppercase tracking-wider text-neutral-400 shrink-0">
              Before
            </span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.07] overflow-hidden">
              <div
                className="h-full rounded-full bg-neutral-500/60"
                style={{ width: `${item.beforePercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-12 text-[10px] font-mono uppercase tracking-wider text-neutral-400 shrink-0">
              After
            </span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.07] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#e5a70b] to-[#fdbb11]"
                style={{ width: `${item.afterPercent}%` }}
              />
            </div>
            {item.multiplier && (
              <span className="text-[11px] font-mono font-bold text-[#fdbb11] shrink-0">
                {item.multiplier}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer: Sub-stat + Link */}
      <div className="pt-2 border-t border-white/[0.07]">
        <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mb-2">
          {item.subStat}
        </p>
        <Link
          href={item.ctaHref || "#featured-work"}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#fdbb11] transition-colors font-primary"
        >
          <span>{item.ctaLabel || "See campaign work"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function ServiceResultsBento({ resultsBento }: ServiceResultsBentoProps) {
  if (!resultsBento) return null;

  const {
    eyebrow = "PUBLISHED CLIENT RESULTS",
    headline,
    subtitle,
    ctaLabel = "Send Me a Proposal",
    ctaHref = "#service-booking-form",
    featured,
    items,
  } = resultsBento;

  return (
    <section
      id="client-results"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 text-xs sm:text-[0.8125rem] font-semibold tracking-[0.22em] text-[#fdbb11] uppercase font-primary mb-3"
            >
              <span>{eyebrow}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary mb-3"
            >
              {headline}
            </motion.h2>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed font-primary"
              >
                {subtitle}
              </motion.p>
            )}
          </div>

          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:border-[#fdbb11]/60 hover:text-[#fdbb11] transition-colors shrink-0 self-start lg:self-auto font-primary"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bento Grid: Featured Tall Left Card + 2x2 Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Featured Tall Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-[#fdbb11]/35 bg-gradient-to-b from-[#fdbb11]/[0.16] via-[#fdbb11]/[0.06] to-white/[0.02] p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_50px_rgba(253,187,17,0.08),inset_0_1px_0_rgba(253,187,17,0.2)]"
          >
            <div>
              {/* Top Row */}
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <ClientLogo name={featured.client} size="sm" showFallbackMonogram />
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-primary tracking-tight">
                    {featured.client}
                  </h3>
                </div>
                <DirectionBadge direction={featured.direction} />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-1.5 mb-7">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#fdbb11]/25 bg-black/25 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Vertical Before/After Comparison Bars */}
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5 sm:p-6 mb-7">
                <div className="flex items-end justify-center gap-6 sm:gap-8 h-44 sm:h-48">
                  {/* Before Bar */}
                  <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                    <div
                      className="w-16 sm:w-20 rounded-xl bg-white/20 border border-white/15"
                      style={{ height: `${featured.beforePercent}%` }}
                    />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-300">
                      Before
                    </span>
                  </div>

                  {/* After Bar */}
                  <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                    <span className="text-xs font-mono font-bold text-[#fdbb11]">
                      {featured.metric}
                    </span>
                    <div
                      className="w-16 sm:w-20 rounded-xl bg-gradient-to-t from-amber-500 to-[#fdbb11] shadow-[0_0_28px_rgba(253,187,17,0.35)]"
                      style={{ height: `${featured.afterPercent}%` }}
                    />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white font-semibold">
                      After
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Metric + Link */}
            <div>
              <div className="text-6xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-[#fdbb11] font-primary leading-none drop-shadow-[0_0_22px_rgba(253,187,17,0.35)]">
                {featured.metric}
              </div>
              <p className="mt-2 text-base sm:text-lg font-semibold text-white font-primary">
                {featured.metricLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-neutral-300 font-primary mb-5">
                {featured.subStat}
              </p>

              <Link
                href={featured.ctaHref || "#featured-work"}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#fdbb11] transition-colors font-primary"
              >
                <span>{featured.ctaLabel || "See campaign work"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right 2x2 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {items.slice(0, 4).map((item, idx) => (
              <SmallResultCard key={item.client} item={item} index={idx} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ServiceResultsBento;
