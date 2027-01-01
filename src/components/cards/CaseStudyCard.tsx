import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import type { CaseStudy } from "@/types";
import { casePhotoSources } from "@/utils/responsiveImages";

interface CaseStudyCardProps {
  study: CaseStudy;
  heading?: "h2" | "h3";
  priority?: boolean;
}

export function CaseStudyCard({ study, heading: Heading = "h3", priority = false }: CaseStudyCardProps) {
  return (
    <Link
      to={`/work/${study.slug}/`}
      className="group block h-full overflow-hidden rounded-2xl border border-[var(--line)] bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-[var(--brand)]/55 hover:shadow-[0_24px_54px_-28px_rgba(15,23,42,0.22)]"
    >
      <SpotlightCard enableRipple className="flex h-full flex-col justify-between">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--line)] bg-slate-950">
            <picture>
              <source
                srcSet={casePhotoSources(study.image)}
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 86vw"
                type="image/webp"
              />
              <img
                src={study.image}
                width={1024}
                height={704}
                alt={study.imageAlt}
                loading={priority ? "eager" : "lazy"}
                decoding={priority ? "sync" : "async"}
                fetchPriority={priority ? "high" : undefined}
                className="media-warm h-full w-full object-cover group-hover:scale-[1.05]"
              />
            </picture>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-950/65 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition-all duration-300 group-hover:border-white/60 group-hover:bg-white group-hover:text-slate-950"
            >
              <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[70px] group-hover:opacity-100">
                Explore
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </span>
          </div>

          <div className="p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
              <span className="text-[var(--brand-dark)]">{study.category}</span>
              <span>{study.timeline.split("·")[0].trim()}</span>
            </div>
            <Heading className="font-display mt-3 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
              {study.title}
            </Heading>
            <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[var(--quiet)]">{study.summary}</p>
          </div>
        </div>

        <div className="mx-6 mb-6 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--line)] pt-5 sm:mx-7 sm:mb-7">
          <div className="min-w-0">
            <div className="inline-flex items-baseline rounded-md border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-2.5 py-1 font-display text-2xl font-semibold leading-none tracking-[-0.03em] text-[var(--brand-dark)] sm:text-[28px]">
              <AnimatedMetric value={study.outcomeMetric} />
            </div>
            <div className="mt-1.5 text-xs font-medium text-[var(--quiet)]">{study.outcomeLabel}</div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--brand-dark)] group-hover:underline">
            <span>Read case study</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </SpotlightCard>
    </Link>
  );
}
