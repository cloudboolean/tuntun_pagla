import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Maximize2,
  MoveHorizontal,
  RotateCcw,
  RotateCw,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useTransform,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CASE_STUDIES } from "@/data/portfolio";
import { useAccessibleDialog } from "@/hooks/useAccessibleDialog";
import type { CaseStudy } from "@/types";
import { casePhotoSources } from "@/utils/responsiveImages";

interface PlayingCardDeckItem {
  study: CaseStudy;
  durationBadge: string;
  chipLabel: string;
  suitPip: string;
}

const SUIT_PIPS = ["◆", "✚", "▲", "◉", "■", "✦"] as const;

const CHIP_LABEL_OVERRIDES: Record<string, string> = {
  "retail-erp-platform": "Retail ERP",
  "healthcare-management-system": "Healthcare",
  "school-erp": "School ERP",
  "sales-crm-platform": "Sales CRM",
  "d2c-ecommerce-website": "D2C Store",
  "digital-marketing-campaign": "Growth",
};

/**
 * Typed deck configuration derived directly from CASE_STUDIES so adding or
 * reordering case studies updates the deck stack and 01 / 0N counter automatically.
 */
const PLAYING_CARDS_DECK: PlayingCardDeckItem[] = CASE_STUDIES.map((study, index) => ({
  study,
  durationBadge: study.timeline.split("·")[0].trim().toUpperCase(),
  chipLabel: CHIP_LABEL_OVERRIDES[study.slug] ?? study.category,
  suitPip: SUIT_PIPS[index % SUIT_PIPS.length],
}));

type ViewportTier = "compact" | "tablet" | "desktop";

interface FanPose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  opacity: number;
  zIndex: number;
  role: "active" | "next-1" | "next-2" | "prev-1" | "prev-2" | "hidden";
}

function getFanPose(relativeOffset: number, total: number, tier: ViewportTier): FanPose {
  if (relativeOffset === 0) {
    return { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30, role: "active" };
  }

  const spread1 = tier === "desktop" ? 132 : tier === "tablet" ? 76 : 16;
  const spread2 = tier === "desktop" ? 236 : tier === "tablet" ? 136 : 30;
  const rot1 = tier === "desktop" ? 5.5 : tier === "tablet" ? 4.2 : 2.6;
  const rot2 = tier === "desktop" ? 10.5 : tier === "tablet" ? 8 : 5;

  if (relativeOffset === 1) {
    return {
      x: spread1,
      y: 12,
      rotate: rot1,
      scale: 0.945,
      opacity: 0.98,
      zIndex: 24,
      role: "next-1",
    };
  }

  if (relativeOffset === 2 && total >= 4) {
    return {
      x: spread2,
      y: 28,
      rotate: rot2,
      scale: 0.885,
      opacity: tier === "compact" ? 0.78 : 0.88,
      zIndex: 18,
      role: "next-2",
    };
  }

  if (relativeOffset === total - 1 && total >= 2) {
    return {
      x: -spread1,
      y: 14,
      rotate: -rot1,
      scale: 0.945,
      opacity: 0.96,
      zIndex: 22,
      role: "prev-1",
    };
  }

  if (relativeOffset === total - 2 && total >= 5) {
    return {
      x: -spread2,
      y: 30,
      rotate: -rot2,
      scale: 0.885,
      opacity: tier === "compact" ? 0.72 : 0.84,
      zIndex: 16,
      role: "prev-2",
    };
  }

  return {
    x: 0,
    y: 34,
    rotate: 0,
    scale: 0.82,
    opacity: 0,
    zIndex: 10,
    role: "hidden",
  };
}

const DECK_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

const FLIP_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

const INSTANT_TRANSITION = { duration: 0 };

