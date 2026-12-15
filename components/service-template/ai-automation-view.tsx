"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  Code2,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  Mic,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ClientLogo } from "@/components/ui/client-logo";
import { ServiceFaq } from "./service-faq";
import { ServicePricingTable } from "./service-pricing-table";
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
      "We standardize your pipelines and tasks, centralize operations into one source of truth, and connect CRMs, WhatsApp routing, and booking workflows tailored to your business.",
  },
  {
    phase: "Phase 3",
    title: "AI & Automation Build",
    description:
      "Our team builds and connects your automations using custom code, Claude/OpenAI, Make.com, n8n, and your existing tools, testing each step until every handoff runs reliably.",
  },
  {
    phase: "Phase 4",
    title: "Training, Metrics, SOPs",
    description:
      "We support team adoption with clear SOPs and a straightforward KPI dashboard so managers have full visibility without manual check-ins.",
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
      "Automated creative brief intake, AI hook/script variation drafting, editor task routing, and daily ad-spend anomaly alerts, removing manual copy-pasting between sheets and Slack.",
    quote:
      "We scaled creative testing output and daily KPI reporting without hiring extra coordinators.",
    author: "Growth Ops Lead",
    company: "Qova Creative Ops",
  },
];

interface TechTool {
  name: string;
  logo?: string;
  icon?: typeof Database;
}

const TECH_STACK_CATEGORIES: {
  category: string;
  tag: string;
  icon: typeof Database;
  tools: TechTool[];
}[] = [
    {
      category: "Automation & Messaging",
      tag: "ORCHESTRATION",
      icon: Workflow,
      tools: [
        { name: "n8n", logo: "/images/ai-logos/n8n.svg" },
        { name: "Make.com", logo: "/images/ai-logos/make.svg" },
        { name: "Zapier", logo: "/images/ai-logos/zapier.svg" },
        { name: "WhatsApp API", logo: "/images/ai-logos/whatsapp.svg" },
      ],
    },
    {
      category: "Artificial Intelligence",
      tag: "LLM & VOICE",
      icon: Bot,
      tools: [
        { name: "Claude", logo: "/images/ai-logos/claude.svg" },
        { name: "OpenAI / GPT", logo: "/images/ai-logos/openai.svg" },
        { name: "Voice AI", icon: Mic },
        { name: "Prompt Guardrails", icon: ShieldCheck },
      ],
    },
    {
      category: "CRM & Revenue Ops",
      tag: "PIPELINES",
      icon: Database,
      tools: [
        { name: "HubSpot", logo: "/images/ai-logos/hubspot.svg" },
        { name: "Zoho CRM", icon: Database },
        { name: "GoHighLevel", icon: Zap },
        { name: "Monday.com", icon: Layers },
      ],
    },
    {
      category: "Workspaces & Data",
      tag: "STATE & OPS",
      icon: Layers,
      tools: [
        { name: "Airtable", logo: "/images/ai-logos/airtable.svg" },
        { name: "Notion", icon: Layers },
        { name: "ClickUp", icon: Activity },
        { name: "Monday.com", icon: Database },
      ],
    },
    {
      category: "Custom Engineering",
      tag: "CODE & APIS",
      icon: Cpu,
      tools: [
        { name: "TypeScript / JS", icon: Code2 },
        { name: "Python", icon: Terminal },
        { name: "RAG Pipelines", icon: Cpu },
        { name: "Webhooks & REST", icon: Webhook },
      ],
    },
  ];

