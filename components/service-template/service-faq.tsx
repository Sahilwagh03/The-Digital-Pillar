"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/container";
import { ServiceFaqData } from "@/constants/services";
import { FaqJsonLd } from "@/components/seo/json-ld";

interface ServiceFaqProps {
  faq: ServiceFaqData;
}

export function ServiceFaq({ faq }: ServiceFaqProps) {
  const {
    tag,
    headlineLine1,
    headlineLine2,
    description,
    ctaText,
    ctaHref,
    items,
  } = faq;

  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pt-10 sm:pt-14 lg:pt-24 pb-12 sm:pb-18 lg:pb-28 border-t border-white/10 overflow-hidden"
    >
      <FaqJsonLd items={items} />
      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 xl:gap-16 items-start">
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-start">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.05em] text-[#fdbb11] uppercase mb-4 sm:mb-6 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
              {tag}
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-bold tracking-tight text-white leading-[1.14] font-primary mb-4 sm:mb-6 pb-1">
              <span className="block">{headlineLine1}</span>
              {headlineLine2 && <span className="block text-white/90">{headlineLine2}</span>}
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 font-primary leading-relaxed max-w-[280px] sm:max-w-[320px]">
              {description}
            </p>
          </div>

          <div className="lg:col-span-8 xl:col-span-8 flex flex-col">
            <div className="w-full">
              {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex items-stretch border-b border-white/10 last:border-b-0 transition-colors"
                  >
                    <div className="w-10 sm:w-16 lg:w-20 shrink-0 pt-3.5 sm:pt-5 lg:pt-7 pb-3.5 sm:pb-5 lg:pb-7 pr-2.5 sm:pr-5 lg:pr-6 border-r border-white/10 flex items-start">
                      <span
                        className={`text-sm sm:text-base lg:text-lg transition-colors duration-300 select-none ${
                          isOpen
                            ? "text-[#fdbb11] font-semibold drop-shadow-[0_0_8px_rgba(253,187,17,0.5)]"
                            : "text-neutral-500 font-normal"
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <div className="flex-1 pl-4 sm:pl-7 lg:pl-10 pt-3.5 sm:pt-5 lg:pt-7 pb-3.5 sm:pb-5 lg:pb-7 pr-1 sm:pr-2">
                      <button
                        id={`faq-trigger-${item.id}`}
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${item.id}`}
                        className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span
                          className={`text-base sm:text-lg lg:text-[1.25rem] leading-snug font-primary transition-colors duration-300 ${
                            isOpen
                              ? "font-semibold text-[#fdbb11]"
                              : "font-normal text-neutral-200 group-hover:text-white"
                          }`}
                        >
                          {item.question}
                        </span>

                        <span
                          className="relative w-4 h-4 mt-2 sm:mt-2.5 flex items-center justify-center shrink-0 text-[#fdbb11]"
                          aria-hidden="true"
                        >
                          <span className="absolute w-3.5 sm:w-4 h-[1.5px] bg-[#fdbb11] transition-transform duration-300" />
                          <span
                            className={`absolute w-3.5 sm:w-4 h-[1.5px] bg-[#fdbb11] transition-all duration-300 ${
                              isOpen
                                ? "rotate-0 scale-0 opacity-0"
                                : "rotate-90 scale-100 opacity-100"
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-answer-${item.id}`}
                            role="region"
                            aria-labelledby={`faq-trigger-${item.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{
                              opacity: 1,
                              height: "auto",
                              transition: {
                                height: { duration: 0.35, ease: [0.33, 1, 0.68, 1] },
                                opacity: { duration: 0.25, delay: 0.05 },
                              },
                            }}
                            exit={{
                              opacity: 0,
                              height: 0,
                              transition: {
                                height: { duration: 0.25, ease: [0.33, 1, 0.68, 1] },
                                opacity: { duration: 0.15 },
                              },
                            }}
                            className="overflow-hidden"
                          >
                            <p className="text-neutral-400 text-xs sm:text-sm lg:text-[0.9375rem] leading-relaxed max-w-xl font-primary pt-3 sm:pt-4">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-8 sm:pt-12 lg:pt-14">
              <Link
                href={ctaHref || "#service-booking-form"}
                className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 py-3 shadow-[0_0_24px_rgba(253,187,17,0.3)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ServiceFaq;
