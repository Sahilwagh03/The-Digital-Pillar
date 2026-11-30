"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  ShieldCheck,
  Star,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ServiceFaq } from "./service-faq";
import { ServiceCloseAndForm } from "./service-close-form";
import { ConnectedWorkflowGraph } from "./connected-workflow-graph";
import { ServiceData } from "@/constants/services";

interface AiAutomationViewProps {
  data: ServiceData;
}

const FOUR_PHASES = [
  {
    phase: "Phase 1",
    title: "Business Audit",
    description:
      "We document your operations, analyze your tech stack, and interview your team to find the most inefficient processes. You get a root-cause bottleneck report, process maps, and prioritized AI & automation opportunities.",
  },
  {
    phase: "Phase 2",
    title: "Systems Buildout",
    description:
      "We standardize your pipelines and tasks, centralize operations into one source of truth, and maximize your existing tech spend—setting up CRMs, WhatsApp routing, and booking workflows tailored to your business.",
  },
  {
    phase: "Phase 3",
    title: "AI & Automation Build",
    description:
      "Our engineers build and connect your automations using custom code, Claude/OpenAI, Make.com, n8n, and your existing tools—running multiple cycles of testing until every handoff is accurate and instant.",
  },
  {
    phase: "Phase 4",
    title: "Training, Metrics, SOPs",
    description:
      "We guarantee adoption by winning team buy-in upfront, simplifying procedures with clear SOPs, and setting up a clean KPI dashboard—so leadership never has to micromanage.",
  },
];

const CASE_STUDIES = [
  {
    sector: "REAL ESTATE PIPELINES",
    headline: "< 15s Lead Response From 4+ Hour Manual Delays",
    beforeAfter: "4 hrs → < 15s",
    whatWeDid:
      "Connected Meta Lead Ads, website forms, and WhatsApp Business API into an AI qualification flow that scores buyer budget, books site visits, and dispatches the assigned sales rep in real time.",
    quote:
      "Every enquiry now gets an intelligent WhatsApp reply and calendar link before our competitors even open their inbox.",
    author: "Sales Operations Lead",
    company: "Pune Property Pipelines",
  },
  {
    sector: "HOSPITALITY & DINING",
    headline: "+85% Automated 5-Star Reviews & Zero Manual Follow-Up",
    beforeAfter: "Manual → +85% Lift",
    whatWeDid:
      "Built an automated table booking sync, VIP guest tagging pipeline, and post-visit WhatsApp review funnel that turns completed dining visits into verified Google reviews.",
    quote:
      "Our team stopped chasing feedback manually, and our 5-star review velocity jumped 85% across locations.",
    author: "Operations Team",
    company: "RMH Foods Group",
  },
  {
    sector: "D2C & GROWTH TEAMS",
    headline: "50+ Ad Variations/Mo Without Adding Headcount",
    beforeAfter: "Manual Ops → 10X Output",
    whatWeDid:
      "Automated creative brief intake, AI hook/script variation drafting, editor task routing, and daily ad-spend anomaly alerts—eliminating manual copy-pasting between sheets and Slack.",
    quote:
      "We scaled creative testing output and daily KPI reporting without hiring extra coordinators.",
    author: "Growth Ops Lead",
    company: "Qova Creative Ops",
  },
];

const TECH_STACK_CATEGORIES = [
  {
    category: "CRM",
    icon: Database,
    tools: ["HubSpot", "Zoho CRM", "Monday.com", "GoHighLevel"],
  },
  {
    category: "Project Management",
    icon: Layers,
    tools: ["Monday.com", "Airtable", "ClickUp", "Notion"],
  },
  {
    category: "Custom Scripting",
    icon: Cpu,
    tools: ["JavaScript / TS", "Python", "RAG Pipelines", "Webhooks & REST"],
  },
  {
    category: "Artificial Intelligence",
    icon: Bot,
    tools: ["Claude", "ChatGPT / OpenAI", "Voice AI", "Prompt Guardrails"],
  },
  {
    category: "Automation & Messaging",
    icon: Workflow,
    tools: ["Make.com", "n8n", "Zapier", "WhatsApp Business API"],
  },
];

