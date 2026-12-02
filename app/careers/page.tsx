import type { Metadata } from "next";
import { CareersContent } from "@/components/careers/careers-content";

export const metadata: Metadata = {
  title: "Careers at Our Pune Marketing Studio",
  description:
    "Explore careers in performance marketing, video editing, social media, web development, creator management, and AI automation at The Digital Pillar in Pune.",
  alternates: {
    canonical: "/careers",
  },
};

export default function CareersPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <CareersContent />
    </main>
  );
}