const ARCHITECTURE_PILLARS = [
  {
    badge: "ORCHESTRATION LAYER",
    logos: ["/images/ai-logos/n8n.svg", "/images/ai-logos/make.svg"],
    title: "n8n & Make.com Workflows",
    detail:
      "Deterministic multi-step pipelines with retry queues, dead-letter error handling, and webhook signature verification.",
  },
  {
    badge: "REASONING & RAG",
    logos: ["/images/ai-logos/claude.svg", "/images/ai-logos/openai.svg"],
    title: "Claude & OpenAI Systems",
    detail:
      "Structured JSON schemas, tool-calling agents, and vector-backed RAG grounded in your internal SOPs and catalog.",
  },
  {
    badge: "DATA & MESSAGING",
    logos: ["/images/ai-logos/hubspot.svg", "/images/ai-logos/whatsapp.svg"],
    title: "HubSpot, Airtable & WhatsApp API",
    detail:
      "Deployed directly inside your own cloud, CRM, and API keys so you retain 100% ownership with no vendor lock-in.",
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
      "We start with a detailed workflow audit so we catch bottlenecks before building, and we document every build with clear SOPs and response targets.",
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
      "Our post-visit review funnel runs automatically now, bringing in 85% more 5-star reviews without staff manually chasing guests.",
    role: "Hospitality Director",
    company: "RMH Foods Group",
  },
  {
    quote:
      "They connected the CRM, WhatsApp, and reporting tools we already pay for and saved our team hours of daily spreadsheet work.",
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
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fdbb11] mb-2">
                AI AUTOMATION AGENCY
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-[-0.03em] leading-[1.08] text-white font-primary">
                We systemize and automate{" "}
                <span className="text-[#fdbb11]">for profitable scale.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed font-primary max-w-lg">
                Practical AI workflows built on your existing stack, replying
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

      {/* 2. TECHNOLOGY WE SPECIALIZE IN — Tech-Oriented Architecture Stack */}
      <section
        id="tech-stack"
        data-nav-theme="dark"
        className="w-full py-16 sm:py-20 lg:py-24 border-t border-white/10"
      >
        <Container size="lg">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.16em] uppercase text-[#fdbb11] mb-3">
              SYSTEM ARCHITECTURE &amp; TECH STACK
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-primary leading-[1.12]">
              Technology we{" "}
              <span className="text-[#fdbb11]">specialize in.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 font-primary">
              Production workflow orchestration, language models, and CRM connections
              configured directly inside your own infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
            {TECH_STACK_CATEGORIES.map((group) => {
              const CategoryIcon = group.icon;
              return (
                <div
                  key={group.category}
                  className="group rounded-2xl bg-[#0c0e17]/85 border border-white/10 hover:border-[#fdbb11]/35 p-5 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fdbb11]/85">
                      {group.tag}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fdbb11]/12 text-[#fdbb11]">
                      <CategoryIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white font-primary mb-4">
                    {group.category}
                  </h3>

                  <div className="space-y-2">
                    {group.tools.map((tool) => {
                      const ToolIcon = tool.icon;
                      return (
                        <div
                          key={tool.name}
                          className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] px-2.5 py-2 text-xs text-neutral-200 transition-colors group-hover:border-white/15"
                        >
                          {tool.logo ? (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/[0.07] p-1">
                              <img
                                src={tool.logo}
                                alt={tool.name}
                                className="h-full w-full object-contain"
                              />
                            </span>
                          ) : ToolIcon ? (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#fdbb11]/10 text-[#fdbb11]">
                              <ToolIcon className="w-3 h-3" />
                            </span>
                          ) : null}
                          <span className="font-medium truncate">{tool.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Core Infrastructure & Stack Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-[#0c0e17]/90 border border-white/10 hover:border-[#fdbb11]/35 p-6 transition-colors duration-300"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-[#fdbb11]">
                    {pillar.badge}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {pillar.logos.map((logo) => (
                      <span
                        key={logo}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] p-1.5"
                      >
                        <img
                          src={logo}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full object-contain"
                        />
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-base font-bold text-white font-primary mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-primary leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. CASE STUDIES — Moved UP right below Tech Stack */}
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
                  <div className="flex items-center gap-2.5">
                    <ClientLogo name={cs.company} size="xs" showFallbackMonogram />
                    <p className="text-xs font-semibold text-white">
                      {cs.author}{" "}
                      <span className="text-neutral-400 font-normal">
                        · {cs.company}
                      </span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. PRODUCTIZED SPRINTS PRICING (Table 7B + Risk-Reversal) */}
      <ServicePricingTable
        id="pricing"
        eyebrow="PRODUCTIZED AI SPRINTS"
        headline="Fixed-price automation sprints. Zero vendor lock-in."
        subtitle="Start with a 5-to-7 day lead sprint or deploy a custom AI sales qualification agent inside your own cloud."
        gstNote="Excl. 18% GST"
        tiers={[
          {
            name: "Instant Lead and Review Sprint",
            price: "₹25,000",
            billingCycle: "one-time",
            ctaLabel: "Book Lead and Review Sprint →",
            ctaHref: "/contact?service=ai-automation&tier=Instant+Lead+Sprint",
          },
          {
            name: "AI Sales Qualification Agent",
            badge: "Most Popular",
            price: "₹55,000",
            billingCycle: "one-time",
            highlighted: true,
            ctaLabel: "Deploy AI Sales Agent →",
            ctaHref: "/contact?service=ai-automation&tier=AI+Sales+Agent",
          },
          {
            name: "Custom Multi-Agent Architecture",
            price: "From ₹1,20,000+",
            billingCycle: "(custom)",
            ctaLabel: "Get Custom Architecture Quote →",
            ctaHref: "/contact?service=ai-automation&tier=Custom+Multi-Agent",
          },
        ]}
        rows={[
          {
            label: "Setup",
            values: ["₹25,000 one-time", "₹55,000 one-time", "From ₹1,20,000+ (custom)"],
          },
          {
            label: "Optional Monthly Care",
            values: ["₹4,500 / month", "₹9,500 / month", "Custom SLA"],
          },
          {
            label: "Best For",
            values: [
              "Clinics, restaurants, local businesses",
              "Real estate and high-ticket B2B",
              "Multi-outlet brands and complex ops",
            ],
          },
          {
            label: "Core Workflows",
            values: [
              "Form to under-15s WhatsApp reply plus CRM sync plus review funnel",
              "Custom AI trained on catalog plus lead scoring plus booking",
              "End-to-end orchestration, voice AI, CRM sync, dashboards",
            ],
          },
          {
            label: "Deployment",
            values: [
              "5 to 7 days, full SOPs",
              "10 to 14 days, guardrails and routing",
              "3 to 6 weeks, dedicated architect",
            ],
          },
        ]}
        riskReversal={[
          "Deployed Inside Your Own Cloud and API Keys",
          "Zero Vendor Lock-In",
          "Full Team SOPs and Video Training",
        ]}
      />

      {/* 5. OUR APPROACH */}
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
                Our practical approach to{" "}
                <span className="text-[#fdbb11]">automating your operations.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 font-primary leading-relaxed">
                Every business needs one reliable source of truth, predictable
                handoffs, and automation across high-volume workflows.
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

      {/* 9. FAQ */}
      <ServiceFaq faq={data.faq} />

      <ServiceCloseAndForm
        serviceName={data.name}
        serviceSlug={data.slug}
        close={data.close}
      />
    </main>
  );
}
