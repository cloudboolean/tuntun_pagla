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
      ? "inline-flex w-full flex-wrap rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] p-1 sm:w-auto"
      : "flex flex-wrap gap-2";

  return (
    <div className={containerClass} role="tablist" aria-label={ariaLabel}>
      {options.map((opt, index) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(event) => {
              const next = {
                ArrowRight: (index + 1) % options.length,
                ArrowLeft: (index + options.length - 1) % options.length,
                Home: 0,
                End: options.length - 1,
              }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
              tabs?.[next]?.focus();
              onChange(options[next].value);
            }}
            onClick={() => onChange(opt.value)}
            className={`relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[3px] px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 ${
              variant === "segmented" ? "flex-1 sm:flex-initial" : ""
            } ${
              variant === "wrap" && !active
                ? "border border-[var(--line-strong)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--ink)]"
                : variant === "wrap" && active
                ? "border border-transparent text-[var(--paper)]"
                : active
                ? "text-[var(--paper)]"
                : "text-[var(--quiet)] hover:text-[var(--ink)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-[3px] bg-[var(--ink)]"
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
