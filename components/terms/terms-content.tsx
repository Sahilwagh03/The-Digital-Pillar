"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";

interface TermsSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using the website of The Digital Pillar (thedigitalpillar.com) or engaging our agency for digital marketing, creative production, web development, or AI automation services, you agree to be bound by these Terms and Conditions.",
      "If you are entering into these terms on behalf of a company or other legal entity, you represent that you have the authority to bind that entity to these terms.",
    ],
  },
  {
    id: "services",
    number: "02",
    title: "Scope of Services",
    paragraphs: [
      "All services, including Performance Marketing, Content Creation, Social Media Management, UGC Production, Web Design & Development, Content Strategy, Creator Management, Meta & Google Ads, and AI Automations, are governed by a mutually signed Statement of Work (SOW) or Retainer Agreement.",
      "Deliverables, timelines, revision rounds, and performance KPIs are defined specifically within each client's SOW. Any additional requests outside the agreed scope will be quoted separately.",
    ],
  },
  {
    id: "intellectual-property",
    number: "03",
    title: "Intellectual Property",
    paragraphs: [
      "Upon full and final payment of all applicable invoices, ownership of final approved client deliverables (custom creatives, websites, ad copies, and campaign assets) transfers to the client, unless otherwise specified for third-party licensed assets, stock media, fonts, or creator usage rights.",
      "The Digital Pillar retains the right to showcase completed work, campaign results, and non-confidential case studies in our portfolio, website, and pitch materials unless restricted by a written Non-Disclosure Agreement (NDA).",
    ],
  },
  {
    id: "client-responsibilities",
    number: "04",
    title: "Client Responsibilities",
    paragraphs: [
      "Clients agree to provide timely access to required brand assets, ad accounts, analytics platforms, product samples, and feedback so that production and campaign schedules remain on track.",
      "Delays in client approvals or asset delivery may result in corresponding adjustments to project timelines without liability to The Digital Pillar.",
    ],
  },
  {
    id: "payments",
    number: "05",
    title: "Payments, Retainers & Ad Spend",
    paragraphs: [
      "Agency service fees and monthly retainers are billed in advance as outlined in the applicable proposal or invoice. Ad spend budgets on platforms such as Meta, Google, or creator payouts are paid directly by the client or funded prior to campaign launch.",
      "Late payments beyond the agreed due date may pause ongoing deliverables or ad management until the account is brought current.",
    ],
  },
  {
    id: "confidentiality",
    number: "06",
    title: "Confidentiality",
    paragraphs: [
      "Both parties agree to keep proprietary business information, campaign data, pricing, customer lists, and strategic roadmaps strictly confidential and not disclose them to third parties without prior written consent.",
    ],
  },
  {
    id: "liability",
    number: "07",
    title: "Limitation of Liability",
    paragraphs: [
      "While we engineer every campaign and digital product for maximum performance, digital marketing outcomes depend on market conditions, platform algorithms, and third-party services outside our direct control. The Digital Pillar makes no guarantee of specific revenue figures unless explicitly stated in writing.",
      "To the maximum extent permitted by law, The Digital Pillar's total liability for any claim arising from our services shall not exceed the total fees paid by the client in the preceding three (3) months.",
    ],
  },
  {
    id: "termination",
    number: "08",
    title: "Termination",
    paragraphs: [
      "Either party may terminate an ongoing retainer by providing written notice as specified in the governing agreement (typically 30 days). Fees for work already completed or in progress up to the termination date remain payable.",
    ],
  },
  {
    id: "governing-law",
    number: "09",
    title: "Governing Law & Jurisdiction",
    paragraphs: [
      "These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.",
    ],
  },
  {
    id: "contact",
    number: "10",
    title: "Contact Information",
    paragraphs: [
      "For questions regarding these Terms and Conditions, please reach out to us at info@thedigitalpillar.com or visit our office in Karvenagar, Pune, Maharashtra 411052.",
    ],
  },
];

export function TermsContent() {
  return (
    <div
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pt-32 sm:pt-40 overflow-hidden"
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
            LEGAL & COMPLIANCE
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] font-primary">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 font-mono">
            Last updated: November 2026 · The Digital Pillar, Pune, India
          </p>
        </motion.div>

        {/* Main 2-Column Layout: Sticky TOC + Legal Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdbb11] mb-4">
                ON THIS PAGE
              </h2>
              <nav aria-label="Terms sections">
                <ul className="space-y-2.5">
                  {TERMS_SECTIONS.map((sec) => (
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

          {/* Legal Content */}
          <div className="lg:col-span-8 space-y-6">
            {TERMS_SECTIONS.map((sec) => (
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
                  Have questions about our terms?
                </h3>
                <p className="text-sm text-neutral-400 mt-1">
                  Reach out to our team for clarifications before starting your
                  project.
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
