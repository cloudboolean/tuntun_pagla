import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ClientWordmarkItem } from "@/components/cards/ClientWordmarkItem";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { getClientDestination, NORMAL_TESTIMONIAL_AUTHORS } from "@/data/testimonials";

export function ClientWordmarkStrip() {
  return (
    <SectionWrapper id="clients" className="cb-defer-compact">
      <Container>
        <div>
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label="Clients" />
              <h2 className="font-display mt-3 text-3xl font-normal leading-[1.1] tracking-[-0.03em] text-[var(--ink)] sm:text-[38px]">
                Trusted by teams{" "}
                <em className="font-editorial text-[1.14em] font-normal text-[var(--brand-dark)]">
                  in production.
                </em>
              </h2>
              <p className="mt-3 max-w-md text-[13px] leading-[1.85] text-[var(--quiet)] sm:text-sm">
                Businesses running custom ERPs, clinic systems, websites, and growth funnels built
                by CloudBoolean.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <Link
                to="/testimonials/"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)] underline-offset-[5px] hover:underline"
              >
                <span>View Testimonials &amp; Videos</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {NORMAL_TESTIMONIAL_AUTHORS.map((client) => {
              const dest = getClientDestination(client.id);
              return (
                <Link
                  key={client.id}
                  to={dest.to}
                  className="client-wordmark-item block"
                >
                  <ClientWordmarkItem client={client} />
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
