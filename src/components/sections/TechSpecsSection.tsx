import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const ARCHITECTURE_SPECS = [
  {
    label: "Frontend & Mobile",
    value: "React, Next.js, TypeScript, Angular, Tailwind CSS, Flutter, React Native",
  },
  {
    label: "Backend & APIs",
    value: ".NET, ASP.NET Core, Node.js, Python, REST APIs, GraphQL, Webhooks",
  },
  {
    label: "Data & Storage",
    value: "PostgreSQL, Microsoft SQL Server, MongoDB, Redis, pgvector",
  },
  {
    label: "Cloud & DevOps",
    value: "Microsoft Azure, AWS, Docker, Kubernetes, GitHub Actions, Azure DevOps",
  },
  {
    label: "AI & Automation",
    value: "Private RAG pipelines, Azure OpenAI, document extraction, workflow webhooks",
  },
  {
    label: "Growth & Analytics",
    value: "Technical SEO, GEO schema, Google & Meta Ads, GA4, Google Tag Manager",
  },
  {
    label: "Security & IP",
    value: "OWASP Top-10 controls, mutual NDA, full source & account ownership",
  },
  {
    label: "Support & Warranty",
    value: "90-day post-launch defect warranty + optional 24×7 monthly SLA retainers",
  },
];

export function TechSpecsSection() {
  return (
    <SectionWrapper id="specs" tone="specs">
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
              <p className="mt-4 max-w-sm text-xs leading-[1.9] text-[var(--quiet)] sm:text-[13px]">
                We standardize on mature, strongly typed ecosystems your internal engineers can
                hire for, audit, and maintain smoothly.
              </p>
            </div>

            <div className="mt-10 border-t border-[var(--line)] pt-4 lg:mt-0">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                Engineering Standards
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--quiet)]">
                Verified across 20+ production client engagements
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {ARCHITECTURE_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <dt className="text-xs font-semibold text-[var(--ink)] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="text-xs leading-[1.8] text-[var(--quiet)] sm:col-span-8">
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
