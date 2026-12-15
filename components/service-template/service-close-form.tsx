"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceCloseData } from "@/constants/services";
import { LEAD_WEBHOOK_URL } from "@/constants/contact";
import { FOOTER_CONTENT } from "@/constants/footer";
import { cn } from "@/lib/utils";

interface ServiceCloseAndFormProps {
  serviceName: string;
  serviceSlug: string;
  close?: ServiceCloseData;
  defaultSampleClip?: boolean;
}

const SERVICE_OPTIONS = [
  { slug: "social-media-marketing", label: "Social Media Marketing", type: "retainer" as const },
  { slug: "performance-marketing", label: "Performance Marketing", type: "retainer" as const },
  { slug: "meta-google-ads", label: "Meta and Google Ads", type: "retainer" as const },
  { slug: "local-seo", label: "GMB and Local SEO", type: "retainer" as const },
  { slug: "video-editing", label: "Video Editing", type: "retainer" as const },
  { slug: "personal-branding", label: "Personal Branding", type: "retainer" as const },
  { slug: "ugc", label: "AI UGC", type: "retainer" as const },
  { slug: "influencer-management", label: "Influencer Management", type: "retainer" as const },
  { slug: "website-development", label: "Website Development", type: "project" as const },
  { slug: "ai-automation", label: "AI Automation", type: "project" as const },
  { slug: "branding-design", label: "Branding and Design", type: "project" as const },
  { slug: "content-creation", label: "Content Strategy", type: "project" as const },
] as const;

const GOAL_CARDS = [
  { id: "leads", code: "A", label: "Generate qualified leads" },
  { id: "roas", code: "B", label: "Scale ecommerce or ROAS" },
  { id: "authority", code: "C", label: "Build authority and content" },
  { id: "ops-web", code: "D", label: "Automate ops or launch a website" },
] as const;

const RETAINER_BUDGETS = [
  "₹20k to ₹45k / mo",
  "₹45k to ₹1.10L / mo",
  "₹1.10L to ₹5L / mo",
  "₹5L+ / mo",
];

const PROJECT_BUDGETS = [
  "₹25k to ₹65k",
  "₹65k to ₹1.5L",
  "₹1.5L to ₹3.5L",
  "₹3.5L+",
];

