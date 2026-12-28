import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ClientWordmarkItem } from "@/components/cards/ClientWordmarkItem";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { getClientDestination, NORMAL_TESTIMONIAL_AUTHORS } from "@/data/testimonials";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";

export function ClientWordmarkStrip() {
  const idleReady = useIdleReady();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useDeferredGsap(
    (gsap) => {
      if (prefersReducedMotion()) return;

      if (stampRef.current && wrapRef.current) {
        gsap.fromTo(
          stampRef.current,
          { rotate: -6, y: 10 },
          {
            rotate: 2,
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll(".client-wordmark-item");
        if (items.length) {
          gsap.from(items, {
            y: 18,
            opacity: 0,
            duration: 0.48,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 92%",
              once: true,
            },
          });
        }
      }
    },
    wrapRef,
    idleReady
  );

  return (
    <SectionWrapper id="clients" className="cb-defer-section">
      <Container>
        <div ref={wrapRef}>
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label="From Our Clients, In Production" />
              <h2 className="font-display mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.03em] text-[var(--ink)] sm:text-[36px]">
                Trusted by founders.
                <br />
                Built for real teams.
              </h2>
              <p className="mt-3 max-w-md text-[13px] leading-[1.9] text-[var(--quiet)] sm:text-sm">
                Organizations running custom ERPs, healthcare platforms, websites, and growth
                systems engineered by CloudBoolean Technology.
              </p>
            </div>

            <div className="flex flex-col items-start gap-6 lg:items-end">
              {/* Tilted architectural stamp with subtle GSAP scroll tilt */}
              <div
                ref={stampRef}
                className="hidden rotate-[-4deg] rounded-[2px] border border-[var(--line-strong)] px-4 py-2.5 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-[var(--quiet)] will-change-transform sm:block"
              >
                CLOUDBOOLEAN
                <br />
                CLIENT ROSTER
              </div>

              <Link
                to="/testimonials/"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)] underline-offset-[5px] hover:underline"
              >
                <span>View Testimonials &amp; Videos</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div ref={gridRef} className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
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
