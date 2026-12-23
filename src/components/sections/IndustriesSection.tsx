import { INDUSTRIES } from "@/data/company";
import { IndustryTile } from "@/components/cards/IndustryTile";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export function IndustriesSection() {
  return (
    <SectionWrapper id="industries">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Industries Served"
            title="Domain fluency from day one."
            description="Operational edge cases vary across sectors. We bring production experience across eight industries."
          />
        </Reveal>
        <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <RevealItem key={industry.id}>
              <IndustryTile item={industry} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </SectionWrapper>
  );
}
