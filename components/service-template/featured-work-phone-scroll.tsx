"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { MediaCard } from "@/components/ui/media-card";
import { ServiceFeaturedWorkData } from "@/constants/services";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface FeaturedWorkPhoneScrollProps {
  featuredWork: ServiceFeaturedWorkData;
}

export function FeaturedWorkPhoneScroll({
  featuredWork,
}: FeaturedWorkPhoneScrollProps) {
  const { headline, subtitle, items, tag = "FEATURED REELS" } = featuredWork;
  const [activeStep, setActiveStep] = useState(0);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const phoneTrackRef = useRef<HTMLDivElement | null>(null);
  const contentSlidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerInstanceRef = useRef<ScrollTrigger | null>(null);
  const activeStepRef = useRef(0);
  const isPausedRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const pinnedStage = pinnedStageRef.current;
      const phoneTrack = phoneTrackRef.current;
      const contentSlides = contentSlidesRef.current;

      if (!section || !pinnedStage || !phoneTrack || items.length === 0) return;

      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Pinned scrubbed scroll animation
      mm.add("(min-width: 1024px)", () => {
        contentSlides.forEach((slide, idx) => {
          if (!slide) return;
          if (idx === 0) {
            gsap.set(slide, { opacity: 1, y: 0, pointerEvents: "auto" });
          } else {
            gsap.set(slide, { opacity: 0, y: 24, pointerEvents: "none" });
          }
        });

        gsap.set(phoneTrack, { yPercent: 0 });

        const count = items.length;
        const scrollDistance = Math.max(1, count - 1) * 700;

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedStage,
            pin: true,
            start: "top top",
            end: `+=${scrollDistance}`,
            scrub: 0.65,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const currentStep = Math.min(
                count - 1,
                Math.round(self.progress * (count - 1))
              );
              if (activeStepRef.current !== currentStep) {
                activeStepRef.current = currentStep;
                setActiveStep(currentStep);
              }
            },
          },
        });

        scrollTriggerInstanceRef.current = masterTl.scrollTrigger || null;

        for (let i = 0; i < count - 1; i++) {
          const startTime = i;

          masterTl.to(
            phoneTrack,
            {
              yPercent: -(i + 1) * 100,
              ease: "power2.inOut",
              duration: 1,
            },
            startTime
          );

          if (contentSlides[i]) {
            masterTl.to(
              contentSlides[i],
              {
                opacity: 0,
                y: -20,
                ease: "power2.in",
                duration: 0.4,
                pointerEvents: "none",
              },
              startTime
            );
          }

          if (contentSlides[i + 1]) {
            masterTl.fromTo(
              contentSlides[i + 1],
              { opacity: 0, y: 24 },
              {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                duration: 0.5,
                pointerEvents: "auto",
              },
              startTime + 0.35
            );
          }
        }

        const refreshTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 150);

        return () => {
          clearTimeout(refreshTimer);
        };
      });

      // Mobile & Tablet (< 1024px): Auto-advance only while section is in viewport
      mm.add("(max-width: 1023px)", () => {
        let isVisible = true;
        const observer =
          typeof IntersectionObserver !== "undefined"
            ? new IntersectionObserver(
                ([entry]) => {
                  isVisible = entry.isIntersecting;
                },
                { threshold: 0.05 }
              )
            : null;

        if (observer && section) {
          observer.observe(section);
        }

        const interval = setInterval(() => {
          if (!isPausedRef.current && isVisible) {
            setActiveStep((prev) => (prev + 1) % items.length);
          }
        }, 3500);

        return () => {
          clearInterval(interval);
          observer?.disconnect();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [items.length] }
  );

  // Smooth mobile/tablet slide transition on activeStep change
  useEffect(() => {
    activeStepRef.current = activeStep;
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const track = phoneTrackRef.current;
    if (!track) return;
    gsap.to(track, {
      yPercent: -activeStep * 100,
      duration: 0.6,
      ease: "power2.inOut",
    });
  }, [activeStep]);

  const handleTouchStart = (e: React.TouchEvent) => {
    isPausedRef.current = true;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null && touchStartYRef.current !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
      const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

      if (Math.abs(deltaX) > 40 || Math.abs(deltaY) > 40) {
        if (deltaX < -40 || deltaY < -40) {
          setActiveStep((prev) => (prev + 1) % items.length);
        } else if (deltaX > 40 || deltaY > 40) {
          setActiveStep((prev) => (prev - 1 + items.length) % items.length);
        }
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    setTimeout(() => {
      isPausedRef.current = false;
    }, 4000);
  };

  const handleStepClick = (stepIndex: number) => {
    setActiveStep(stepIndex);
    isPausedRef.current = true;
    setTimeout(() => {
      isPausedRef.current = false;
    }, 5000);

    if (scrollTriggerInstanceRef.current && window.innerWidth >= 1024) {
      const st = scrollTriggerInstanceRef.current;
      const targetProgress = stepIndex / Math.max(1, items.length - 1);
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pt-10 sm:pt-14 lg:pt-20 pb-10 sm:pb-14 lg:pb-16 overflow-x-clip border-t border-white/[0.06]"
    >
      <Container
        size="lg"
        className="relative z-10 pb-5 sm:pb-8 lg:pb-10 border-b border-white/[0.06]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="block text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
              {tag}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.14] font-primary pb-1">
              {headline}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-neutral-400 font-primary max-w-sm md:text-right">
            {subtitle}
          </p>
        </div>
      </Container>

      <div ref={pinnedStageRef} className="w-full relative z-10">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center py-8 lg:py-0 lg:h-screen lg:pt-20 lg:pb-4">
            {/* Phone Mockup Column */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onMouseEnter={() => {
                isPausedRef.current = true;
              }}
              onMouseLeave={() => {
                isPausedRef.current = false;
              }}
              className="lg:col-span-5 flex justify-center items-center"
            >
              <div className="relative h-[470px] sm:h-[540px] lg:h-[min(620px,78vh)] xl:h-[min(680px,80vh)] aspect-[9/18.5] rounded-[36px] sm:rounded-[40px] bg-black p-[4px] sm:p-[5px] border-[2px] border-neutral-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_35px_rgba(253,187,17,0.15)] ring-1 ring-white/10 shrink-0">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-20 flex items-center justify-end pr-1.5 shadow-inner">
                  <div className="w-1.5 h-1.5 rounded-full bg-neutral-900 border border-neutral-700" />
                </div>

                <div className="w-full h-full rounded-[31px] sm:rounded-[35px] overflow-hidden relative bg-black">
                  <div
                    ref={phoneTrackRef}
                    className="flex flex-col w-full h-full will-change-transform"
                  >
                    {items.map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className="w-full h-full shrink-0 relative bg-black"
                      >
                        <MediaCard
                          src={item.videoSrc || item.imageSrc}
                          type={item.videoSrc ? "video" : "image"}
                          poster={item.poster || item.imageSrc}
                          alt={item.imageAlt}
                          priority={idx === 0}
                          autoPlay={idx === activeStep}
                          preload={Math.abs(idx - activeStep) <= 1 ? "metadata" : "none"}
                          className="w-full h-full absolute inset-0"
                          mediaClassName="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none"
                          aria-hidden="true"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Slide Content Column */}
            <div className="lg:col-span-7 relative flex items-center">
              {/* Desktop Stacked Slides (Centered via flex, never CSS transform-translate so GSAP y never collides) */}
              <div className="hidden lg:block w-full relative h-[430px] xl:h-[460px]">
                {items.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    ref={(el) => {
                      contentSlidesRef.current[idx] = el;
                    }}
                    className="absolute inset-0 w-full flex flex-col justify-center"
                  >
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-xs font-mono font-semibold text-[#fdbb11] tracking-[0.2em] uppercase">
                          {item.category}
                        </span>
                        {item.client && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-neutral-600" />
                            <ClientLogo name={item.client} size="xs" />
                            <span className="text-xs font-mono text-neutral-400 tracking-wider uppercase">
                              {item.client}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {items.map((_, sIdx) => (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => handleStepClick(sIdx)}
                            className={cn(
                              "px-2.5 py-1 text-[11px] font-mono rounded-full transition-all duration-300 cursor-pointer",
                              activeStep === sIdx
                                ? "bg-[#fdbb11] text-black font-bold scale-105 shadow-[0_0_12px_rgba(253,187,17,0.4)]"
                                : "bg-white/5 text-neutral-400 hover:text-white"
                            )}
                          >
                            0{sIdx + 1}
                          </button>
                        ))}
                      </div>
                    </div>

                    {item.metric && (
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 my-3 xl:my-4">
                        <span className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-tight text-[#fdbb11] font-primary leading-none whitespace-nowrap drop-shadow-[0_0_15px_rgba(253,187,17,0.35)]">
                          {item.metric}
                        </span>
                        {item.metricLabel && (
                          <div className="flex flex-col min-w-[140px]">
                            <span className="text-xs sm:text-sm font-semibold text-neutral-200 uppercase tracking-wider font-primary">
                              {item.metricLabel}
                            </span>
                            <span className="text-[11px] text-neutral-400 font-mono tracking-wide">
                              Measured Campaign Lift
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <h3 className="text-2xl sm:text-3xl lg:text-[2rem] xl:text-4xl font-bold text-white tracking-tight leading-snug font-primary mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed max-w-xl font-primary mb-5">
                      {item.description ||
                        "Produced to hold viewer attention past the first three seconds, drive engagement, and support paid and organic campaign goals."}
                    </p>

                    {item.deliverables && item.deliverables.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-white/[0.08]">
                        {item.deliverables.map((deliv, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-center gap-2 text-xs font-mono text-neutral-300 uppercase tracking-wider"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#fdbb11] shadow-[0_0_6px_rgba(253,187,17,0.6)]" />
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile & Tablet Slide View */}
              <div className="block lg:hidden w-full">
                <div className="flex items-center gap-2 mb-4">
                  {items.map((_, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => handleStepClick(sIdx)}
                      className={cn(
                        "px-3 py-1 text-xs font-mono rounded-full transition-all cursor-pointer",
                        activeStep === sIdx
                          ? "bg-[#fdbb11] text-black font-bold shadow-[0_0_12px_rgba(253,187,17,0.4)]"
                          : "bg-white/5 text-neutral-400 hover:text-white"
                      )}
                    >
                      0{sIdx + 1}
                    </button>
                  ))}
                </div>

                <div className="min-h-[300px]">
                  <AnimatePresence mode="wait">
                  {items[activeStep] && (
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <span className="block text-xs font-mono font-semibold text-[#fdbb11] tracking-widest uppercase mb-2">
                        0{activeStep + 1} {"//"} {items[activeStep].category}
                      </span>

                      {items[activeStep].metric && (
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 my-3">
                          <span className="text-4xl sm:text-5xl font-bold tracking-tight text-[#fdbb11] font-primary leading-none whitespace-nowrap drop-shadow-[0_0_12px_rgba(253,187,17,0.35)]">
                            {items[activeStep].metric}
                          </span>
                          {items[activeStep].metricLabel && (
                            <span className="text-xs font-semibold text-neutral-200 uppercase tracking-wider font-primary">
                              {items[activeStep].metricLabel}
                            </span>
                          )}
                        </div>
                      )}

                      <h3 className="text-2xl font-bold text-white tracking-tight leading-snug font-primary mb-3">
                        {items[activeStep].title}
                      </h3>

                      <p className="text-sm text-neutral-400 font-normal leading-relaxed font-primary mb-5">
                        {items[activeStep].description}
                      </p>

                      {items[activeStep].deliverables && (
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.08] mb-5">
                          {items[activeStep].deliverables.map((deliv, dIdx) => (
                            <span
                              key={dIdx}
                              className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2.5 py-1 rounded-md"
                            >
                              {deliv}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

export default FeaturedWorkPhoneScroll;
