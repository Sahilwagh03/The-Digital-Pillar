import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ReelDetailClient } from "@/components/reels/reel-detail-client";

export const metadata: Metadata = {
  title: "Reel Guide",
  description:
    "Step-by-step guide, AI prompts, and resources from our Instagram Reels.",
  alternates: {
    canonical: "/reels/view",
  },
};

export default function ReelDetailPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 pt-32 pb-24 text-white/60 text-sm">
            Loading guide...
          </div>
        }
      >
        <ReelDetailClient />
      </Suspense>
    </main>
  );
}
