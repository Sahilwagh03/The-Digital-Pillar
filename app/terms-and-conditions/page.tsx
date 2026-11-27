import type { Metadata } from "next";
import { TermsContent } from "@/components/terms/terms-content";

export const metadata: Metadata = {
  title: "Terms & Conditions | The Digital Pillar",
  description:
    "Read the Terms and Conditions governing website usage, agency services, intellectual property, and client engagements with The Digital Pillar.",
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