const PARTNERSHIP_BADGES = [
  {
    badge: "WORKFLOW ARCHITECTURE",
    title: "Make.com & n8n Specialists",
    detail:
      "Production-grade multi-step scenarios with error handling, retries, and zero silent failures across your entire stack.",
  },
  {
    badge: "ENTERPRISE AI",
    title: "Claude & OpenAI Systems",
    detail:
      "Deterministic LLM routing, structured JSON outputs, and brand-grounded RAG knowledge bases built for reliability.",
  },
  {
    badge: "CRM & WHATSAPP OPS",
    title: "HubSpot, Zoho & WhatsApp API",
    detail:
      "Built directly inside your own accounts so you retain 100% data ownership, full access, and zero vendor lock-in.",
  },
];

const OUTPERFORM_PILLARS = [
  {
    number: "01",
    title: "Full-Stack Specialization",
    description:
      "We specialize in the entire operational stack: CRMs, Project Management, WhatsApp API, AI agents, and custom workflow automation.",
  },
  {
    number: "02",
    title: "Consultative & Outcome-Backed",
    description:
      "We take a consultative audit-first approach so you don't miss hidden bottlenecks or fumble implementation—and we back our builds with clear SOPs and SLAs.",
  },
  {
    number: "03",
    title: "100% Tech Agnostic",
    description:
      "We are not married to any single tool. We stay flexible to your existing operations and only recommend what actually saves time and protects margins.",
  },
];

const CONSTRAINT_MATRIX = {
  problems: [
    "Low profit margin",
    "Lead response delays",
    "Uncompetitive speed",
    "Overworked staff",
    "Manual redundancies",
    "No clarity or control",
    "Inconsistency and error",
  ],
  solutions: [
    "Displace busywork with automation",
    "Cut dependencies with better systems",
    "Add leverage with AI qualification",
    "Automate repetitive manual tasks",
    "Sync tools and CRM data",
    "Establish one source of truth",
    "Automate for predictable outputs",
  ],
  outcomes: [
    "Higher profit margin",
    "< 15s instant lead service",
    "Better customer experience",
    "Add capacity without hiring",
    "Zero missed enquiries",
    "Better executive decisions",
    "Consistent operational quality",
  ],
};

const VERIFIED_REVIEWS = [
  {
    quote:
      "They mapped our entire WhatsApp-to-CRM leak in one audit and shipped an instant response system in under two weeks.",
    role: "Managing Partner",
    company: "Pune Property Pipelines",
  },
  {
    quote:
      "Our post-visit review funnel runs completely on autopilot now—85% more 5-star reviews without staff lifting a finger.",
    role: "Hospitality Director",
    company: "RMH Foods Group",
  },
  {
    quote:
      "Instead of pitching shiny AI toys, they connected the exact tools we already pay for and cut hours of daily reporting.",
    role: "Performance Marketing Lead",
    company: "E-Commerce Account",
  },
  {
    quote:
      "Clean documentation, full access on our own accounts, and workflows that actually hold up under real ad volume.",
    role: "Creative Ops Lead",
    company: "Qova Creative Ops",
  },
];

