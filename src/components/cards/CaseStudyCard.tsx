import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import type { CaseStudy } from "@/types";

interface CaseStudyCardProps {
  study: CaseStudy;
  heading?: "h2" | "h3";
  priority?: boolean;
}

export function CaseStudyCard({ study, heading: Heading = "h3", priority = false }: CaseStudyCardProps) {
  return (
    <Link
      to={`/work/${study.slug}/`}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[4px_4px_0_var(--signal)]"
    >
      <div>
        <div className="aspect-[16/10] overflow-hidden border-b border-[var(--line)] bg-[var(--plane)]">
          <img
            src={study.image}
            width={1024}
            height={704}
            alt={study.imageAlt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            className="media-warm h-full w-full object-cover group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
            <span>{study.category}</span>
            <span>{study.timeline.split("·")[0].trim()}</span>
          </div>
          <Heading className="font-display mt-3 text-2xl font-normal tracking-[-0.02em] text-[var(--ink)]">
            {study.title}
          </Heading>
          <p className="mt-2.5 text-[13px] leading-[1.85] text-[var(--quiet)]">{study.summary}</p>
        </div>
      </div>

      <div className="mx-6 mb-6 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--line)] pt-5 sm:mx-7 sm:mb-7">
        <div className="min-w-0">
          <div className="inline-flex items-baseline rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-2.5 py-1 font-display text-2xl font-medium leading-none tracking-[-0.03em] text-[var(--signal-text)] sm:text-[28px]">
            <AnimatedMetric value={study.outcomeMetric} />
          </div>
          <div className="mt-1.5 text-xs font-medium text-[var(--quiet)]">{study.outcomeLabel}</div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--signal-text)] group-hover:underline">
          <span>Read case study</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
