interface EyebrowProps {
  label: string;
  dot?: boolean;
  inverted?: boolean;
}

export function Eyebrow({ label, dot = false, inverted = false }: EyebrowProps) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
        inverted ? "text-[var(--dark-muted)]" : "text-[var(--quiet)]"
      }`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal)]"
        />
      )}
      <span>{label}</span>
    </p>
  );
}
