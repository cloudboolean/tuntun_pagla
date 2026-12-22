import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SlidingTabs } from "@/components/motion/SlidingTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TagList } from "@/components/ui/TagList";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/portfolio";
import { getServiceBySlug } from "@/data/services";
import { usePageMeta } from "@/hooks/usePageMeta";
import { NotFoundPage } from "./NotFoundPage";

type CompareView = "both" | "before" | "after";

export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;
  const [compareView, setCompareView] = useState<CompareView>("both");

  usePageMeta({
    title: study
      ? `${study.title} — Case Study | CloudBoolean Technology`
      : "Case Study Not Found — CloudBoolean Technology",
    description: study?.summary ?? "Explore CloudBoolean Technology client case studies.",
  });

  if (!study) {
    return <NotFoundPage />;
  }

  const currentIdx = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const prevStudy = currentIdx > 0 ? CASE_STUDIES[currentIdx - 1] : null;
  const nextStudy =
    currentIdx >= 0 && currentIdx < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIdx + 1] : null;
  const relatedService = getServiceBySlug(study.serviceSlug);

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-12">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Work", to: "/work" },
              { label: study.title },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow label={`${study.category} · ${study.clientSector}`} />
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                {study.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {study.summary}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionButton
                  to={
                    relatedService
                      ? `/contact?service=${encodeURIComponent(relatedService.title)}`
                      : "/contact"
                  }
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Build something similar
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
                <ActionButton to="/work" variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4" />
                  All case studies
                </ActionButton>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--surface)] p-6 lg:col-span-4">
              <span className="text-xs font-medium text-[var(--ink-muted)]">Measured Impact</span>
              <div className="mt-2 text-4xl font-bold tracking-tight text-[var(--accent)]">
                {study.outcomeMetric}
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--ink)]">{study.outcomeLabel}</p>

              <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4 text-xs text-[var(--ink-secondary)]">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>{study.timeline}</span>
                </div>
                {relatedService && (
                  <div className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <Link
                      to={`/services/${relatedService.slug}`}
                      className="font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
                    >
                      {relatedService.title} →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Reveal className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:mt-10 sm:rounded-3xl">
            <img
              src={study.image}
              alt={study.imageAlt}
              className="aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
            />
          </Reveal>
        </Container>
      </section>

      {/* Interactive Before vs After Switcher */}
      <SectionWrapper>
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow label="Operational Shift" />
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                Before &amp; after rollout
              </h2>
            </div>

            <SlidingTabs
              variant="segmented"
              layoutId="case-compare-tabs"
              ariaLabel="Comparison view"
              value={compareView}
              onChange={setCompareView}
              options={[
                { value: "both", label: "Side by Side" },
                { value: "before", label: "Before" },
                { value: "after", label: "After Rollout" },
              ]}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={compareView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className={`grid gap-8 ${compareView === "both" ? "lg:grid-cols-2" : "max-w-3xl"}`}
            >
              {(compareView === "both" || compareView === "before") && (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
                  <h3 className="text-xl font-semibold text-[var(--ink)]">The Challenge</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {study.challenge}
                  </p>
                  <div className="mt-6 border-t border-[var(--border)] pt-5">
                    <div className="text-xs font-semibold text-[var(--ink-muted)]">
                      Before CloudBoolean
                    </div>
                    <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink-muted)]">
                      {study.beforePoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {(compareView === "both" || compareView === "after") && (
                <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--surface)] p-7 sm:p-8">
                  <h3 className="text-xl font-semibold text-[var(--ink)]">What We Built</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {study.solution}
                  </p>
                  <div className="mt-6 border-t border-[var(--border)] pt-5">
                    <div className="text-xs font-semibold text-[var(--accent)]">After Rollout</div>
                    <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink)]">
                      {study.afterPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </Container>
      </SectionWrapper>

      {/* Architecture & Deliverables */}
      <SectionWrapper tone="subtle">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Architecture"
              title="Technical structure & deliverables"
              description="Key system layers and production components delivered in this engagement."
            />
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {study.architectureNotes.map((note) => (
              <RevealItem key={note.label}>
                <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h3 className="text-base font-semibold text-[var(--ink)]">{note.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {note.detail}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-8 grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-base font-semibold text-[var(--ink)]">Key Deliverables</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {study.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[var(--border)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <h3 className="text-base font-semibold text-[var(--ink)]">Technology Stack</h3>
              <div className="mt-4">
                <TagList items={study.stack} />
              </div>
              {relatedService && (
                <Link
                  to={`/services/${relatedService.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Explore {relatedService.title}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </Reveal>
        </Container>
      </SectionWrapper>

      {/* Previous / Next Case Study Navigation */}
      <SectionWrapper>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {prevStudy ? (
              <Link
                to={`/work/${prevStudy.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous case study
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {prevStudy.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {prevStudy.category} · {prevStudy.outcomeMetric} {prevStudy.outcomeLabel}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextStudy ? (
              <Link
                to={`/work/${nextStudy.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left transition-colors hover:border-[var(--border-strong)] sm:text-right"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                  Next case study
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {nextStudy.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  {nextStudy.category} · {nextStudy.outcomeMetric} {nextStudy.outcomeLabel}
                </p>
              </Link>
            ) : null}
          </div>
        </Container>
      </SectionWrapper>

      <CtaBanner
        title={`Need a similar ${study.category} outcome?`}
        servicePreselect={relatedService?.title}
      />
    </>
  );
}
