"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "overview",
    number: "01",
    title: "Overview",
    paragraphs: [
      "The Digital Pillar (thedigitalpillar.com) respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our agency services.",
    ],
  },
  {
    id: "information-collected",
    number: "02",
    title: "Information We Collect",
    paragraphs: [
      "We collect personal information that you voluntarily provide through our contact forms, consultation bookings, or email inquiries, such as your name, email address, phone number, company name, and project details.",
      "We may also automatically collect non-personal technical data, including browser type, device information, referring URLs, and page interactions, to improve website performance and user experience.",
    ],
  },
  {
    id: "how-we-use",
    number: "03",
    title: "How We Use Your Information",
    paragraphs: [
      "We use the information we collect to respond to inquiries, prepare project proposals, deliver contracted digital marketing and development services, send relevant service updates, and maintain the security and reliability of our website.",
      "We never sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    id: "cookies-analytics",
    number: "04",
    title: "Cookies & Analytics",
    paragraphs: [
      "Our website may use essential cookies and privacy-conscious analytics tools to understand traffic patterns and measure campaign effectiveness. You can control or disable cookies at any time through your browser settings.",
    ],
  },
  {
    id: "third-party-services",
    number: "05",
    title: "Third-Party Services",
    paragraphs: [
      "When delivering client campaigns or operating our website, we may integrate trusted third-party platforms (such as hosting providers, analytics, CRM tools, and advertising platforms like Meta and Google). These providers process data in accordance with their own privacy policies and security standards.",
    ],
  },
  {
    id: "data-security",
    number: "06",
    title: "Data Retention & Security",
    paragraphs: [
      "We implement appropriate technical and organizational safeguards to protect your data against unauthorized access, alteration, or disclosure. Personal data is retained only for as long as necessary to fulfill the purposes outlined in this policy or as required by applicable law.",
    ],
  },
  {
    id: "your-rights",
    number: "07",
    title: "Your Rights",
    paragraphs: [
      "You have the right to request access to, correction of, or deletion of your personal information held by us. To exercise these rights or opt out of future communications, please contact us using the details below.",
    ],
  },
  {
    id: "policy-updates",
    number: "08",
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any updates will be posted on this page with an updated revision date.",
    ],
  },
  {
    id: "contact",
    number: "09",
    title: "Contact Us",
    paragraphs: [
      "If you have any questions about this Privacy Policy or how your data is handled, please contact us at info@thedigitalpillar.com or write to us at Karvenagar, Pune, Maharashtra 411052, India.",
    ],
  },
];

export function PrivacyContent() {
  return (
    <div
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl h-[320px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(253,187,17,0.06)_0%,transparent_75%)] blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container size="lg" className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-20"
        >
          <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.28em] text-[#fdbb11] uppercase font-mono mb-4">
            LEGAL &amp; PRIVACY
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] font-primary">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-mono">
            Last updated: November 2026 · The Digital Pillar, Pune, India
          </p>
        </motion.div>

        {/* Main 2-Column Layout: Sticky TOC + Policy Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdbb11] mb-4">
                ON THIS PAGE
              </h2>
              <nav aria-label="Privacy policy sections">
                <ul className="space-y-2.5">
                  {PRIVACY_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="group flex items-center gap-3 text-sm text-neutral-300 hover:text-[#fdbb11] transition-colors"
                      >
                        <span className="text-xs font-mono text-neutral-500 group-hover:text-[#fdbb11]">
                          {sec.number}
                        </span>
                        <span>{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Policy Content */}
          <div className="lg:col-span-8 space-y-6">
            {PRIVACY_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-xs font-mono font-bold text-[#fdbb11]">
                    {sec.number}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {sec.title}
                  </h2>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            {/* Bottom Contact CTA */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h3 className="text-lg font-bold text-white">
                  Questions about your data?
                </h3>
                <p className="text-sm text-neutral-400 mt-1">
                  Contact our team anytime for privacy or data requests.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#fdbb11]/90 transition-all shrink-0"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