/**
 * Interactive Playing Cards Case Study Showcase ("Systems in daily operation."):
 * - Layered, subtly fanned light-editorial playing card deck with soft elevation and corner registration marks.
 * - Pointer drag & flick physics (horizontal/diagonal) with spring return and vertical touch-scroll safety.
 * - Smooth GPU 3D flip (rotateY 180deg, backface-visibility: hidden) between Front overview and Back operational dossier.
 * - Full keyboard navigation (ArrowLeft / ArrowRight / Space / Escape) and WCAG AA light-mode contrast.
 */
export function DraggableWorkShowcase() {
  const totalCards = PLAYING_CARDS_DECK.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [viewportTier, setViewportTier] = useState<ViewportTier>("compact");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxStudy, setLightboxStudy] = useState<CaseStudy | null>(null);

  const deckRegionRef = useRef<HTMLDivElement>(null);
  const frontFaceRef = useRef<HTMLElement>(null);
  const backFaceRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isAnimatingDealRef = useRef(false);
  const lastDragEndRef = useRef(0);
  const isFlippedRef = useRef(isFlipped);
  isFlippedRef.current = isFlipped;

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-260, 0, 260], [-14, 0, 14]);
  const nextDealCueOpacity = useTransform(dragX, [-115, -42, 0], [1, 0.35, 0]);
  const prevDealCueOpacity = useTransform(dragX, [0, 42, 115], [0, 0.35, 1]);

  const dragState = useRef({
    pointerId: -1,
    pointerType: "mouse",
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    lockedAxis: null as null | "x" | "y",
    active: false,
  });

  const closeLightbox = useCallback(() => setLightboxStudy(null), []);

  useAccessibleDialog({
    open: Boolean(lightboxStudy),
    onClose: closeLightbox,
    dialogRef,
    initialFocusRef: closeBtnRef,
  });

  // Hydrate responsive fan geometry & reduced-motion preference safely after mount (zero SSR #418 mismatch)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const tabletMq = window.matchMedia("(min-width: 640px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncTier = () => {
      if (desktopMq.matches) setViewportTier("desktop");
      else if (tabletMq.matches) setViewportTier("tablet");
      else setViewportTier("compact");
    };

    const syncMotion = () => setReducedMotion(motionMq.matches);

    syncTier();
    syncMotion();

    desktopMq.addEventListener("change", syncTier);
    tabletMq.addEventListener("change", syncTier);
    motionMq.addEventListener("change", syncMotion);

    return () => {
      desktopMq.removeEventListener("change", syncTier);
      tabletMq.removeEventListener("change", syncTier);
      motionMq.removeEventListener("change", syncMotion);
    };
  }, []);

  // Keep inactive 3D card face inert so keyboard focus never enters hidden backface controls
  useEffect(() => {
    if (frontFaceRef.current) {
      frontFaceRef.current.inert = isFlipped;
    }
    if (backFaceRef.current) {
      backFaceRef.current.inert = !isFlipped;
    }
  }, [isFlipped, activeIndex]);

  const resetDragInstant = useCallback(() => {
    dragX.stop();
    dragY.stop();
    dragX.set(0);
    dragY.set(0);
  }, [dragX, dragY]);

  const selectIndex = useCallback(
    (nextIdx: number) => {
      if (totalCards <= 1 || isAnimatingDealRef.current) return;
      const wrapped = ((nextIdx % totalCards) + totalCards) % totalCards;
      if (wrapped === activeIndex) return;
      resetDragInstant();
      setIsFlipped(false);
      setActiveIndex(wrapped);
    },
    [activeIndex, totalCards, resetDragInstant]
  );

  const cycleCard = useCallback(
    (direction: -1 | 1, fromDrag = false) => {
      if (totalCards <= 1 || isAnimatingDealRef.current) return;

      const nextIdx = (activeIndex + direction + totalCards) % totalCards;

      if (reducedMotion || !fromDrag) {
        resetDragInstant();
        setIsFlipped(false);
        setActiveIndex(nextIdx);
        return;
      }

      isAnimatingDealRef.current = true;
      const exitX = (direction === 1 ? -1 : 1) * (viewportTier === "desktop" ? 380 : 280);
      const exitY = dragY.get() + 24;

      import("@/lib/motionFeatures")
        .then(({ animate }) => {
          const xAnim = animate(dragX, exitX, {
            duration: 0.2,
            ease: [0.32, 0.72, 0, 1],
          });
          const yAnim = animate(dragY, exitY, {
            duration: 0.2,
            ease: [0.32, 0.72, 0, 1],
          });
          return Promise.all([xAnim.finished, yAnim.finished]);
        })
        .catch(() => {})
        .finally(() => {
          dragX.set(0);
          dragY.set(0);
          setIsFlipped(false);
          setActiveIndex(nextIdx);
          isAnimatingDealRef.current = false;
        });
    },
    [activeIndex, totalCards, reducedMotion, viewportTier, dragX, dragY, resetDragInstant]
  );

  const toggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handleCardPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (isAnimatingDealRef.current) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) return;

    const now = performance.now();
    dragX.stop();
    dragY.stop();

    dragState.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: now,
      velocityX: 0,
      lockedAxis: null,
      active: true,
    };
  };

  const handleCardPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state.active || event.pointerId !== state.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (state.lockedAxis === null) {
      if (Math.hypot(dx, dy) < 7) return;
      if (state.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) * 1.15) {
        state.lockedAxis = "y";
        state.active = false;
        return;
      }
      state.lockedAxis = "x";
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable in synthetic tests
      }
    }

    if (state.lockedAxis !== "x") return;

    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    state.velocityX = (event.clientX - state.lastX) / dt;
    state.lastX = event.clientX;
    state.lastTime = now;

    dragX.set(dx);
    dragY.set(dy * 0.34);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const state = dragState.current;
    if (!state.active || event.pointerId !== state.pointerId) return;

    const wasHorizontal = state.lockedAxis === "x";
    const finalDx = dragX.get();
    const finalVelocityX = state.velocityX;

    state.active = false;
    state.lockedAxis = null;
    state.pointerId = -1;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!wasHorizontal) return;

    lastDragEndRef.current = performance.now();

    const threshold = viewportTier === "compact" ? 72 : 96;
    const flickVelocity = 0.45;
    const passedLeft = !cancelled && (finalDx <= -threshold || finalVelocityX <= -flickVelocity);
    const passedRight = !cancelled && (finalDx >= threshold || finalVelocityX >= flickVelocity);

    if (passedLeft) {
      cycleCard(1, true);
      return;
    }

    if (passedRight) {
      cycleCard(-1, true);
      return;
    }

    if (reducedMotion) {
      dragX.set(0);
      dragY.set(0);
    } else {
      import("@/lib/motionFeatures")
        .then(({ animate }) => {
          animate(dragX, 0, DECK_SPRING);
          animate(dragY, 0, DECK_SPRING);
        })
        .catch(() => {
          dragX.set(0);
          dragY.set(0);
        });
    }
  };

  const handleActiveCardDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (performance.now() - lastDragEndRef.current < 260) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    toggleFlip();
  };

  // Direct native keydown listener on the deck region so Space flips cleanly
  // before Lenis smoothKeyboard or native browser page-down scroll can trigger.
  useEffect(() => {
    const el = deckRegionRef.current;
    if (!el) return;

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInteractiveChild = Boolean(
        target && target !== el && target.closest("a, button, input, textarea, select")
      );

      if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        cycleCard(1, false);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        cycleCard(-1, false);
        return;
      }

      if (event.key === "Escape" && isFlippedRef.current) {
        event.preventDefault();
        event.stopPropagation();
        setIsFlipped(false);
        return;
      }

      const isSpace =
        event.key === " " ||
        event.key === "Space" ||
        event.key === "Spacebar" ||
        event.code === "Space";

      if (isSpace && !isInteractiveChild) {
        event.preventDefault();
        event.stopPropagation();
        toggleFlip();
      }
    };

    el.addEventListener("keydown", onKeyDown);
    return () => el.removeEventListener("keydown", onKeyDown);
  }, [cycleCard, toggleFlip]);

  const activeItem = PLAYING_CARDS_DECK[activeIndex];
  const progressRatio = useMemo(
    () => (activeIndex + 1) / Math.max(1, totalCards),
    [activeIndex, totalCards]
  );

  return (
    <section
      id="work"
      className="cb-defer-section relative overflow-x-clip border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-11 lg:py-10"
    >
      <Container>
        {/* Header + Live Deck Progress Counter (01 / 06) + Prev/Next + All work */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow label="Selected Work" dot />
            <h2 className="font-display mt-2 text-2xl font-normal leading-[1.1] tracking-[-0.03em] text-[var(--ink)] sm:text-3xl lg:text-[40px]">
              Systems in daily operation.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 lg:justify-end">
            {/* Live Chapter Index + GPU Progress Rail */}
            <div className="flex items-center gap-3.5">
              <div className="font-display flex items-baseline gap-1 text-lg font-semibold tabular-nums text-[var(--ink)]">
                <span className="text-[var(--brand-dark)]">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-[var(--ink-soft)]">/</span>
                <span className="text-xs text-[var(--ink-soft)]">
                  {String(totalCards).padStart(2, "0")}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--line)] sm:w-36"
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--signal)] transition-transform duration-300 ease-out will-change-transform"
                  style={{ transform: `scaleX(${progressRatio.toFixed(4)})` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => cycleCard(-1, false)}
                aria-label="Previous case study card"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--ink)] transition-all hover:border-[var(--brand)] hover:text-[var(--brand-dark)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => cycleCard(1, false)}
                aria-label="Next case study card"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--ink)] transition-all hover:border-[var(--brand)] hover:text-[var(--brand-dark)]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/work/"
                className="ml-1 inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-xs font-semibold text-[var(--brand-dark)] underline-offset-4 hover:underline sm:ml-2"
              >
                <span>All work</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Playing Cards Stage */}
        <div
          ref={deckRegionRef}
          role="region"
          aria-roledescription="playing card deck"
          aria-label="Systems in daily operation interactive card deck. Use left and right arrow keys to cycle cards, or press Space to flip the active card."
          data-flipped={isFlipped ? "true" : "false"}
          tabIndex={0}
          className="relative mt-5 rounded-3xl border border-[var(--line)] bg-[var(--paper-card)]/65 px-3 pb-4 pt-9 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 sm:mt-6 sm:px-6 sm:pb-5 sm:pt-7"
        >
          {/* Subtle Architectural Corner Registration Marks on the Light Tabletop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 select-none font-mono text-[10px] tracking-[0.16em] text-[var(--ink-soft)]/55"
          >
            + DECK / 0{totalCards}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 hidden select-none font-mono text-[10px] tracking-[0.16em] text-[var(--ink-soft)]/55 sm:inline"
          >
            DRAG · CLICK · SPACE TO FLIP +
          </span>

          {/* Subtle ambient tabletop illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{
              background:
                "radial-gradient(62% 72% at 50% 48%, rgba(255, 255, 255, 0.92) 0%, rgba(246, 247, 250, 0.15) 75%)",
            }}
          />

          {/* Polite screen-reader deck announcement */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            Card {activeIndex + 1} of {totalCards}: {activeItem.study.title} (
            {activeItem.study.category}), showing{" "}
            {isFlipped ? "operational breakdown back face" : "overview front face"}.
          </div>

          {/* Centered Fanned Playing-Card Stack */}
          <div className="relative mx-auto flex h-[476px] w-full items-center justify-center sm:h-[488px]">
            {PLAYING_CARDS_DECK.map((item, index) => {
              const { study, durationBadge, suitPip } = item;
              const rel = (index - activeIndex + totalCards) % totalCards;
              const pose = getFanPose(rel, totalCards, viewportTier);
              const isActive = pose.role === "active";
              const isPeeking =
                pose.role === "next-1" ||
                pose.role === "next-2" ||
                pose.role === "prev-1" ||
                pose.role === "prev-2";

              return (
                <m.div
                  key={study.slug}
                  initial={false}
                  animate={{
                    x: pose.x,
                    y: pose.y,
                    rotate: pose.rotate,
                    scale: pose.scale,
                    opacity: pose.opacity,
                  }}
                  transition={reducedMotion ? INSTANT_TRANSITION : DECK_SPRING}
                  style={{ zIndex: pose.zIndex }}
                  className={`absolute w-[min(420px,calc(100vw-54px))] sm:w-[416px] lg:w-[432px] ${
                    pose.role === "hidden" ? "pointer-events-none" : ""
                  }`}
                >
                  {isActive ? (
                    /* ACTIVE TOP PLAYING CARD: Draggable + 3D Flippable */
                    <m.div
                      style={{
                        x: dragX,
                        y: dragY,
                        rotate: reducedMotion ? 0 : dragRotate,
                      }}
                      onPointerDown={handleCardPointerDown}
                      onPointerMove={handleCardPointerMove}
                      onPointerUp={(e) => finishDrag(e, false)}
                      onPointerCancel={(e) => finishDrag(e, true)}
                      onDoubleClick={handleActiveCardDoubleClick}
                      className={`cb-card-perspective cb-drag-track relative h-[462px] w-full sm:h-[472px] ${
                        isDragging ? "cursor-grabbing" : "cursor-grab"
                      }`}
                    >
                      {/* Drag Direction Deal Badges */}
                      <m.div
                        aria-hidden="true"
                        style={{ opacity: nextDealCueOpacity }}
                        className="pointer-events-none absolute -top-3.5 left-1/2 z-40 -translate-x-1/2 rounded-full border border-[var(--brand-tint-border)] bg-white px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-dark)] shadow-sm"
                      >
                        Deal Next →
                      </m.div>
                      <m.div
                        aria-hidden="true"
                        style={{ opacity: prevDealCueOpacity }}
                        className="pointer-events-none absolute -top-3.5 left-1/2 z-40 -translate-x-1/2 rounded-full border border-[var(--signal-tint-border)] bg-white px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)] shadow-sm"
                      >
                        ← Previous Card
                      </m.div>

                      {/* 3D Flipper Container */}
                      <m.div
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={reducedMotion ? INSTANT_TRANSITION : FLIP_SPRING}
                        className="cb-card-preserve-3d relative h-full w-full"
                      >
                        {/* ================= FRONT FACE ================= */}
                        <article
                          ref={frontFaceRef}
                          aria-hidden={isFlipped}
                          className={`cb-card-face absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--line-strong)]/80 bg-white shadow-[0_26px_62px_-26px_rgba(15,23,42,0.22),0_4px_12px_rgba(15,23,42,0.04)] ${
                            isFlipped ? "pointer-events-none" : "pointer-events-auto"
                          }`}
                        >
                          {/* Top Playing-Card Index Strip */}
                          <div className="flex items-center justify-between gap-1.5 px-3.5 pb-2 pt-3 sm:gap-2 sm:px-5 sm:pt-3.5">
                            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                              <span
                                aria-hidden="true"
                                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] text-[10px] text-[var(--brand-dark)]"
                              >
                                {suitPip}
                              </span>
                              <span className="font-display shrink-0 whitespace-nowrap text-xs font-semibold tracking-[0.1em] text-[var(--ink)]">
                                {study.code}
                              </span>
                              <span className="shrink-0 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--paper-card)] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[var(--ink-soft)] sm:px-2.5 sm:text-[10px]">
                                {study.category}
                              </span>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              <span className="hidden whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)] sm:inline">
                                {durationBadge}
                              </span>
                              <button
                                type="button"
                                tabIndex={isFlipped ? -1 : undefined}
                                onClick={toggleFlip}
                                aria-label={`Flip ${study.title} card to view operational breakdown`}
                                aria-pressed={isFlipped}
                                className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line-strong)]/80 bg-[var(--paper)] px-2.5 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand-tint)] hover:text-[var(--brand-dark)]"
                              >
                                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Flip</span>
                              </button>
                            </div>
                          </div>

                          {/* Framed Media Preview */}
                          <div className="px-3.5 sm:px-5">
                            <div className="group/img relative h-[160px] overflow-hidden rounded-2xl border border-[var(--line)] bg-slate-950 sm:h-[172px]">
                              <picture>
                                <source
                                  srcSet={casePhotoSources(study.image)}
                                  sizes="(min-width: 640px) 400px, 90vw"
                                  type="image/webp"
                                />
                                <img
                                  src={study.image}
                                  width={1024}
                                  height={704}
                                  alt={study.imageAlt}
                                  loading="lazy"
                                  decoding="async"
                                  draggable={false}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-[1.04]"
                                />
                              </picture>
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-slate-950/55 to-transparent"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/65 to-transparent"
                              />

                              <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-white backdrop-blur-md">
                                {study.category}
                              </span>

                              <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-slate-950/65 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/95 backdrop-blur-md sm:hidden">
                                {durationBadge}
                              </span>

                              <button
                                type="button"
                                tabIndex={isFlipped ? -1 : undefined}
                                onClick={() => setLightboxStudy(study)}
                                aria-label={`Inspect ${study.title} full snapshot`}
                                className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-slate-950/70 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-slate-950/90"
                              >
                                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          {/* Editorial Title & Summary */}
                          <div className="px-4 pt-3.5 sm:px-5">
                            <h3 className="font-display text-xl font-medium leading-tight tracking-[-0.025em] text-[var(--ink)] sm:text-[22px]">
                              {study.title}
                            </h3>
                            <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.6] text-[var(--quiet)]">
                              {study.summary}
                            </p>
                          </div>

                          {/* Footer Impact Metric + Explore CTA */}
                          <div className="mx-4 mb-4 mt-auto flex items-end justify-between gap-3 border-t border-[var(--line)] pt-3.5 sm:mx-5">
                            <div className="min-w-0">
                              <div className="inline-flex items-baseline rounded-md border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-2.5 py-1 font-display text-xl font-semibold leading-none tracking-[-0.03em] text-[var(--brand-dark)] sm:text-2xl">
                                {study.outcomeMetric}
                              </div>
                              <div className="mt-1 truncate text-xs font-medium text-[var(--quiet)]">
                                {study.outcomeLabel}
                              </div>
                            </div>

                            <Link
                              to={`/work/${study.slug}/`}
                              tabIndex={isFlipped ? -1 : undefined}
                              draggable={false}
                              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-[var(--line-strong)]/80 bg-[var(--paper-card)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                            >
                              <span>Explore</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </article>

                        {/* ================= BACK FACE (EDITORIAL DOSSIER INDEX CARD) ================= */}
                        <article
                          ref={backFaceRef}
                          aria-hidden={!isFlipped}
                          className={`cb-card-face cb-card-face-back cb-card-back-grid absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--line-strong)]/85 bg-[#fcfbf8] shadow-[0_26px_62px_-26px_rgba(15,23,42,0.22),0_4px_12px_rgba(15,23,42,0.04)] ${
                            isFlipped ? "pointer-events-auto" : "pointer-events-none"
                          }`}
                        >
                          {/* Back Index Header */}
                          <div className="flex items-start justify-between gap-2.5 border-b border-[var(--line)] bg-white/90 px-4 py-2.5 sm:px-5">
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                                <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span className="truncate">
                                  {study.code} · Architecture Breakdown
                                </span>
                              </div>
                              <h3 className="font-display mt-0.5 truncate text-base font-semibold tracking-[-0.02em] text-[var(--ink)]">
                                {study.title}
                              </h3>
                              <p className="truncate text-[11px] text-[var(--quiet)]">
                                {study.clientSector} · {durationBadge}
                              </p>
                            </div>

                            <button
                              type="button"
                              tabIndex={!isFlipped ? -1 : undefined}
                              onClick={toggleFlip}
                              aria-label={`Flip ${study.title} card back to front overview`}
                              className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-white px-2.5 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand-tint)] hover:text-[var(--brand-dark)]"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Front</span>
                            </button>
                          </div>

                          {/* Back Breakdown Body */}
                          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-2.5 sm:px-5">
                            {/* Core Architecture Modules */}
                            <div>
                              <div className="text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[var(--ink-soft)]">
                                Core Architecture &amp; Modules
                              </div>
                              <div className="mt-1.5 space-y-1.5">
                                {study.architectureNotes.map((note) => (
                                  <div
                                    key={note.label}
                                    className="rounded-xl border border-[var(--line)] bg-white/95 px-2.5 py-1.5"
                                  >
                                    <div className="text-[11px] font-semibold text-[var(--ink)]">
                                      {note.label}
                                    </div>
                                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-[1.35] text-[var(--quiet)]">
                                      {note.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Rollout Highlights */}
                            <div>
                              <div className="text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[var(--ink-soft)]">
                                Rollout Highlights
                              </div>
                              <ul className="mt-1 space-y-1">
                                {study.afterPoints.slice(0, 2).map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-1.5 text-[11px] leading-[1.35] text-[var(--ink)]"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-3 w-3 shrink-0 text-emerald-800"
                                      aria-hidden="true"
                                    />
                                    <span className="line-clamp-1">{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Tech Stack Chips */}
                            <div className="flex flex-wrap gap-1 pt-0.5">
                              {study.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-[var(--line)] bg-white px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-soft)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Back Face Footer KPI + Direct Explore CTA */}
                          <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] bg-white/95 px-4 py-2.5 sm:px-5">
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2">
                                <span className="font-display text-lg font-semibold leading-none text-[var(--brand-dark)] sm:text-xl">
                                  {study.outcomeMetric}
                                </span>
                                <span className="truncate text-[11.5px] font-medium text-[var(--quiet)]">
                                  {study.outcomeLabel}
                                </span>
                              </div>
                            </div>

                            <Link
                              to={`/work/${study.slug}/`}
                              tabIndex={!isFlipped ? -1 : undefined}
                              draggable={false}
                              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand)]"
                            >
                              <span>Explore</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </article>
                      </m.div>
                    </m.div>
                  ) : isPeeking ? (
                    /* LAYERED PEEKING PLAYING CARD BEHIND ACTIVE CARD (single clickable surface, zero nested controls) */
                    <button
                      type="button"
                      onClick={() => selectIndex(index)}
                      className="group relative flex h-[462px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--line)] bg-white text-left shadow-[0_18px_40px_-24px_rgba(15,23,42,0.18)] transition-[border-color,box-shadow] duration-200 hover:border-[var(--brand)]/60 hover:shadow-[0_22px_48px_-22px_rgba(37,99,235,0.22)] focus-visible:ring-2 focus-visible:ring-[var(--focus)] sm:h-[472px]"
                    >
                      <span className="sr-only">Bring card to front: </span>
                      {/* Subtle Top Corner Index Pip Visible on Peeking Edge */}
                      <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-3 sm:px-5 sm:pt-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--paper-card)] text-[10px] text-[var(--ink-soft)]"
                          >
                            {suitPip}
                          </span>
                          <span className="font-display whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[var(--ink-soft)]">
                            {study.code}
                          </span>
                        </div>
                        <span className="whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--paper-card)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--ink-soft)]">
                          {study.category}
                        </span>
                      </div>

                      <div className="px-4 sm:px-5">
                        <div className="relative h-[160px] overflow-hidden rounded-2xl border border-[var(--line)] bg-slate-900 sm:h-[172px]">
                          <picture>
                            <source
                              srcSet={casePhotoSources(study.image)}
                              sizes="360px"
                              type="image/webp"
                            />
                            <img
                              src={study.image}
                              width={1024}
                              height={704}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="h-full w-full object-cover opacity-80 transition-opacity duration-200 group-hover:opacity-95"
                            />
                          </picture>
                        </div>
                      </div>

                      <div className="px-4 pt-3.5 sm:px-5">
                        <div className="font-display text-lg font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-xl">
                          {study.title}
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.6] text-[var(--quiet)]">
                          {study.summary}
                        </p>
                      </div>

                      <div className="mx-4 mb-4 mt-auto flex items-center justify-between border-t border-[var(--line)] pt-3.5 sm:mx-5">
                        <span className="font-display text-lg font-semibold text-[var(--brand-dark)]">
                          {study.outcomeMetric}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)] group-hover:text-[var(--brand-dark)]">
                          Bring to front →
                        </span>
                      </div>

                      {/* Soft translucent light wash so background cards recede cleanly */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[22px] bg-[#fcfbf8]/35 transition-opacity duration-200 group-hover:opacity-15"
                      />
                    </button>
                  ) : (
                    /* DEEP HIDDEN DECK LAYER (non-interactive ghost card) */
                    <div
                      aria-hidden="true"
                      className="h-[462px] w-full rounded-[22px] border border-[var(--line)] bg-white sm:h-[472px]"
                    />
                  )}
                </m.div>
              );
            })}
          </div>

          {/* Bottom Deck Index Strip & Subtle Controls Cue */}
          <div className="relative z-20 mt-5 flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
            <div
              role="group"
              aria-label="Jump to case study card"
              className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start"
            >
              {PLAYING_CARDS_DECK.map((item, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={item.study.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectIndex(index)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                      selected
                        ? "border-[var(--brand)] bg-[var(--brand-tint)] text-[var(--brand-dark)]"
                        : "border-[var(--line)] bg-white text-[var(--quiet)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="font-mono text-[10px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.chipLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-[11.5px] font-medium text-[var(--quiet)]">
              <span className="inline-flex items-center gap-1.5">
                <MoveHorizontal className="h-3.5 w-3.5 text-[var(--brand-dark)]" aria-hidden="true" />
                <span>Drag card to deal</span>
              </span>
              <span aria-hidden="true" className="text-[var(--line-strong)]">
                ·
              </span>
              <button
                type="button"
                onClick={toggleFlip}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[var(--brand-dark)] underline-offset-4 hover:underline"
              >
                {isFlipped ? (
                  <>
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Show front</span>
                  </>
                ) : (
                  <>
                    <RotateCw className="h-3 w-3" aria-hidden="true" />
                    <span>Flip for specs</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* Product Snapshot Zoom Lightbox (portaled to body so 3D transforms never clip fixed modal) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxStudy && (
              <m.div
                ref={dialogRef}
                tabIndex={-1}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeLightbox}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`${lightboxStudy.title} snapshot preview`}
              >
                <m.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:flex-nowrap sm:gap-4 sm:px-5">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200">
                        {lightboxStudy.category} · {lightboxStudy.outcomeMetric}{" "}
                        {lightboxStudy.outcomeLabel}
                      </div>
                      <div className="font-display truncate text-lg font-medium text-white">
                        {lightboxStudy.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/work/${lightboxStudy.slug}/`}
                        onClick={closeLightbox}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                      >
                        <span>Full Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Close snapshot preview"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-2 sm:p-4">
                    <img
                      src={lightboxStudy.image}
                      alt={lightboxStudy.imageAlt}
                      className="max-h-[75vh] w-full rounded-xl object-contain"
                    />
                  </div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
