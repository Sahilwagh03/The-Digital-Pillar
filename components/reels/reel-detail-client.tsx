"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { fetchReels, getReelsApiUrl } from "@/lib/reels";
import type { ReelItem } from "@/types/reel";
import { MarkdownGuide, ReelThumbnail } from "./reel-shared";

export function ReelDetailClient() {
  const searchParams = useSearchParams();
  const activeReelId = searchParams.get("reel")?.trim() || "";

  const [reels, setReels] = useState<ReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isConfigured = Boolean(getReelsApiUrl());

  useEffect(() => {
    if (!isConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchReels();
        if (!cancelled) setReels(data);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load guide."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isConfigured]);

  const activeReel = useMemo(() => {
    if (!activeReelId) return null;
    return (
      reels.find(
        (r) =>
          r.id.toLowerCase() === activeReelId.toLowerCase() ||
          r.keyword.toLowerCase() === activeReelId.toLowerCase()
      ) || null
    );
  }, [reels, activeReelId]);

  if (!isConfigured) {
    return (
      <section className="mx-auto w-full max-w-4xl px-4 sm:px-6 pt-32 pb-24">
        <Link
          href="/reels"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#fdbb11] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all guides
        </Link>
        <div className="rounded-2xl border border-[#fdbb11]/30 bg-[#fdbb11]/10 p-6 text-sm text-white/85">
          Google Sheet feed is not configured (`NEXT_PUBLIC_REELS_API_URL`).
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="mx-auto w-full max-w-4xl px-4 sm:px-6 pt-32 pb-24">
        <div className="h-4 w-32 rounded bg-white/10 mb-8 animate-pulse" />
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-10 animate-pulse space-y-4">
          <div className="h-6 w-24 rounded-full bg-white/10" />
          <div className="h-9 w-3/4 rounded bg-white/10" />
          <div className="h-4 w-full rounded bg-white/10" />
          <div className="h-4 w-5/6 rounded bg-white/10" />
          <div className="h-4 w-2/3 rounded bg-white/10" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-4xl px-4 sm:px-6 pt-32 pb-24">
        <Link
          href="/reels"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#fdbb11] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all guides
        </Link>
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-300">
          {error}
        </div>
      </section>
    );
  }

  if (!activeReelId || !activeReel) {
    return (
      <section className="mx-auto w-full max-w-4xl px-4 sm:px-6 pt-32 pb-24">
        <Link
          href="/reels"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#fdbb11] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all guides
        </Link>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">
            Guide Not Found
          </h1>
          <p className="text-white/65 mb-6">
            {activeReelId
              ? `We couldn't find a guide matching "${activeReelId}".`
              : "No guide ID was specified."}
          </p>
          <Link
            href="/reels"
            className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#e5a70b] transition-colors"
          >
            Browse All Guides
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-4xl px-4 sm:px-6 pt-32 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/reels"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#fdbb11] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all guides
        </Link>

        {activeReel.reel_url && (
          <a
            href={activeReel.reel_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-4 py-2 text-sm font-semibold text-black hover:bg-[#e5a70b] transition-colors"
          >
            Watch Original Reel
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-6">
          {activeReel.title}
        </h1>

        {activeReel.thumb && (
          <div className="mb-8">
            <ReelThumbnail
              thumb={activeReel.thumb}
              keyword={activeReel.keyword}
              title={activeReel.title}
            />
          </div>
        )}

        {activeReel.md_content ? (
          <MarkdownGuide content={activeReel.md_content} />
        ) : (
          <p className="text-white/60">
            No markdown content available for this guide yet.
          </p>
        )}
      </article>
    </section>
  );
}
