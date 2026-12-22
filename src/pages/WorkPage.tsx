import { useState } from "react";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SlidingTabs, type TabOption } from "@/components/motion/SlidingTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CASE_CATEGORIES, CASE_STUDIES } from "@/data/portfolio";
import { usePageMeta } from "@/hooks/usePageMeta";

type CaseCategory = (typeof CASE_CATEGORIES)[number];

export function WorkPage() {
  usePageMeta({
    title: "Case Studies & Work — CloudBoolean Technology",
    description:
      "Selected production outcomes across Retail ERP, Healthcare Systems, School ERP, Sales CRM, D2C E-Commerce, and B2B Digital Marketing.",
  });

  const [category, setCategory] = useState<CaseCategory>("All");

  const tabs: TabOption<CaseCategory>[] = CASE_CATEGORIES.map((cat) => ({
    value: cat,
    label: cat,
    count:
      cat === "All"
        ? CASE_STUDIES.length
        : CASE_STUDIES.filter((c) => c.category === cat).length,
  }));

  const visibleStudies =
    category === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === category);

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-10">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Work" }]} />
          <div className="max-w-3xl">
            <Eyebrow label="Work & Case Studies" />
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
              Client systems shipped into daily operation
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Open any engagement for a full breakdown of challenge, architecture, deliverables, and
              measured outcomes.
            </p>
          </div>

          <div className="mt-6">
            <SlidingTabs
              options={tabs}
              value={category}
              onChange={setCategory}
              layoutId="work-category-tabs"
              ariaLabel="Filter case studies by category"
            />
          </div>
        </Container>
      </section>

      <SectionWrapper className="pt-8 sm:pt-10">
        <Container>
          <RevealGroup immediate key={category} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleStudies.map((study) => (
              <RevealItem key={study.slug}>
                <CaseStudyCard study={study} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </SectionWrapper>

      <IndustriesSection />
      <TechStackSection />
      <CtaBanner />
    </>
  );
}
