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
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services" }]} />
          <div className="max-w-3xl">
            <Eyebrow label="Services" dot />
            <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[52px]">
              Eight focused practices. Built for scale.
            </h1>
            <p className="mt-3 max-w-2xl text-[13px] leading-[1.85] text-[var(--quiet)] sm:text-sm">
              Browse our software, cloud, AI, and digital growth practices below to open any full
              specification, workflow, and deliverables list.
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

      <SectionWrapper className="pt-8 sm:pt-12">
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
