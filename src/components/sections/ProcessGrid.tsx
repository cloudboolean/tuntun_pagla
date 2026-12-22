import { PROCESS_STEPS } from "@/data/company";
import { ProcessStepCard } from "@/components/cards/ProcessStepCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function ProcessGrid() {
  return (
    <SectionWrapper id="process" tone="subtle">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Execution Methodology"
            title="How projects move from kickoff to release"
            description="Every engagement follows clear engineering gates, tangible deliverables, and documented sign-offs."
          />
        </Reveal>
        <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <RevealItem key={step.number}>
              <ProcessStepCard step={step} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </SectionWrapper>
  );
}