export function AiAutomationView({ data }: AiAutomationViewProps) {
  return (
    <main className="min-h-screen flex flex-col bg-transparent text-white">
      {/* 1. HERO — Clean Editorial Split + Grounded Interactive AI Stack Matrix (n8n / Lindy style) */}
      <section
        data-nav-theme="dark"
        className="relative w-full overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16"
      >
        <Container size="lg" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Concise Copy, Visible CTA, Clean Inline Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col items-start"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fdbb11] mb-3">
                AI AUTOMATION AGENCY
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-[-0.03em] leading-[1.08] text-white font-primary">
                We systemize and automate{" "}
                <span className="text-[#fdbb11]">for profitable scale.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed font-primary max-w-lg">
                Done-for-you AI workflows built on your existing stack—replying
                to every lead in under 15 seconds and removing manual ops.
              </p>

              {/* Primary CTA Button — Always visible above the fold */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="#service-booking-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 hover:bg-[#e5a70b] active:scale-95 transition-all"
                >
                  <span>Free Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="#ai-case-studies"
                  className="text-xs sm:text-sm font-semibold text-neutral-300 hover:text-[#fdbb11] transition-colors"
                >
                  View client results →
                </Link>
              </div>

              {/* Clean 3-Stat Proof Strip */}
              <div className="mt-8 pt-6 border-t border-white/10 w-full grid grid-cols-3 gap-5">
                {(data.proofBar?.items || []).slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl sm:text-3xl font-bold text-white font-primary">
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-neutral-400 font-primary mt-0.5 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Proper Connected Workflow Graph Component */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <ConnectedWorkflowGraph />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. OUR APPROACH — 4-Phase Done-for-You Process */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-3">
                OUR APPROACH
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
                Our proven approach to{" "}
                <span className="text-[#fdbb11]">transform your operations.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 font-primary leading-relaxed">
                Every business needs one source of truth, predictable systems,
                assembly-line-like operations, and automation in every
                high-leverage workflow—all with intense implementation.
              </p>
            </div>

            <Link
              href="#service-booking-form"
              className="group inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 hover:bg-[#e5a70b] transition-all"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {FOUR_PHASES.map((item) => (
              <div
                key={item.phase}
                className="rounded-3xl bg-[#0c0e17]/80 border border-white/10 p-6 sm:p-7 flex flex-col justify-between hover:border-[#fdbb11]/40 transition-colors"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#fdbb11] mb-4">
                    {item.phase}
                  </span>
                  <h3 className="text-xl font-bold text-white font-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-300 font-primary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. CASE STUDIES — Client Work and Results */}
      <section
        id="ai-case-studies"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-3">
              CASE STUDIES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              Client work{" "}
              <span className="text-[#fdbb11]">and results.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.company}
                className="rounded-3xl bg-[#0c0e17]/85 border border-white/10 p-7 sm:p-8 flex flex-col justify-between hover:border-[#fdbb11]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      {cs.sector}
                    </span>
                    <span className="rounded-full bg-[#fdbb11]/15 border border-[#fdbb11]/30 px-3 py-1 text-xs font-bold text-[#fdbb11]">
                      {cs.beforeAfter}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white font-primary leading-snug mb-4">
                    {cs.headline}
                  </h3>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#fdbb11] mb-2">
                    What We Did
                  </p>
                  <p className="text-sm text-neutral-300 font-primary leading-relaxed mb-6">
                    {cs.whatWeDid}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-sm text-neutral-200 italic leading-relaxed mb-3">
                    &ldquo;{cs.quote}&rdquo;
                  </p>
                  <p className="text-xs font-semibold text-white">
                    {cs.author}{" "}
                    <span className="text-neutral-400 font-normal">
                      · {cs.company}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. TECHNOLOGY WE SPECIALIZE IN + PARTNERSHIPS */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-3">
              TECH STACK
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              Technology we{" "}
              <span className="text-[#fdbb11]">specialize in.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 font-primary">
              Get the perfect technology setup for your business—connected to
              the tools you already use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {TECH_STACK_CATEGORIES.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.category}
                  className="rounded-2xl bg-[#0c0e17]/80 border border-white/10 p-5"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fdbb11]/15 text-[#fdbb11]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="text-sm font-bold text-white font-primary">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-xs text-neutral-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Partnerships Sub-section */}
          <div className="pt-8 border-t border-white/10">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-2">
                PARTNERSHIPS &amp; PLATFORM MASTERY
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-primary">
                Certified expertise across{" "}
                <span className="text-[#fdbb11]">modern automation stacks.</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PARTNERSHIP_BADGES.map((partner) => (
                <div
                  key={partner.title}
                  className="rounded-3xl bg-[#0c0e17]/90 border border-[#fdbb11]/25 p-6 sm:p-7"
                >
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#fdbb11] mb-2">
                    {partner.badge}
                  </span>
                  <h4 className="text-lg font-bold text-white font-primary mb-2">
                    {partner.title}
                  </h4>
                  <p className="text-sm text-neutral-300 font-primary leading-relaxed">
                    {partner.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. HOW WE OUTPERFORM EVERY COMPETITOR (Axe Automation) */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-3">
              WHY WE WIN
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              How we{" "}
              <span className="text-[#fdbb11]">outperform</span> every
              competitor.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OUTPERFORM_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-3xl bg-[#0c0e17]/80 border border-white/10 p-7 sm:p-8"
              >
                <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#fdbb11] mb-4">
                  {pillar.number}
                </span>
                <h3 className="text-xl font-bold text-white font-primary mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-neutral-300 font-primary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. OUTCOMES — Problems -> Solutions -> Outcomes Matrix (Axe Automation) */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-3">
              OUTCOMES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              We find constraints, then solve them{" "}
              <span className="text-[#fdbb11]">for massive results.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 font-primary">
              Every automation compounds results over time, for a flywheel of
              profitability and competitive advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Problems */}
            <div className="rounded-3xl bg-[#0c0e17]/70 border border-white/10 p-7">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-neutral-400 mb-5">
                PROBLEMS
              </span>
              <ul className="space-y-3.5">
                {CONSTRAINT_MATRIX.problems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm text-neutral-300 font-primary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="rounded-3xl bg-[#0c0e17]/80 border border-white/15 p-7">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#fdbb11] mb-5">
                SOLUTIONS
              </span>
              <ul className="space-y-3.5">
                {CONSTRAINT_MATRIX.solutions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fdbb11]/15 text-[#fdbb11]">
                      <Zap className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm text-neutral-200 font-primary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcomes */}
            <div className="rounded-3xl bg-[#0c0e17]/95 border border-[#fdbb11]/45 p-7 shadow-[0_0_40px_rgba(253,187,17,0.08)]">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#fdbb11] mb-5">
                OUTCOMES
              </span>
              <ul className="space-y-3.5">
                {CONSTRAINT_MATRIX.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fdbb11]/20 text-[#fdbb11]">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-medium text-white font-primary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="#service-booking-form"
              className="group inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 shadow-[0_0_24px_rgba(253,187,17,0.3)] hover:bg-[#e5a70b] transition-all"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 8. VERIFIED CLIENT REVIEWS (Axe: Clutch Reviews) */}
      <section
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-2">
                VERIFIED REVIEWS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-primary">
                Trusted by{" "}
                <span className="text-[#fdbb11]">operators &amp; founders.</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#fdbb11]/35 bg-[#fdbb11]/10 px-4 py-2 self-start">
              <div className="flex items-center gap-0.5 text-[#fdbb11]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">
                4.9 / 5 Verified Rating
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_REVIEWS.map((review) => (
              <div
                key={review.company}
                className="rounded-3xl bg-[#0c0e17]/80 border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5 text-[#fdbb11]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                      <ShieldCheck className="w-3 h-3" />
                      Verified Review
                    </span>
                  </div>
                  <p className="text-sm text-neutral-200 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-xs font-bold text-white">{review.role}</p>
                  <p className="text-[11px] text-neutral-400">{review.company}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. FAQ */}
      <ServiceFaq faq={data.faq} />

      {/* 10. REACH OPERATIONAL EXCELLENCE — Not Hiring Us vs. Versus Hiring Us + Booking Form */}
      <section
        data-nav-theme="dark"
        className="w-full pt-12 sm:pt-16 pb-4 border-t border-white/10"
      >
        <Container size="lg">
          <div className="rounded-3xl bg-[#0c0e17]/90 border border-white/10 p-7 sm:p-10">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#fdbb11] mb-2">
                REACH OPERATIONAL EXCELLENCE
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-primary">
                You&apos;re a few systems away from{" "}
                <span className="text-[#fdbb11]">doubling your capacity.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-neutral-400 mb-3">
                  <Activity className="w-4 h-4 text-red-400" />
                  Not Hiring Us
                </span>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Waste time on manual follow-ups, break fragile DIY workflows,
                  get low team adoption, and miss hidden operational
                  opportunities.
                </p>
              </div>

              <div className="rounded-2xl bg-[#fdbb11]/[0.06] border border-[#fdbb11]/35 p-6">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#fdbb11] mb-3">
                  <MessageSquare className="w-4 h-4" />
                  Versus Hiring Us
                </span>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  Actually solve bottlenecks, ship 10X faster in 7–14 days, and
                  give your team clean processes they love using.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
