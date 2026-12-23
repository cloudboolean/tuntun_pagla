import { useState } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SlidingTabs, type TabOption } from "@/components/motion/SlidingTabs";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";
import type { ServicePillar } from "@/types";

export type ServicePillarFilter = "All" | ServicePillar;

export const SERVICE_FILTER_TABS: TabOption<ServicePillarFilter>[] = [
  { value: "All", label: "All Services", count: SERVICES.length },
  ...SERVICE_PILLARS.map((p) => ({
    value: p.id,
    label: p.id,
    count: SERVICES.filter((s) => s.pillar === p.id).length,
  })),
];

interface ServicesExplorerProps {
  selectedPillar?: ServicePillarFilter;
  onSelectPillar?: (pillar: ServicePillarFilter) => void;
  showFilterBar?: boolean;
}

export function ServicesExplorer({
  selectedPillar: controlledPillar,
  onSelectPillar,
  showFilterBar = true,
}: ServicesExplorerProps) {
  const [internalPillar, setInternalPillar] = useState<ServicePillarFilter>("All");
  const selectedPillar = controlledPillar ?? internalPillar;
  const setSelectedPillar = onSelectPillar ?? setInternalPillar;

  const filteredPillars =
    selectedPillar === "All"
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((p) => p.id === selectedPillar);

  return (
    <div className="space-y-12">
      {showFilterBar && (
        <div className="border-b border-[var(--line)] pb-5">
          <SlidingTabs
            options={SERVICE_FILTER_TABS}
            value={selectedPillar}
            onChange={setSelectedPillar}
            layoutId="services-pillar-tabs"
            ariaLabel="Filter services by discipline"
          />
        </div>
      )}

      <div className="space-y-14">
        {filteredPillars.map((pillar) => {
          const pillarServices = SERVICES.filter((s) => s.pillar === pillar.id);
          return (
            <div key={pillar.id}>
              <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--signal-text)]">
                    {pillar.id}
                  </span>
                  <h2 className="font-display mt-1.5 text-2xl font-normal tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                    {pillar.title}
                  </h2>
                </div>
                <p className="max-w-md text-xs leading-relaxed text-[var(--quiet)]">
                  {pillar.description}
                </p>
              </div>

              <RevealGroup
                immediate
                key={`${pillar.id}-${selectedPillar}`}
                className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
              >
                {pillarServices.map((service) => (
                  <RevealItem key={service.slug}>
                    <ServiceCard service={service} />
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          );
        })}
      </div>
    </div>
  );
}
