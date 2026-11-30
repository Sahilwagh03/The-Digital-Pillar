"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface WorkflowNodeItem {
  id: string;
  name: string;
  category: string;
  trigger: string;
  outcome: string;
  brandBg: string;
  logoSrc: string;
}

interface WorkflowEdgeDef {
  id: string;
  from: string;
  to: string;
}

interface ComputedEdge extends WorkflowEdgeDef {
  d: string;
}

const WORKFLOW_EDGES: WorkflowEdgeDef[] = [
  { id: "whatsapp-n8n", from: "whatsapp", to: "n8n" },
  { id: "whatsapp-openai", from: "whatsapp", to: "openai" },
  { id: "zapier-openai", from: "zapier", to: "openai" },
  { id: "zapier-claude", from: "zapier", to: "claude" },
  { id: "n8n-make", from: "n8n", to: "make" },
  { id: "n8n-hubspot", from: "n8n", to: "hubspot" },
  { id: "openai-hubspot", from: "openai", to: "hubspot" },
  { id: "claude-hubspot", from: "claude", to: "hubspot" },
  { id: "claude-airtable", from: "claude", to: "airtable" },
];

const WORKFLOW_NODES: WorkflowNodeItem[] = [
  {
    id: "openai",
    name: "OpenAI",
    category: "LLM Engine",
    trigger: "Inbound form or DM",
    outcome: "Qualifies intent & drafts reply in < 2s",
    brandBg: "bg-[#10A37F]/15 border-[#10A37F]/35",
    logoSrc: "/images/ai-logos/openai.svg",
  },
  {
    id: "claude",
    name: "Claude",
    category: "Reasoning",
    trigger: "Unstructured lead notes",
    outcome: "Structured JSON scoring & RAG lookup",
    brandBg: "bg-[#D97757]/15 border-[#D97757]/35",
    logoSrc: "/images/ai-logos/claude.svg",
  },
  {
    id: "n8n",
    name: "n8n",
    category: "Orchestration",
    trigger: "Webhook / API event",
    outcome: "Multi-step branching & error retries",
    brandBg: "bg-[#EA4B71]/15 border-[#EA4B71]/35",
    logoSrc: "/images/ai-logos/n8n.svg",
  },
  {
    id: "make",
    name: "Make",
    category: "Scenarios",
    trigger: "Ad lead or checkout",
    outcome: "Syncs sheets, billing & Slack alerts",
    brandBg: "bg-[#9B51E0]/15 border-[#9B51E0]/35",
    logoSrc: "/images/ai-logos/make.svg",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "Messaging",
    trigger: "New website enquiry",
    outcome: "Replies in < 15s & books calendar",
    brandBg: "bg-[#25D366]/15 border-[#25D366]/35",
    logoSrc: "/images/ai-logos/whatsapp.svg",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM",
    trigger: "Qualified lead scored",
    outcome: "Creates deal & assigns sales rep",
    brandBg: "bg-[#FF7A59]/15 border-[#FF7A59]/35",
    logoSrc: "/images/ai-logos/hubspot.svg",
  },
  {
    id: "zapier",
    name: "Zapier",
    category: "Connectors",
    trigger: "App-to-app event",
    outcome: "Triggers 6,000+ SaaS integrations",
    brandBg: "bg-[#FF4F00]/15 border-[#FF4F00]/35",
    logoSrc: "/images/ai-logos/zapier.svg",
  },
  {
    id: "airtable",
    name: "Airtable",
    category: "Ops DB",
    trigger: "Completed workflow",
    outcome: "Logs KPIs into one source of truth",
    brandBg: "bg-[#FCB400]/15 border-[#FCB400]/35",
    logoSrc: "/images/ai-logos/airtable.svg",
  },
];

const STAGE_1_IDS = ["whatsapp", "zapier"];
const STAGE_2_IDS = ["n8n", "openai", "claude"];
const STAGE_3_IDS = ["make", "hubspot", "airtable"];

