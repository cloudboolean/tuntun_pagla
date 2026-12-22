import { TECH_STACK } from "@/data/company";
import { TechCategoryCard } from "@/components/cards/TechCategoryCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function TechStackSection() {
  return (
    <SectionWrapper id="tech" tone="subtle">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Technology Toolbox"
            title="Proven tools chosen for longevity"
            description="We standardize on mature, strongly typed ecosystems your internal engineers can hire for and maintain."
          />
        </Reveal>
        <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((cat) => (
            <RevealItem key={cat.id}>
              <TechCategoryCard category={cat} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </SectionWrapper>
  );
}
