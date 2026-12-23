import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ClientWordmarkStrip } from "@/components/sections/ClientWordmarkStrip";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { HeroClientStrip } from "@/components/sections/HeroClientStrip";
import { HeroSection } from "@/components/sections/HeroSection";
import { InteractiveServicesShowcase } from "@/components/sections/InteractiveServicesShowcase";
import { LivingShowcaseSection } from "@/components/sections/LivingShowcaseSection";
import { StatsBand } from "@/components/sections/StatsBand";
import { TechSpecsSection } from "@/components/sections/TechSpecsSection";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQS } from "@/data/faqs";
import { CASE_STUDIES } from "@/data/portfolio";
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
      <HeroClientStrip />
      <StatsBand />
      <LivingShowcaseSection />

      {/* Interactive App / Capabilities Preview */}
      <SectionWrapper id="capabilities">
        <Container>
          <Reveal>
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
              title="Systems in daily operation."
              description="Explore full breakdowns of operational challenges, architecture, and measured business outcomes."
              action={
                <Link
                  to="/work"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)] underline-offset-[5px] hover:underline"
                >
                  <span>View all case studies</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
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

      {/* Specs Table (#f2efe7) */}
      <TechSpecsSection />

      {/* Client Partners (Aura Press Room Pattern) */}
      <ClientWordmarkStrip />

      {/* Aura 2-column FAQ Section */}
      <SectionWrapper id="faq" bordered={false}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <Eyebrow label="A Little More Clarity" />
              <h2 className="font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
                Good questions.
                <br />
                Clear answers.
              </h2>
              <p className="mt-4 max-w-xs text-xs leading-[1.85] text-[var(--quiet)]">
                Answers on pricing, NDA &amp; IP ownership, cloud security, AI data privacy, and
                post-launch warranties.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-xs font-semibold text-[var(--ink)]">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1 underline-offset-[5px] hover:underline"
                >
                  <span>Browse all {FAQS.length} FAQs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-[var(--quiet)] underline-offset-[5px] hover:text-[var(--ink)] hover:underline"
                >
                  <span>Still curious? Let’s talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7">
              <FaqExplorer items={previewFaqs} enableSearch={false} enableCategoryFilter={false} />
            </Reveal>
          </div>
        </Container>
      </SectionWrapper>

      <CtaBanner />
    </>
  );
}
