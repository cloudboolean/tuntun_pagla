import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  inverted?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  inverted = false,
}: SectionHeaderProps) {
  if (align === "center") {
    return (
      <div className="mx-auto max-w-2xl text-center">
        {eyebrow && <Eyebrow label={eyebrow} inverted={inverted} />}
        <h2
          className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
            inverted ? "text-[var(--inverted-ink)]" : "text-[var(--ink)]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              inverted ? "opacity-75" : "text-[var(--ink-muted)]"
            }`}
          >
            {description}
          </p>
        )}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow label={eyebrow} inverted={inverted} />}
        <h2
          className={`mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl ${
            inverted ? "text-[var(--inverted-ink)]" : "text-[var(--ink)]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-2.5 text-sm leading-relaxed sm:text-base ${
              inverted ? "opacity-75" : "text-[var(--ink-muted)]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
