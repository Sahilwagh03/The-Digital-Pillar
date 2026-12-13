"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { fetchReels, getReelsApiUrl } from "@/lib/reels";
import type { ReelItem } from "@/types/reel";
import { ReelThumbnail } from "./reel-shared";

export function ReelsClient() {
  const [reels, setReels] = useState<ReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const isConfigured = Boolean(getReelsApiUrl());

  const loadReels = async (forceRefresh = false) => {
    try {
      if (forceRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      const data = await fetchReels({ forceRefresh });
      setReels(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load reel guides."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!isConfigured) {
      setLoading(false);
      return;
    }
    loadReels(false);
  }, [isConfigured]);

  const filteredReels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reels;
    return reels.filter(
      (r) =>
        r.keyword.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.tags.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
    );
  }, [reels, query]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-32 pb-24">
      <div className="max-w-2xl mb-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#fdbb11] mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          Reel Resources
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
          Guides &amp; Resources
        </h1>
        <p className="text-white/65 text-base sm:text-lg">
          Search by the keyword from our Instagram Reels to open the full
          step-by-step guide, prompts, and links.
        </p>
      </div>

      {/* Search & Refresh Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by keyword, title, or topic (e.g. AGENT, CLAUDE, PROMPT)..."
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] pl-11 pr-10 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#fdbb11]/60 focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {isConfigured && (
          <button
            type="button"
            onClick={() => loadReels(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white/80 hover:border-white/25 hover:text-white disabled:opacity-50 transition-colors"
          >
            <RefreshCw
              className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        )}
      </div>

      {/* Unconfigured notice */}
      {!isConfigured && (
        <div className="rounded-2xl border border-[#fdbb11]/30 bg-[#fdbb11]/10 p-6 text-sm text-white/85">
          <p className="font-semibold text-[#fdbb11] mb-1">
            Google Sheet Feed Not Connected Yet
          </p>
          <p className="text-white/75">
            Set{" "}
            <code className="font-mono text-[#fdbb11]">
              NEXT_PUBLIC_REELS_API_URL
            </code>{" "}
            in your <code className="font-mono">.env</code> file to your
            deployed Google Apps Script Web App URL, then rebuild.
          </p>
        </div>
      )}

      {/* Loading skeleton */}
      {isConfigured && loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 animate-pulse"
            >
              <div className="aspect-video w-full rounded-xl bg-white/10 mb-4" />
              <div className="h-4 w-20 rounded bg-white/10 mb-3" />
              <div className="h-5 w-3/4 rounded bg-white/10 mb-2" />
              <div className="h-4 w-1/2 rounded bg-white/10" />
            </div>
          ))}
        </div>
      )}

      {/* Error state */}
      {isConfigured && !loading && error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center">
          <p className="text-red-300 font-medium mb-3">{error}</p>
          <button
            type="button"
            onClick={() => loadReels(true)}
            className="rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty state */}
      {isConfigured && !loading && !error && filteredReels.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
          <p className="text-white/70">
            {query
              ? `No guides found matching "${query}".`
              : "No published guides yet."}
          </p>
        </div>
      )}

      {/* Grid */}
      {isConfigured && !loading && !error && filteredReels.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReels.map((item) => {
            const detailHref = `/reels/view?reel=${encodeURIComponent(item.id)}`;
            return (
              <div
                key={item.id}
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-[#fdbb11]/40 hover:bg-white/[0.05] transition-all"
              >
                <Link href={detailHref}>
                  <ReelThumbnail
                    thumb={item.thumb}
                    keyword={item.keyword}
                    title={item.title}
                  />
                </Link>

                <div className="flex-1 flex flex-col pt-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    {item.keyword && (
                      <span className="inline-flex items-center rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#fdbb11]">
                        {item.keyword}
                      </span>
                    )}
                    {item.reel_url && (
                      <a
                        href={item.reel_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-white/50 hover:text-[#fdbb11] inline-flex items-center gap-1 transition-colors"
                      >
                        Reel
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <Link
                    href={detailHref}
                    className="text-lg font-semibold text-white group-hover:text-[#fdbb11] transition-colors line-clamp-2 mb-2"
                  >
                    {item.title}
                  </Link>

                  {item.tags && (
                    <p className="text-xs text-white/50 line-clamp-1 mb-4">
                      {item.tags}
                    </p>
                  )}

                  <div className="mt-auto pt-3 border-t border-white/5">
                    <Link
                      href={detailHref}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#fdbb11] hover:text-[#e5a70b] transition-colors"
                    >
                      Open Guide
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
