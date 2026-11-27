import type { Metadata } from "next";
import { CareersContent } from "@/components/careers/careers-content";

export const metadata: Metadata = {
  title: "Careers | The Digital Pillar - Join Our Growth Studio in Pune",
  description:
    "Explore open roles in performance marketing, video editing, social media, web development, creator management, and AI automations at The Digital Pillar.",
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
