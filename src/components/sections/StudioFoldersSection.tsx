import { ArrowUpRight, CheckCircle2, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { BorderTrail, TextEffect, TextScramble } from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useAccessibleDialog } from "@/hooks/useAccessibleDialog";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";
import { assetUrl } from "@/utils/assetUrl";

interface ArchitectureBlueprint {
  id: string;
  index: string;
  tag: string;
  shortName: string;
  title: string;
  tagline: string;
  metric: string;
  metricLabel: string;
  to: string;
  image: string;
  imageAlt: string;
  modules: string[];
  stack: string[];
}

const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: "retail-erp",
    index: "01",
    tag: "RETAIL & COMMERCE",
    shortName: "Retail ERP",
    title: "Retail & Commerce ERP",
    tagline: "Multi-branch warehouse stock ledger, fast GST POS billing, and owner margin analytics.",
    metric: "-25%",
    metricLabel: "Reduced operational cost",
    to: "/work/retail-erp-platform/",
    image: assetUrl("assets/images/case-retail.jpg"),
    imageAlt: "CloudBoolean Retail ERP point-of-sale checkout terminal",
    modules: [
      "Real-time multi-store stock & batch ledger",
      "Keyboard-fast GST barcode POS billing",
      "Automated supplier POs & owner margin BI",
    ],
    stack: [".NET Core", "React", "SQL Server", "Azure"],
  },
  {
    id: "healthcare",
    index: "02",
    tag: "CLINICAL OPERATIONS",
    shortName: "Healthcare",
    title: "Healthcare Clinical Suite",
    tagline: "Unified doctor slot scheduling, structured patient EHR, and front-desk billing automation.",
    metric: "+40%",
    metricLabel: "Improved clinic efficiency",
    to: "/work/healthcare-management-system/",
    image: assetUrl("assets/images/case-healthcare.jpg"),
    imageAlt: "CloudBoolean Healthcare Management System clinical workflow dashboard",
    modules: [
      "Zero double-booking doctor slot & queue sync",
      "Encrypted patient histories & consultation notes",
      "Automated receipts & department revenue reports",
    ],
    stack: ["ASP.NET Core", "React", "PostgreSQL", "Azure"],
  },
  {
    id: "education",
    index: "03",
    tag: "MULTI-CAMPUS EDUCATION",
    shortName: "School ERP",
    title: "Multi-Campus School ERP",
    tagline: "Attendance, digital fee ledgers, exam grading, and branch-wide academic oversight.",
    metric: "100%",
    metricLabel: "Digitized campus operations",
    to: "/work/school-erp/",
    image: assetUrl("assets/images/case-school.jpg"),
    imageAlt: "CloudBoolean Multi-Campus School ERP on student laptops",
    modules: [
      "Branch-scoped student registry & attendance",
      "Instant digital fee ledger & PDF receipts",
      "Automated grade calculation & report cards",
    ],
    stack: ["Node.js", "React", "PostgreSQL", "AWS"],
  },
  {
    id: "cloud-ai",
    index: "04",
    tag: "CLOUD, AI & GROWTH",
    shortName: "Cloud & AI",
    title: "Cloud, AI & Growth Systems",
    tagline: "Zero-downtime Azure/AWS pipelines, private RAG copilots, and conversion-tracked funnels.",
    metric: "99.9%",
    metricLabel: "Production availability",
    to: "/services/",
    image: assetUrl("assets/images/case-crm.jpg"),
    imageAlt: "CloudBoolean Cloud, AI and CRM executive analytics screen",
    modules: [
      "Docker & Kubernetes CI/CD zero-downtime releases",
      "Private cited RAG assistants on internal docs",
      "Technical SEO, GTM/GA4 & +300% lead attribution",
    ],
    stack: ["Azure / AWS", "Docker", "Private RAG", "GTM / GA4"],
  },
];

/**
 * Osmo Supply + 21st.dev Horizontal Hover-Expand Architectural Accordion Showcase
 * powered by Motion Primitives (TextEffect, TextScramble, BorderTrail, MorphingDialog).
 */
