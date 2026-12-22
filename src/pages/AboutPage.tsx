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
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow label={`About CloudBoolean · Since ${SITE_CONFIG.foundedYear}`} />
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                A technology partner that works like your internal team
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                CloudBoolean Technology is a software engineering, cloud consulting, and digital
                growth firm helping startups, SMEs, and multi-branch companies ship software that
                stays maintainable long after launch.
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
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={assetUrl("assets/images/about-team.jpg")}
                  alt="CloudBoolean engineering team collaborating around system analytics"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>ISO-aligned engineering &amp; security practices</span>
                  </div>
                  <span className="text-xs text-[var(--ink-muted)]">
                    Paschim Medinipur, India
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-lg font-semibold text-[var(--ink)]">
                  Client guarantees built into every contract
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {TRUST_GUARANTEES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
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
          <SectionHeader
            eyebrow="Principles"
            title="How we build and communicate"
          />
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
