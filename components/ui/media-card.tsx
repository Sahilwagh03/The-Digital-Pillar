"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { withImageKitOriginalVideo } from "@/src/lib/imagekit";

export type MediaType = "image" | "video";

export interface MediaCardProps {
  src: string;
  type?: MediaType;
  alt?: string;
  poster?: string;
  className?: string;
  mediaClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  controls?: boolean;
  preload?: "none" | "metadata" | "auto";
  pauseWhenOffscreen?: boolean;
}

export function MediaCard({
  src,
  type,
  alt = "Media asset",
  poster,
  className,
  mediaClassName,
  width = 1280,
  height = 800,
  priority = false,
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  controls = false,
  preload,
  pauseWhenOffscreen = true,
}: MediaCardProps) {
  const [videoError, setVideoError] = useState(false);
  const [isInView, setIsInView] = useState(!pauseWhenOffscreen);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isVideo =
    type === "video" ||
    (!type && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(src));

  const resolvedVideoSrc = isVideo ? withImageKitOriginalVideo(src) : src;
  const resolvedPreload = preload ?? (autoPlay ? "metadata" : "none");

  useEffect(() => {
    if (!isVideo || videoError || !pauseWhenOffscreen) {
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVideo, videoError, pauseWhenOffscreen]);

  useEffect(() => {
    const video = videoRef.current;
    if (!isVideo || videoError || !video) return;

    video.defaultMuted = true;
    video.muted = muted;

    const shouldPlay = autoPlay && (pauseWhenOffscreen ? isInView : true);
    if (shouldPlay) {
      if (video.paused) {
        video.play().catch(() => {});
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [isVideo, videoError, autoPlay, isInView, pauseWhenOffscreen, muted, resolvedVideoSrc]);

  if (isVideo && !videoError) {
    return (
      <div
        ref={containerRef}
        className={cn("relative w-full h-full overflow-hidden bg-neutral-900", className)}
      >
        <video
          ref={videoRef}
          src={resolvedVideoSrc}
          poster={poster}
          autoPlay={autoPlay && (pauseWhenOffscreen ? isInView : true)}
          loop={loop}
          muted={muted}
          playsInline={playsInline}
          controls={controls}
          preload={resolvedPreload}
          onError={() => setVideoError(true)}
          className={cn("w-full h-full object-cover", mediaClassName)}
          aria-label={alt}
        />
      </div>
    );
  }

  const fallbackPlaceholder = "/images/services/social-media.jpg";
  const finalImageSrc = (isVideo && videoError && poster) ? poster : (src || poster || fallbackPlaceholder);

  return (
    <div className={cn("relative w-full h-full overflow-hidden bg-neutral-900", className)}>
      <Image
        src={finalImageSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized={finalImageSrc.startsWith("http")}
        className={cn("w-full h-full object-cover", mediaClassName)}
      />
    </div>
  );
}
