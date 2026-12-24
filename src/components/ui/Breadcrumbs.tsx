import { ChevronRight } from "lucide-react";
import { getRoute } from "@/seo/routes";
import { Link, useLocation } from "react-router-dom";

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const items = getRoute(pathname).breadcrumbs;
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-3.5 flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--quiet)]"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {item.to && !isLast ? (
              <Link to={item.to} className="transition-colors hover:text-[var(--ink)]">
                {item.label}
              </Link>
            ) : (
              <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-[var(--ink)]" : ""}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
