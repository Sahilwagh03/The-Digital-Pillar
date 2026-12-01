"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { ServiceHeroMediaItem } from "@/constants/services";
import { cn } from "@/lib/utils";

export interface PhoneStoryMetaItem {
  pill: string;
  headline: string;
  metric: string;
  metricLabel: string;
}

interface ServiceHeroPhoneStoriesProps {
  media: ServiceHeroMediaItem[];
  className?: string;
  storyMeta?: PhoneStoryMetaItem[];
  partnerBadge?: {
    title: string;
    subtitle: string;
  };
}

const STORY_DURATION_MS = 5500;
const TICK_MS = 50;

const STORY_META = [
  {
    pill: "BENNE BAE · CLIENT",
    headline: "2.1M+ organic views from culinary Reels",
    metric: "+120%",
    metricLabel: "reach lift, 90 days",
  },
  {
    pill: "RMH FOODS · CLIENT",
    headline: "2.8M+ reach turning feeds into tables",
    metric: "3X",
    metricLabel: "revenue, RMH Foods",
  },
  {
    pill: "IT'S STREET CAFE · CLIENT",
    headline: "850K launch reach on opening week",
    metric: "+210%",
    metricLabel: "follower growth",
  },
  {
    pill: "HEALTHCARE · CLIENT",
    headline: "3.4X consultation enquiries from UGC Reels",
    metric: "3.4X",
    metricLabel: "patient enquiries",
  },
];

export function ServiceHeroPhoneStories({
  media,
  className,
  storyMeta,
  partnerBadge,
}: ServiceHeroPhoneStoriesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const total = media.length;
  const activeItem = media[activeIndex] || media[0];
  const metaList = storyMeta && storyMeta.length > 0 ? storyMeta : STORY_META;
  const activeMeta = metaList[activeIndex % metaList.length];
  const badgeTitle = partnerBadge?.title || "Meta, Reels & LinkedIn";
  const badgeSubtitle = partnerBadge?.subtitle || "Full-funnel social engine";

  const goNext = useCallback(() => {
    setProgress(0);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setProgress(0);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total === 0 || isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (TICK_MS / STORY_DURATION_MS) * 100;
        if (next >= 100) {
          setActiveIndex((idx) => (idx + 1) % total);
          return 0;
        }
        return next;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [total, isPaused, activeIndex]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    if (isPaused) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Ignore autoplay promise rejection on restricted browsers
      });
    }
  }, [activeIndex, isPaused]);

  if (!activeItem) return null;

  return (
    <div className={cn("relative flex items-center justify-center py-2 px-4 sm:px-8", className)}>
      {/* Ambient glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto w-72 h-96 rounded-full bg-[#fdbb11]/12 blur-[90px]"
      />

      {/* Phone Wrapper (relative anchor for floating card) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative"
      >
        {/* Top-Left Overlapping Partner Pill Card */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ y: -4, scale: 1.03 }}
          className="hidden sm:flex items-center gap-2.5 absolute top-[18%] -left-14 lg:-left-16 z-40 rounded-2xl bg-white text-neutral-900 px-3.5 py-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-white/80 cursor-default"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0081FB] to-[#0052CC] shrink-0 flex items-center justify-center shadow-sm">
            <Image
              src="/images/meta-logo.svg"
              alt="Meta"
              width={16}
              height={16}
              className="w-4 h-4 object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="text-[11px] font-bold text-neutral-900 font-primary whitespace-nowrap">
              {badgeTitle}
            </p>
            <p className="text-[10px] text-neutral-500 font-primary whitespace-nowrap">
              {badgeSubtitle}
            </p>
          </div>
        </motion.div>

        {/* Mid-Right Overlapping Metric Card */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          whileHover={{ y: -4, scale: 1.04 }}
          className="hidden sm:flex flex-col items-center justify-center absolute top-[52%] -right-10 lg:-right-12 z-40 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-white/80 min-w-[116px] cursor-default"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span className="text-2xl font-extrabold tracking-tight text-[#0b1021] font-primary leading-none">
                {activeMeta.metric}
              </span>
              <span className="mt-1 text-[10px] font-medium text-neutral-500 font-primary whitespace-nowrap">
                {activeMeta.metricLabel}
              </span>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Smartphone Frame */}
        <div className="relative w-[250px] sm:w-[270px] lg:w-[278px] aspect-[9/17.6] rounded-[2.6rem] p-[7px] bg-black shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.12)]">
          {/* Inner Screen */}
          <div className="relative w-full h-full rounded-[2.15rem] overflow-hidden bg-[#07080d]">
            {/* Video / Image Story Media */}
            {activeItem.type === "video" && activeItem.src ? (
              <video
                ref={videoRef}
                key={activeItem.src}
                src={activeItem.src}
                poster={activeItem.poster}
                muted={isMuted}
                playsInline
                autoPlay
                loop
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={activeItem.src || activeItem.poster || ""}
                alt={activeItem.alt || "Social media story"}
                className="w-full h-full object-cover"
              />
            )}

            {/* Top & Bottom Gradient Scrims */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 via-black/35 to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/95 via-black/65 to-transparent z-10"
            />

            {/* Top Story Progress + Sponsored Header */}
            <div className="absolute inset-x-0 top-0 z-20 pt-3.5 px-3.5">
              {/* Segmented Progress Bars */}
              <div className="flex items-center gap-1.5 mb-2.5">
                {media.map((item, idx) => {
                  const widthPercent =
                    idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;

                  return (
                    <div
                      key={item.id || idx}
                      className="h-[2.5px] flex-1 rounded-full bg-white/30 overflow-hidden"
                    >
                      <div
                        className="h-full bg-white rounded-full transition-[width] duration-75 ease-linear"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Brand Avatar + Name + Sponsored + Mute */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-[#fdbb11] flex items-center justify-center text-[10px] font-extrabold text-black font-primary shrink-0">
                    T
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[11px] font-bold text-white truncate font-primary">
                      The Digital Pillar
                    </span>
                    <span className="text-[10px] text-neutral-300/80 font-primary shrink-0">
                      Sponsored
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted((m) => !m);
                  }}
                  aria-label={isMuted ? "Unmute story" : "Mute story"}
                  className="w-6 h-6 rounded-full bg-black/40 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/90 hover:text-[#fdbb11] transition-colors cursor-pointer shrink-0"
                >
                  {isMuted ? (
                    <VolumeX className="w-3 h-3" />
                  ) : (
                    <Volume2 className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>

            {/* Tap Left / Right Navigation Overlays */}
            <div className="absolute inset-0 z-10 flex">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous story"
                className="w-[35%] h-full cursor-pointer focus:outline-none"
              />
              <button
                type="button"
                onClick={goNext}
                aria-label="Next story"
                className="w-[65%] h-full cursor-pointer focus:outline-none"
              />
            </div>

            {/* Bottom Story Content: Yellow Pill + Bold Headline + Swipe Up CTA */}
            <div className="absolute inset-x-3.5 bottom-4 z-20 flex flex-col items-start">
              <span className="inline-block rounded-full bg-[#fdbb11] text-black text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 mb-2 shadow-sm">
                {activeMeta.pill}
              </span>

              <p className="text-[17px] sm:text-[18px] font-bold text-white leading-[1.18] tracking-tight font-primary mb-3.5 drop-shadow-sm">
                {activeMeta.headline}
              </p>

              <Link
                href="#service-booking-form"
                className="self-center inline-flex items-center justify-center rounded-full bg-white text-black font-bold text-[11px] px-5 py-2 shadow-lg hover:bg-[#fdbb11] transition-colors font-primary"
              >
                Swipe up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceHeroPhoneStories;
