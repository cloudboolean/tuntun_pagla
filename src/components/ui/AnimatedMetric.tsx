import { useMemo, useRef, useState } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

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
 * React Bits CountUp + GSAP ScrollTrigger: renders exact target text for SSR and
 * animates smoothly from zero when scrolled into view while keeping tabular width stable.
 */
export function AnimatedMetric({
  value,
  className = "",
  duration = 0.9,
}: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const parsed = useMemo(() => parseMetric(value), [value]);
  const [display, setDisplay] = useState(value);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = ref.current;
      if (!el || !parsed || prefersReducedMotion()) {
        setDisplay(value);
        return;
      }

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
          setDisplay(`${parsed.prefix}0${parsed.suffix}`);
        },
        onUpdate: () => {
          const formatted =
            parsed.decimals > 0
              ? counter.current.toFixed(parsed.decimals)
              : String(Math.round(counter.current));
          setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
        },
        onComplete: () => {
          setDisplay(value);
        },
      });
    },
    { scope: ref, dependencies: [value, duration, parsed] }
  );

  return (
    <span ref={ref} aria-label={value} className={`inline-block tabular-nums ${className}`}>
      {display}
    </span>
  );
}
