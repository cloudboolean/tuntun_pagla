import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

interface SectionHeaderProps {
  eyebrow?: string;
  dot?: boolean;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  inverted?: boolean;
}

export function SectionHeader({
  eyebrow,
  dot = false,
  title,
  description,
  align = "left",
  action,
  inverted = false,
}: SectionHeaderProps) {
  if (align === "center") {
    return (
      <div className="mx-auto max-w-2xl text-center">
        {eyebrow && <Eyebrow label={eyebrow} dot={dot} inverted={inverted} />}
        <h2
          className={`font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px] ${
            inverted ? "text-[var(--dark-ink)]" : "text-[var(--ink)]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 text-[13px] leading-[1.85] sm:text-sm ${
              inverted ? "text-[var(--dark-copy)]" : "text-[var(--quiet)]"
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
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-xl">
        {eyebrow && <Eyebrow label={eyebrow} dot={dot} inverted={inverted} />}
        <h2
          className={`font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px] ${
            inverted ? "text-[var(--dark-ink)]" : "text-[var(--ink)]"
          }`}
        >
          {title}
        </h2>
      </div>
      {(description || action) && (
        <div className="max-w-sm space-y-4">
          {description && (
            <p
              className={`text-[13px] leading-[1.85] ${
                inverted ? "text-[var(--dark-copy)]" : "text-[var(--quiet)]"
              }`}
            >
              {description}
            </p>
          )}
          {action && <div>{action}</div>}
        </div>
      )}
    </div>
  );
}
