import { LEAD_WEBHOOK_URL } from "@/constants/contact";

export type LeadAudience = "brands" | "creator" | "agency";

export type LeadCategory =
  | "Creators & Talent"
  | "Growth Marketing"
  | "Content, Video & UGC"
  | "Influencer Campaigns"
  | "Web, AI & Branding"
  | "General Enquiries";

export interface LeadServiceOption {
  slug: string;
  label: string;
  category: LeadCategory;
  type: "retainer" | "project";
}

export const LEAD_SERVICE_OPTIONS: readonly LeadServiceOption[] = [
  {
    slug: "social-media-marketing",
    label: "Social Media Marketing",
    category: "Growth Marketing",
    type: "retainer",
  },
  {
    slug: "performance-marketing",
    label: "Performance Marketing",
    category: "Growth Marketing",
    type: "retainer",
  },
  {
    slug: "meta-google-ads",
    label: "Meta and Google Ads",
    category: "Growth Marketing",
    type: "retainer",
  },
  {
    slug: "local-seo",
    label: "GMB and Local SEO",
    category: "Growth Marketing",
    type: "retainer",
  },
  {
    slug: "video-editing",
    label: "Video Editing",
    category: "Content, Video & UGC",
    type: "retainer",
  },
  {
    slug: "personal-branding",
    label: "Personal Branding",
    category: "Content, Video & UGC",
    type: "retainer",
  },
  {
    slug: "ugc",
    label: "AI UGC",
    category: "Content, Video & UGC",
    type: "retainer",
  },
  {
    slug: "content-creation",
    label: "Content Strategy",
    category: "Content, Video & UGC",
    type: "project",
  },
  {
    slug: "influencer-management",
    label: "Influencer Management",
    category: "Influencer Campaigns",
    type: "retainer",
  },
  {
    slug: "website-development",
    label: "Website Development",
    category: "Web, AI & Branding",
    type: "project",
  },
  {
    slug: "ai-automation",
    label: "AI Automation",
    category: "Web, AI & Branding",
    type: "project",
  },
  {
    slug: "branding-design",
    label: "Branding and Design",
    category: "Web, AI & Branding",
    type: "project",
  },
] as const;

const SERVICE_ALIASES: Record<string, string> = {
  "social-media": "social-media-marketing",
  "paid-ads": "performance-marketing",
  "web-design": "website-development",
  "ai-automations": "ai-automation",
  branding: "branding-design",
  "creator-content": "content-creation",
  "influencer-marketing": "influencer-management",
  "creator-management": "influencer-management",
};

export interface LeadSubmissionInput {
  audience: LeadAudience;
  service?: string;
  planTier?: string;
  budget?: string;
  goal?: string;
  timeline?: string;
  businessType?: string;
  name: string;
  email?: string;
  phone?: string;
  websiteOrHandle?: string;
  message?: string;
  sampleClipRequested?: boolean;
  sourcePage: string;
}

export interface LeadSubmissionResponse {
  ok: boolean;
  leadId?: string;
  category?: LeadCategory;
  tab?: string;
  error?: string;
}

export function findServiceOption(
  rawService?: string | null
): LeadServiceOption | undefined {
  if (!rawService) return undefined;
  const trimmed = rawService.trim().toLowerCase();
  const normalizedSlug = SERVICE_ALIASES[trimmed] || trimmed;

  return LEAD_SERVICE_OPTIONS.find(
    (opt) =>
      opt.slug === normalizedSlug ||
      opt.label.toLowerCase() === trimmed
  );
}

export function resolveLeadCategory(params: {
  audience: LeadAudience;
  service?: string;
}): LeadCategory {
  if (params.audience === "creator") {
    return "Creators & Talent";
  }

  const matched = findServiceOption(params.service);
  if (matched) {
    return matched.category;
  }

  return "General Enquiries";
}

export function getLeadsApiUrl(): string {
  return (process.env.NEXT_PUBLIC_LEADS_API_URL || LEAD_WEBHOOK_URL).trim();
}

export function getLeadsSecret(): string {
  return (
    process.env.NEXT_PUBLIC_LEADS_SECRET ||
    "tdp_reels_9f4c2a8e7b1d6035a9e2c4f8"
  ).trim();
}

export async function submitLead(
  input: LeadSubmissionInput
): Promise<LeadSubmissionResponse> {
  const apiUrl = getLeadsApiUrl();
  if (!apiUrl) {
    throw new Error("Leads API URL is not configured.");
  }

  const matchedService = findServiceOption(input.service);
  const serviceLabel = matchedService?.label || input.service?.trim() || "";
  const category = resolveLeadCategory({
    audience: input.audience,
    service: input.service,
  });

  const payload = {
    secret: getLeadsSecret(),
    category,
    audience: input.audience,
    service: serviceLabel,
    planTier: input.planTier?.trim() || "",
    budget: input.budget?.trim() || "",
    goal: input.goal?.trim() || "",
    timeline: input.timeline?.trim() || "",
    businessType: input.businessType?.trim() || "",
    name: input.name.trim(),
    email: input.email?.trim() || "",
    phone: input.phone?.trim() || "",
    websiteOrHandle: input.websiteOrHandle?.trim() || "",
    sampleClipRequested: Boolean(input.sampleClipRequested),
    message: input.message?.trim() || "",
    sourcePage: input.sourcePage,
    submittedAt: new Date().toISOString(),
  };

  // Use text/plain to avoid CORS preflight (OPTIONS) failures on Google Apps Script
  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Server responded with ${res.status}`);
  }

  const data = (await res.json().catch(() => null)) as
    | (LeadSubmissionResponse & { result?: string })
    | null;

  if (data && (data.ok === false || data.result === "error")) {
    throw new Error(data.error || "Submission failed");
  }

  return data || { ok: true, category };
}
