import { studioPhoto } from "@/utils/responsiveImages";
import { Check, ShieldCheck } from "lucide-react";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { ValueCard } from "@/components/cards/ValueCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementSection } from "@/components/sections/EngagementSection";
import { ProcessGrid } from "@/components/sections/ProcessGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { COMPANY_VALUES, TRUST_GUARANTEES, WHY_PILLARS } from "@/data/company";
import { SITE_CONFIG } from "@/data/site";
import { assetUrl } from "@/utils/assetUrl";

export function AboutPage() {
  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-14">
        <Container>
          <Breadcrumbs />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow label={`About CloudBoolean`} dot />
              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                Senior engineers, direct communication, full ownership.
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
                Founded in {SITE_CONFIG.foundedYear}, CloudBoolean Technology builds custom
                software, cloud infrastructure, and search/acquisition funnels for startups, SMEs,
                and multi-branch businesses.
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
                  srcSet={studioPhoto("aura-studio")}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  width={1152}
                  height={864}
                  fetchPriority="high"
                  alt="CloudBoolean Technology architectural workspace"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-5 py-3.5 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[var(--ink)]">
                    <ShieldCheck className="h-4 w-4 text-[var(--signal-text)]" />
                    <span>OWASP security standards &amp; mutual NDAs</span>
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
