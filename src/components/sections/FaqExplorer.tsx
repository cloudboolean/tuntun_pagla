import { ChevronsUpDown, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SlidingTabs, type TabOption } from "@/components/motion/SlidingTabs";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { FAQ_CATEGORIES, FAQS } from "@/data/faqs";
import type { FaqCategory, FaqItem } from "@/types";
import { rankMatchingFaqs } from "@/utils/faqSearch";

interface FaqExplorerProps {
  items?: FaqItem[];
  initialQuery?: string;
  query?: string;
  onQueryChange?: (q: string) => void;
  selectedFaqTrigger?: { id: string; nonce: number } | null;
  enableSearch?: boolean;
  enableCategoryFilter?: boolean;
  showCategoryLabel?: boolean;
}

export function FaqExplorer({
  items = FAQS,
  initialQuery = "",
  query: controlledQuery,
  onQueryChange,
  selectedFaqTrigger = null,
  enableSearch = true,
  enableCategoryFilter = true,
  showCategoryLabel = true,
}: FaqExplorerProps) {
  const [internalQuery, setInternalQuery] = useState(initialQuery);
  const query = controlledQuery ?? internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const [activeCategory, setActiveCategory] = useState<"All" | FaqCategory>("All");
  const [openIds, setOpenIds] = useState<string[]>(() => (items[0] ? [items[0].id] : []));
  const appliedInitialQueryRef = useRef("");

  useEffect(() => {
    if (!initialQuery || appliedInitialQueryRef.current === initialQuery) return;
    appliedInitialQueryRef.current = initialQuery;
    setActiveCategory("All");
    const firstMatch = rankMatchingFaqs(items, initialQuery)[0];
    if (firstMatch) {
      setOpenIds([firstMatch.id]);
    }
  }, [initialQuery, items]);

  useEffect(() => {
    if (!selectedFaqTrigger) return;
    setActiveCategory("All");
    setOpenIds((prev) =>
      prev.includes(selectedFaqTrigger.id) ? prev : [...prev, selectedFaqTrigger.id]
    );
  }, [selectedFaqTrigger]);

  const filtered = useMemo(() => {
    const inCategory =
      activeCategory === "All"
        ? items
        : items.filter((item) => item.category === activeCategory);
    return rankMatchingFaqs(inCategory, query);
  }, [items, query, activeCategory]);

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
    <div className="space-y-6">
      {(enableSearch || enableCategoryFilter) && (
        <div className="space-y-4">
          {enableSearch && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--quiet)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions (e.g., pricing, NDA, ERP, AWS, SEO, warranty)..."
                  aria-label="Search frequently asked questions"
                  className="w-full rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--ink)] placeholder:text-[var(--quiet)] focus:border-[var(--ink)] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={toggleExpandAll}
                className="aura-btn aura-btn-outline shrink-0 gap-2 px-4 py-2.5 text-xs"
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
                  className="aura-btn aura-btn-outline shrink-0 gap-2 px-4 py-2 text-xs"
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
        <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--ink)]">
            No matching questions found for "{query}".
          </p>
          <p className="mt-1 text-xs text-[var(--quiet)]">
            Try clearing your search or contact us directly with your question.
          </p>
        </div>
      ) : (
        <div className="border-t border-[var(--line)]">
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
