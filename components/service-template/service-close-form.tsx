"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceCloseData } from "@/constants/services";
import { LEAD_WEBHOOK_URL } from "@/constants/contact";
import { FOOTER_CONTENT } from "@/constants/footer";

interface ServiceCloseAndFormProps {
  serviceName: string;
  serviceSlug: string;
  close?: ServiceCloseData;
}

const SERVICE_OPTIONS = [
  "Social Media Marketing",
  "Performance Marketing",
  "GMB and Local SEO",
  "UGC and AI UGC",
  "Personal Branding",
  "Website Development",
  "AI Automation",
  "Branding and Design",
  "Content Creation",
  "Video Editing",
  "Influencer Management",
] as const;

export function ServiceCloseAndForm({
  serviceName,
  serviceSlug,
  close,
}: ServiceCloseAndFormProps) {
  const defaultServiceOption =
    SERVICE_OPTIONS.find(
      (opt) =>
        opt.toLowerCase() === serviceName.toLowerCase() ||
        serviceName.toLowerCase().includes(opt.toLowerCase().split(" ")[0])
    ) || serviceName;

  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    service: defaultServiceOption,
    goal: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const headline = close?.headline || `Ready to scale with ${serviceName}?`;
  const subline =
    close?.subline ||
    "Free 20-minute call. No pitch, no pressure. We reply within one working day.";
  const eyebrow = close?.eyebrow || "START WITH A FREE CALL";
  const ctaLabel = close?.ctaLabel || "Book my free call";

  const cleanPhone = FOOTER_CONTENT.businessEnquiry.phone.replace(/\D/g, "");
  const whatsappText = encodeURIComponent(
    close?.whatsappPrefill ||
    `Hi The Digital Pillar, I'd like to discuss ${serviceName}.`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappText}`;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          audience: "brands",
          name: formData.name,
          contact: formData.whatsapp,
          businessType: formData.service,
          message: formData.goal,
          sourcePage: `/services/${serviceSlug}`,
          submittedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Allow UI confirmation on webhook opaque response
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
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
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.2em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
                  {eyebrow}
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-[-0.025em] leading-[1.1] font-primary mb-4">
                  {headline}
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 font-primary leading-relaxed max-w-md">
                  {subline}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] hover:border-[#fdbb11]/60 hover:bg-white/[0.08] hover:text-[#fdbb11] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 text-[#fdbb11]" />
                  <span>Message on WhatsApp</span>
                </Link>
                <span className="text-xs font-mono text-neutral-400">
                  {FOOTER_CONTENT.businessEnquiry.phone}
                </span>
              </div>
            </div>

            {/* Right Column: Short 4-Field Form Standard */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label
                      htmlFor={`name-${serviceSlug}`}
                      className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                    >
                      Name
                    </label>
                    <input
                      id={`name-${serviceSlug}`}
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#07080d]/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label
                      htmlFor={`whatsapp-${serviceSlug}`}
                      className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                    >
                      WhatsApp number
                    </label>
                    <input
                      id={`whatsapp-${serviceSlug}`}
                      name="whatsapp"
                      type="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      className="w-full bg-[#07080d]/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor={`service-${serviceSlug}`}
                    className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                  >
                    Service
                  </label>
                  <div className="relative">
                    <select
                      id={`service-${serviceSlug}`}
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full appearance-none bg-[#07080d]/90 border border-white/10 rounded-xl px-4 py-3 pr-10 text-sm text-white focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary cursor-pointer"
                    >
                      {!SERVICE_OPTIONS.includes(
                        formData.service as (typeof SERVICE_OPTIONS)[number]
                      ) && (
                          <option value={formData.service} className="bg-[#0d101a] text-white">
                            {formData.service}
                          </option>
                        )}
                      {SERVICE_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#0d101a] text-white"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor={`goal-${serviceSlug}`}
                    className="text-xs font-medium text-neutral-300 mb-1.5 font-primary"
                  >
                    Your goal in one line
                  </label>
                  <input
                    id={`goal-${serviceSlug}`}
                    name="goal"
                    type="text"
                    required
                    placeholder="e.g. Steady inbound leads in 90 days"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full bg-[#07080d]/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label={ctaLabel}
                    className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-[#fdbb11] text-black font-bold text-xs sm:text-sm px-7 py-3.5 shadow-[0_0_25px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b] active:scale-95 transition-all duration-300 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Booking...</span>
                      </>
                    ) : (
                      <>
                        <span>Book my free call</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>

                  {isSubmitted && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-[#fdbb11] font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Booked — we reply within one working day.</span>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ServiceCloseAndForm;
