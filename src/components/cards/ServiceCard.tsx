import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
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
      className="group flex h-full flex-col justify-between rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-7 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[4px_4px_0_var(--signal)]"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <AppIcon name={service.icon} className="h-5 w-5 text-[var(--ink)]" strokeWidth={1.5} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
            {service.pillar}
          </span>
        </div>

        <h3 className="font-display mt-7 text-[26px] font-normal leading-tight tracking-[-0.025em] text-[var(--ink)]">
          {service.shortTitle}
        </h3>
        <p className="mt-2 text-[13px] font-semibold text-[var(--ink)]">{service.tagline}</p>
        <p className="mt-2.5 text-[13px] leading-[1.85] text-[var(--quiet)]">{service.summary}</p>
      </div>

      <div className="mt-8 border-t border-[var(--line)] pt-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="font-display text-2xl font-normal tracking-[-0.03em] text-[var(--ink)]">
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
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--signal-text)] group-hover:underline">
            <span>View deliverables</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
