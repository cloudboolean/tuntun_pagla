import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollBlurHeading } from "@/components/motion/MotionPrimitives";
import { Reveal } from "@/components/motion/Reveal";
import { ClientWordmarkStrip } from "@/components/sections/ClientWordmarkStrip";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DraggableWorkShowcase } from "@/components/sections/DraggableWorkShowcase";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { HeroSection } from "@/components/sections/HeroSection";
import { InteractiveServicesShowcase } from "@/components/sections/InteractiveServicesShowcase";
import { LivingShowcaseSection } from "@/components/sections/LivingShowcaseSection";
import { MidPageCtaStrip } from "@/components/sections/MidPageCtaStrip";
import { ScrollManifestoBand } from "@/components/sections/ScrollManifestoBand";
import { StatsBand } from "@/components/sections/StatsBand";
import { TechSpecsSection } from "@/components/sections/TechSpecsSection";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQS } from "@/data/faqs";

export function HomePage() {
  const previewFaqs = FAQS.slice(0, 6);

  return (
    <>
      {/* Screen 1 Split Hero + Real Product Deck + Rolling Marquee + Screen 2 Portal-Unfold Explainer */}
      <HeroSection />

      {/* Core Engineering, Cloud & Growth Asymmetric Bento */}
      <StatsBand />

      {/* Interactive Playing Cards Case Study Deck (Front Overview + Back Architecture Specs) */}
      <DraggableWorkShowcase />

      {/* Peak-Intent Mid-Page Scoping Checkpoint */}
      <MidPageCtaStrip />

      {/* Sticky 3D Stacking Studio Boards */}
      <LivingShowcaseSection />

      {/* Interactive 8-Capabilities Live Console */}
      <SectionWrapper id="capabilities" className="cb-defer-section">
        <Container>
          <Reveal>
            <InteractiveServicesShowcase />
          </Reveal>
        </Container>
      </SectionWrapper>

      {/* Scroll-Painted Manifesto + Opposing Kinetic Ribbons */}
      <ScrollManifestoBand />

      {/* Considered Architecture Specs */}
      <TechSpecsSection />

      {/* Client Partners & Production Proof */}
      <ClientWordmarkStrip />

      {/* Two-Column FAQ */}
      <SectionWrapper id="faq" bordered={false} className="cb-defer-section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <Eyebrow label="FAQ" dot />
              <ScrollBlurHeading
                as="h2"
                lines={["Good questions.", "Clear answers."]}
                italicLineIndex={1}
                className="font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[42px]"
              />
              <p className="mt-4 max-w-xs text-xs leading-[1.85] text-[var(--quiet)]">
                Direct answers on pricing, contracts, cloud security, AI data privacy, and support.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-xs font-semibold text-[var(--ink)]">
                <Link
                  to="/faq/"
                  className="inline-flex items-center gap-1 underline-offset-[5px] hover:text-[var(--brand)] hover:underline"
                >
                  <span>Browse all {FAQS.length} FAQs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact/"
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
