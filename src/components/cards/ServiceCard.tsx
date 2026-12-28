import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { AppIcon } from "@/components/ui/AppIcon";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
}

function formatTimelineMetric(raw: string): { primary: string; unit: string } {
  const rangeMatch = raw.match(/(\d+\s*[–-]\s*\d+)\s*(weeks?|months?)/i);
  if (rangeMatch) {
    return {
      primary: rangeMatch[1].replace(/\s+/g, ""),
      unit: rangeMatch[2].toLowerCase(),
    };
  }
  if (/ongoing/i.test(raw)) {
    return { primary: "Ongoing", unit: "retainer" };
  }
  return { primary: raw.split(" ")[0], unit: "" };
}

export function ServiceCard({ service }: ServiceCardProps) {
  const timeline = formatTimelineMetric(service.timelineEstimate);

  return (
    <Link
      to={`/services/${service.slug}/`}
      className="group block h-full overflow-hidden rounded-2xl border border-[var(--line)] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand)]/55 hover:shadow-[0_24px_54px_-28px_rgba(15,23,42,0.22)]"
    >
      <SpotlightCard enableRipple className="flex h-full flex-col justify-between p-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] text-[var(--brand)] transition-transform duration-200 group-hover:scale-105">
              <AppIcon name={service.icon} className="h-5 w-5" strokeWidth={1.65} />
            </span>
            <span className="rounded-full border border-[var(--line)] bg-[var(--paper-card)] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)]">
              {service.pillar}
            </span>
          </div>

          <h3 className="font-display mt-6 text-[24px] font-medium leading-tight tracking-[-0.025em] text-[var(--ink)]">
            {service.shortTitle}
          </h3>
          <p className="mt-2 text-[13.5px] font-semibold text-[var(--ink)]">{service.tagline}</p>
          <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[var(--quiet)]">{service.summary}</p>
        </div>

        <div className="mt-8 border-t border-[var(--line)] pt-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="font-display text-2xl font-medium tracking-[-0.03em] text-[var(--ink)]">
                {timeline.primary}
                {timeline.unit && (
                  <span className="ml-1.5 text-[13px] font-normal tracking-normal text-[var(--quiet)]">
                    {timeline.unit}
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs text-[var(--quiet)]">
                {service.highlights.slice(0, 2).join(" · ")}
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--brand)] group-hover:underline">
              <span>View deliverables</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
