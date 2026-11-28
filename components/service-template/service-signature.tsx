"use client";

import Link from "next/link";
import { ArrowRight, Check, X, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ServiceSignatureData } from "@/constants/services";

interface ServiceSignatureProps {
  signature?: ServiceSignatureData;
  primaryCtaLabel?: string;
}

export function ServiceSignature({
  signature,
  primaryCtaLabel = "Book my free call",
}: ServiceSignatureProps) {
  if (!signature) return null;

  const {
    eyebrow = "THE DIFFERENCE",
    headline,
    body,
    methodName,
    oldWay,
    ourWay,
    guardrails,
  } = signature;

  return (
    <section
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-12 sm:py-16 lg:py-24 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        {/* Signature Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 sm:mb-14">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
              {methodName ? `${eyebrow} // ${methodName}` : eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-[-0.025em] leading-[1.12] font-primary">
              {headline}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pt-8 flex flex-col items-start gap-6">
            <p className="text-sm sm:text-base lg:text-lg text-neutral-300 font-primary leading-relaxed">
              {body}
            </p>
            <Link
              href="#service-booking-form"
              className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-6 py-3 shadow-[0_0_24px_rgba(253,187,17,0.28)] hover:bg-[#e5a70b] transition-all duration-300"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Old Way vs Our Way Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
        >
          {/* Old Way */}
          <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10 bg-white/[0.015] flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-6 h-6 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-neutral-400">
                  <X className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-neutral-400">
                  {oldWay.label || "THE USUAL WAY"}
                </span>
              </div>
              <p className="text-sm sm:text-base text-neutral-300 font-primary leading-relaxed">
                {oldWay.text}
              </p>
              {oldWay.points && oldWay.points.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                  {oldWay.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-400 font-primary"
                    >
                      <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Our Way */}
          <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#fdbb11]/30 bg-gradient-to-br from-[#fdbb11]/[0.08] via-white/[0.02] to-transparent shadow-[inset_0_1px_0_rgba(253,187,17,0.14)] flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-6 h-6 rounded-full bg-[#fdbb11] flex items-center justify-center text-black">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdbb11]">
                  {ourWay.label || "THE DIGITAL PILLAR WAY"}
                </span>
              </div>
              <p className="text-sm sm:text-base text-white font-primary leading-relaxed font-medium">
                {ourWay.text}
              </p>
              {ourWay.points && ourWay.points.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {ourWay.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 font-primary"
                    >
                      <Check className="w-3.5 h-3.5 text-[#fdbb11] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>

        {/* Optional Quality / Scope Guardrails (e.g. What we won't do / Checked by a person) */}
        {guardrails && guardrails.items.length > 0 && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-[#fdbb11]" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdbb11]">
                {guardrails.title}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {guardrails.items.map((item, idx) => (
                <div
                  key={idx}
                  className="text-xs sm:text-sm text-neutral-300 font-primary flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fdbb11] shrink-0 mt-1.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

export default ServiceSignature;
