import { useCountUp } from "@/hooks/useCountUp";
import type { StatMetric } from "@/types";

interface StatCellProps {
  metric: StatMetric;
  inverted?: boolean;
}

export function StatCell({ metric, inverted = false }: StatCellProps) {
  const { elementRef, displayValue } = useCountUp(metric.value);

  return (
    <div ref={elementRef} className="py-1 sm:py-2">
      <div
        className={`text-2xl font-bold tracking-tight sm:text-3xl ${
          inverted ? "text-[var(--inverted-ink)]" : "text-[var(--ink)]"
        }`}
      >
        {displayValue}
        <span>{metric.suffix}</span>
      </div>
      <div className="mt-1 text-sm font-semibold text-[var(--ink)]">{metric.label}</div>
      <div className={`mt-0.5 text-xs ${inverted ? "opacity-65" : "text-[var(--ink-muted)]"}`}>
        {metric.detail}
      </div>
    </div>
  );
}
