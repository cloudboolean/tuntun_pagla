import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export interface BreadcrumbSegment {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbSegment[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-3.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--quiet)]"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />}
            {item.to && !isLast ? (
              <Link to={item.to} className="transition-colors hover:text-[var(--ink)]">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-[var(--ink)]" : ""}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