export function ServiceCloseAndForm({
  serviceName,
  serviceSlug,
  close,
  defaultSampleClip = false,
}: ServiceCloseAndFormProps) {
  const matchedOption = useMemo(
    () =>
      SERVICE_OPTIONS.find(
        (opt) =>
          opt.slug === serviceSlug ||
          opt.label.toLowerCase() === serviceName.toLowerCase()
      ),
    [serviceName, serviceSlug]
  );

  const searchString = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => ""
  );

  const { urlServiceLabel, urlTier } = useMemo(() => {
    const params = new URLSearchParams(searchString);
    const s = params.get("service");
    const t = params.get("tier") || "";
    const found = s
      ? SERVICE_OPTIONS.find(
          (opt) =>
            opt.slug === s.toLowerCase() ||
            opt.label.toLowerCase() === s.toLowerCase()
        )
      : undefined;
    return { urlServiceLabel: found?.label, urlTier: t };
  }, [searchString]);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const selectedService = urlServiceLabel || matchedOption?.label || serviceName;
  const selectedTier = urlTier;
  const [goal, setGoal] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [websiteOrHandle, setWebsiteOrHandle] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [whatsapp, setWhatsapp] = useState<string>("");
  const [brief, setBrief] = useState<string>("");
  const [sampleClipSelected, setSampleClipSelected] = useState<boolean>(
    defaultSampleClip || serviceSlug === "video-editing"
  );

  const [validationError, setValidationError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string>("");

  const serviceType = useMemo(() => {
    const found = SERVICE_OPTIONS.find((opt) => opt.label === selectedService);
    return found?.type || matchedOption?.type || "retainer";
  }, [selectedService, matchedOption]);

  const budgetOptions = serviceType === "project" ? PROJECT_BUDGETS : RETAINER_BUDGETS;

  const headline = close?.headline || `Ready to scale with ${serviceName}?`;
  const subline =
    close?.subline ||
    "Answer 3 quick questions for a tailored scope and audit. No pushy pitch — we reply within one working day.";
  const eyebrow = close?.eyebrow || "3-STEP QUOTE & AUDIT";
  const ctaLabel = close?.ctaLabel || "Get My Custom Quote";

  const cleanPhone = FOOTER_CONTENT.businessEnquiry.phone.replace(/\D/g, "");
  const whatsappText = encodeURIComponent(
    close?.whatsappPrefill ||
      `Hi The Digital Pillar, I'd like to discuss ${selectedService}${
        selectedTier ? ` (${selectedTier})` : ""
      }.`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappText}`;

  const handleGoalSelect = (selectedGoal: string) => {
    setGoal(selectedGoal);
    setStep(2);
  };

  const handleBudgetSelect = (selectedBudget: string) => {
    setBudget(selectedBudget);
    setStep(3);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError("");
    setSubmitError("");

    const digitsOnly = whatsapp.replace(/\D/g, "");
    const normalizedDigits =
      digitsOnly.startsWith("91") && digitsOnly.length === 12
        ? digitsOnly.slice(2)
        : digitsOnly;

    if (normalizedDigits.length !== 10) {
      setValidationError("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    if (!websiteOrHandle.trim()) {
      setValidationError("Please enter your website URL or Instagram handle.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          audience: "brands",
          name: name.trim(),
          contact: `+91${normalizedDigits}`,
          businessType: selectedService,
          tier: selectedTier || undefined,
          goal,
          budget,
          websiteOrHandle: websiteOrHandle.trim(),
          sampleClipRequested: serviceSlug === "video-editing" ? sampleClipSelected : undefined,
          message: [
            selectedTier ? `Tier: ${selectedTier}` : null,
            `Goal: ${goal}`,
            `Budget: ${budget}`,
            `URL/Handle: ${websiteOrHandle.trim()}`,
            serviceSlug === "video-editing" && sampleClipSelected
              ? "Free 1-clip sample edit requested"
              : null,
            brief.trim() ? `Brief: ${brief.trim()}` : null,
          ]
            .filter(Boolean)
            .join(" | "),
          sourcePage: `/services/${serviceSlug}`,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const json = await res.json().catch(() => null);
      if (json && json.result === "error") {
        throw new Error(json.error || "Unable to save your enquiry.");
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError(
        "We could not confirm your submission online. Please message us directly on WhatsApp (+91 7770010286) and we will reply right away."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="service-booking-form"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pt-14 sm:pt-20 lg:pt-28 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#fdbb11]/[0.07] via-[#0d101a]/90 to-[#07080d] p-6 sm:p-10 lg:p-14 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Close Headline & Direct WhatsApp Option */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
                  {eyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold text-white tracking-[-0.025em] leading-[1.1] font-primary mb-4">
                  {headline}
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 font-primary leading-relaxed max-w-md">
                  {subline}
                </p>

                {selectedTier && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#fdbb11]/40 bg-[#fdbb11]/10 px-3.5 py-1.5 text-xs font-mono font-semibold text-[#fdbb11]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Selected: {selectedTier}</span>
                  </div>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] hover:border-[#fdbb11]/60 hover:bg-white/[0.08] hover:text-[#fdbb11] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 text-[#fdbb11]" />
                  <span>Message on WhatsApp</span>
                </a>
                <span className="text-xs font-mono text-neutral-400">
                  {FOOTER_CONTENT.businessEnquiry.phone}
                </span>
              </div>
            </div>

            {/* Right Column: Unified 3-Question Quote & Audit Form */}
            <div className="lg:col-span-7">
              {isSubmitted ? (
                <div className="rounded-2xl border border-[#fdbb11]/30 bg-[#fdbb11]/[0.06] p-6 sm:p-8 text-left">
                  <div className="flex items-center gap-3 text-[#fdbb11] mb-3">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <h3 className="text-xl font-bold text-white font-primary">
                      Quote & Audit Request Received
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-300 font-primary leading-relaxed mb-5">
                    Thank you, {name}. Our Pune team has received your {selectedService} brief
                    {selectedTier ? ` (${selectedTier})` : ""} and will reply on WhatsApp within one working day.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-5 py-2.5 hover:bg-[#e5a70b] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Fast-track on WhatsApp</span>
                  </a>
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-[#07080d]/75 p-5 sm:p-7">
                  {/* Step Progress Indicator */}
                  <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      {[1, 2, 3].map((s) => (
                        <span
                          key={s}
                          className={cn(
                            "inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-mono font-bold transition-colors",
                            step === s
                              ? "bg-[#fdbb11] text-black"
                              : step > s
                              ? "bg-[#fdbb11]/20 text-[#fdbb11] border border-[#fdbb11]/40"
                              : "bg-white/[0.06] text-neutral-400"
                          )}
                        >
                          {s}
                        </span>
                      ))}
                      <span className="ml-2 text-xs font-mono uppercase tracking-wider text-neutral-400">
                        {step === 1 && "Step 1 of 3 — Primary Goal"}
                        {step === 2 && "Step 2 of 3 — Monthly / Project Budget"}
                        {step === 3 && "Step 3 of 3 — Audit & Contact"}
                      </span>
                    </div>

                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                        className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400 hover:text-[#fdbb11] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>
                    )}
                  </div>

                  {/* Step 1: Primary Goal */}
                  {step === 1 && (
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white font-primary mb-4">
                        What is your primary goal right now?
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {GOAL_CARDS.map((card) => (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() => handleGoalSelect(card.label)}
                            className={cn(
                              "group text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer",
                              goal === card.label
                                ? "border-[#fdbb11] bg-[#fdbb11]/10"
                                : "border-white/10 bg-white/[0.02] hover:border-[#fdbb11]/50 hover:bg-white/[0.05]"
                            )}
                          >
                            <span className="inline-block text-[11px] font-mono font-bold text-[#fdbb11] mb-1.5">
                              ({card.code})
                            </span>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-white font-primary">
                                {card.label}
                              </span>
                              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#fdbb11] group-hover:translate-x-0.5 transition-all shrink-0" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Dynamic Budget */}
                  {step === 2 && (
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white font-primary mb-1">
                        What is your target {serviceType === "project" ? "project" : "monthly"} budget?
                      </p>
                      <p className="text-xs text-neutral-400 font-primary mb-4">
                        Service: {selectedService}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {budgetOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => handleBudgetSelect(option)}
                            className={cn(
                              "group flex items-center justify-between rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer",
                              budget === option
                                ? "border-[#fdbb11] bg-[#fdbb11]/10 text-white"
                                : "border-white/10 bg-white/[0.02] text-neutral-200 hover:border-[#fdbb11]/50 hover:bg-white/[0.05]"
                            )}
                          >
                            <span className="text-sm font-semibold font-primary">{option}</span>
                            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#fdbb11] group-hover:translate-x-0.5 transition-all shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Audit & Contact */}
                  {step === 3 && (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col">
                          <label
                            htmlFor={`name-${serviceSlug}`}
                            className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                          >
                            Full Name *
                          </label>
                          <input
                            id={`name-${serviceSlug}`}
                            name="name"
                            type="text"
                            required
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-[#0b0e17] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                          />
                        </div>

                        <div className="flex flex-col">
                          <label
                            htmlFor={`whatsapp-${serviceSlug}`}
                            className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                          >
                            WhatsApp Number (+91, 10 digits) *
                          </label>
                          <div className="flex items-center bg-[#0b0e17] border border-white/10 rounded-xl overflow-hidden focus-within:border-[#fdbb11] focus-within:ring-1 focus-within:ring-[#fdbb11]/30">
                            <span className="px-3 py-3 text-xs font-mono text-neutral-400 border-r border-white/10 bg-white/[0.02]">
                              +91
                            </span>
                            <input
                              id={`whatsapp-${serviceSlug}`}
                              name="whatsapp"
                              type="tel"
                              required
                              inputMode="numeric"
                              placeholder="98XXXXXXXX"
                              value={whatsapp}
                              onChange={(e) => setWhatsapp(e.target.value)}
                              className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none font-primary"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <label
                          htmlFor={`url-${serviceSlug}`}
                          className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                        >
                          Website URL or Instagram Handle *
                        </label>
                        <input
                          id={`url-${serviceSlug}`}
                          name="websiteOrHandle"
                          type="text"
                          required
                          placeholder="https://yourbrand.com or @yourbrand"
                          value={websiteOrHandle}
                          onChange={(e) => setWebsiteOrHandle(e.target.value)}
                          className="w-full bg-[#0b0e17] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                        />
                      </div>

                      {serviceSlug === "video-editing" && (
                        <label className="flex items-center gap-2.5 rounded-xl border border-[#fdbb11]/25 bg-[#fdbb11]/[0.06] px-4 py-3 text-xs sm:text-sm text-neutral-200 font-primary cursor-pointer">
                          <input
                            type="checkbox"
                            checked={sampleClipSelected}
                            onChange={(e) => setSampleClipSelected(e.target.checked)}
                            className="accent-[#fdbb11] w-4 h-4 rounded"
                          />
                          <span>Send one raw clip for a free sample edit</span>
                        </label>
                      )}

                      <div className="flex flex-col">
                        <label
                          htmlFor={`brief-${serviceSlug}`}
                          className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                        >
                          Optional Brief
                        </label>
                        <input
                          id={`brief-${serviceSlug}`}
                          name="brief"
                          type="text"
                          placeholder="Anything specific we should review before replying?"
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          className="w-full bg-[#0b0e17] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                        />
                      </div>

                      {validationError && (
                        <p className="text-xs text-red-400 font-primary flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{validationError}</span>
                        </p>
                      )}

                      {submitError && (
                        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-200 font-primary space-y-2">
                          <p>{submitError}</p>
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#fdbb11] font-semibold underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Send directly on WhatsApp (+91 7770010286)</span>
                          </a>
                        </div>
                      )}

                      <div className="pt-1 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-7 py-3.5 shadow-[0_0_25px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300 cursor-pointer disabled:opacity-60"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <span>{ctaLabel}</span>
                              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ServiceCloseAndForm;
