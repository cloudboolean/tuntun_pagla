import type { NormalTestimonialAuthor } from "@/types";

interface NormalTestimonialCardProps {
  author: NormalTestimonialAuthor;
}

/**
 * Displays ONLY who made the testimonial (identity, role, company, sector).
 * Intentionally omits written review quotes or detailed comments.
 */
export function NormalTestimonialCard({ author }: NormalTestimonialCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink)]">
          {author.initials}
        </div>
        <div>
          <h3 className="text-base font-semibold text-[var(--ink)]">{author.name}</h3>
          <p className="text-sm text-[var(--ink-secondary)]">
            {author.role}, {author.company}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-xs text-[var(--ink-muted)]">
        <span>{author.sector}</span>
        <span>{author.engagement}</span>
      </div>
    </article>
  );
}
