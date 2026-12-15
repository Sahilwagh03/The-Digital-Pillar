"use client";

import { useEffect, useRef, useState } from "react";
import { ServiceMarqueeData } from "@/constants/services";

interface ServiceMarqueeProps {
  marquee: ServiceMarqueeData;
}

export function ServiceMarquee({ marquee }: ServiceMarqueeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const repeatedSegment = `${marquee.text} × ${marquee.text} × ${marquee.text} × ${marquee.text} × `;

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative w-full bg-transparent py-3 sm:py-4 lg:py-5 overflow-hidden border-y border-white/[0.08] select-none [contain:layout_style_paint]"
    >
      <div
        className="flex w-max animate-marquee items-center"
        style={{ animationPlayState: isVisible ? "running" : "paused" }}
      >
        <span className="text-2xl sm:text-3xl md:text-4xl lg:text-[3rem] font-bold uppercase tracking-tight text-white font-primary whitespace-nowrap leading-none pr-6 sm:pr-10">
          {marquee.text}{" "}
          <span className="text-[#fdbb11] font-light" aria-hidden="true">
            ×
          </span>
        </span>
        <span
          aria-hidden="true"
          data-text={repeatedSegment}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-[3rem] font-bold uppercase tracking-tight text-white font-primary whitespace-nowrap leading-none before:content-[attr(data-text)] after:content-[attr(data-text)]"
        />
      </div>
    </section>
  );
}
