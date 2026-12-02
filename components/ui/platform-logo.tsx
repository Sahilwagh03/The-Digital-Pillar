"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface PlatformLogoProps {
  platform: string;
  className?: string;
}

function getFallbackDotColor(platform: string): string {
  const p = platform.toLowerCase();
  if (p.includes("google")) return "bg-[#4285F4]";
  if (p.includes("meta") || p.includes("facebook") || p.includes("instagram")) return "bg-[#0668E1]";
  if (p.includes("linkedin")) return "bg-[#0A66C2]";
  if (p.includes("youtube")) return "bg-[#FF0000]";
  if (p.includes("apple") || p.includes("app store")) return "bg-white";
  if (p.includes("bing") || p.includes("yahoo")) return "bg-[#008373]";
  if (p.includes("amazon")) return "bg-[#FF9900]";
  return "bg-[#fdbb11]";
}

/**
 * Renders an inline vector logo for paid media and ad-tech platforms
 * (Google Ads, Meta, Instagram, LinkedIn, YouTube, Bing, Yahoo!, etc.),
 * falling back to a small indicator dot for non-company strategy tags.
 */
export function PlatformLogo({ platform, className }: PlatformLogoProps) {
  const uid = useId().replace(/:/g, "");
  const key = platform.trim().toLowerCase();
  const iconClass = cn("w-4 h-4 shrink-0", className);

  // Google Ads
  if (key === "google ads") {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path
          d="M14.3 4.1 6.1 18.3a2.4 2.4 0 0 0 4.15 2.4L18.45 6.5A2.4 2.4 0 0 0 14.3 4.1Z"
          fill="#FBBC04"
          transform="rotate(-12 12 12)"
        />
        <path
          d="M12.1 4.2 19.8 17.6a2.4 2.4 0 0 1-4.16 2.4L7.94 6.6A2.4 2.4 0 0 1 12.1 4.2Z"
          fill="#4285F4"
        />
        <circle cx="5.4" cy="18.2" r="2.7" fill="#34A853" />
      </svg>
    );
  }

  // Google Shopping
  if (key === "google shopping") {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path
          d="M12.2 2.5H6.5a2 2 0 0 0-2 2v5.7a2 2 0 0 0 .59 1.41l7.9 7.9a2 2 0 0 0 2.83 0l4.69-4.69a2 2 0 0 0 0-2.83l-7.9-7.9A2 2 0 0 0 12.2 2.5Z"
          fill="#4285F4"
        />
        <path d="M12.2 2.5H6.5a2 2 0 0 0-2 2v5.7l4.1 4.1 5.6-5.6-2-6.2Z" fill="#EA4335" />
        <path d="m14.2 8.7-5.6 5.6 4.39 4.39 5.6-5.6-4.39-4.39Z" fill="#FBBC04" />
        <path d="m18.59 13.09-5.6 5.6.01.01a2 2 0 0 0 2.83 0l4.69-4.69a2 2 0 0 0 0-2.83l-1.93 1.91Z" fill="#34A853" />
        <circle cx="8" cy="6" r="1.4" fill="#FFFFFF" />
      </svg>
    );
  }

  // Google Play
  if (key === "google play") {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path d="M4.2 2.8A1.4 1.4 0 0 0 3.5 4v16a1.4 1.4 0 0 0 .7 1.2l9.2-9.2L4.2 2.8Z" fill="#32BBFF" />
        <path d="m13.4 12 3.4-3.4-11.2-6.3c-.5-.3-1-.2-1.4.5L13.4 12Z" fill="#32D74B" />
        <path d="m16.8 15.4 3.6-2.1a1.5 1.5 0 0 0 0-2.6l-3.6-2.1L13.4 12l3.4 3.4Z" fill="#FFBE0B" />
        <path d="M4.2 21.2c.4.7.9.8 1.4.5l11.2-6.3L13.4 12l-9.2 9.2Z" fill="#FF3B30" />
      </svg>
    );
  }

  // YouTube Ads
  if (key.includes("youtube")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4.2" fill="#FF0000" />
        <path d="M10 8.8v6.4l5.6-3.2L10 8.8Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // Meta Reels
  if (key === "meta reels") {
    const gradId = `reels-grad-${uid}`;
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill={`url(#${gradId})`} />
        <path d="M2.5 8.5h19" stroke="#FFFFFF" strokeWidth="1.7" />
        <path d="m8 2.5 3 6M14 2.5l3 6" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M10.2 11.4v6.2l5.2-3.1-5.2-3.1Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // Meta / Meta Catalog
  if (key === "meta" || key === "meta catalog") {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path
          fill="#0081FB"
          d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
        />
      </svg>
    );
  }

  // Instagram
  if (key.includes("instagram")) {
    const gradId = `ig-grad-${uid}`;
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FD5949" />
            <stop offset="50%" stopColor="#D6249F" />
            <stop offset="100%" stopColor="#285AEB" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
        <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="3" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
      </svg>
    );
  }

  // LinkedIn
  if (key.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
        <path
          fill="#FFFFFF"
          d="M7.5 10.1H5.1v7.6h2.4v-7.6ZM6.3 6.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm11.6 7c0-2.3-1.2-3.4-2.9-3.4-1.3 0-1.9.7-2.2 1.2v-1H10.5v7.6h2.4v-4.2c0-.2 0-.5.1-.6.2-.5.7-1 1.4-1 1 0 1.4.8 1.4 1.8v4h2.4v-4.4Z"
        />
      </svg>
    );
  }

  // Yahoo!
  if (key.includes("yahoo")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#6001D2" />
        <path
          fill="#FFFFFF"
          d="M6.2 8.2h2.3l2.1 4.4 2.1-4.4h2.3l-3.3 6.5v3.1h-2.2v-3.1L6.2 8.2ZM16.4 14.3l.6-6.1h2l-.7 6.1h-1.9Zm1 1.2a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"
        />
      </svg>
    );
  }

  // Bing (Microsoft Bing)
  if (key === "bing" || key.includes("microsoft")) {
    const bingId = `bing-grad-${uid}`;
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <defs>
          <linearGradient id={bingId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#35C2F2" />
            <stop offset="100%" stopColor="#0078D4" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${bingId})`}
          d="M6.2 3.2v15.1l4.4 2.5 7.4-4.2v-4l-5.7-2.1 1.6 3.7-3.4 2V5.1L6.2 3.2Z"
        />
      </svg>
    );
  }

  // Apple App Store
  if (key === "app store" || key.includes("apple")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#0D96F6" />
        <path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          d="M12 6.4 7.3 15.8M12 6.4l4.7 9.4M6.5 13.7h11"
        />
      </svg>
    );
  }

  // Programmatic Ad Networks / DSP
  if (key.includes("programmatic")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#181B29" stroke="#FDBB11" strokeWidth="1.4" />
        <circle cx="8" cy="8.5" r="1.6" fill="#FDBB11" />
        <circle cx="16" cy="8.5" r="1.6" fill="#38BDF8" />
        <circle cx="12" cy="15.8" r="1.6" fill="#34D399" />
        <path d="M9.4 9.5 14.6 9.5M8.7 9.9l2.6 4.6M15.3 9.9l-2.6 4.6" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  // Fallback dot for non-company strategy badges
  return (
    <span
      className={cn("w-1.5 h-1.5 rounded-full shrink-0", getFallbackDotColor(platform))}
      aria-hidden="true"
    />
  );
}
