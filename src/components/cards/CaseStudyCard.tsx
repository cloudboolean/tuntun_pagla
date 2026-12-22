import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { CaseStudy } from "@/types";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-md">
      <Link to={`/work/${study.slug}`} className="group flex h-full flex-col justify-between">
        <div>
          <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-subtle)]">
            <img
              src={study.image}
              alt={study.imageAlt}
              loading="lazy"
              className="media-editorial h-full w-full object-cover group-hover:scale-[1.04]"
            />
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between gap-2 text-xs font-medium">
              <span className="text-[var(--ink-muted)]">{study.category}</span>
              <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent)]">
                {study.outcomeMetric}
              </span>
            </div>
            <h3 className="mt-2.5 text-lg font-semibold text-[var(--ink)]">{study.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{study.summary}</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-6 py-4">
          <span className="text-xs font-medium text-[var(--ink-secondary)]">
            {study.outcomeLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
            Read case
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
