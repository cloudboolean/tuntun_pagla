interface TagPillProps {
  label: string;
  variant?: "default" | "subtle";
}

export function TagPill({ label, variant = "default" }: TagPillProps) {
  const styles =
    variant === "default"
      ? "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)]"
      : "border-transparent bg-[var(--surface-subtle)] text-[var(--ink-muted)]";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${styles}`}
    >
      {label}
    </span>
  );
}
