import { ArrowUpRight, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { ActionButton } from "@/components/ui/ActionButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQ_CATEGORIES, FAQS } from "@/data/faqs";
import { usePageMeta } from "@/hooks/usePageMeta";

export function FaqPage() {
  usePageMeta({
    title: "Frequently Asked Questions — CloudBoolean Technology",
    description:
      "Comprehensive answers on custom software pricing, timelines, NDA & IP ownership, cloud migrations, security, applied AI, digital marketing, and SLAs.",
  });

  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    if (initialQuery) setQuery(initialQuery);
  }, [initialQuery]);

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-10">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label={`${FAQS.length} Questions Across ${FAQ_CATEGORIES.length} Topics`} />
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                Frequently asked questions
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Answers on scoping, contracts, delivery, cloud security, AI privacy, SEO, and
                post-launch support.
              </p>
            </div>

            <div className="w-full lg:w-[420px] lg:shrink-0">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions (e.g., NDA, ERP, AWS, SEO)..."
                  aria-label="Search frequently asked questions"
                  className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-3 pl-11 pr-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper className="pt-8 sm:pt-10">
        <Container>
          <FaqExplorer
            items={FAQS}
            initialQuery={initialQuery}
            query={query}
            onQueryChange={setQuery}
            enableSearch={false}
            enableCategoryFilter
          />

          <div className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold text-[var(--ink)] sm:text-xl">
                Have a question not covered above?
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Send your technical or commercial question and we will reply within one business day.
              </p>
            </div>
            <ActionButton to="/contact" className="w-full shrink-0 sm:w-auto">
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
