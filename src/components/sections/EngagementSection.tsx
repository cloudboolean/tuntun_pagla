import { ENGAGEMENT_MODELS } from "@/data/company";
import { EngagementCard } from "@/components/cards/EngagementCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function EngagementSection() {
  return (
    <SectionWrapper id="engagement">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Working Models"
            title="Structured to match your scope and velocity."
            description="Three clear commercial models — with transparent deliverables, full source ownership, and zero lock-in."
          />
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 lg:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => (
            <RevealItem key={model.id}>
              <EngagementCard model={model} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </SectionWrapper>
  );
}
