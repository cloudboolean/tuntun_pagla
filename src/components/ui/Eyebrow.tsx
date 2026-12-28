interface EyebrowProps {
  label: string;
  dot?: boolean;
  inverted?: boolean;
}

/**
 * Editorial eyebrow label with crisp horizontal architectural dash matching
 * the CloudBoolean studio visual language (zero circular bullet dots).
 */
export function Eyebrow({ label, dot = false, inverted = false }: EyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
        inverted ? "text-[var(--dark-muted)]" : "text-[var(--signal-text)]"
      }`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={`inline-block h-[1.5px] w-5 shrink-0 rounded-full ${
            inverted ? "bg-[var(--brand-tint-border)]" : "bg-[var(--signal)]"
          }`}
        />
      )}
      <span>{label}</span>
    </p>
  );
}
