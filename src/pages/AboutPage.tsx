import { Check, ShieldCheck } from "lucide-react";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { ValueCard } from "@/components/cards/ValueCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementSection } from "@/components/sections/EngagementSection";
import { ProcessGrid } from "@/components/sections/ProcessGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { COMPANY_VALUES, TRUST_GUARANTEES, WHY_PILLARS } from "@/data/company";
import { SITE_CONFIG } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { assetUrl } from "@/utils/assetUrl";

export function AboutPage() {
  usePageMeta({
    title: "About & Process — CloudBoolean Technology",
    description:
      "Learn about CloudBoolean Technology, our engineering team since 2021, mission, delivery process, and IP ownership commitments.",
  });

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-14">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow label={`About CloudBoolean · ${SITE_CONFIG.motto}`} dot />
              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                A technology partner that thinks like a co-founder.
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
                Founded in {SITE_CONFIG.foundedYear}, CloudBoolean Technology is a software
                engineering, cloud consulting, and digital growth firm helping startups, SMEs, and
                multi-branch companies ship software that stays maintainable long after launch.
              </p>

              <div className="mt-8 space-y-3">
                {COMPANY_VALUES.map((val) => (
                  <ValueCard
                    key={val.code}
                    icon={val.icon}
                    title={val.title}
                    description={val.description}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)]">
                <img
                  src={assetUrl("assets/images/aura-studio.jpg")}
                  alt="CloudBoolean Technology architectural workspace"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-5 py-3.5 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[var(--ink)]">
                    <ShieldCheck className="h-4 w-4 text-[var(--signal-text)]" />
                    <span>ISO-aligned engineering &amp; security practices</span>
                  </div>
                  <span className="text-[var(--quiet)]">Paschim Medinipur, India</span>
                </div>
              </div>

              <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6">
                <h2 className="font-display text-xl font-normal text-[var(--ink)]">
                  Client guarantees built into every contract
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {TRUST_GUARANTEES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-[var(--ink)]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <StatsBand />

      <SectionWrapper>
        <Container>
          <SectionHeader eyebrow="Principles" title="How we build and communicate." />
          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PILLARS.map((item) => (
              <FeatureCard key={item.code} item={item} />
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <ProcessGrid />
      <EngagementSection />
      <CtaBanner />
    </>
  );
}
