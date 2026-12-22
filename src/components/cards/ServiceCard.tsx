import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AppIcon } from "@/components/ui/AppIcon";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-md">
      <Link to={`/services/${service.slug}`} className="group flex h-full flex-col justify-between p-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <AppIcon
              name={service.icon}
              className="h-5 w-5 text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]"
            />
            <span className="text-xs font-medium text-[var(--ink-muted)]">{service.pillar}</span>
          </div>

          <h3 className="mt-5 text-lg font-semibold text-[var(--ink)]">{service.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{service.tagline}</p>

          <p className="mt-4 text-xs font-medium text-[var(--ink-secondary)]">
            {service.highlights.join(" · ")}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
          <span>Learn more</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </div>
  );
}
