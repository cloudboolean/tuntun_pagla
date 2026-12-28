import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ActionButton } from "@/components/ui/ActionButton";
import { SERVICES } from "@/data/services";
import { PRIMARY_NAV_LINKS } from "@/data/site";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          key="mobile-drawer"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-h-[calc(100svh-92px)] overflow-y-auto overscroll-contain rounded-b-2xl border-t border-[var(--line)] bg-white/96 backdrop-blur-xl will-change-transform min-[1160px]:hidden"
        >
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
                          className={`h-4 w-4 transition-transform duration-200 ${servicesExpanded ? "rotate-180" : ""}`}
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
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
