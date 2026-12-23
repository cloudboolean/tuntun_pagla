import type { NormalTestimonialAuthor } from "@/types";

interface NormalTestimonialCardProps {
  author: NormalTestimonialAuthor;
  highlighted?: boolean;
}

/**
 * Displays ONLY the client organization's logo, name, and sector/engagement —
 * no CEO/founder names, roles, or personal details.
 */
export function NormalTestimonialCard({
  author,
  highlighted = false,
}: NormalTestimonialCardProps) {
  return (
    <article
      id={author.id}
      className={`flex h-full flex-col justify-between overflow-hidden scroll-mt-28 rounded-[3px] border bg-[var(--paper-card)] transition-colors hover:border-[var(--ink)] ${
        highlighted ? "border-[var(--signal)] ring-2 ring-[var(--signal)]/30" : "border-[var(--line)]"
      }`}
    >
      <div className="flex aspect-[20/11] w-full items-center justify-center overflow-hidden border-b border-[var(--line)] bg-[var(--paper-card)] p-4">
        <img
          src={author.logo}
          alt={`${author.company} logo`}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <h3 className="font-display text-base font-normal leading-snug text-[var(--ink)] sm:text-lg">
          {author.company}
        </h3>
        <div className="mt-3 space-y-1 border-t border-[var(--line)] pt-2.5 text-xs text-[var(--quiet)]">
          <div className="font-medium text-[var(--ink)]">{author.sector}</div>
          <div>{author.engagement}</div>
        </div>
      </div>
    </article>
  );
}
