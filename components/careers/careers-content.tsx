"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  MapPin,
  Clock,
  Sparkles,
  Rocket,
  Users,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface JobRole {
  id: string;
  title: string;
  department: "Growth" | "Creative" | "Engineering" | "Talent";
  type: string;
  location: string;
  description: string;
  highlights: string[];
}

const DEPARTMENTS = ["All", "Growth", "Creative", "Engineering", "Talent"] as const;

const PERKS = [
  {
    icon: Rocket,
    title: "High-Ownership Culture",
    description:
      "Lead real brand campaigns from day one without layers of agency bureaucracy.",
  },
  {
    icon: Sparkles,
    title: "Creative + Performance",
    description:
      "Work at the intersection of short-form production, paid media, and practical automation.",
  },
  {
    icon: Zap,
    title: "Fast-Paced Growth",
    description:
      "Direct mentorship, rapid skill progression, and exposure to scaling D2C & B2B brands.",
  },
  {
    icon: Users,
    title: "Collaborative Studio",
    description:
      "A tight-knit Pune studio team of strategists, filmmakers, designers, and engineers.",
  },
];

const OPEN_ROLES: JobRole[] = [];

export function CareersContent() {
  const [selectedDept, setSelectedDept] =
    useState<(typeof DEPARTMENTS)[number]>("All");

  const filteredRoles =
    selectedDept === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === selectedDept);

  return (
    <div
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white pt-32 sm:pt-40 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl h-[360px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(253,187,17,0.08)_0%,transparent_75%)] blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container size="lg" className="relative z-10">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mb-16 sm:mb-24"
        >
          <span className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.28em] text-[#fdbb11] uppercase font-mono mb-4">
            CAREERS AT THE DIGITAL PILLAR
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-white leading-[1.1] font-primary">
            Build brands people{" "}
            <span className="text-[#fdbb11]">can&apos;t ignore.</span>
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            We&apos;re a team of performance marketers, filmmakers, designers,
            and engineers in Pune building measurable growth campaigns and
            digital systems for ambitious brands.
          </p>
        </motion.div>

        {/* Culture / Why Join Us Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20 sm:mb-28">
          {PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 hover:border-[#fdbb11]/40 transition-colors"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#fdbb11]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-white mb-2">
                  {perk.title}
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {perk.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Open Positions Header & Department Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.22em] uppercase text-[#fdbb11]">
              OPEN ROLES
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-2">
              Current Opportunities
            </h2>
          </div>

          {/* Filter Pills */}
          {OPEN_ROLES.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer",
                      active
                        ? "bg-[#fdbb11] text-black border-[#fdbb11]"
                        : "bg-white/[0.03] text-neutral-300 border-white/15 hover:border-[#fdbb11]/50 hover:text-white"
                    )}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Role Cards / Empty State */}
        {filteredRoles.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-8 sm:p-12 text-center mb-20">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              No Open Positions Right Now
            </h3>
            <p className="text-sm sm:text-base text-neutral-400 max-w-lg mx-auto mb-6">
              We don&apos;t have any active openings at the moment, but
              we&apos;re always excited to meet talented creatives, marketers,
              and engineers.
            </p>
            <a
              href="mailto:info@thedigitalpillar.com?subject=General%20Application"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#fdbb11] hover:text-black hover:border-[#fdbb11] transition-all duration-300"
            >
              <span>Send Your Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="space-y-4 mb-20">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8 hover:border-[#fdbb11]/45 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-neutral-400">
                      <span className="text-[#fdbb11] font-bold">
                        {role.department}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {role.type}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {role.location}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#fdbb11] transition-colors">
                      {role.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {role.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {role.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <a
                      href={`mailto:info@thedigitalpillar.com?subject=${encodeURIComponent(
                        `Application: ${role.title}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#fdbb11] hover:text-black hover:border-[#fdbb11] transition-all duration-300"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Open Application Banner */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdbb11]">
              GENERAL APPLICATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Don&apos;t see your exact role?
            </h3>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl">
              We&apos;re always looking for exceptional editors, strategists,
              designers, and builders. Send us your portfolio or pitch.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#fdbb11] text-black px-7 py-3.5 text-xs font-bold uppercase tracking-wider shadow-[0_0_25px_rgba(253,187,17,0.35)] hover:bg-[#fdbb11]/90 transition-all shrink-0"
          >
            <span>Get In Touch</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
