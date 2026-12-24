import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SlidingTabs } from "@/components/motion/SlidingTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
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
    noindex: !study,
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
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-14">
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
              <Eyebrow label={`${study.category} · ${study.clientSector}`} dot />
              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                {study.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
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
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
                <ActionButton to="/work" variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4" />
                  All case studies
                </ActionButton>
              </div>
            </div>

            <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 lg:col-span-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                Measured Impact
              </span>
              <div className="mt-2 inline-flex items-baseline rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-3 py-1 font-display text-3xl font-medium tracking-[-0.03em] text-[var(--signal-text)] sm:text-4xl">
                <AnimatedMetric value={study.outcomeMetric} />
              </div>
              <p className="mt-2 text-xs font-semibold text-[var(--ink)]">{study.outcomeLabel}</p>

              <div className="mt-5 space-y-2.5 border-t border-[var(--line)] pt-4 text-xs text-[var(--quiet)]">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                  <span>{study.timeline}</span>
                </div>
                {relatedService && (
                  <div className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                    <Link
                      to={`/services/${relatedService.slug}`}
                      className="font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                    >
                      {relatedService.title} →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Reveal className="mt-10 overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--plane)]">
            <img
              src={study.image}
              alt={study.imageAlt}
              className="media-warm aspect-[16/10] w-full object-cover sm:aspect-[21/10]"
            />
          </Reveal>
        </Container>
      </section>

      <SectionWrapper>
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow label="Operational Shift" />
              <h2 className="font-display mt-2 text-3xl font-normal tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Before &amp; after rollout.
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
              className={`grid gap-6 ${compareView === "both" ? "lg:grid-cols-2" : "max-w-3xl"}`}
            >
              {(compareView === "both" || compareView === "before") && (
                <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-7">
                  <h3 className="font-display text-2xl font-normal text-[var(--ink)]">
                    The Challenge
                  </h3>
                  <p className="mt-3 text-xs leading-[1.85] text-[var(--quiet)]">
                    {study.challenge}
                  </p>
                  <div className="mt-6 border-t border-[var(--line)] pt-5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                      Before CloudBoolean
                    </div>
                    <ul className="mt-3 space-y-2.5 text-xs text-[var(--quiet)]">
                      {study.beforePoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--quiet)]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {(compareView === "both" || compareView === "after") && (
                <div className="rounded-[3px] border border-[var(--ink)] bg-[var(--paper-card)] p-7">
                  <h3 className="font-display text-2xl font-normal text-[var(--ink)]">
                    What We Built
                  </h3>
                  <p className="mt-3 text-xs leading-[1.85] text-[var(--quiet)]">
                    {study.solution}
                  </p>
                  <div className="mt-6 border-t border-[var(--line)] pt-5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                      After Rollout
                    </div>
                    <ul className="mt-3 space-y-2.5 text-xs text-[var(--ink)]">
                      {study.afterPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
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

      <SectionWrapper tone="specs">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Architecture"
              title="Technical structure & deliverables."
              description="Key system layers and production components delivered in this engagement."
            />
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {study.architectureNotes.map((note) => (
              <RevealItem key={note.label}>
                <div className="h-full rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-6">
                  <h3 className="font-display text-lg font-normal text-[var(--ink)]">
                    {note.label}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.85] text-[var(--quiet)]">{note.detail}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-8 grid gap-6 rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-normal text-[var(--ink)]">
                Key Deliverables
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {study.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-xs text-[var(--ink)]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[var(--line)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <h3 className="font-display text-lg font-normal text-[var(--ink)]">
                Technology Stack
              </h3>
              <div className="mt-4">
                <TagList items={study.stack} />
              </div>
              {relatedService && (
                <Link
                  to={`/services/${relatedService.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  Explore {relatedService.title}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </Reveal>
        </Container>
      </SectionWrapper>

      <SectionWrapper bordered={false}>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {prevStudy ? (
              <Link
                to={`/work/${prevStudy.slug}`}
                className="group rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 transition-colors hover:border-[var(--ink)]"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous case study
                </span>
                <h3 className="font-display mt-2 text-xl font-normal text-[var(--ink)]">
                  {prevStudy.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--quiet)]">
                  {prevStudy.category} · {prevStudy.outcomeMetric} {prevStudy.outcomeLabel}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextStudy ? (
              <Link
                to={`/work/${nextStudy.slug}`}
                className="group rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 text-left transition-colors hover:border-[var(--ink)] sm:text-right"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                  Next case study
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <h3 className="font-display mt-2 text-xl font-normal text-[var(--ink)]">
                  {nextStudy.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--quiet)]">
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
