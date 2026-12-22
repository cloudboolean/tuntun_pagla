import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ClientWordmarkStrip } from "@/components/sections/ClientWordmarkStrip";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EngagementSection } from "@/components/sections/EngagementSection";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { HeroSection } from "@/components/sections/HeroSection";
import { InteractiveServicesShowcase } from "@/components/sections/InteractiveServicesShowcase";
import { StatsBand } from "@/components/sections/StatsBand";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { WHY_PILLARS } from "@/data/company";
import { FAQS } from "@/data/faqs";
import { CASE_STUDIES } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { usePageMeta } from "@/hooks/usePageMeta";

export function HomePage() {
  usePageMeta({
    title: "CloudBoolean Technology — Custom Software, Cloud & Digital Solutions",
    description:
      "CloudBoolean Technology builds custom ERP/CRM software, SaaS platforms, cloud DevOps infrastructure, AI automation, and measurable digital growth systems.",
  });

  const featuredCases = CASE_STUDIES.slice(0, 3);
  const previewFaqs = FAQS.slice(0, 6);

  return (
    <>
      <HeroSection />
      <StatsBand />

      {/* Why CloudBoolean */}
      <SectionWrapper id="why">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <Eyebrow label="Why CloudBoolean" />
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                Built by senior engineers who ship to production
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                We keep projects direct and accountable — senior engineering, weekly staging
                builds, and clear milestone ownership under one roof.
              </p>
              <div className="mt-6">
                <ActionButton to="/about" variant="secondary" className="w-full sm:w-auto">
                  How we work
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
              </div>
            </Reveal>

            <RevealGroup className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-8">
              {WHY_PILLARS.map((item) => (
                <RevealItem key={item.code}>
                  <FeatureCard item={item} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </SectionWrapper>

      {/* Interactive Services Showcase */}
      <SectionWrapper id="services" tone="subtle">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Services"
              title="What we build and support"
              description="Hover or select any service below to preview its deliverables, timeline, and stack — or open its dedicated page."
              action={
                <ActionButton to="/services" variant="primary">
                  View all {SERVICES.length} services
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              }
            />
          </Reveal>
          <Reveal className="mt-10">
            <InteractiveServicesShowcase />
          </Reveal>
        </Container>
      </SectionWrapper>

      {/* Selected Case Studies */}
      <SectionWrapper id="work">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Selected Work"
              title="Recent client systems"
              description="Operational software, web platforms, and acquisition campaigns built for growing teams."
              action={
                <ActionButton to="/work" variant="secondary">
                  All case studies
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
              }
            />
          </Reveal>
          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCases.map((study) => (
              <RevealItem key={study.slug}>
                <CaseStudyCard study={study} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </SectionWrapper>

      {/* Hover-interactive Client Marquee */}
      <ClientWordmarkStrip />

      <EngagementSection />

      {/* FAQ Preview */}
      <SectionWrapper id="faq" tone="subtle">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="FAQ"
              title="Common questions"
              description="Answers on project pricing, IP ownership, cloud security, AI privacy, and SEO timelines."
              action={
                <ActionButton to="/faq" variant="primary">
                  Read all {FAQS.length} FAQs
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              }
            />
          </Reveal>
          <Reveal className="mt-10">
            <FaqExplorer items={previewFaqs} enableSearch={false} enableCategoryFilter={false} />
          </Reveal>
        </Container>
      </SectionWrapper>

      <CtaBanner />
    </>
  );
}
