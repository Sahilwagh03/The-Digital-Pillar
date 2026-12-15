"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Controller child inside Lenis context:
 * 1. Synchronizes Lenis requestAnimationFrame loop with GSAP's unified ticker.
 * 2. Notifies ScrollTrigger on every scroll event.
 */
function ScrollController() {
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  // Bind Lenis animation frame directly to GSAP's central clock
  useEffect(() => {
    if (!lenis) return;

    function updateTicker(time: number) {
      lenis?.raf(time * 1000);
    }

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
    };
  }, [lenis]);

  return null;
}

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Global Smooth Scrolling Provider using Lenis:
 * Disables Lenis internal autoRaf in favor of GSAP's unified ticker.
 */
function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false, // Driven by GSAP ticker in ScrollController to prevent frame desync
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
        anchors: true,
      }}
    >
      <ScrollController />
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
export { useLenis } from "lenis/react";
