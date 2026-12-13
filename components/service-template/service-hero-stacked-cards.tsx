"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, type TargetAndTransition, type Transition } from "motion/react";
import { MediaCard } from "@/components/ui/media-card";
import { ServiceHeroMediaItem } from "@/constants/services";
import { cn } from "@/lib/utils";

interface ServiceHeroStackedCardsProps {
  media: ServiceHeroMediaItem[];
  title?: string;
  className?: string;
}

type CardPosition = "center" | "left" | "right" | "hidden";

const CARD_TRANSFORMS: Record<CardPosition, TargetAndTransition> = {
  center: {
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    zIndex: 30,
    opacity: 1,
  },
  left: {
    x: -135,
    y: 8,
    rotate: -11,
    scale: 0.92,
    zIndex: 15,
    opacity: 0.88,
  },
  right: {
    x: 135,
    y: 8,
    rotate: 11,
    scale: 0.92,
    zIndex: 20,
    opacity: 0.88,
  },
  hidden: {
    x: 0,
    y: 16,
    rotate: 0,
    scale: 0.85,
    zIndex: 5,
    opacity: 0,
  },
};

const SPRING_TRANSITION: Transition = {
  duration: 0.65,
  ease: [0.16, 1, 0.3, 1],
};

const AUTO_SWAP_INTERVAL_MS = 4000;
const RESUME_DELAY_MS = 3000;

export function ServiceHeroStackedCards({
  media,
  title = "Showcase",
  className,
}: ServiceHeroStackedCardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = media.length;

  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const pausePlayback = useCallback(() => {
    clearResumeTimer();
    isPausedRef.current = true;
  }, [clearResumeTimer]);

  const resumePlayback = useCallback((delay = 0) => {
    clearResumeTimer();
    if (delay <= 0) {
      isPausedRef.current = false;
      return;
    }
    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, delay);
  }, [clearResumeTimer]);

  const advanceNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Clean single-timer cycle
  useEffect(() => {
    if (total <= 1) return;

    const interval = setInterval(() => {
      if (!isPausedRef.current) {
        advanceNext();
      }
    }, AUTO_SWAP_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      clearResumeTimer();
    };
  }, [total, advanceNext, clearResumeTimer]);

  // Pre-calculate card positions relative to currentIndex
  const cardStates = useMemo(() => {
    return media.map((item, index) => {
      let offset = (index - currentIndex) % total;
      if (offset < 0) offset += total;

      let position: CardPosition = "hidden";
      if (offset === 0) position = "center";
      else if (offset === 1) position = "right";
      else if (offset === total - 1 || offset === 2) position = "left";

      return {
        item,
        index,
        position,
        isCenter: position === "center",
        transform: CARD_TRANSFORMS[position],
      };
    });
  }, [media, currentIndex, total]);

  if (!media || media.length === 0) return null;

  return (
    <div
      className={cn(
        "relative w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[620px] xl:max-w-[680px] mx-auto py-2 select-none",
        className
      )}
      onMouseEnter={pausePlayback}
      onMouseLeave={() => resumePlayback(0)}
      onTouchStart={pausePlayback}
      onTouchEnd={() => resumePlayback(RESUME_DELAY_MS)}
    >
      {/* 3-Card Fan Stage */}
      <div className="relative w-full h-[320px] sm:h-[360px] lg:h-[400px] flex items-center justify-center overflow-hidden">
        {cardStates.map(({ item, index, isCenter, transform }) => (
          <motion.div
            key={item.id || `${item.src}-${index}`}
            className="absolute w-[220px] sm:w-[250px] lg:w-[285px] xl:w-[305px] h-[300px] sm:h-[340px] lg:h-[380px] cursor-pointer"
            initial={false}
            animate={transform}
            transition={SPRING_TRANSITION}
            onClick={() => {
              if (isCenter) {
                advanceNext();
              } else {
                setCurrentIndex(index);
              }
            }}
          >
            <div
              className={cn(
                "relative w-full h-full rounded-[24px] sm:rounded-[28px] overflow-hidden bg-neutral-950 border transition-all duration-300",
                isCenter
                  ? "border-white/20 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.95),0_0_30px_rgba(253,187,17,0.18)] ring-1 ring-white/10"
                  : "border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.85)] filter brightness-[0.88] hover:brightness-100"
              )}
            >
              <MediaCard
                type={item.type || "video"}
                src={item.src}
                alt={item.alt || `${title} Showcase ${index + 1}`}
                poster={item.poster}
                priority={isCenter}
                autoPlay={isCenter}
                loop={true}
                muted={true}
                playsInline={true}
                preload={isCenter ? "metadata" : "none"}
                pauseWhenOffscreen={true}
                className="w-full h-full"
                mediaClassName="w-full h-full object-cover"
              />

              {/* Ambient vignette */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}



