import { ChevronsUpDown, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
  activeCategory?: "All" | FaqCategory;
  onCategoryChange?: (category: "All" | FaqCategory) => void;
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
  activeCategory: controlledCategory,
  onCategoryChange,
  selectedFaqTrigger = null,
  enableSearch = true,
  enableCategoryFilter = true,
  showCategoryLabel = true,
}: FaqExplorerProps) {
  const [internalQuery, setInternalQuery] = useState(initialQuery);
  const query = controlledQuery ?? internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const [internalCategory, setInternalCategory] = useState<"All" | FaqCategory>("All");
  const activeCategory = controlledCategory ?? internalCategory;
  const setActiveCategory = onCategoryChange ?? setInternalCategory;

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
  }, [initialQuery, items, setActiveCategory]);

  useEffect(() => {
    if (!selectedFaqTrigger) return;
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

  const crossCategoryMatches = useMemo(() => {
    if (activeCategory === "All" || !query.trim()) return [];
    return rankMatchingFaqs(items, query);
  }, [items, query, activeCategory]);

  const crossMatchCategories = useMemo(
    () => Array.from(new Set(crossCategoryMatches.map((m) => m.category))),
    [crossCategoryMatches]
  );

  const categoryOptions = useMemo<TabOption<"All" | FaqCategory>[]>(() => {
    const base: TabOption<"All" | FaqCategory>[] = [
      { value: "All", label: "All topics", count: items.length },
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
                  placeholder="Search FAQs"
                  aria-label="Search frequently asked questions"
                  className="min-h-[46px] w-full rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] py-2.5 pl-10 pr-4 text-base text-[var(--ink)] placeholder:text-[var(--quiet)] focus:border-[var(--ink)] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={toggleExpandAll}
                disabled={filtered.length === 0}
                className="aura-btn aura-btn-outline shrink-0 gap-2 px-4 py-2.5 text-xs disabled:opacity-50"
              >
                <ChevronsUpDown className="h-3.5 w-3.5" />
                {allExpanded
                  ? `Collapse all (${filtered.length})`
                  : `Expand all (${filtered.length})`}
              </button>
            </div>
          )}

          {enableCategoryFilter && (
            <div className="space-y-3">
              {/* Mobile compact topic selector */}
              <div className="flex items-center gap-2 sm:hidden">
                <label htmlFor="faq-topic-select" className="sr-only">
                  Filter FAQs by topic
                </label>
                <select
                  id="faq-topic-select"
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value as "All" | FaqCategory)}
                  className="min-h-[46px] flex-1 rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label} ({opt.count})
                    </option>
                  ))}
                </select>
                {!enableSearch && (
                  <button
                    type="button"
                    onClick={toggleExpandAll}
                    disabled={filtered.length === 0}
                    className="aura-btn aura-btn-outline min-h-[46px] shrink-0 gap-1.5 px-3.5 py-2 text-xs disabled:opacity-50"
                  >
                    <ChevronsUpDown className="h-3.5 w-3.5" />
                    <span>{allExpanded ? "Collapse" : "Expand"}</span>
                  </button>
                )}
              </div>

              {/* Tablet / Desktop category tabs */}
              <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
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
                    disabled={filtered.length === 0}
                    className="aura-btn aura-btn-outline shrink-0 gap-2 px-4 py-2 text-xs disabled:opacity-50"
                  >
                    <ChevronsUpDown className="h-3.5 w-3.5" />
                    {allExpanded
                      ? `Collapse all (${filtered.length})`
                      : `Expand all (${filtered.length})`}
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--quiet)]">
            <span>
              Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of{" "}
              {items.length} questions
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
            </span>
            {(activeCategory !== "All" || query.trim().length > 0) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setQuery("");
                }}
                className="cursor-pointer font-semibold text-[var(--ink)] underline underline-offset-4"
              >
                Show all topics
              </button>
            )}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-8 text-center sm:p-10">
          {activeCategory !== "All" && crossCategoryMatches.length > 0 ? (
            <>
              <p className="text-sm font-medium text-[var(--ink)]">
                No matches in {activeCategory} for “{query.trim()}”.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (crossMatchCategories.length === 1) {
                      setActiveCategory(crossMatchCategories[0]);
                    } else {
                      setActiveCategory("All");
                    }
                  }}
                  className="aura-btn aura-btn-dark px-4 py-2.5 text-xs"
                >
                  {crossMatchCategories.length === 1
                    ? `Show ${crossCategoryMatches.length} result${
                        crossCategoryMatches.length === 1 ? "" : "s"
                      } in ${crossMatchCategories[0]}`
                    : `Show ${crossCategoryMatches.length} results across all topics`}
                </button>
                <Link to="/contact#inquiry-form" className="aura-btn aura-btn-outline px-4 py-2.5 text-xs">
                  Ask our team
                </Link>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-[var(--ink)]">
                No matching questions found for “{query.trim()}”.
              </p>
              <p className="mt-1 text-xs text-[var(--quiet)]">
                Try clearing your search or send your question directly to our team.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                {query.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="aura-btn aura-btn-outline px-4 py-2.5 text-xs"
                  >
                    Clear search
                  </button>
                )}
                <Link to="/contact#inquiry-form" className="aura-btn aura-btn-dark px-4 py-2.5 text-xs">
                  Ask our team
                </Link>
              </div>
            </>
          )}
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
