import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Layers, Users } from "lucide-react";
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
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-12">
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
                <AppIcon name={service.icon} className="h-5 w-5 text-[var(--ink)]" />
                <Eyebrow label={service.pillar} />
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                {service.title}
              </h1>
              <p className="mt-3 text-base font-medium text-[var(--ink-secondary)] sm:text-lg">
                {service.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {service.summary}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionButton
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Request {service.shortTitle} Proposal
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
                <ActionButton to="/services" variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4" />
                  All Services
                </ActionButton>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 lg:col-span-5">
              <div className="border-b border-[var(--border)] pb-3 text-xs font-semibold text-[var(--ink)]">
                Quick Overview
              </div>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="text-xs font-medium text-[var(--ink-muted)]">Ideal For</dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{service.idealFor}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="text-xs font-medium text-[var(--ink-muted)]">Typical Timeline</dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{service.timelineEstimate}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="text-xs font-medium text-[var(--ink-muted)]">Engagement Model</dt>
                    <dd className="mt-0.5 text-[var(--ink)]">{service.engagementFit}</dd>
                  </div>
                </div>
              </dl>
              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <div className="mb-2.5 text-xs font-medium text-[var(--ink-muted)]">Core Stack</div>
                <TagList items={service.techStack} variant="subtle" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper>
        <Container>
          <SectionHeader
            eyebrow="Scope"
            title={`What we deliver for ${service.shortTitle}`}
            description="Built around your workflows, integrations, and operational requirements."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {service.deliverables.map((del) => (
              <div
                key={del.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
              >
                <h3 className="text-lg font-semibold text-[var(--ink)]">{del.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {del.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-6 sm:p-8">
            <div className="text-xs font-semibold text-[var(--ink)]">
              Standards Included Across Projects
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper tone="subtle">
        <Container>
          <SectionHeader eyebrow="How We Deliver" title="Typical execution phases" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <span className="text-xs font-semibold text-[var(--ink-muted)]">
                  Phase {Number(phase.step)}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[var(--ink)]">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {phase.detail}
                </p>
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
              title="Related client delivery"
              action={
                <ActionButton to="/work" variant="secondary">
                  All case studies
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
              }
            />
            <div className="mt-10 max-w-md">
              <CaseStudyCard study={relatedStudy} />
            </div>
          </Container>
        </SectionWrapper>
      )}

      {serviceFaqs.length > 0 && (
        <SectionWrapper tone="subtle">
          <Container>
            <SectionHeader
              eyebrow="Questions"
              title={`Frequently asked about ${service.shortTitle}`}
              action={
                <ActionButton to="/faq" variant="secondary">
                  Browse all FAQs
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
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

      <SectionWrapper>
        <Container>
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
            <h2 className="text-xl font-semibold text-[var(--ink)] sm:text-2xl">Other Services</h2>
            <Link
              to="/services"
              className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              View full catalog →
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblingServices.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
              >
                <span>{item.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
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
