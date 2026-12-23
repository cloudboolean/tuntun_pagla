import { useState } from "react";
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
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Work" }]} />
          <div className="max-w-3xl">
            <Eyebrow label="Work & Case Studies" dot />
            <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[52px]">
              Client systems shipped into daily operation.
            </h1>
            <p className="mt-3 max-w-2xl text-[13px] leading-[1.85] text-[var(--quiet)] sm:text-sm">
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

      <SectionWrapper className="pt-8 sm:pt-12">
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
      <TechSpecsSection />
      <CtaBanner />
    </>
  );
}
