import type { Metadata } from "next";
import { TermsContent } from "@/components/terms/terms-content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms and Conditions covering website usage, agency retainers, intellectual property, and client work with The Digital Pillar.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <TermsContent />
    </main>
  );
}
