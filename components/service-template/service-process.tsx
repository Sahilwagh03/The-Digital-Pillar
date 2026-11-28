"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Sparkles,
  Target,
  Sliders,
  TrendingUp,
  Search,
  Activity,
  Layers,
  LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceProcessData, ServiceProcessStep } from "@/constants/services";

const PROCESS_ICON_MAP: Record<string, LucideIcon> = {
  audit: Search,
  shield: ShieldCheck,
  tracking: Cpu,
  cpu: Cpu,
  activity: Activity,
  creative: Sparkles,
  sparkles: Sparkles,
  launch: Target,
  target: Target,
  layers: Layers,
  optimize: Sliders,
  sliders: Sliders,
  scale: TrendingUp,
  trending: TrendingUp,
};

interface ServiceProcessProps {
  process?: ServiceProcessData;
  ctaText?: string;
  ctaHref?: string;
}

export function ServiceProcess({ process, ctaText, ctaHref }: ServiceProcessProps) {
  if (!process || !process.steps || process.steps.length === 0) {
    return null;
  }

  const {
    eyebrow = "OUR PROCESS",
    headline = "A Predictable 6-Step Process to Scale ROAS",
    subtitle = "A battle-tested performance sprint from initial account audit to automated server-side attribution and profitable daily scale.",
    steps,
  } = process;

  const activeCtaText = ctaText || process.ctaText || "Get a free ad audit";
  const activeCtaHref = ctaHref || process.ctaHref || "#service-booking-form";

  return (
    <section
      id="process"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        {/* Header */}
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

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="shrink-0"
          >
            <Link
              href={activeCtaHref}
              className="group inline-flex items-center gap-2 pb-1.5 border-b border-[#fdbb11] text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#fdbb11] hover:text-[#e5a70b] hover:border-[#e5a70b] transition-all"
            >
              <span>{activeCtaText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* 6-Card Process Grid (3x2 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {steps.map((step: ServiceProcessStep, idx: number) => {
            const Icon = (step.icon && PROCESS_ICON_MAP[step.icon.toLowerCase()]) || Target;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-white/10 bg-white/[0.02] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#fdbb11]/40 hover:bg-white/[0.045] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Step Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono font-bold tracking-widest text-[#fdbb11] uppercase px-2.5 py-1 rounded-md bg-[#fdbb11]/10 border border-[#fdbb11]/20">
                      STEP {step.number}
                    </span>

                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#fdbb11] group-hover:border-[#fdbb11]/50 group-hover:bg-[#fdbb11]/10 group-hover:shadow-[0_0_15px_rgba(253,187,17,0.3)] transition-all duration-300">
                      <Icon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-primary mb-3 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-sm text-neutral-300/85 leading-relaxed font-primary font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Outcome Pill */}
                {step.outcome && (
                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-[11px] font-mono font-medium tracking-wider text-neutral-400 uppercase">
                      Deliverable:
                    </span>
                    <span className="text-xs font-medium text-[#fdbb11] font-primary">
                      {step.outcome}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default ServiceProcess;
