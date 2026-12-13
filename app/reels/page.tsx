import React from "react";
import type { Metadata } from "next";
import { ReelsClient } from "@/components/reels/reels-client";

export const metadata: Metadata = {
  title: "Reel Guides & Resources",
  description:
    "Browse step-by-step guides, AI prompts, and resources shared in our Instagram Reels.",
  alternates: {
    canonical: "/reels",
  },
};

export default function ReelsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <ReelsClient />
    </main>
  );
}
