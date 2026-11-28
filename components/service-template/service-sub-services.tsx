"use client";

import { motion } from "motion/react";
import {
  Search,
  Share2,
  LayoutGrid,
  RotateCcw,
  ShoppingBag,
  Smartphone,
  Video,
  Sparkles,
  Target,
  Layers,
  LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ServiceSubServicesData, ServiceSubServiceItem } from "@/constants/services";

const ICON_MAP: Record<string, LucideIcon> = {
  search: Search,
  target: Target,
  share: Share2,
  social: Share2,
  display: LayoutGrid,
  remarketing: RotateCcw,
  shopping: ShoppingBag,
  mobile: Smartphone,
  video: Video,
  layers: Layers,
  sparkles: Sparkles,
};

function getPlatformDot(platform: string): string {
  const p = platform.toLowerCase();
  if (p.includes("google")) return "bg-[#4285F4]";
  if (p.includes("meta") || p.includes("facebook") || p.includes("instagram")) return "bg-[#0668E1]";
  if (p.includes("linkedin")) return "bg-[#0A66C2]";
  if (p.includes("youtube")) return "bg-[#FF0000]";
  if (p.includes("apple") || p.includes("app store")) return "bg-white";
  if (p.includes("bing") || p.includes("yahoo")) return "bg-[#008373]";
  if (p.includes("amazon")) return "bg-[#FF9900]";
  return "bg-[#fdbb11]";
}

interface ServiceSubServicesProps {
  subServices?: ServiceSubServicesData;
}

export function ServiceSubServices({ subServices }: ServiceSubServicesProps) {
  if (!subServices || !subServices.items || subServices.items.length === 0) {
    return null;
  }

  const {
    eyebrow = "SUB-SERVICES WE PROVIDE",
    headline = "Data-Backed Performance Marketing Services",
    subtitle = "We deploy precision performance advertising across every major ad network to capture ready buyers and scale return on ad spend.",
    items,
  } = subServices;

  return (
    <section
      id="sub-services"
      data-nav-theme="dark"
      className="relative w-full bg-transparent text-white py-14 sm:py-20 lg:py-28 border-t border-white/[0.08] overflow-hidden"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          {eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-block text-xs sm:text-[0.8125rem] font-semibold tracking-[0.25em] text-[#fdbb11] uppercase font-primary mb-3 sm:mb-4 drop-shadow-[0_0_12px_rgba(253,187,17,0.35)]"
            >
              {eyebrow}
            </motion.span>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-[-0.025em] leading-[1.14] font-primary mb-4 sm:mb-6"
          >
            {headline}
          </motion.h2>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed font-primary max-w-2xl mx-auto"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {/* 7-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item: ServiceSubServiceItem, idx: number) => {
            const Icon = (item.icon && ICON_MAP[item.icon.toLowerCase()]) || Target;
            const isLast = idx === items.length - 1 && items.length % 3 === 1;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-white/10 bg-white/[0.02] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#fdbb11]/40 hover:bg-white/[0.045] transition-all duration-300 flex flex-col justify-between ${
                  isLast ? "lg:col-start-2" : ""
                }`}
              >
                <div>
                  {/* Card Header: Icon + Optional Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#fdbb11] group-hover:border-[#fdbb11]/50 group-hover:bg-[#fdbb11]/10 group-hover:shadow-[0_0_20px_rgba(253,187,17,0.3)] transition-all duration-300">
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    {item.badge && (
                      <span className="text-[11px] font-mono font-medium tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#fdbb11]/10 text-[#fdbb11] border border-[#fdbb11]/25">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Title & SEO Description */}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-primary mb-2.5 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-neutral-300/85 leading-relaxed font-primary font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Platform Tags */}
                {item.platforms && item.platforms.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                    {item.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-300 bg-white/[0.035] border border-white/10 group-hover:border-white/20 transition-colors"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${getPlatformDot(platform)}`} />
                        {platform}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default ServiceSubServices;
