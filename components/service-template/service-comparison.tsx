"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, MinusCircle, XCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceComparisonData } from "@/constants/services";

interface ServiceComparisonProps {
  comparison?: ServiceComparisonData;
}

export function ServiceComparison({ comparison }: ServiceComparisonProps) {
  if (!comparison || !comparison.rows || comparison.rows.length === 0) {
    return null;
  }

  const {
    eyebrow = "WHY THE DIGITAL PILLAR",
    headline,
    subtitle,
    usLabel = "The Digital Pillar",
    inHouseLabel = "In-House Team",
    typicalAgencyLabel = "Typical Agency",
    rows,
    ctaLabel = "Send Me a Proposal",
  } = comparison;

  return (
    <section
      id="comparison"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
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

          <Link
            href="#service-booking-form"
            className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-6 py-3.5 text-xs sm:text-sm font-semibold text-black hover:bg-[#e5a70b] transition-colors shrink-0 self-start lg:self-auto shadow-[0_0_24px_rgba(253,187,17,0.28)] font-primary"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="py-5 px-5 sm:px-7 text-xs font-mono uppercase tracking-widest text-neutral-400 w-[26%]">
                    What Matters
                  </th>
                  <th className="py-5 px-5 sm:px-7 text-sm sm:text-base font-bold text-[#fdbb11] font-primary bg-[#fdbb11]/[0.07] border-x border-[#fdbb11]/25 w-[26%]">
                    {usLabel}
                  </th>
                  <th className="py-5 px-5 sm:px-7 text-xs sm:text-sm font-semibold text-neutral-300 font-primary w-[24%]">
                    {inHouseLabel}
                  </th>
                  <th className="py-5 px-5 sm:px-7 text-xs sm:text-sm font-semibold text-neutral-300 font-primary w-[24%]">
                    {typicalAgencyLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                {rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 sm:py-5 px-5 sm:px-7 text-xs sm:text-sm font-semibold text-white font-primary align-top">
                      {row.feature}
                    </td>
                    <td className="py-4 sm:py-5 px-5 sm:px-7 text-xs sm:text-sm text-neutral-100 font-primary bg-[#fdbb11]/[0.04] border-x border-[#fdbb11]/20 align-top">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#fdbb11] shrink-0 mt-0.5" />
                        <span>{row.us}</span>
                      </div>
                    </td>
                    <td className="py-4 sm:py-5 px-5 sm:px-7 text-xs sm:text-sm text-neutral-400 font-primary align-top">
                      <div className="flex items-start gap-2">
                        <MinusCircle className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                        <span>{row.inHouse}</span>
                      </div>
                    </td>
                    <td className="py-4 sm:py-5 px-5 sm:px-7 text-xs sm:text-sm text-neutral-400 font-primary align-top">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-neutral-600 shrink-0 mt-0.5" />
                        <span>{row.typicalAgency}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default ServiceComparison;
