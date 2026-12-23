import type { ReactNode } from "react";

type SectionTone = "default" | "specs";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  bordered?: boolean;
  className?: string;
}

export function SectionWrapper({
  children,
  id,
  tone = "default",
  bordered = true,
  className = "",
}: SectionWrapperProps) {
  const toneStyles: Record<SectionTone, string> = {
    default: "bg-[var(--paper)] text-[var(--ink)]",
    specs: "bg-[var(--paper-specs)] text-[var(--ink)]",
  };

  const borderStyle = bordered ? "border-b border-[var(--line)]" : "";

  return (
    <section id={id} className={`py-14 sm:py-20 lg:py-24 ${toneStyles[tone]} ${borderStyle} ${className}`}>
      {children}
    </section>
  );
}
