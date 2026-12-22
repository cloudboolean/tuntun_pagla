import { motion } from "motion/react";
import type { ReactNode } from "react";

export interface TabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
  icon?: ReactNode;
}

interface SlidingTabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel?: string;
  variant?: "segmented" | "wrap";
}

export function SlidingTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  variant = "wrap",
}: SlidingTabsProps<T>) {
  const containerClass =
    variant === "segmented"
      ? "inline-flex w-full flex-wrap rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-1 sm:w-auto sm:rounded-full"
      : "flex flex-wrap gap-2";

  return (
    <div className={containerClass} role="tablist" aria-label={ariaLabel}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:px-4 ${
              variant === "segmented" ? "flex-1 sm:flex-initial" : ""
            } ${
              variant === "wrap" && !active
                ? "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                : variant === "wrap" && active
                ? "border border-transparent text-[var(--inverted-ink)]"
                : active
                ? "text-[var(--inverted-ink)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[var(--inverted-bg)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
              {opt.icon}
              <span>
                {opt.label}
                {opt.count !== undefined ? ` (${opt.count})` : ""}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
