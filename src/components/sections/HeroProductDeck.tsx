import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Maximize2,
  Pause,
  Play,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { BorderTrail } from "@/components/motion/MotionPrimitives";
import { HERO_PRODUCT_SNAPSHOTS, type HeroProductSnapshot } from "@/data/portfolio";
import { useAccessibleDialog } from "@/hooks/useAccessibleDialog";
import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion } from "@/lib/gsap";
import { casePhotoSources } from "@/utils/responsiveImages";

const AUTO_ADVANCE_MS = 5600;

function TabIcon({ icon, className }: { icon: HeroProductSnapshot["icon"]; className?: string }) {
  switch (icon) {
    case "retail":
      return <Store className={className} aria-hidden="true" />;
    case "healthcare":
      return <Building2 className={className} aria-hidden="true" />;
    case "education":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "crm":
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}

export function HeroProductDeck() {
  const uid = useId().replace(/:/g, "");
  const hydrated = useHydrated();
  const idleReady = useIdleReady();
  const prefersReduced = useReducedMotion();
  const reducedMotion = hydrated && (Boolean(prefersReduced) || prefersReducedMotion());

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<HeroProductSnapshot | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tiltEnabledRef = useRef(false);

  const current = HERO_PRODUCT_SNAPSHOTS[activeIndex] ?? HERO_PRODUCT_SNAPSHOTS[0];
  const isPaused = reducedMotion || userPaused || isHovered || Boolean(lightboxItem);

  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  useAccessibleDialog({
    open: Boolean(lightboxItem),
    onClose: closeLightbox,
    dialogRef,
    initialFocusRef: closeBtnRef,
  });

  // Subtle GPU 3D tilt following cursor on desktop fine pointers (zero external animation library cost)
  useEffect(() => {
    if (!hydrated || reducedMotion || typeof window === "undefined") {
      tiltEnabledRef.current = false;
      return;
    }
    tiltEnabledRef.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const card = cardRef.current;
    return () => {
      tiltEnabledRef.current = false;
      if (card) {
        card.style.transform = "";
        card.style.transition = "";
      }
    };
  }, [hydrated, reducedMotion]);

  // Auto-advance only after first interaction/idle when motion is allowed, not hovered, not paused, and no lightbox open
  useEffect(() => {
    if (!hydrated || !idleReady || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PRODUCT_SNAPSHOTS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [hydrated, idleReady, isPaused]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!tiltEnabledRef.current || !card) return;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transition = "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = `rotateX(${(-ny * 4.2).toFixed(2)}deg) rotateY(${(nx * 4.8).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    const card = cardRef.current;
    if (!tiltEnabledRef.current || !card || reducedMotion) return;
    card.style.transition = "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = HERO_PRODUCT_SNAPSHOTS.length;
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const activePanelId = `hero-deck-panel-${uid}`;
  const activeTabId = `hero-deck-tab-${uid}-${activeIndex}`;

  return (
    <div className="relative w-full" style={{ perspective: "1200px" }}>
      <div
        ref={cardRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_28px_72px_-28px_rgba(15,23,42,0.22),0_4px_18px_-6px_rgba(37,99,235,0.08)] will-change-transform"
      >
        <div className="hidden sm:block">
          <BorderTrail size={110} duration={7} />
        </div>

        {/* Main Product Snapshot Stage */}
        <div
          id={activePanelId}
          role="tabpanel"
          aria-labelledby={activeTabId}
          className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#0b1120] sm:aspect-[16/10]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={current.slug}
              initial={reducedMotion ? false : { opacity: 0.35, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0.2, scale: 0.99 }}
              transition={{ duration: reducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <picture>
                <source
                  srcSet={casePhotoSources(current.image)}
                  sizes="(min-width: 1024px) 48vw, 86vw"
                  type="image/webp"
                />
                <img
                  src={current.image}
                  width={1024}
                  height={704}
                  alt={current.imageAlt}
                  fetchPriority="high"
                  decoding={activeIndex === 0 ? "sync" : "async"}
                  className="h-full w-full object-cover"
                />
              </picture>
            </m.div>
          </AnimatePresence>

          {/* Top & rich bottom editorial gradients for crystal WCAG AA text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/75 via-slate-950/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent"
          />

          {/* Top Bar: Decorative Non-Focusable Progress Indicators + FEATURED WORK + Pause & Zoom */}
          <div className="absolute inset-x-4 top-3.5 z-20 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {HERO_PRODUCT_SNAPSHOTS.map((item, idx) => (
                  <span
                    key={item.slug}
                    className={`relative block h-[3px] overflow-hidden rounded-full transition-all duration-300 ${
                      idx === activeIndex ? "w-7 bg-white/35" : "w-2.5 bg-white/45"
                    }`}
                  >
                    {idx === activeIndex && (
                      <m.span
                        key={`seg-${activeIndex}-${isPaused}`}
                        initial={{ scaleX: isPaused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPaused ? 0 : AUTO_ADVANCE_MS / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left bg-white"
                      />
                    )}
                  </span>
                ))}
              </div>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white drop-shadow-sm">
                Featured Work
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((v) => !v)}
                  aria-pressed={userPaused}
                  aria-label={userPaused ? "Resume automatic project preview" : "Pause automatic project preview"}
                  title={userPaused ? "Resume preview" : "Pause preview"}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-slate-950/65 text-white backdrop-blur-md transition-colors hover:border-white/70 hover:bg-slate-950/90"
                >
                  {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              )}

              <button
                type="button"
                onClick={() => setLightboxItem(current)}
                aria-label={`Inspect ${current.title} snapshot fullscreen`}
                title="Inspect product snapshot"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-slate-950/65 text-white backdrop-blur-md transition-colors hover:border-white/70 hover:bg-slate-950/90"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Floating Live Telemetry Pill */}
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={`pill-${current.slug}`}
              initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-3 top-14 z-20 hidden max-w-[205px] rounded-xl border border-white/90 bg-white/96 px-3 py-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.28)] backdrop-blur-md min-[380px]:block sm:right-5 sm:top-16 sm:max-w-[240px] sm:px-3.5 sm:py-2.5"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-semibold leading-tight text-slate-900">
                    {current.statusTitle}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] leading-tight text-slate-700">
                    {current.statusDetail}
                  </div>
                </div>
              </div>
            </m.div>
          </AnimatePresence>

          {/* Bottom Overlay Title + Subline + Circular Action Arrow */}
          <div className="absolute inset-x-4 bottom-3.5 z-20 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={`caption-${current.slug}`}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-blue-100 backdrop-blur-md">
                  <span>{current.metricBadge}</span>
                </div>
                <h2 className="font-display text-xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-[28px]">
                  {current.title}
                </h2>
                <p className="mt-1 line-clamp-1 text-xs text-slate-100 sm:text-[13.5px]">
                  {current.tagline}
                </p>
              </m.div>
            </AnimatePresence>

            <Link
              to={`/work/${current.slug}/`}
              aria-label={`Open ${current.title} case study`}
              className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 shadow-[0_8px_22px_-4px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--brand)] hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Switcher Tabs: 2x2 on phones & 1024px tablets (zero truncation), 4-across on xl+ */}
        <div
          role="tablist"
          aria-label="Shipped CloudBoolean products"
          className="grid grid-cols-2 border-t border-[var(--line)] bg-white xl:grid-cols-4"
        >
          {HERO_PRODUCT_SNAPSHOTS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.slug}
                id={`hero-deck-tab-${uid}-${idx}`}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={activePanelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => {
                  setActiveIndex(idx);
                  setUserPaused(true);
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative flex cursor-pointer items-center justify-center gap-2 border-b border-r border-[var(--line)] px-3 py-3 text-xs font-semibold transition-colors even:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 xl:border-b-0 xl:even:border-r xl:last:border-r-0 sm:py-3.5 sm:text-[13px] ${
                  isActive
                    ? "bg-[var(--brand-tint)] text-[var(--brand-dark)]"
                    : "text-[var(--ink-soft)] hover:bg-[var(--paper-card)] hover:text-[var(--ink)]"
                }`}
              >
                <TabIcon
                  icon={item.icon}
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? "text-[var(--brand-dark)]" : "text-[var(--ink-soft)]"
                  }`}
                />
                <span className="whitespace-nowrap">{item.tabLabel}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--brand-dark)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Product Snapshot Inspection Lightbox (portaled to body + full W3C APG focus trap) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <m.div
                ref={dialogRef}
                tabIndex={-1}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                onClick={closeLightbox}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/82 p-4 backdrop-blur-md sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`${lightboxItem.title} snapshot preview`}
              >
                <m.div
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:flex-nowrap sm:gap-4 sm:px-5">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200">
                        {lightboxItem.tabLabel} · {lightboxItem.metricBadge}
                      </div>
                      <div className="font-display truncate text-lg font-medium text-white">
                        {lightboxItem.title} — {lightboxItem.tagline}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/work/${lightboxItem.slug}/`}
                        onClick={closeLightbox}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Close snapshot preview"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-2 sm:p-4">
                    <img
                      src={lightboxItem.image}
                      alt={lightboxItem.imageAlt}
                      className="max-h-[75vh] w-full rounded-xl object-contain"
                    />
                  </div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
