"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  TrendingUp,
  Target,
  Film,
  Sparkles,
  Compass,
  Share2,
  Users,
  Globe,
  Bot,
  MapPin,
  Scissors,
  Palette,
  UserCheck,
} from "lucide-react";
import { Container } from "../ui/container";
import Logo from "../ui/logo";
import Button from "../ui/button";
import { FullScreenMenu } from "./full-screen-menu";
import {
  MENU_ITEMS,
  NAV_THEME_BUTTON_STYLES,
  SERVICE_MENU_CATEGORIES,
  ServiceNavItem,
} from "@/constants/navigation";
import { useNavTheme } from "@/hooks/useNavTheme";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<ServiceNavItem["iconName"], React.ElementType> = {
  TrendingUp,
  Target,
  Film,
  Sparkles,
  Compass,
  Share2,
  Users,
  Globe,
  Bot,
  MapPin,
  Scissors,
  Palette,
  UserCheck,
};

export function Navbar() {
  const { theme } = useNavTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    setIsServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isServicesOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isServicesOpen]);

  // When full-screen mobile menu is open, force dark theme so logo & buttons are white
  const effectiveTheme = isMenuOpen ? "dark" : theme;

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleServicesEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 120);
  };

  const handleLogoClick = (e?: React.MouseEvent<HTMLElement>) => {
    if (isMenuOpen) setIsMenuOpen(false);
    setIsServicesOpen(false);

    if (pathname === "/") {
      e?.preventDefault();
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const isDark = effectiveTheme === "dark";

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 w-full bg-transparent pointer-events-none"
      >
        <Container size="lg">
          <div className="relative flex items-center justify-between py-4 sm:py-6">
            {/* Logo */}
            <div className="pointer-events-auto">
              <Logo
                theme={effectiveTheme}
                href="/"
                onClick={handleLogoClick}
              />
            </div>

            {/* Center Navigation Links (Desktop) */}
            <nav
              aria-label="Primary Navigation"
              className={cn(
                "hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 pointer-events-auto transition-all duration-300 backdrop-blur-md border lg:absolute lg:left-1/2 lg:-translate-x-1/2",
                isDark
                  ? "bg-black/45 border-white/15 text-white"
                  : "bg-white/80 border-black/10 text-neutral-900 shadow-sm"
              )}
            >
              {MENU_ITEMS.map((item) => {
                const isServices = item.label === "SERVICES";
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (isServices) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={handleServicesEnter}
                      onMouseLeave={handleServicesLeave}
                    >
                      <button
                        type="button"
                        onClick={() => setIsServicesOpen((prev) => !prev)}
                        aria-expanded={isServicesOpen}
                        aria-haspopup="true"
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer",
                          isActive || isServicesOpen
                            ? "text-[#fdbb11]"
                            : isDark
                              ? "text-white/85 hover:text-[#fdbb11]"
                              : "text-neutral-800 hover:text-black"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            isServicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200",
                      isActive
                        ? "text-[#fdbb11]"
                        : isDark
                          ? "text-white/85 hover:text-[#fdbb11]"
                          : "text-neutral-800 hover:text-black"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 pointer-events-auto">
              {/* Contact Button ("Work With Us") */}
              <Button
                href="/contact"
                variant="primary"
                onClick={() => {
                  if (isMenuOpen) setIsMenuOpen(false);
                }}
                className={cn(
                  "uppercase tracking-wider font-semibold text-xs transition-all duration-300 ease-in-out",
                  NAV_THEME_BUTTON_STYLES.primary[effectiveTheme],
                  "hidden sm:inline-flex",
                  isMenuOpen && "opacity-0 pointer-events-none -translate-x-2"
                )}
              >
                Work With Us
              </Button>

              {/* Mobile Menu / Close Button */}
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                className={cn(
                  "lg:hidden group relative inline-flex items-center justify-center rounded-full border px-4 sm:px-5 h-9 sm:h-10 text-xs uppercase tracking-wider font-semibold transition-all duration-300 ease-in-out cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
                  NAV_THEME_BUTTON_STYLES.outline[effectiveTheme]
                )}
              >
                <div className="relative h-4 min-w-[3.75rem] overflow-hidden flex flex-col items-center justify-center">
                  {/* Menu text & icon */}
                  <div
                    className={cn(
                      "flex items-center justify-center gap-1.5 transition-transform duration-500 ease-[cubic-bezier(0.33,0,0.13,1)]",
                      isMenuOpen
                        ? "-translate-y-full opacity-0"
                        : "translate-y-0 opacity-100"
                    )}
                  >
                    <Menu className="h-3.5 w-3.5 transition-colors duration-300" />
                    <span>Menu</span>
                  </div>

                  {/* Close text & icon */}
                  <div
                    className={cn(
                      "absolute inset-0 flex items-center justify-center gap-1.5 transition-transform duration-500 ease-[cubic-bezier(0.33,0,0.13,1)]",
                      isMenuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0"
                    )}
                  >
                    <X className="h-3.5 w-3.5 transition-colors duration-300" />
                    <span>Close</span>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Services Hover Mega-Menu (Desktop) */}
          <div
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
            className={cn(
              "hidden lg:block transition-all duration-200 ease-out origin-top",
              isServicesOpen
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-2 pointer-events-none"
            )}
          >
            <div
              className={cn(
                "rounded-2xl border p-6 xl:p-8 backdrop-blur-xl shadow-2xl",
                isDark
                  ? "bg-neutral-950/95 border-white/10 text-white"
                  : "bg-white/95 border-black/10 text-neutral-900"
              )}
            >
              {/* Mega-menu Header */}
              <div className="flex items-end justify-between pb-5 mb-6 border-b border-current/10">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">
                    Our Services
                  </h3>
                  <p
                    className={cn(
                      "text-xs mt-0.5",
                      isDark ? "text-neutral-400" : "text-neutral-500"
                    )}
                  >
                    Complete digital solutions under one roof
                  </p>
                </div>
                <Link
                  href="/services"
                  onClick={() => setIsServicesOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#fdbb11] hover:underline"
                >
                  <span>View All Services</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* 4-Column Categorized Services Grid */}
              <div className="grid grid-cols-4 gap-6 xl:gap-8">
                {(SERVICE_MENU_CATEGORIES ?? []).map((group) => (
                  <div key={group.category} className="space-y-3">
                    <div className="pb-2 border-b-2 border-[#fdbb11]/70">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#fdbb11]">
                        {group.category}
                      </span>
                    </div>

                    <ul className="space-y-1.5">
                      {(group.items ?? []).map((service) => {
                        const Icon = SERVICE_ICONS[service.iconName];
                        return (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              onClick={() => setIsServicesOpen(false)}
                              className={cn(
                                "group flex items-start gap-3 rounded-xl p-2 -mx-2 transition-colors duration-150",
                                isDark
                                  ? "hover:bg-white/5"
                                  : "hover:bg-neutral-100"
                              )}
                            >
                              <div
                                className={cn(
                                  "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                                  isDark
                                    ? "border-white/10 bg-white/5 text-[#fdbb11] group-hover:border-[#fdbb11]/40"
                                    : "border-black/10 bg-neutral-50 text-neutral-900 group-hover:border-[#fdbb11]"
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold leading-snug group-hover:text-[#fdbb11] transition-colors">
                                  {service.title}
                                </div>
                                <p
                                  className={cn(
                                    "text-xs leading-snug mt-0.5 line-clamp-2",
                                    isDark
                                      ? "text-neutral-400"
                                      : "text-neutral-500"
                                  )}
                                >
                                  {service.description}
                                </p>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Bottom CTA Banner */}
              <div
                className={cn(
                  "mt-6 flex items-center justify-between rounded-xl px-5 py-3.5 border",
                  isDark
                    ? "bg-white/5 border-white/10"
                    : "bg-neutral-900 border-neutral-800 text-white"
                )}
              >
                <div>
                  <p className="text-sm font-semibold">
                    Not sure which service you need?
                  </p>
                  <p className="text-xs text-neutral-400">
                    Get a free strategy call with our experts.
                  </p>
                </div>
                <Button
                  href="/contact"
                  variant="primary"
                  onClick={() => setIsServicesOpen(false)}
                  className="bg-[#fdbb11] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#fdbb11]/90"
                >
                  Work With Us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* Full-Screen Curtain Menu (Mobile / Tablet) */}
      <FullScreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}

export default Navbar;
