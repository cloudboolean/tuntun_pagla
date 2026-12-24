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
      className="w-[780px] max-w-[92vw] rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] p-6 shadow-[8px_8px_0_var(--dropdown-shadow)]"
      role="region"
      aria-label="Services directory"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--quiet)]">
            Service Directory
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink)]">
            Eight dedicated practices across software, cloud, AI, and growth.
          </p>
        </div>
        <Link
          to="/services/"
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
        >
          All {SERVICES.length} services
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {SERVICE_PILLARS.map((pillar) => {
          const items = SERVICES.filter((s) => s.pillar === pillar.id);
          return (
            <div key={pillar.id}>
              <div className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                {pillar.id}
              </div>
              <ul className="space-y-1">
                {items.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}/`}
                      onClick={onClose}
                      className="flex items-start gap-2.5 rounded-[3px] border border-transparent p-2 transition-colors hover:border-[var(--line)] hover:bg-[var(--paper-card)]"
                    >
                      <AppIcon
                        name={service.icon}
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[var(--ink)]">
                          {service.shortTitle}
                        </span>
                        <span className="mt-0.5 block line-clamp-2 text-[11px] leading-snug text-[var(--quiet)]">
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
