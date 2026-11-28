"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ServiceProofBarData } from "@/constants/services";

interface ServiceProofBarProps {
  proofBar?: ServiceProofBarData;
}

export function ServiceProofBar({ proofBar }: ServiceProofBarProps) {
  if (!proofBar || !proofBar.items || proofBar.items.length === 0) {
    return null;
  }

  return (
    <section
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pb-8 sm:pb-12"
    >
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.025] backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden"
        >
          <div
            className={`grid grid-cols-2 ${
              proofBar.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            } divide-y lg:divide-y-0 divide-x-0 lg:divide-x divide-white/[0.08]`}
          >
            {proofBar.items.map((item, idx) => (
              <div
                key={`${item.value}-${idx}`}
                className="p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-1.5 border-white/[0.08] odd:border-r lg:odd:border-r-0"
              >
                <span className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#fdbb11] font-primary leading-none drop-shadow-[0_0_14px_rgba(253,187,17,0.25)]">
                  {item.value}
                </span>
                <span className="text-xs sm:text-sm text-neutral-300 font-primary leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {proofBar.postureNote && (
            <div className="px-5 sm:px-7 py-3 border-t border-white/[0.08] bg-white/[0.015] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-mono tracking-wider uppercase text-[#fdbb11]">
                Price &amp; First Step
              </span>
              <span className="text-xs sm:text-[13px] text-neutral-300 font-primary">
                {proofBar.postureNote}
              </span>
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}

export default ServiceProofBar;
