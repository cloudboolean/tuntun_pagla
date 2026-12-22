import { ChevronsUpDown, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SlidingTabs, type TabOption } from "@/components/motion/SlidingTabs";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { FAQ_CATEGORIES, FAQS } from "@/data/faqs";
import type { FaqCategory, FaqItem } from "@/types";

interface FaqExplorerProps {
  items?: FaqItem[];
  initialQuery?: string;
  query?: string;
  onQueryChange?: (q: string) => void;
  enableSearch?: boolean;
  enableCategoryFilter?: boolean;
  showCategoryLabel?: boolean;
}

export function FaqExplorer({
  items = FAQS,
  initialQuery = "",
  query: controlledQuery,
  onQueryChange,
  enableSearch = true,
  enableCategoryFilter = true,
  showCategoryLabel = true,
}: FaqExplorerProps) {
  const [internalQuery, setInternalQuery] = useState(initialQuery);
  const query = controlledQuery ?? internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const [activeCategory, setActiveCategory] = useState<"All" | FaqCategory>("All");
  const [openIds, setOpenIds] = useState<string[]>(() => (items[0] ? [items[0].id] : []));

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      setActiveCategory("All");
    }
  }, [initialQuery]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = activeCategory === "All" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, query, activeCategory]);

  useEffect(() => {
    if (initialQuery && filtered.length > 0) {
      setOpenIds([filtered[0].id]);
    }
  }, [initialQuery, filtered]);

  const categoryOptions = useMemo<TabOption<"All" | FaqCategory>[]>(() => {
    const base: TabOption<"All" | FaqCategory>[] = [
      { value: "All", label: "All", count: items.length },
    ];
    for (const category of FAQ_CATEGORIES) {
      const count = items.filter((item) => item.category === category).length;
      if (count > 0) {
        base.push({ value: category, label: category, count });
      }
    }
    return base;
  }, [items]);

  const allExpanded = filtered.length > 0 && filtered.every((item) => openIds.includes(item.id));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleExpandAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filtered.map((item) => item.id));
    }
  };

  return (
    <div className="space-y-5">
      {(enableSearch || enableCategoryFilter) && (
        <div className="space-y-4">
          {enableSearch && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions (e.g., pricing, NDA, ERP, AWS, SEO, warranty)..."
                  aria-label="Search frequently asked questions"
                  className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-3 pl-11 pr-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={toggleExpandAll}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <ChevronsUpDown className="h-3.5 w-3.5" />
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>
          )}

          {enableCategoryFilter && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SlidingTabs
                options={categoryOptions}
                value={activeCategory}
                onChange={setActiveCategory}
                layoutId="faq-category-tabs"
                ariaLabel="Filter FAQs by category"
              />
              {!enableSearch && (
                <button
                  type="button"
                  onClick={toggleExpandAll}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
                >
                  <ChevronsUpDown className="h-3.5 w-3.5" />
                  {allExpanded ? "Collapse all" : "Expand all"}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--ink)]">
            No matching questions found for "{query}".
          </p>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Try clearing your search or contact us directly with your question.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {filtered.map((item) => (
            <AccordionItem
              key={item.id}
              category={showCategoryLabel ? item.category : undefined}
              question={item.question}
              answer={item.answer}
              isOpen={openIds.includes(item.id)}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
