import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";
import { AppIcon } from "@/components/ui/AppIcon";

interface ServicesDropdownProps {
  open: boolean;
  onClose: () => void;
}

export function ServicesDropdown({ open, onClose }: ServicesDropdownProps) {
  if (!open) return null;

  return (
    <div
      className="w-[760px] max-w-[92vw] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-xl"
      role="region"
      aria-label="Services directory"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div>
          <span className="text-xs font-semibold text-[var(--ink)]">Services</span>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            Dedicated pages organized across engineering, cloud, AI, and growth.
          </p>
        </div>
        <Link
          to="/services"
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)]"
        >
          View all {SERVICES.length} services
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {SERVICE_PILLARS.map((pillar) => {
          const items = SERVICES.filter((s) => s.pillar === pillar.id);
          return (
            <div key={pillar.id}>
              <div className="mb-2 text-xs font-semibold text-[var(--accent)]">{pillar.id}</div>
              <ul className="space-y-1">
                {items.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      onClick={onClose}
                      className="flex items-start gap-2.5 rounded-xl p-2 transition-colors hover:bg-[var(--surface-subtle)]"
                    >
                      <AppIcon
                        name={service.icon}
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-secondary)]"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[var(--ink)]">
                          {service.shortTitle}
                        </span>
                        <span className="block truncate text-[11px] text-[var(--ink-muted)]">
                          {service.highlights.slice(0, 2).join(" · ")}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
