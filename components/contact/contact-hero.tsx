"use client";

import { useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from "react";
import { ChevronDown, ArrowRight, CheckCircle2, Loader2, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/container";
import {
  CONTACT_HERO_DATA,
  BUSINESS_TYPES,
  PROJECT_TIMELINES,
} from "@/constants/contact";
import {
  LEAD_SERVICE_OPTIONS,
  findServiceOption,
  submitLead,
} from "@/lib/leads";
import { cn } from "@/lib/utils";

type AudienceType = "brands" | "creator";

export function ContactHero() {
  const { tag, headline, description } = CONTACT_HERO_DATA;

  const searchString = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => ""
  );
  const urlParams = new URLSearchParams(searchString);
  const urlServiceParam = urlParams.get("service");
  const urlTierParam = urlParams.get("tier") || "";
  const matchedUrlService = findServiceOption(urlServiceParam);

  const [audience, setAudience] = useState<AudienceType>("brands");
  const [selectedServiceOverride, setSelectedServiceOverride] = useState<string | null>(null);
  const [clearedUrlTier, setClearedUrlTier] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    businessType: "",
    projectTimeline: "",
    message: "",
  });

  const activeService =
    selectedServiceOverride !== null
      ? selectedServiceOverride
      : matchedUrlService?.label || urlServiceParam || "";
  const activeTier = clearedUrlTier ? "" : urlTierParam;

  const effectiveMessage =
    formData.message ||
    (activeService || activeTier
      ? `Interested in ${activeService || "service"}${activeTier ? ` — ${activeTier}` : ""}`
      : "");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    try {
      await submitLead({
        audience,
        service: audience === "creator" ? "Creator / Talent" : activeService,
        planTier: activeTier,
        timeline: formData.projectTimeline,
        businessType: formData.businessType,
        name: formData.name,
        email: formData.email,
        phone: formData.contact,
        message: effectiveMessage,
        sourcePage: "/contact",
      });

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          contact: "",
          businessType: "",
          projectTimeline: "",
          message: "",
        });
      }, 5000);
    } catch {
      setSubmitError(true);
      setTimeout(() => setSubmitError(false), 7000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact-hero"
      data-nav-theme="dark"
      className="relative w-full overflow-hidden bg-transparent text-white pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#fdbb11]/[0.06] blur-[130px]"
      />

      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Hero Copy + Team Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-start"
          >
            {tag && (
              <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_10px_rgba(253,187,17,0.3)]">
                {tag}
              </span>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-white leading-[1.08] font-primary text-balance mb-4">
              {headline}
            </h1>

            {description && (
              <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed max-w-lg font-primary text-pretty">
                {description}
              </p>
            )}
          </motion.div>

          {/* Right Column: Audience Switcher & Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c0e17]/80 p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
          >
            {/* Pill Selector (FOR BRANDS / FOR CREATOR) */}
            <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8">
              <button
                type="button"
                onClick={() => setAudience("brands")}
                className={cn(
                  "rounded-full px-5 py-2 text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer active:scale-95",
                  audience === "brands"
                    ? "bg-[#fdbb11] text-black font-bold shadow-[0_0_20px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b]"
                    : "bg-transparent text-neutral-300 border border-neutral-700 hover:border-[#fdbb11]/50 hover:text-[#fdbb11]"
                )}
              >
                FOR BRANDS
              </button>
              <button
                type="button"
                onClick={() => setAudience("creator")}
                className={cn(
                  "rounded-full px-5 py-2 text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer active:scale-95",
                  audience === "creator"
                    ? "bg-[#fdbb11] text-black font-bold shadow-[0_0_20px_rgba(253,187,17,0.35)] hover:bg-[#e5a70b]"
                    : "bg-transparent text-neutral-300 border border-neutral-700 hover:border-[#fdbb11]/50 hover:text-[#fdbb11]"
                )}
              >
                FOR CREATORS
              </button>
              {activeTier && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fdbb11]/40 bg-[#fdbb11]/10 px-3.5 py-1.5 text-xs font-mono font-semibold text-[#fdbb11]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Plan: {activeTier}</span>
                  <button
                    type="button"
                    aria-label="Clear selected plan"
                    onClick={() => setClearedUrlTier(true)}
                    className="ml-1 rounded-full p-0.5 hover:bg-[#fdbb11]/20 transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Field: Name */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-name"
                    className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Cooper"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                  />
                </div>

                {/* Field: Email */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-email"
                    className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Jane123@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                  />
                </div>
              </div>

              {/* Row: Contact & Business Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Contact */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-phone"
                    className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                  >
                    Contact
                  </label>
                  <input
                    id="contact-phone"
                    name="contact"
                    type="tel"
                    placeholder="Your Phone Number"
                    value={formData.contact}
                    onChange={handleChange}
                    className="w-full bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary"
                  />
                </div>

                {/* Business Type */}
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-business-type"
                    className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                  >
                    Business Type
                  </label>
                  <div className="relative">
                    <select
                      id="contact-business-type"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full appearance-none bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 pr-10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary cursor-pointer"
                    >
                      <option value="" className="bg-[#07080d] text-neutral-500">
                        Select...
                      </option>
                      {BUSINESS_TYPES.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[#111118] text-white"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {/* Row: Service Interested In & Project Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {audience === "brands" && (
                  <div className="flex flex-col">
                    <label
                      htmlFor="contact-service"
                      className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                    >
                      Service Interested In
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        value={activeService}
                        onChange={(e) => setSelectedServiceOverride(e.target.value)}
                        className="w-full appearance-none bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 pr-10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary cursor-pointer"
                      >
                        <option value="" className="bg-[#07080d] text-neutral-500">
                          General Enquiry / Not Sure Yet
                        </option>
                        {LEAD_SERVICE_OPTIONS.map((svc) => (
                          <option
                            key={svc.slug}
                            value={svc.label}
                            className="bg-[#111118] text-white"
                          >
                            {svc.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                )}

                {/* Field: Project Timeline */}
                <div className={cn("flex flex-col", audience === "creator" && "sm:col-span-2")}>
                  <label
                    htmlFor="contact-timeline"
                    className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                  >
                    Project Timeline
                  </label>
                  <div className="relative">
                    <select
                      id="contact-timeline"
                      name="projectTimeline"
                      value={formData.projectTimeline}
                      onChange={handleChange}
                      className="w-full appearance-none bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 pr-10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all font-primary cursor-pointer"
                    >
                      <option value="" className="bg-[#07080d] text-neutral-500">
                        When do you want to start?
                      </option>
                      {PROJECT_TIMELINES.map((time) => (
                        <option
                          key={time}
                          value={time}
                          className="bg-[#111118] text-white"
                        >
                          {time}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {/* Field: Message */}
              <div className="flex flex-col">
                <label
                  htmlFor="contact-message"
                  className="text-xs sm:text-sm font-medium text-neutral-200 mb-1.5 font-primary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  placeholder="Leave your message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#07080d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#fdbb11] focus:ring-1 focus:ring-[#fdbb11]/30 transition-all resize-y min-h-[96px] font-primary"
                />
              </div>

              {/* Action: Send Message */}
              <div className="pt-2 flex flex-col items-start gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative inline-flex items-center gap-2 rounded-full bg-[#fdbb11] px-7 py-3.5 text-xs sm:text-sm uppercase font-bold tracking-wider text-black shadow-[0_0_24px_rgba(253,187,17,0.3)] transition-all duration-300 hover:bg-[#e5a70b] active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2 text-xs text-[#fdbb11] font-semibold"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#fdbb11]" />
                      <span>Thank you! Your message has been sent successfully.</span>
                    </motion.div>
                  )}
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="text-xs text-red-400 font-semibold space-y-1"
                    >
                      <p>Submission could not be confirmed. Please message us directly on WhatsApp:</p>
                      <a
                        href="https://wa.me/917770010286"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-[#fdbb11] underline"
                      >
                        Chat on WhatsApp (+91 7770010286)
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default ContactHero;
