"use client";

import { ServiceMarqueeData } from "@/constants/services";

interface ServiceMarqueeProps {
  marquee: ServiceMarqueeData;
}

export function ServiceMarquee({ marquee }: ServiceMarqueeProps) {
  const items = Array.from({ length: 8 });

  return (
    <section
      data-nav-theme="dark"
      className="relative w-full bg-transparent py-3 sm:py-4 lg:py-5 overflow-hidden border-y border-white/[0.08] select-none"
    >
      <div className="flex w-max animate-marquee gap-6 sm:gap-10 lg:gap-14 items-center">
        {items.map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-6 sm:gap-10 lg:gap-14 shrink-0"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-[3rem] font-bold uppercase tracking-tight text-white font-primary whitespace-nowrap leading-none">
              {marquee.text}
            </span>
            <span
              className="text-xl sm:text-2xl lg:text-4xl text-[#fdbb11] font-light select-none drop-shadow-[0_0_8px_rgba(253,187,17,0.5)] leading-none"
              aria-hidden="true"
            >
              ×
            </span>
          </div>
        ))}

        {items.map((_, i) => (
          <div
            key={`dup-${i}`}
            className="flex items-center gap-6 sm:gap-10 lg:gap-14 shrink-0"
            aria-hidden="true"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-[3rem] font-bold uppercase tracking-tight text-white font-primary whitespace-nowrap leading-none">
              {marquee.text}
            </span>
            <span className="text-xl sm:text-2xl lg:text-4xl text-[#fdbb11] font-light select-none drop-shadow-[0_0_8px_rgba(253,187,17,0.5)] leading-none">
              ×
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
