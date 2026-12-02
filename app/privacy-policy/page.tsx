import type { Metadata } from "next";
import { PrivacyContent } from "@/components/privacy/privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how The Digital Pillar collects, uses, and protects your personal information when you visit our website or contact our team.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <PrivacyContent />
    </main>
  );
}
