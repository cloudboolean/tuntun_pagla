import { useMemo, useRef } from "react";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";

interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

function parseMetric(raw: string): ParsedMetric | null {
  const match = raw.trim().match(/^([+-]?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const decimalPart = numStr.split(".")[1];
  return {
    prefix,
    target: Number(numStr),
    decimals: decimalPart ? decimalPart.length : 0,
    suffix,
  };
}

interface AnimatedMetricProps {
  value: string;
  className?: string;
  duration?: number;
}

/**
 * Zero-rerender CountUp + GSAP ScrollTrigger: renders exact target text for SSR,
 * defers registration past initial paint via `useIdleReady`, and updates DOM text
 * directly during scroll reveal without triggering React re-renders.
 */
export function AnimatedMetric({
  value,
  className = "",
  duration = 0.85,
}: AnimatedMetricProps) {
  const idleReady = useIdleReady();
  const ref = useRef<HTMLSpanElement | null>(null);
  const parsed = useMemo(() => parseMetric(value), [value]);

  useDeferredGsap(
    (gsap) => {
      const el = ref.current;
      if (!el || !parsed || prefersReducedMotion()) return;

      const counter = { current: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          once: true,
        },
      });

      tl.to(counter, {
        current: parsed.target,
        duration,
        ease: "expo.out",
        onStart: () => {
          el.textContent = `${parsed.prefix}0${parsed.suffix}`;
        },
        onUpdate: () => {
          const formatted =
            parsed.decimals > 0
              ? counter.current.toFixed(parsed.decimals)
              : String(Math.round(counter.current));
          el.textContent = `${parsed.prefix}${formatted}${parsed.suffix}`;
        },
        onComplete: () => {
          el.textContent = value;
        },
      });
    },
    ref,
    idleReady,
    [value, duration, parsed]
  );

  return (
    <span ref={ref} aria-label={value} className={`inline-block tabular-nums ${className}`}>
      {value}
    </span>
  );
}
