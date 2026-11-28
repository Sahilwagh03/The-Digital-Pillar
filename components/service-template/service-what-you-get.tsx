"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ServiceWhatYouGetData } from "@/constants/services";

interface ServiceWhatYouGetProps {
  whatYouGet?: ServiceWhatYouGetData;
}

export function ServiceWhatYouGet({ whatYouGet }: ServiceWhatYouGetProps) {
  if (!whatYouGet || !whatYouGet.cards || whatYouGet.cards.length === 0) {
    return null;
  }

  const {
    eyebrow = "WHAT YOU GET",
    headline = "Everything built into the engagement",
    pricePosture,
    cards,
  } = whatYouGet;

  return (
    <section
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-12 sm:py-16 lg:py-24 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
              {eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
              {headline}
            </h2>
          </div>

          {pricePosture && (
            <div className="rounded-2xl border border-[#fdbb11]/25 bg-[#fdbb11]/[0.05] px-4 sm:px-5 py-3.5 max-w-md shrink-0 shadow-[inset_0_1px_0_rgba(253,187,17,0.12)]">
              <span className="block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#fdbb11] mb-1">
                {pricePosture.label}
              </span>
              <p className="text-xs sm:text-sm text-neutral-200 font-primary leading-relaxed">
                {pricePosture.detail}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-white/10 bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:border-[#fdbb11]/35 hover:bg-white/[0.035] flex flex-col justify-between min-h-[210px]"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono font-bold tracking-widest text-[#fdbb11]">
                  0{idx + 1}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#fdbb11]/60 group-hover:bg-[#fdbb11] transition-colors" />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-primary mb-2.5 leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 font-primary leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ServiceWhatYouGet;
