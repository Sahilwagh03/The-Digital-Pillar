"use client";

import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface RiskReversalStripProps {
  items: string[];
  className?: string;
  compact?: boolean;
}

/**
 * 3-badge Risk-Reversal Trust Strip placed directly below pricing sections.
 */
export function RiskReversalStrip({
  items,
  className,
  compact = false,
}: RiskReversalStripProps) {
  if (!items || items.length === 0) return null;

  const content = (
    <div
      className={cn(
        "rounded-2xl border border-[#fdbb11]/20 bg-[#fdbb11]/[0.04] px-4 py-3.5 sm:px-6 sm:py-4 shadow-[inset_0_1px_0_rgba(253,187,17,0.1)]",
        className
      )}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 items-center">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-200 font-primary"
          >
            <span className="w-6 h-6 rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 flex items-center justify-center shrink-0 text-[#fdbb11]">
              <ShieldCheck className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium leading-snug">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );

  if (compact) {
    return content;
  }

  return (
    <div className="w-full py-4 sm:py-6">
      <Container size="lg">{content}</Container>
    </div>
  );
}

export default RiskReversalStrip;
