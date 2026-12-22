import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ClientWordmarkItem } from "@/components/cards/ClientWordmarkItem";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { NORMAL_TESTIMONIAL_AUTHORS } from "@/data/testimonials";

export function ClientWordmarkStrip() {
  const marqueeClients = [...NORMAL_TESTIMONIAL_AUTHORS, ...NORMAL_TESTIMONIAL_AUTHORS];

  return (
    <SectionWrapper id="clients" tone="subtle" className="overflow-hidden">
      <Container>
        <SectionHeader
          eyebrow="Client Partners"
          title="Trusted across growing businesses"
          description="Organizations running production websites, ERP platforms, and growth pipelines engineered by CloudBoolean."
          action={
            <ActionButton to="/testimonials" variant="secondary">
              Testimonials &amp; Videos
              <ArrowUpRight className="h-4 w-4" />
            </ActionButton>
          }
        />
      </Container>

      <div className="marquee-wrapper relative mt-8 w-full overflow-hidden sm:mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--surface-subtle)] to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--surface-subtle)] to-transparent sm:w-16"
        />

        <div className="marquee-track gap-3 px-4 sm:gap-4">
          {marqueeClients.map((client, idx) => (
            <Link
              key={`${client.id}-${idx}`}
              to="/testimonials"
              tabIndex={idx >= NORMAL_TESTIMONIAL_AUTHORS.length ? -1 : undefined}
              className="w-[240px] shrink-0 transition-transform duration-200 hover:-translate-y-0.5 sm:w-[290px]"
            >
              <ClientWordmarkItem client={client} />
            </Link>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
