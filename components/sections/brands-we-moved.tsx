"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { PARTNER_BRANDS } from "@/constants/brands-we-moved";

interface BrandsWeMovedProps {
  compact?: boolean;
}

export function BrandsWeMoved({ compact = false }: BrandsWeMovedProps) {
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

  const trackClassName = compact
    ? "flex shrink-0 items-center gap-10 sm:gap-14 md:gap-20 pr-10 sm:pr-14 md:pr-20"
    : "flex shrink-0 items-center gap-12 sm:gap-16 md:gap-24 pr-12 sm:pr-16 md:pr-24";
  const itemClassName = compact
    ? "relative flex items-center justify-center shrink-0 h-20 sm:h-24 md:h-28 px-3 sm:px-4"
    : "relative flex items-center justify-center shrink-0 h-20 sm:h-24 md:h-28 px-3 sm:px-5";
  const imageClassName =
    "max-h-16 sm:max-h-20 md:max-h-24 w-auto h-auto object-contain select-none opacity-65 hover:opacity-100 transition-opacity duration-200";

  return (
    <section
      ref={sectionRef}
      id="brands-we-moved"
      data-nav-theme="dark"
      className={`relative w-full bg-transparent text-white overflow-hidden [contain:layout_style_paint] ${
        compact ? "py-8 sm:py-10 lg:py-12" : "border-t border-white/[0.06] py-12 sm:py-20 lg:py-32"
      }`}
    >
      <Container size="lg">
        <div
          className={`text-center ${
            compact ? "mb-4 sm:mb-6" : "mb-8 sm:mb-12"
          }`}
        >
          <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase">
            BRANDS WE&apos;VE MOVED
          </span>
        </div>

        <div className="relative w-full overflow-hidden select-none">
          <div
            className="animate-marquee flex w-max brightness-0 invert"
            style={{ animationPlayState: isVisible ? "running" : "paused" }}
          >
            <div className={trackClassName}>
              {PARTNER_BRANDS.map((brand, idx) => (
                <div key={`track1-${idx}`} className={itemClassName}>
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    width={160}
                    height={64}
                    sizes="(max-width: 640px) 120px, 160px"
                    loading="eager"
                    decoding="async"
                    style={{ width: "auto", height: "auto" }}
                    className={imageClassName}
                  />
                </div>
              ))}
            </div>

            <div className={`${trackClassName} pointer-events-none`} aria-hidden="true">
              {PARTNER_BRANDS.map((brand, idx) => (
                <div key={`track2-${idx}`} className={itemClassName}>
                  <Image
                    src={brand.src}
                    alt=""
                    width={160}
                    height={64}
                    sizes="(max-width: 640px) 120px, 160px"
                    loading="eager"
                    decoding="async"
                    style={{ width: "auto", height: "auto" }}
                    className={imageClassName}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default BrandsWeMoved;
