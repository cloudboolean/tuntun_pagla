import { useState } from "react";
import { SlidingTabs } from "@/components/motion/SlidingTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementSection } from "@/components/sections/EngagementSection";
import { ProcessGrid } from "@/components/sections/ProcessGrid";
import {
  SERVICE_FILTER_TABS,
  ServicesExplorer,
  type ServicePillarFilter,
} from "@/components/sections/ServicesExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { usePageMeta } from "@/hooks/usePageMeta";

export function ServicesPage() {
  usePageMeta({
    title: "Services — CloudBoolean Technology",
    description:
      "Explore CloudBoolean Technology services across custom software, SaaS, web development, mobile apps, Azure/AWS DevOps, AI automation, UI/UX design, and digital marketing.",
  });

  const [selectedPillar, setSelectedPillar] = useState<ServicePillarFilter>("All");

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-10">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services" }]} />
          <div className="max-w-3xl">
            <Eyebrow label="Services" />
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
              Software engineering, cloud infrastructure &amp; digital growth
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Browse our eight dedicated service practices to review deliverables, timelines, and
              technical stacks.
            </p>
          </div>

          <div className="mt-6">
            <SlidingTabs
              options={SERVICE_FILTER_TABS}
              value={selectedPillar}
              onChange={setSelectedPillar}
              layoutId="services-page-tabs"
              ariaLabel="Filter services by discipline"
            />
          </div>
        </Container>
      </section>

      <SectionWrapper className="pt-8 sm:pt-10">
        <Container>
          <ServicesExplorer
            selectedPillar={selectedPillar}
            onSelectPillar={setSelectedPillar}
            showFilterBar={false}
          />
        </Container>
      </SectionWrapper>

      <ProcessGrid />
      <EngagementSection />
      <CtaBanner />
    </>
  );
}
