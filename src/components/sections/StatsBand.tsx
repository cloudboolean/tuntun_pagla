import { ArrowUpRight, Cloud, Code2, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const CORE_PILLAR_CARDS = [
  {
    icon: Code2,
    title: "Software",
    subtitle: "Systems tailored around your workflow.",
    description:
      "Custom ERP, CRM, HRMS, multi-tenant SaaS platforms, web portals, and cross-platform Flutter & React Native apps.",
    metric: "20+",
    unit: "systems",
    footerLabel: "Engineering services (4)",
    to: "/services/?pillar=Engineering",
  },
  {
    icon: Cloud,
    title: "Cloud & AI",
    subtitle: "Reliable infrastructure & practical automation.",
    description:
      "Azure and AWS migrations, Docker/Kubernetes CI/CD pipelines, private RAG assistants, and automated BI reporting.",
    metric: "99.9",
    unit: "%",
    footerLabel: "Cloud & AI services (2)",
    to: `/services/?pillar=${encodeURIComponent("Cloud & AI")}`,
  },
  {
    icon: Megaphone,
    title: "Growth",
    subtitle: "Search visibility and steady pipeline.",
    description:
      "Product UI/UX design systems, technical SEO & GEO markup, Google and Meta Ads, and conversion-tracked lead funnels.",
    metric: "+300",
    unit: "% qualified leads",
    footerLabel: "Design & Growth services (2)",
    to: `/services/?pillar=${encodeURIComponent("Design & Growth")}`,
  },
];

export function StatsBand() {
  return (
    <SectionWrapper id="pillars">
      <Container>
        <SectionHeader
          eyebrow="Core Engineering & Growth"
          title="Everything you need to build, run, and grow."
          description="Custom software, cloud architecture, and digital marketing delivered together under one accountable team."
        />

        {/* Aura Labs 3-column joined hairline bento grid */}
        <div className="mt-10 grid divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--paper-card)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {CORE_PILLAR_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.to}
                className="group flex flex-col justify-between p-7 transition-colors hover:bg-[var(--plane)] sm:p-8"
              >
                <div>
                  <Icon className="h-5 w-5 text-[var(--ink)]" strokeWidth={1.5} />

                  <h3 className="font-display mt-8 text-[28px] font-normal tracking-[-0.025em] text-[var(--ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-semibold text-[var(--ink)]">{card.subtitle}</p>
                  <p className="mt-2 text-[13px] leading-[1.85] text-[var(--quiet)]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-10 border-t border-[var(--line)] pt-5">
                  <div className="inline-flex items-baseline gap-1.5 rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-3 py-1.5">
                    <AnimatedMetric
                      value={card.metric}
                      className="font-display text-[34px] font-medium leading-none tracking-[-0.03em] text-[var(--signal-text)] sm:text-[38px]"
                    />
                    <span className="text-xs font-semibold text-[var(--signal-text)]">
                      {card.unit}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--quiet)]">
                    <span>{card.footerLabel}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--signal-text)] group-hover:underline">
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-[var(--quiet)]">
          Full source code, infrastructure accounts, and IP remain 100% owned by your organization.
        </p>
      </Container>
    </SectionWrapper>
  );
}
