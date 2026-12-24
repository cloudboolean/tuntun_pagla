import { ArrowLeft, ArrowUpRight, Check, Clock, Layers, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { ActionButton } from "@/components/ui/ActionButton";
import { AppIcon } from "@/components/ui/AppIcon";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TagList } from "@/components/ui/TagList";
import { FAQS } from "@/data/faqs";
import { getCaseStudyBySlug } from "@/data/portfolio";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { usePageMeta } from "@/hooks/usePageMeta";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  usePageMeta({
    title: service
      ? `${service.title} — CloudBoolean Technology`
      : "Service Not Found — CloudBoolean Technology",
    description: service?.summary ?? "Explore CloudBoolean Technology service details.",
    noindex: !service,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedStudy = getCaseStudyBySlug(service.relatedCaseStudySlug);
  const serviceFaqs = FAQS.filter(
    (f) => service.faqIds.includes(f.id) || f.relatedServiceSlug === service.slug
  );
  const siblingServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-14">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: service.shortTitle },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <AppIcon name={service.icon} className="h-4 w-4 text-[var(--signal-text)]" />
                <Eyebrow label={service.pillar} />
              </div>

              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                {service.title}
              </h1>
              <p className="mt-3 text-sm font-semibold text-[var(--ink)] sm:text-base">
                {service.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
                {service.summary}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionButton
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Request {service.shortTitle} Proposal
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
                <ActionButton to="/services" variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4" />
                  All Services
                </ActionButton>
              </div>
            </div>

            <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 lg:col-span-5">
              <div className="border-b border-[var(--line)] pb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                Quick Overview
              </div>
              <dl className="mt-4 space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                      Ideal For
                    </dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{service.idealFor}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                      Typical Timeline
                    </dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{service.timelineEstimate}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                      Engagement Model
                    </dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{service.engagementFit}</dd>
                  </div>
                </div>
              </dl>
              <div className="mt-6 border-t border-[var(--line)] pt-4">
                <div className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                  Core Stack
                </div>
                <TagList items={service.techStack} variant="subtle" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper>
        <Container>
          <SectionHeader
            eyebrow="Deliverables"
            title={`What we build for ${service.shortTitle}.`}
            description="Modular architecture engineered cleanly around your workflows and integrations."
          />

          <div className="mt-10 grid divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--paper-card)] md:grid-cols-2 md:divide-x md:divide-y-0">
            {service.deliverables.map((del, idx) => (
              <div
                key={del.title}
                className={`p-7 ${idx >= 2 ? "md:border-t md:border-[var(--line)]" : ""}`}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-3 text-xl font-normal text-[var(--ink)]">
                  {del.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--quiet)]">{del.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[3px] border border-[var(--line)] bg-[var(--paper-specs)] p-6 sm:p-8">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              Standards Included Across Projects
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-xs text-[var(--ink)]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper tone="specs">
        <Container>
          <SectionHeader eyebrow="Execution Cadence" title="How we deliver this service." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((phase) => (
              <div
                key={phase.step}
                className="rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-6"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                  Phase {Number(phase.step)}
                </span>
                <h3 className="font-display mt-3 text-lg font-normal text-[var(--ink)]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-xs leading-[1.85] text-[var(--quiet)]">{phase.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {relatedStudy && (
        <SectionWrapper>
          <Container>
            <SectionHeader
              eyebrow="Case Study"
              title="Related client delivery."
              action={
                <Link
                  to="/work"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  All case studies
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
            <div className="mt-10 max-w-md">
              <CaseStudyCard study={relatedStudy} />
            </div>
          </Container>
        </SectionWrapper>
      )}

      {serviceFaqs.length > 0 && (
        <SectionWrapper tone="specs">
          <Container>
            <SectionHeader
              eyebrow="Questions"
              title={`Frequently asked about ${service.shortTitle}.`}
              action={
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  Browse all FAQs
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
            <div className="mt-8">
              <FaqExplorer
                items={serviceFaqs}
                enableSearch={false}
                enableCategoryFilter={false}
              />
            </div>
          </Container>
        </SectionWrapper>
      )}

      <SectionWrapper bordered={false}>
        <Container>
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
            <h2 className="font-display text-2xl font-normal text-[var(--ink)]">Other Services</h2>
            <Link
              to="/services"
              className="text-xs font-semibold text-[var(--quiet)] hover:text-[var(--ink)]"
            >
              View full catalog →
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblingServices.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="flex items-center justify-between rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] px-4 py-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <span>{item.shortTitle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--quiet)]" />
              </Link>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <CtaBanner
        title={`Ready to scope ${service.shortTitle}?`}
        servicePreselect={service.title}
      />
    </>
  );
}
