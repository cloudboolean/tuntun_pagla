import { useEffect, useMemo } from "react";
import { useNavigationType, useSearchParams } from "react-router-dom";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SlidingTabs, type TabOption } from "@/components/motion/SlidingTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { TechSpecsSection } from "@/components/sections/TechSpecsSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CASE_CATEGORIES, CASE_STUDIES } from "@/data/portfolio";
import { usePageMeta } from "@/hooks/usePageMeta";

type CaseCategory = (typeof CASE_CATEGORIES)[number];
const LAST_CASE_FOCUS_KEY = "cb_last_work_slug";

export function WorkPage() {
  usePageMeta({
    title: "Case Studies & Work — CloudBoolean Technology",
    description:
      "Selected production outcomes across Retail ERP, Healthcare Systems, School ERP, Sales CRM, D2C E-Commerce, and B2B Digital Marketing.",
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const navigationType = useNavigationType();
  const rawCategory = searchParams.get("category") ?? "All";
  const category: CaseCategory = (CASE_CATEGORIES as readonly string[]).includes(rawCategory)
    ? (rawCategory as CaseCategory)
    : "All";

  const handleCategoryChange = (next: CaseCategory) => {
    setSearchParams(
      (prev) => {
        const updated = new URLSearchParams(prev);
        if (next === "All") updated.delete("category");
        else updated.set("category", next);
        return updated;
      },
      { replace: true }
    );
  };

  useEffect(() => {
    if (navigationType !== "POP") return;
    try {
      const slug = sessionStorage.getItem(LAST_CASE_FOCUS_KEY);
      if (!slug) return;
      sessionStorage.removeItem(LAST_CASE_FOCUS_KEY);
      window.requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>(`[data-case-slug="${slug}"] a`);
        el?.focus({ preventScroll: true });
      });
    } catch {
      // Ignore storage errors
    }
  }, [navigationType]);

  const tabs: TabOption<CaseCategory>[] = useMemo(
    () =>
      CASE_CATEGORIES.map((cat) => ({
        value: cat,
        label: cat,
        count:
          cat === "All"
            ? CASE_STUDIES.length
            : CASE_STUDIES.filter((c) => c.category === cat).length,
      })),
    []
  );

  const visibleStudies =
    category === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === category);

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Work" }]} />
          <div className="max-w-3xl">
            <Eyebrow label="Work & Case Studies" dot />
            <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[52px]">
              Client systems shipped into daily operation.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
              Open any engagement for a full breakdown of challenge, architecture, deliverables, and
              measured outcomes.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <SlidingTabs
              options={tabs}
              value={category}
              onChange={handleCategoryChange}
              layoutId="work-category-tabs"
              ariaLabel="Filter case studies by category"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--quiet)]">
              <span>
                Showing <strong className="text-[var(--ink)]">{visibleStudies.length}</strong> of{" "}
                {CASE_STUDIES.length} case studies
                {category !== "All" ? ` in ${category}` : ""}
              </span>
              {category !== "All" && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  className="cursor-pointer font-semibold text-[var(--ink)] underline underline-offset-4"
                >
                  Show all case studies
                </button>
              )}
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper className="pt-8 sm:pt-12">
        <Container>
          <RevealGroup immediate key={category} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleStudies.map((study) => (
              <RevealItem key={study.slug}>
                <div
                  data-case-slug={study.slug}
                  className="h-full"
                  onClick={() => {
                    try {
                      sessionStorage.setItem(LAST_CASE_FOCUS_KEY, study.slug);
                    } catch {
                      // Ignore storage errors
                    }
                  }}
                >
                  <CaseStudyCard study={study} />
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </SectionWrapper>

      <IndustriesSection />
      <TechSpecsSection />
      <CtaBanner />
    </>
  );
}
