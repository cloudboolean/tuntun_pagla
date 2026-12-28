import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";

const ARCHITECTURE_SPECS = [
  {
    label: "Daily operations & ERPs",
    value: "Custom billing, inventory, HRMS & portals built on .NET, Node.js, Python & SQL/PostgreSQL",
  },
  {
    label: "Customer web & mobile apps",
    value: "Fast storefronts & cross-platform apps with React, Next.js, TypeScript, Flutter & React Native",
  },
  {
    label: "Cloud uptime & releases",
    value: "Microsoft Azure, AWS, Docker, Kubernetes & automated CI/CD with zero-downtime cutovers",
  },
  {
    label: "AI copilots & reporting",
    value: "Private RAG knowledge assistants, document extraction, webhooks & executive BI dashboards",
  },
  {
    label: "Lead tracking & SEO growth",
    value: "Technical SEO, structured schema, GA4/GTM conversion tracking & paid acquisition funnels",
  },
  {
    label: "Security, IP & ongoing care",
    value: "OWASP controls, mutual NDAs, milestone IP assignment & 90-day post-launch warranty",
  },
];

export function TechSpecsSection() {
  const idleReady = useIdleReady();
  const listRef = useRef<HTMLDListElement>(null);

  useDeferredGsap(
    (gsap) => {
      if (!listRef.current || prefersReducedMotion()) return;
      const rows = listRef.current.querySelectorAll(".cb-spec-row");
      if (!rows.length) return;

      gsap.from(rows, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    listRef,
    idleReady
  );

  return (
    <SectionWrapper id="specs" tone="specs" className="cb-defer-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Eyebrow label="Small Details. Thought Through." />
              <h2 className="font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
                Considered stack.
                <br />
                Capable inside.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
                Grouped by business outcome—built on proven technologies your own engineers can
                audit, hire for, and extend cleanly.
              </p>
            </div>

            <div className="mt-10 border-t border-[var(--line)] pt-4 lg:mt-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                Engineering Standards
              </div>
              <div className="mt-0.5 text-xs text-[var(--quiet)]">
                Verified across 20+ production client engagements
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl ref={listRef} className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {ARCHITECTURE_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="cb-spec-row group grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <dt className="text-[13px] font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--signal-text)] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="text-[13px] leading-[1.8] text-[var(--quiet)] sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
