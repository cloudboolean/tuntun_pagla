import type { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  tone?: "default" | "subtle" | "inverted";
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
  const toneStyles = {
    default: "bg-[var(--bg)] text-[var(--ink)]",
    subtle: "bg-[var(--surface-subtle)] text-[var(--ink)]",
    inverted: "bg-[var(--inverted-bg)] text-[var(--inverted-ink)]",
  }[tone];

  const borderStyle = bordered ? "border-b border-[var(--border)]" : "";

  return (
    <section id={id} className={`py-12 sm:py-16 ${toneStyles} ${borderStyle} ${className}`}>
      {children}
    </section>
  );
}
