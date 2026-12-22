interface EyebrowProps {
  label: string;
  inverted?: boolean;
}

export function Eyebrow({ label, inverted = false }: EyebrowProps) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.08em] ${
        inverted ? "text-[var(--inverted-ink)] opacity-75" : "text-[var(--accent)]"
      }`}
    >
      {label}
    </p>
  );
}
