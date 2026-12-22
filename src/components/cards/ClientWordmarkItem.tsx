import type { NormalTestimonialAuthor } from "@/types";

interface ClientWordmarkItemProps {
  client: NormalTestimonialAuthor;
}

function ClientGlyph({ company }: { company: string }) {
  switch (company) {
    case "Rhythm OO Ratri":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <circle cx="9" cy="12" r="4.5" />
          <circle cx="15" cy="12" r="4.5" />
        </svg>
      );
    case "Audio Pulse":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d="M4 13v-2M8 16V8M12 19V5M16 15V9M20 13v-2" />
        </svg>
      );
    case "Sirshti Green Energy Solutions":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v18M12 8c4.5 0 7 2.5 7 7-4.5 0-7-2.5-7-7zM12 13c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7z" />
        </svg>
      );
    case "MedAxis":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
          <rect x="3" y="3" width="18" height="18" rx="4" />
        </svg>
      );
    case "Bently Spices":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 4.5v9L12 21l-7-4.5v-9L12 3z" />
          <path d="M12 12l7-4.5M12 12v9M12 12L5 7.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
          <path d="M9.5 12l1.8 1.8 3.5-3.6" />
        </svg>
      );
  }
}

export function ClientWordmarkItem({ client }: ClientWordmarkItemProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition-colors hover:border-[var(--border-strong)]">
      <span className="text-[var(--accent)]">
        <ClientGlyph company={client.company} />
      </span>
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-[var(--ink)]">{client.company}</div>
        <div className="truncate text-xs text-[var(--ink-muted)]">{client.sector}</div>
      </div>
    </div>
  );
}
