import { useSearchParams } from "react-router-dom";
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
import { SERVICES } from "@/data/services";
import { usePageMeta } from "@/hooks/usePageMeta";

const VALID_PILLARS: ServicePillarFilter[] = [
  "All",
  "Engineering",
  "Cloud & AI",
  "Design & Growth",
];

export function ServicesPage() {
  usePageMeta({
    title: "Services — CloudBoolean Technology",
    description:
      "Explore CloudBoolean Technology services across custom software, SaaS, web development, mobile apps, Azure/AWS DevOps, AI automation, UI/UX design, and digital marketing.",
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const rawPillar = searchParams.get("pillar") ?? "All";
  const selectedPillar: ServicePillarFilter = VALID_PILLARS.includes(
    rawPillar as ServicePillarFilter
  )
    ? (rawPillar as ServicePillarFilter)
    : "All";

  const handleSelectPillar = (next: ServicePillarFilter) => {
    setSearchParams(
      (prev) => {
        const updated = new URLSearchParams(prev);
        if (next === "All") updated.delete("pillar");
        else updated.set("pillar", next);
        return updated;
      },
      { replace: true }
    );
  };

  const visibleCount =
    selectedPillar === "All"
      ? SERVICES.length
      : SERVICES.filter((s) => s.pillar === selectedPillar).length;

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
            <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
              Browse our software, cloud, AI, and digital growth practices below to open any full
              specification, workflow, and deliverables list.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <SlidingTabs
              options={SERVICE_FILTER_TABS}
              value={selectedPillar}
              onChange={handleSelectPillar}
              layoutId="services-page-tabs"
              ariaLabel="Filter services by discipline"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--quiet)]">
              <span>
                Showing <strong className="text-[var(--ink)]">{visibleCount}</strong> of{" "}
                {SERVICES.length} services
                {selectedPillar !== "All" ? ` in ${selectedPillar}` : ""}
              </span>
              {selectedPillar !== "All" && (
                <button
                  type="button"
                  onClick={() => handleSelectPillar("All")}
                  className="cursor-pointer font-semibold text-[var(--ink)] underline underline-offset-4"
                >
                  Show all services
                </button>
              )}
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper className="pt-8 sm:pt-12">
        <Container>
          <ServicesExplorer
            selectedPillar={selectedPillar}
            onSelectPillar={handleSelectPillar}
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
