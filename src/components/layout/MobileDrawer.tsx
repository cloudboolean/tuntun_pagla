import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { PRIMARY_NAV_LINKS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { ActionButton } from "@/components/ui/ActionButton";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  if (!open) return null;

  return (
    <nav aria-label="Mobile navigation" className="border-t border-[var(--line)] bg-[var(--paper-card)] min-[1160px]:hidden">
      <div className="mx-auto max-w-[1340px] space-y-1 px-4 py-4 sm:px-9">
        {PRIMARY_NAV_LINKS.map((item) => {
          if (item.to === "/services/") {
            return (
              <div key={item.to} className="border-b border-[var(--line)] pb-1">
                <div className="flex items-center justify-between gap-2">
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block flex-1 py-2.5 text-sm font-medium ${
                        isActive ? "text-[var(--ink)]" : "text-[var(--quiet)]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => setServicesExpanded((v) => !v)}
                    aria-expanded={servicesExpanded}
                    aria-label="Toggle service pages"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)]"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${servicesExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
                {servicesExpanded && (
                  <div className="mb-2 ml-3 grid gap-1 border-l border-[var(--line-strong)] pl-3">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${srv.slug}/`}
                        onClick={onClose}
                        className="py-1.5 text-xs text-[var(--quiet)] hover:text-[var(--ink)]"
                      >
                        {srv.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `block border-b border-[var(--line)] py-2.5 text-sm font-medium ${
                  isActive ? "text-[var(--ink)]" : "text-[var(--quiet)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          );
        })}

        <div className="pt-4">
          <ActionButton to="/contact/" onClick={onClose} className="w-full">
            Start a Project
          </ActionButton>
        </div>
      </div>
    </nav>
  );
}
