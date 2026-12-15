"use client";

import { useEffect, useMemo, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

export interface NumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  value: number;
  startValue?: number;
  direction?: "up" | "down";
  delay?: number;
  decimalPlaces?: number;
  damping?: number;
  stiffness?: number;
}

export function NumberTicker({
  value,
  startValue = 0,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  damping = 60,
  stiffness = 100,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const lastFormattedRef = useRef<string>("");
  // Start animation close to the final value so the HTML default is never 0
  const animationStart = direction === "up" ? Math.max(0, value - Math.ceil(value * 0.08)) : startValue;
  const motionValue = useMotionValue(direction === "down" ? value : animationStart);
  const springValue = useSpring(motionValue, {
    damping,
    stiffness,
  });
  const isInView = useInView(ref, { once: true, margin: "0px" });
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }),
    [decimalPlaces]
  );

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => {
      motionValue.set(direction === "down" ? animationStart : value);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [motionValue, isInView, delay, value, direction, animationStart]);

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (!ref.current) return;
        const formatted = formatter.format(Number(latest.toFixed(decimalPlaces)));
        if (formatted !== lastFormattedRef.current) {
          lastFormattedRef.current = formatted;
          ref.current.textContent = formatted;
        }
      }),
    [springValue, decimalPlaces, formatter]
  );

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block tabular-nums tracking-wider text-black dark:text-white",
        className
      )}
      {...props}
    >
      {Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }).format(direction === "down" ? value : value)}
    </span>
  );
}

export default NumberTicker;
