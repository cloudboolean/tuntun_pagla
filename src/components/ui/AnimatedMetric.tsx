import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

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
 * Counts a metric up once when it scrolls into view, while keeping tabular width
 * stable and skipping animation under reduced-motion preferences.
 */
export function AnimatedMetric({
  value,
  className = "",
  duration = 0.9,
}: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseMetric(value), [value]);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!parsed) {
      setDisplay(value);
      return;
    }
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const controls = animate(0, parsed.target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        const formatted =
          parsed.decimals > 0
            ? latest.toFixed(parsed.decimals)
            : String(Math.round(latest));
        setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      },
      onComplete() {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [inView, parsed, value, duration, reduceMotion]);

  return (
    <span ref={ref} aria-label={value} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
