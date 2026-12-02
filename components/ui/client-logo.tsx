"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { getClientInitials, getClientLogo } from "@/lib/client-logos";

interface ClientLogoProps {
  name?: string | null;
  size?: "xs" | "sm" | "md";
  showFallbackMonogram?: boolean;
  className?: string;
}

const SIZE_STYLES = {
  xs: {
    pill: "h-6 px-2 rounded-md",
    img: "h-3.5 w-auto max-w-[56px]",
    monogram: "h-6 w-6 text-[10px] rounded-md",
  },
  sm: {
    pill: "h-7 px-2.5 rounded-lg",
    img: "h-4 w-auto max-w-[72px]",
    monogram: "h-7 w-7 text-[11px] rounded-lg",
  },
  md: {
    pill: "h-8 px-3 rounded-lg",
    img: "h-5 w-auto max-w-[88px]",
    monogram: "h-8 w-8 text-xs rounded-lg",
  },
} as const;

/**
 * Displays a verified client logo badge inside cards, or an optional subtle monogram badge
 * for structured grids when no image file is registered for that brand.
 */
export function ClientLogo({
  name,
  size = "sm",
  showFallbackMonogram = false,
  className,
}: ClientLogoProps) {
  if (!name) return null;

  const logo = getClientLogo(name);
  const styles = SIZE_STYLES[size];

  if (logo) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center border border-white/12 bg-white/[0.06] backdrop-blur-sm",
          styles.pill,
          className
        )}
      >
        <Image
          src={logo.src}
          alt={logo.alt}
          width={96}
          height={32}
          className={cn(
            "object-contain select-none",
            logo.invertOnDark && "brightness-0 invert",
            styles.img
          )}
        />
      </span>
    );
  }

  if (!showFallbackMonogram) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center border border-[#fdbb11]/25 bg-[#fdbb11]/10 font-mono font-semibold tracking-wider text-[#fdbb11]",
        styles.monogram,
        className
      )}
    >
      {getClientInitials(name)}
    </span>
  );
}
