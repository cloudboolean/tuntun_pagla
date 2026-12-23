interface TagPillProps {
  label: string;
  variant?: "default" | "subtle";
}

export function TagPill({ label, variant = "default" }: TagPillProps) {
  const styles =
    variant === "default"
      ? "border-[var(--line)] bg-[var(--paper)] text-[var(--ink)]"
      : "border-[var(--line)] bg-[var(--paper-card)] text-[var(--quiet)]";

  return (
    <span className={`inline-flex items-center rounded-[3px] border px-2.5 py-1 text-[11px] font-medium ${styles}`}>
      {label}
    </span>
  );
}
