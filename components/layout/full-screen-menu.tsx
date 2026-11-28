"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Container } from "../ui/container";
import {
  MENU_ITEMS,
  MenuItem,
  SERVICE_MENU_CATEGORIES,
} from "@/constants/navigation";
import { FOOTER_CONTENT } from "@/constants/footer";
import { useMenuAnimation } from "@/animation/menu";
import { cn } from "@/lib/utils";

export interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items?: readonly MenuItem[];
}

export function FullScreenMenu({
  isOpen,
  onClose,
  items = MENU_ITEMS,
}: FullScreenMenuProps) {
  const currentYear = 2026;
  const [isServicesExpanded, setIsServicesExpanded] = useState(false);

  const {
    wrapRef,
    panelRef,
    overlayRef,
    listRef,
    footerRef,
    setDividerRef,
    setLinkRef,
    handleLinkClick,
  } = useMenuAnimation({ isOpen, onClose });

  return (
    <div
      ref={wrapRef}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-40 hidden select-none"
    >
      {/* Backdrop overlay */}
      <div
        ref={overlayRef}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Main sliding menu panel */}
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative w-full h-full bg-[#07080d] bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,#1c243d_0%,#13192b_38%,#0d121f_65%,#07080d_100%)] text-white flex flex-col justify-between overflow-hidden shadow-2xl overscroll-contain"
      >
        {/* Ambient menu accent glow */}
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] bg-[#fdbb11]/5 blur-[140px] rounded-full pointer-events-none -z-0"
          aria-hidden="true"
        />

        {/* Top spacer to ensure content sits below fixed header */}
        <div className="pt-20 sm:pt-24 shrink-0" />

        {/* Center scrollable menu items */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y py-4 md:py-6 relative z-10"
        >
          <Container size="lg">
            <ul ref={listRef} className="flex flex-col w-full">
              {(items ?? []).map((item, index) => {
                const isServices = item.label === "SERVICES";

                return (
                  <li key={item.index} className="w-full flex flex-col">
                    {isServices ? (
                      <>
                        <div className="py-4 sm:py-5 w-full">
                          {/* Expandable Services Toggle */}
                          <button
                            type="button"
                            onClick={() =>
                              setIsServicesExpanded((prev) => !prev)
                            }
                            aria-expanded={isServicesExpanded}
                            className="w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
                          >
                            <div className="overflow-hidden flex-1 text-left">
                              <span
                                ref={setLinkRef(index)}
                                className={cn(
                                  "inline-block text-[clamp(2rem,6.5vh,3.5rem)] md:text-[clamp(3.25rem,5vw,5rem)] font-bold uppercase tracking-tight leading-none font-primary transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-2",
                                  isServicesExpanded
                                    ? "text-[#fdbb11]"
                                    : "text-white group-hover:text-[#fdbb11]"
                                )}
                              >
                                {item.label}
                              </span>
                            </div>
                            <div className="overflow-hidden shrink-0">
                              <ChevronDown
                                className={cn(
                                  "h-6 w-6 sm:h-7 sm:w-7 shrink-0 transition-transform duration-300",
                                  isServicesExpanded
                                    ? "rotate-180 text-[#fdbb11]"
                                    : "text-neutral-400 group-hover:text-[#fdbb11]"
                                )}
                              />
                            </div>
                          </button>
                        </div>

                        {/* Expandable Categorized Services List */}
                        <div
                          className={cn(
                            "grid transition-all duration-300 ease-in-out",
                            isServicesExpanded
                              ? "grid-rows-[1fr] opacity-100 pb-6 pt-2"
                              : "grid-rows-[0fr] opacity-0 pb-0 pt-0"
                          )}
                        >
                          <div className="overflow-hidden space-y-6">
                            <div className="flex items-center justify-between border-b border-white/10 pb-3">
                              <span className="text-xs text-neutral-400">
                                Complete digital solutions under one roof
                              </span>
                              <a
                                href={item.href}
                                onClick={(e) => handleLinkClick(e, item.href)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#fdbb11] hover:underline"
                              >
                                <span>View All</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </a>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              {(SERVICE_MENU_CATEGORIES ?? []).map((group) => (
                                <div key={group.category} className="space-y-2.5">
                                  <div className="pb-1.5 border-b border-[#fdbb11]/50">
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#fdbb11]">
                                      {group.category}
                                    </span>
                                  </div>
                                  <ul className="space-y-2">
                                    {(group.items ?? []).map((service) => (
                                      <li key={service.href}>
                                        <a
                                          href={service.href}
                                          onClick={(e) =>
                                            handleLinkClick(e, service.href)
                                          }
                                          className="block py-1 group"
                                        >
                                          <div className="text-sm sm:text-base font-semibold text-white group-hover:text-[#fdbb11] transition-colors">
                                            {service.title}
                                          </div>
                                          <div className="text-xs text-neutral-400 line-clamp-1">
                                            {service.description}
                                          </div>
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="flex items-center justify-start py-4 sm:py-5 cursor-pointer w-full text-white group"
                      >
                        {/* Large menu label on left */}
                        <div className="overflow-hidden flex-1 text-left">
                          <span
                            ref={setLinkRef(index)}
                            className="inline-block text-[clamp(2rem,6.5vh,3.5rem)] md:text-[clamp(3.25rem,5vw,5rem)] font-bold uppercase tracking-tight leading-none font-primary transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-2 text-white group-hover:text-[#fdbb11]"
                          >
                            {item.label}
                          </span>
                        </div>
                      </a>
                    )}

                    {/* Horizontal rule below item */}
                    {index < items.length - 1 && (
                      <div
                        ref={setDividerRef(index)}
                        className="w-full h-[1px] bg-white/15 origin-left"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Mobile CTA Button */}
            <div className="mt-8 sm:hidden">
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, "/contact")}
                className="flex items-center justify-center gap-2 w-full rounded-full bg-[#fdbb11] text-black font-bold text-xs uppercase tracking-wider py-3.5 shadow-[0_0_20px_rgba(253,187,17,0.35)]"
              >
                <span>Work With Us</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Container>
        </div>

        {/* Bottom menu footer */}
        <div
          ref={footerRef}
          className="py-5 sm:py-7 border-t border-white/10 relative z-10 shrink-0"
        >
          <Container size="lg">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] tracking-widest uppercase text-neutral-400 font-primary">
              {/* Copyright */}
              <div>
                <span>© {currentYear} THE DIGITAL PILLAR</span>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-6 sm:gap-8">
                {FOOTER_CONTENT.social.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center py-1 text-neutral-300 hover:text-[#fdbb11] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#fdbb11] scale-x-0 origin-right transition-transform duration-300 ease-out group-hover:scale-x-100 group-hover:origin-left" />
                  </a>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </div>
  );
}

export default FullScreenMenu;
