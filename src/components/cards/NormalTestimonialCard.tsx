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
    <article className="flex h-full flex-col justify-between rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 transition-colors hover:border-[var(--ink)]">
      <div className="flex items-center gap-3.5">
        <div className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] text-sm font-medium text-[var(--ink)]">
          {author.initials}
        </div>
        <div>
          <h3 className="font-display text-lg font-normal text-[var(--ink)]">{author.name}</h3>
          <p className="text-xs text-[var(--quiet)]">
            {author.role}, {author.company}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3.5 text-[11px] text-[var(--quiet)]">
        <span className="font-medium text-[var(--ink)]">{author.sector}</span>
        <span>{author.engagement}</span>
      </div>
    </article>
  );
}
