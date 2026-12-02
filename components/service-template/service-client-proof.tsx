"use client";

import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { ServiceClientProofData } from "@/constants/services";
import { cn } from "@/lib/utils";

interface ServiceClientProofProps {
  clientProof?: ServiceClientProofData;
}

export function ServiceClientProof({ clientProof }: ServiceClientProofProps) {
  const [selectedIndustry, setSelectedIndustry] = useState(0);

  if (!clientProof) return null;

  const {
    eyebrow = "CLIENT PROOF",
    client,
    summary,
    metric,
    metricLabel,
    sectorsLine,
    industryTabs,
  } = clientProof;

  const activeTab =
    industryTabs && industryTabs.length > 0
      ? industryTabs[selectedIndustry] || industryTabs[0]
      : null;

  return (
    <section
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-12 sm:py-16 lg:py-20 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        {/* Headline Client Proof Card: One Hard Number */}
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-br from-[#fdbb11]/[0.07] via-white/[0.02] to-transparent p-6 sm:p-8 lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#fdbb11] mb-3">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{eyebrow}</span>
              </span>
              <div className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-tight text-[#fdbb11] font-primary leading-none drop-shadow-[0_0_18px_rgba(253,187,17,0.3)]">
                {metric}
              </div>
              <span className="mt-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-neutral-300">
                {metricLabel}
              </span>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-10">
              <div className="flex items-center gap-2.5 mb-2">
                <ClientLogo name={client} size="xs" showFallbackMonogram />
                <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  {client}
                </p>
              </div>
              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-white font-primary leading-snug">
                {summary}
              </p>
              {sectorsLine && (
                <p className="mt-4 text-xs sm:text-sm text-neutral-400 font-primary">
                  <span className="text-[#fdbb11] font-semibold">Sectors delivered: </span>
                  {sectorsLine}
                </p>
              )}
            </div>
          </div>

          {/* Interactive Industry Proof Tabs */}
          {industryTabs && industryTabs.length > 0 && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mr-2">
                  By industry:
                </span>
                {industryTabs.map((tab, idx) => (
                  <button
                    key={tab.industry}
                    type="button"
                    onClick={() => setSelectedIndustry(idx)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer",
                      selectedIndustry === idx
                        ? "bg-[#fdbb11] text-black shadow-[0_0_14px_rgba(253,187,17,0.35)]"
                        : "border border-white/15 bg-white/[0.03] text-neutral-300 hover:border-[#fdbb11]/50 hover:text-white"
                    )}
                  >
                    {tab.industry}
                  </button>
                ))}
              </div>

              {activeTab && (
                <div className="rounded-xl border border-white/10 bg-black/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <ClientLogo name={activeTab.client} size="xs" showFallbackMonogram />
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                        {activeTab.client}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-200 font-primary">
                      {activeTab.summary}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <span className="text-xl sm:text-2xl font-bold text-[#fdbb11] font-primary">
                      {activeTab.metric}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export default ServiceClientProof;
