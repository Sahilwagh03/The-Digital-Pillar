import type { ReelItem, ReelsApiResponse } from "@/types/reel";

const CACHE_KEY = "tdp_reels_cache_v1";
const CACHE_TTL_MS = 60 * 1000; // 1 minute client cache for instant back/forward nav

interface CachedReels {
  timestamp: number;
  reels: ReelItem[];
}

export function getReelsApiUrl(): string {
  return (process.env.NEXT_PUBLIC_REELS_API_URL || "").trim();
}

function readCache(): ReelItem[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedReels;
    if (!parsed || !Array.isArray(parsed.reels)) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.reels;
  } catch {
    return null;
  }
}

function writeCache(reels: ReelItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const payload: CachedReels = { timestamp: Date.now(), reels };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchReels(options?: {
  forceRefresh?: boolean;
}): Promise<ReelItem[]> {
  const apiUrl = getReelsApiUrl();
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_REELS_API_URL is not configured.");
  }

  if (!options?.forceRefresh) {
    const cached = readCache();
    if (cached) return cached;
  }

  const separator = apiUrl.includes("?") ? "&" : "?";
  const requestUrl = options?.forceRefresh
    ? `${apiUrl}${separator}_t=${Date.now()}`
    : apiUrl;

  const response = await fetch(requestUrl, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(`Failed to load reels (${response.status})`);
  }

  const data = (await response.json()) as ReelsApiResponse;
  if (data.error) {
    throw new Error(data.error);
  }

  const reels = Array.isArray(data.reels) ? data.reels : [];
  writeCache(reels);
  return reels;
}
