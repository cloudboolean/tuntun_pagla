import { logoSources } from "@/utils/responsiveImages";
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
        highlighted ? "border-[var(--signal)] ring-2 ring-[var(--signal-tint-border)]" : "border-[var(--line)]"
      }`}
    >
      <div className="logo-plate flex aspect-[20/11] w-full items-center justify-center overflow-hidden border-b border-[var(--logo-border)]">
        <img
          src={author.logo}
          srcSet={logoSources(author.logo)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          width={800}
          height={440}
          alt={`${author.company} logo`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <h2 className="font-display text-base font-normal leading-snug text-[var(--ink)] sm:text-lg">
          {author.company}
        </h2>
        <div className="mt-3 space-y-1 border-t border-[var(--line)] pt-2.5 text-xs text-[var(--quiet)]">
          <div className="font-medium text-[var(--ink)]">{author.sector}</div>
          <div>{author.engagement}</div>
        </div>
      </div>
    </article>
  );
}
