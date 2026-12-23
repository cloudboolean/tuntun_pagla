import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { CaseStudy } from "@/types";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Link
      to={`/work/${study.slug}`}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] transition-colors hover:border-[var(--ink)]"
    >
      <div>
        <div className="aspect-[16/10] overflow-hidden border-b border-[var(--line)] bg-[var(--plane)]">
          <img
            src={study.image}
            alt={study.imageAlt}
            loading="lazy"
            className="media-warm h-full w-full object-cover group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
            <span>{study.category}</span>
            <span>{study.timeline.split("·")[0].trim()}</span>
          </div>
          <h3 className="font-display mt-3 text-2xl font-normal tracking-[-0.02em] text-[var(--ink)]">
            {study.title}
          </h3>
          <p className="mt-2.5 text-xs leading-[1.85] text-[var(--quiet)]">{study.summary}</p>
        </div>
      </div>

      <div className="mx-6 mb-6 flex items-end justify-between border-t border-[var(--line)] pt-5 sm:mx-7 sm:mb-7">
        <div>
          <div className="font-display text-3xl font-normal tracking-[-0.03em] text-[var(--ink)]">
            {study.outcomeMetric}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--quiet)]">{study.outcomeLabel}</div>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
