import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useHydratedSearchParams } from "@/hooks/useHydratedSearchParams";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { ActionButton } from "@/components/ui/ActionButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQ_CATEGORIES, FAQS } from "@/data/faqs";
import type { FaqCategory, FaqItem } from "@/types";
import { rankMatchingFaqs } from "@/utils/faqSearch";

function highlightQuestionMatch(text: string, rawQuery: string): ReactNode {
  const trimmed = rawQuery.trim();
  if (!trimmed) return text;

  const words = trimmed.split(/\s+/).filter(Boolean);
  const tokens = Array.from(new Set([trimmed, ...words])).sort((a, b) => b.length - a.length);

  const escaped = tokens.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    tokens.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
      <mark
        key={`${part}-${idx}`}
        className="rounded-[2px] bg-[var(--signal-mark)] px-0.5 font-semibold text-[var(--ink)]"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function FaqPage() {
  const [searchParams] = useHydratedSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<"All" | FaqCategory>("All");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [selectedTrigger, setSelectedTrigger] = useState<{ id: string; nonce: number } | null>(null);

  const searchWrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setSuggestionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const scopedPool = useMemo(
    () => (activeCategory === "All" ? FAQS : FAQS.filter((f) => f.category === activeCategory)),
    [activeCategory]
  );

  const suggestions = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return scopedPool.slice(0, 5);
    return rankMatchingFaqs(scopedPool, trimmed).slice(0, 6);
  }, [query, scopedPool]);

  const allCategoryMatches = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed || activeCategory === "All") return [];
    return rankMatchingFaqs(FAQS, trimmed);
  }, [query, activeCategory]);

  const allMatchCategories = useMemo(
    () => Array.from(new Set(allCategoryMatches.map((m) => m.category))),
    [allCategoryMatches]
  );

  const handleSelectSuggestion = (faq: FaqItem) => {
    setQuery(faq.question);
    setSuggestionsOpen(false);
    setActiveIndex(-1);
    setSelectedTrigger((prev) => ({ id: faq.id, nonce: (prev?.nonce ?? 0) + 1 }));
  };

  const handleClearSearch = () => {
    setQuery("");
    setActiveIndex(-1);
    setSelectedTrigger(null);
    inputRef.current?.focus();
    setSuggestionsOpen(true);
  };

  const trimmedQuery = query.trim();

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label={`${FAQS.length} Questions Across ${FAQ_CATEGORIES.length} Topics`} dot />
              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                <span className="block">Good questions.</span>{" "}
                <span className="block">Clear answers.</span>
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
                Answers on scoping, contracts, delivery, cloud security, AI privacy, SEO, and
                post-launch support.
              </p>
            </div>

            <div
              ref={searchWrapperRef}
              className="relative w-full lg:w-[440px] lg:shrink-0"
              onBlur={(event) => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                  setSuggestionsOpen(false);
                  setActiveIndex(-1);
                }
              }}
            >
              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    inputRef.current?.focus();
                    setSuggestionsOpen(true);
                  }}
                  aria-label="Focus FAQ search suggestions"
                  className="absolute left-3 inline-flex h-6 w-6 cursor-pointer items-center justify-center text-[var(--quiet)] transition-colors hover:text-[var(--ink)]"
                >
                  <Search className="h-4 w-4" />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded={suggestionsOpen}
                  aria-autocomplete="list"
                  aria-controls={suggestionsOpen ? "faq-search-suggestions" : undefined}
                  aria-activedescendant={
                    suggestionsOpen && suggestions[activeIndex] ? `faq-option-${activeIndex}` : undefined
                  }
                  value={query}
                  onFocus={() => setSuggestionsOpen(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSuggestionsOpen(true);
                    setActiveIndex(-1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSuggestionsOpen(false);
                      setActiveIndex(-1);
                    } else if (e.key === "ArrowDown" && suggestions.length > 0) {
                      e.preventDefault();
                      setSuggestionsOpen(true);
                      setActiveIndex((prev) => (prev + 1) % suggestions.length);
                    } else if (e.key === "ArrowUp" && suggestions.length > 0) {
                      e.preventDefault();
                      setSuggestionsOpen(true);
                      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
                    } else if (e.key === "Enter" && suggestionsOpen && activeIndex >= 0 && suggestions[activeIndex]) {
                      e.preventDefault();
                      handleSelectSuggestion(suggestions[activeIndex]);
                    }
                  }}
                  placeholder="Search FAQs"
                  aria-label="Search frequently asked questions"
                  className="min-h-[46px] w-full rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] py-2.5 pl-10 pr-10 text-base text-[var(--ink)] placeholder:text-[var(--quiet)] focus:border-[var(--ink)] focus:outline-none"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Clear FAQ search"
                    className="absolute right-2.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] text-[var(--quiet)] transition-colors hover:text-[var(--ink)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {suggestionsOpen && (
                <div
                  id="faq-search-suggestions"
                  role="listbox"
                  aria-label="Suggested FAQ questions"
                  className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] shadow-[6px_6px_0_var(--phone-shadow)]"
                >
                  {suggestions.length === 0 ? (
                    <div className="space-y-2.5 px-4 py-3.5 text-xs text-[var(--quiet)]">
                      {activeCategory !== "All" && allCategoryMatches.length > 0 ? (
                        <>
                          <div>
                            No matches in <strong className="text-[var(--ink)]">{activeCategory}</strong>.
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const targetCat =
                                allMatchCategories.length === 1 ? allMatchCategories[0] : "All";
                              setActiveCategory(targetCat);
                              setSuggestionsOpen(false);
                              if (allCategoryMatches[0]) {
                                setSelectedTrigger((prev) => ({
                                  id: allCategoryMatches[0].id,
                                  nonce: (prev?.nonce ?? 0) + 1,
                                }));
                              }
                            }}
                            className="cursor-pointer font-semibold text-[var(--signal-text)] underline underline-offset-4"
                          >
                            {allMatchCategories.length === 1
                              ? `Show ${allCategoryMatches.length} result${
                                  allCategoryMatches.length === 1 ? "" : "s"
                                } in ${allMatchCategories[0]}`
                              : `Show ${allCategoryMatches.length} results across all topics`}
                          </button>
                        </>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>No matching questions for “{trimmedQuery}”.</span>
                          <button
                            type="button"
                            onClick={handleClearSearch}
                            className="cursor-pointer font-semibold text-[var(--ink)] underline underline-offset-4"
                          >
                            Clear search
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <ul role="presentation" className="max-h-[320px] divide-y divide-[var(--line)] overflow-y-auto">
                      {suggestions.map((faq, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <li key={faq.id} role="presentation">
                            <button
                              type="button"
                              id={`faq-option-${idx}`}
                              role="option"
                              aria-selected={isActive}
                              tabIndex={-1}
                              onMouseDown={(event) => event.preventDefault()}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => handleSelectSuggestion(faq)}
                              className={`flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                                isActive ? "bg-[var(--paper-card)]" : "hover:bg-[var(--paper-card)]"
                              }`}
                            >
                              <span className="min-w-0">
                                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--signal-text)]">
                                  {faq.category}
                                </span>
                                <span className="mt-0.5 block text-xs font-medium leading-snug text-[var(--ink)]">
                                  {highlightQuestionMatch(faq.question, trimmedQuery)}
                                </span>
                              </span>
                              <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--quiet)]" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper bordered={false} className="pt-8 sm:pt-12">
        <Container>
          <FaqExplorer
            items={FAQS}
            initialQuery={initialQuery}
            query={query}
            onQueryChange={setQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedFaqTrigger={selectedTrigger}
            enableSearch={false}
            enableCategoryFilter
          />

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
                Have a question not covered above?
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--quiet)]">
                Send your technical or commercial question and we will reply within one business day.
              </p>
            </div>
            <ActionButton to="/contact/" className="w-full shrink-0 sm:w-auto">
              Ask our team
              <ArrowUpRight className="h-4 w-4" />
            </ActionButton>
          </div>
        </Container>
      </SectionWrapper>

      <CtaBanner />
    </>
  );
}