export function ConnectedWorkflowGraph() {
  const [activeLogoId, setActiveLogoId] = useState<string>("openai");
  const [edges, setEdges] = useState<ComputedEdge[]>([]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inPortRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const outPortRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const activeLogo =
    WORKFLOW_NODES.find((item) => item.id === activeLogoId) || WORKFLOW_NODES[0];

  const computeEdges = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const nextEdges: ComputedEdge[] = [];
    for (const edge of WORKFLOW_EDGES) {
      const fromEl = outPortRefs.current[edge.from];
      const toEl = inPortRefs.current[edge.to];
      if (!fromEl || !toEl) continue;

      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const x1 = fRect.left + fRect.width / 2 - cRect.left;
      const y1 = fRect.top + fRect.height / 2 - cRect.top;
      const x2 = tRect.left + tRect.width / 2 - cRect.left;
      const y2 = tRect.top + tRect.height / 2 - cRect.top;

      const dx = Math.max(24, Math.abs(x2 - x1) * 0.55);
      const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      nextEdges.push({ ...edge, d });
    }
    setEdges(nextEdges);
  }, []);

  useLayoutEffect(() => {
    computeEdges();
  }, [computeEdges]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      computeEdges();
    });
    observer.observe(container);
    window.addEventListener("resize", computeEdges);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeEdges);
    };
  }, [computeEdges]);

  const renderNode = (
    nodeId: string,
    hasInputPort: boolean,
    hasOutputPort: boolean
  ) => {
    const logo = WORKFLOW_NODES.find((l) => l.id === nodeId);
    if (!logo) return null;
    const isActive = logo.id === activeLogoId;

    return (
      <button
        key={logo.id}
        type="button"
        onClick={() => setActiveLogoId(logo.id)}
        onMouseEnter={() => setActiveLogoId(logo.id)}
        className={cn(
          "relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-all duration-150 cursor-pointer border w-full",
          isActive
            ? "bg-[#121524] border-[#fdbb11] text-white shadow-[0_0_16px_rgba(253,187,17,0.18)]"
            : "bg-[#090b12] border-white/12 text-neutral-300 hover:border-white/30"
        )}
      >
        {hasInputPort && (
          <span
            ref={(el) => {
              inPortRefs.current[logo.id] = el;
            }}
            className={cn(
              "hidden sm:block absolute -left-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-[#0c0e17] z-20",
              isActive ? "bg-[#fdbb11]" : "bg-white/40"
            )}
          />
        )}

        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
            logo.brandBg
          )}
        >
          <img
            src={logo.logoSrc}
            alt={`${logo.name} logo`}
            width={20}
            height={20}
            className="w-5 h-5 object-contain"
          />
        </span>

        <div className="min-w-0">
          <p className="text-xs font-semibold text-white truncate">{logo.name}</p>
          <p className="text-[10px] text-neutral-400 truncate">{logo.category}</p>
        </div>

        {hasOutputPort && (
          <span
            ref={(el) => {
              outPortRefs.current[logo.id] = el;
            }}
            className={cn(
              "hidden sm:block absolute -right-[5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-[#0c0e17] z-20",
              isActive ? "bg-[#fdbb11]" : "bg-white/40"
            )}
          />
        )}
      </button>
    );
  };

  return (
    <div className="rounded-2xl bg-[#0c0e17] border border-white/10 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
          Connected Workflow Architecture
        </span>
        <span className="text-[11px] font-medium text-neutral-400">
          Trigger → AI → CRM Sync
        </span>
      </div>

      {/* 3-Stage Connected Node Graph with Exact Port-to-Port SVG Wires */}
      <div ref={containerRef} className="relative">
        <svg
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
        >
          {edges.map((edge) => {
            const isConnected =
              edge.from === activeLogoId || edge.to === activeLogoId;
            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={isConnected ? "rgba(253,187,17,0.32)" : "rgba(255,255,255,0.16)"}
                  strokeWidth={isConnected ? 2 : 1.5}
                />
                {isConnected && (
                  <path
                    d={edge.d}
                    fill="none"
                    stroke="#fdbb11"
                    strokeWidth={2.2}
                    strokeDasharray="6 10"
                    strokeLinecap="round"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="32"
                      to="0"
                      dur="1.1s"
                      repeatCount="indefinite"
                    />
                  </path>
                )}
              </g>
            );
          })}
        </svg>

        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-10 items-center">
          {/* Stage 1: Triggers */}
          <div className="flex flex-col justify-center gap-4 sm:gap-10">
            {STAGE_1_IDS.map((id) => renderNode(id, false, true))}
          </div>

          {/* Stage 2: AI & Orchestration */}
          <div className="flex flex-col justify-between gap-3.5">
            {STAGE_2_IDS.map((id) => renderNode(id, true, true))}
          </div>

          {/* Stage 3: CRM & Execution */}
          <div className="flex flex-col justify-between gap-3.5">
            {STAGE_3_IDS.map((id) => renderNode(id, true, false))}
          </div>
        </div>
      </div>

      {/* Selected Node Workflow Detail Bar */}
      <div className="mt-5 rounded-xl bg-[#07080d] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fdbb11]">
            {activeLogo.name} · {activeLogo.category}
          </p>
          <p className="text-xs sm:text-sm text-white font-medium mt-1">
            {activeLogo.trigger} → {activeLogo.outcome}
          </p>
        </div>
        <Link
          href="#service-booking-form"
          className="shrink-0 text-xs font-semibold text-[#fdbb11] hover:underline"
        >
          Connect this →
        </Link>
      </div>
    </div>
  );
}