export function StudioFoldersSection() {
  const idleReady = useIdleReady();
  const deckRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [activeId, setActiveId] = useState<string>(ARCHITECTURE_BLUEPRINTS[0].id);
  const [dialogBlueprint, setDialogBlueprint] = useState<ArchitectureBlueprint | null>(null);

  const closeDialog = useCallback(() => setDialogBlueprint(null), []);

  useAccessibleDialog({
    open: Boolean(dialogBlueprint),
    onClose: closeDialog,
    dialogRef,
    initialFocusRef: closeBtnRef,
  });

  useDeferredGsap(
    (gsap) => {
      if (!deckRef.current || prefersReducedMotion()) return;
      const panels = deckRef.current.querySelectorAll(".cb-shutter-panel");
      if (!panels.length) return;

      gsap.from(panels, {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: deckRef.current,
          start: "top 86%",
          once: true,
        },
      });
    },
    deckRef,
    idleReady
  );

  return (
    <SectionWrapper id="blueprints" tone="specs" className="cb-defer-section">
      <Container>
        <SectionHeader
          eyebrow="Shipped Architecture Blueprints"
          title="Open any blueprint. Inspect what ships."
          description="Hover or select any architectural shutter below to expand real system modules, stack topology, and measured production outcomes."
        />

        {/* Desktop & Tablet Horizontal Expanding Shutter Showcase (Stacks cleanly on Mobile) */}
        <div
          ref={deckRef}
          className="mt-10 flex flex-col gap-3.5 lg:h-[520px] lg:flex-row lg:gap-4"
        >
          {ARCHITECTURE_BLUEPRINTS.map((item) => {
            const isActive = item.id === activeId;

            return (
              <article
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                style={{
                  transition:
                    "flex-grow 620ms cubic-bezier(0.22, 1, 0.36, 1), border-color 280ms ease, box-shadow 320ms ease",
                }}
                className={`cb-shutter-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl border ${
                  isActive
                    ? "min-h-[420px] border-[var(--brand)]/55 bg-[#0b1120] shadow-[0_30px_70px_-28px_rgba(15,23,42,0.45)] lg:min-h-0 lg:flex-[3.4]"
                    : "min-h-[84px] border-[var(--line)] bg-white hover:border-[var(--brand)]/45 lg:min-h-0 lg:flex-[0.82]"
                }`}
              >
                {/* Luminous Motion Primitives BorderTrail on the active expanded blueprint */}
                {isActive && <BorderTrail size={120} duration={5.5} />}

                {/* Full-bleed Product Snapshot Background */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
                    isActive ? "scale-100 opacity-100" : "scale-105 opacity-[0.07] group-hover:opacity-[0.14]"
                  }`}
                >
                  <picture>
                    <source srcSet={item.image.replace(/\.jpg$/, ".webp")} type="image/webp" />
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={1024}
                      height={704}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                  {/* Editorial dark readability scrim when expanded */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-[#060b16]/96 via-[#0b1120]/75 to-[#0b1120]/40 opacity-100"
                        : "opacity-0"
                    }`}
                  />
                </div>

                {/* COLLAPSED SPINE VIEW — standalone semantic button, zero nested controls */}
                {!isActive && (
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-expanded={false}
                    className="relative z-10 flex h-full w-full cursor-pointer items-center justify-between px-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--brand)] lg:flex-col lg:items-center lg:justify-between lg:px-4 lg:py-7"
                  >
                    <span className="sr-only">Expand blueprint: </span>
                    <span className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--brand-dark)]">
                      <TextScramble>{item.index}</TextScramble>
                    </span>

                    <div className="flex items-center gap-3 lg:flex-col lg:gap-4">
                      <span className="font-display text-lg font-medium tracking-[-0.02em] text-[var(--ink)] lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-[20px]">
                        {item.shortName}
                      </span>
                    </div>

                    <span className="rounded-full border border-[var(--line)] bg-[var(--paper-card)] px-2.5 py-1 text-[10.5px] font-semibold text-[var(--ink)] lg:px-2 lg:py-1">
                      {item.metric}
                    </span>
                  </button>
                )}

                {/* EXPANDED CINEMATIC BLUEPRINT VIEW */}
                {isActive && (
                  <div className="relative z-20 flex h-full flex-col justify-between p-6 sm:p-8 lg:p-9">
                    {/* Top Row: Code + Tag + Fullscreen Morph Dialog Trigger */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-slate-950/70 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-blue-100 backdrop-blur-md">
                        <TextScramble trigger={isActive}>{`${item.index} · ${item.tag}`}</TextScramble>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDialogBlueprint(item)}
                        aria-label={`Inspect ${item.title} blueprint`}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-slate-950/70 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-white/70 hover:bg-slate-950/90"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Inspect</span>
                      </button>
                    </div>

                    {/* Bottom Rich Content Area with Motion Primitives TextEffect */}
                    <div className="mt-auto pt-10">
                      <TextEffect
                        key={`title-${item.id}`}
                        as="h3"
                        per="word"
                        stagger={0.04}
                        className="font-display text-2xl font-medium leading-tight tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px]"
                      >
                        {item.title}
                      </TextEffect>

                      <TextEffect
                        key={`tag-${item.id}`}
                        as="p"
                        per="word"
                        delay={0.08}
                        stagger={0.015}
                        className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-100"
                      >
                        {item.tagline}
                      </TextEffect>

                      {/* Architectural Deliverable Pills */}
                      <motion.div
                        key={`mods-${item.id}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-5 grid gap-2 sm:grid-cols-3"
                      >
                        {item.modules.map((mod) => (
                          <div
                            key={mod}
                            className="flex items-start gap-2 rounded-xl border border-white/20 bg-slate-950/60 px-3.5 py-2.5 text-xs leading-snug text-slate-100 backdrop-blur-md"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />
                            <span>{mod}</span>
                          </div>
                        ))}
                      </motion.div>

                      {/* Footer Outcome + Stack + CTA */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                        <div className="flex flex-wrap items-center gap-4">
                          <div>
                            <div className="font-display text-2xl font-semibold leading-none text-white sm:text-3xl">
                              {item.metric}
                            </div>
                            <div className="mt-1 text-[11px] font-medium text-blue-100">
                              {item.metricLabel}
                            </div>
                          </div>

                          <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />

                          <div className="hidden flex-wrap gap-1.5 md:flex">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/20 bg-slate-950/55 px-2.5 py-1 text-[10.5px] font-medium text-slate-100"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Link
                          to={item.to}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                        >
                          <span>Open blueprint</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>

      {/* Motion Primitives Morphing Blueprint Inspection Dialog (portaled to body) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {dialogBlueprint && (
              <motion.div
                ref={dialogRef}
                tabIndex={-1}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeDialog}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/82 p-4 backdrop-blur-md sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`${dialogBlueprint.title} blueprint details`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b1120] text-white shadow-2xl"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                        {dialogBlueprint.index} · {dialogBlueprint.tag}
                      </span>
                      <h3 className="font-display text-lg font-medium text-white sm:text-xl">
                        {dialogBlueprint.title}
                      </h3>
                    </div>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={closeDialog}
                      aria-label="Close blueprint modal"
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950 lg:col-span-7">
                      <img
                        src={dialogBlueprint.image}
                        alt={dialogBlueprint.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between lg:col-span-5">
                      <div>
                        <div className="inline-flex items-baseline gap-2 rounded-lg border border-blue-400/30 bg-blue-500/15 px-3 py-1.5">
                          <span className="font-display text-2xl font-semibold text-blue-200">
                            {dialogBlueprint.metric}
                          </span>
                          <span className="text-xs text-blue-100/80">{dialogBlueprint.metricLabel}</span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-slate-300">
                          {dialogBlueprint.tagline}
                        </p>
                        <ul className="mt-5 space-y-2.5">
                          {dialogBlueprint.modules.map((mod) => (
                            <li key={mod} className="flex items-start gap-2 text-xs text-slate-200">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <Link
                          to={dialogBlueprint.to}
                          onClick={() => setDialogBlueprint(null)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                        >
                          <span>Read full architecture breakdown</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </SectionWrapper>
  );
}
