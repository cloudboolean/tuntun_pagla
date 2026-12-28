import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { TextScramble } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CASE_STUDIES } from "@/data/portfolio";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";
import type { CaseStudy } from "@/types";

/**
 * Dual-mode Shipped Systems Cinema Gallery:
 * - Desktop (1024px+): True GSAP ScrollTrigger Pinned Horizontal Cinema Track — vertical
 *   scrolling pins the stage and sweeps all 6 shipped products smoothly across the screen
 *   with live chapter counter (01/06 -> 06/06) and inner photo parallax.
 * - Tablet & Mobile (<1024px): Smooothy physics-draggable + touchpad/wheel swipe track.
 */
export function DraggableWorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastIndexRef = useRef(0);
  const lastCanPrevRef = useRef(false);
  const lastCanNextRef = useRef(true);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [lightboxStudy, setLightboxStudy] = useState<CaseStudy | null>(null);

  const syncUiIndicators = useCallback((ratio: number, prevOk: boolean, nextOk: boolean) => {
    if (progressBarRef.current) {
      const clamped = Math.max(0.16, Math.min(1, ratio));
      progressBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
    const idx = Math.min(
      CASE_STUDIES.length - 1,
      Math.max(0, Math.round(ratio * (CASE_STUDIES.length - 1)))
    );
    if (idx !== lastIndexRef.current) {
      lastIndexRef.current = idx;
      setActiveIndex(idx);
    }
    if (prevOk !== lastCanPrevRef.current) {
      lastCanPrevRef.current = prevOk;
      setCanPrev(prevOk);
    }
    if (nextOk !== lastCanNextRef.current) {
      lastCanNextRef.current = nextOk;
      setCanNext(nextOk);
    }
  }, []);

  // Mobile/Tablet physics state
  const phys = useRef({
    current: 0,
    target: 0,
    velocity: 0,
    maxScroll: 0,
    isDragging: false,
    dragMoved: false,
    startX: 0,
    startTarget: 0,
    rafId: 0,
  });

  // Desktop GSAP Pinned Horizontal Cinema Track
  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current || !viewportRef.current || !trackRef.current) return;
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        setIsDesktopPinned(true);
        const vp = viewportRef.current!;
        const track = trackRef.current!;
        const images = track.querySelectorAll<HTMLImageElement>(".cb-cinema-img");

        const getDistance = () => Math.max(0, track.scrollWidth - vp.clientWidth + 24);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top+=76",
            end: () => `+=${Math.max(900, getDistance() * 1.05)}`,
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              syncUiIndicators(p, p > 0.02, p < 0.98);
            },
          },
        });

        pinTriggerRef.current = tween.scrollTrigger ?? null;

        // Subtle inner horizontal photo parallax inside each card
        if (images.length) {
          gsap.fromTo(
            images,
            { scale: 1.08, xPercent: -3.5, force3D: true },
            {
              scale: 1.08,
              xPercent: 3.5,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top+=76",
                end: () => `+=${Math.max(900, getDistance() * 1.05)}`,
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        return () => {
          pinTriggerRef.current = null;
          setIsDesktopPinned(false);
          gsap.set(track, { clearProps: "transform" });
          gsap.set(images, { clearProps: "transform" });
        };
      });
    },
    { scope: sectionRef }
  );

  // Mobile/Tablet physics drag + wheel fallback
  const measureMobile = useCallback(() => {
    if (isDesktopPinned) return;
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const max = Math.max(0, track.scrollWidth - vp.clientWidth);
    phys.current.maxScroll = max;
    phys.current.target = Math.min(max, Math.max(0, phys.current.target));
    phys.current.current = Math.min(max, Math.max(0, phys.current.current));
    syncUiIndicators(
      max > 0 ? phys.current.current / max : 0,
      phys.current.target > 4,
      phys.current.target < max - 4
    );
  }, [isDesktopPinned, syncUiIndicators]);

  const tick = useCallback(() => {
    const p = phys.current;
    const track = trackRef.current;
    if (!track || isDesktopPinned) {
      p.rafId = 0;
      return;
    }

    const prev = p.current;
    const ease = prefersReducedMotion() ? 1 : 0.14;
    p.current += (p.target - p.current) * ease;
    p.velocity = p.current - prev;

    const skew = prefersReducedMotion()
      ? 0
      : Math.max(-2.0, Math.min(2.0, -p.velocity * 0.045));
    track.style.transform = `translate3d(${-p.current.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;

    const ratio = p.maxScroll > 0 ? p.current / p.maxScroll : 0;
    syncUiIndicators(ratio, p.target > 4, p.target < p.maxScroll - 4);

    if (Math.abs(p.target - p.current) > 0.35 || p.isDragging) {
      p.rafId = window.requestAnimationFrame(tick);
    } else {
      p.current = p.target;
      track.style.transform = `translate3d(${-p.current.toFixed(2)}px, 0, 0) skewX(0deg)`;
      p.rafId = 0;
    }
  }, [isDesktopPinned, syncUiIndicators]);

  const kick = useCallback(() => {
    if (!phys.current.rafId && !isDesktopPinned) {
      phys.current.rafId = window.requestAnimationFrame(tick);
    }
  }, [tick, isDesktopPinned]);

  useEffect(() => {
    if (isDesktopPinned) return;
    measureMobile();
    window.addEventListener("resize", measureMobile);

    const vp = viewportRef.current;
    const handleWheel = (event: WheelEvent) => {
      const p = phys.current;
      if (p.maxScroll <= 0) return;
      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      if (absX > absY || event.shiftKey) {
        const delta = absX > absY ? event.deltaX : event.deltaY;
        if (delta === 0) return;
        event.preventDefault();
        p.target = Math.max(0, Math.min(p.maxScroll, p.target + delta * 1.15));
        kick();
      }
    };

    vp?.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      window.removeEventListener("resize", measureMobile);
      vp?.removeEventListener("wheel", handleWheel);
      if (phys.current.rafId) window.cancelAnimationFrame(phys.current.rafId);
    };
  }, [isDesktopPinned, measureMobile, kick]);

  useEffect(() => {
    if (!lightboxStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxStudy(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxStudy]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isDesktopPinned) return;
    if ((event.target as HTMLElement).closest("button")) return;
    const p = phys.current;
    p.isDragging = true;
    p.dragMoved = false;
    p.startX = event.clientX;
    p.startTarget = p.target;
    event.currentTarget.setPointerCapture(event.pointerId);
    kick();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (isDesktopPinned) return;
    const p = phys.current;
    if (!p.isDragging) return;
    const dx = event.clientX - p.startX;
    if (Math.abs(dx) > 6) p.dragMoved = true;
    p.target = Math.max(0, Math.min(p.maxScroll, p.startTarget - dx * 1.25));
    kick();
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (isDesktopPinned) return;
    const p = phys.current;
    if (!p.isDragging) return;
    p.isDragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    kick();
  };

  const stepBy = (direction: -1 | 1) => {
    if (isDesktopPinned && pinTriggerRef.current) {
      const st = pinTriggerRef.current;
      const totalSpan = st.end - st.start;
      const nextRatio = Math.max(
        0,
        Math.min(1, st.progress + (direction * 1) / Math.max(1, CASE_STUDIES.length - 1))
      );
      const targetScroll = st.start + nextRatio * totalSpan;
      if (window.__cbLenis) {
        window.__cbLenis.scrollTo(targetScroll, { duration: 0.7 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
      return;
    }

    const vp = viewportRef.current;
    if (!vp) return;
    const cardStep = Math.min(440, vp.clientWidth * 0.85);
    const p = phys.current;
    p.target = Math.max(0, Math.min(p.maxScroll, p.target + direction * cardStep));
    kick();
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative overflow-x-clip border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16 lg:flex lg:min-h-[calc(100svh-76px)] lg:flex-col lg:justify-center lg:py-12"
    >
      <Container>
        {/* Header + Live Pinned Cinema Counter (01 / 06) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow label="Selected Work" dot />
            <h2 className="font-display mt-3 text-3xl font-normal leading-[1.1] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[44px]">
              Systems in daily operation.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 lg:justify-end">
            {/* Live Chapter Index + Progress Rail */}
            <div className="flex items-center gap-3.5">
              <div className="font-display flex items-baseline gap-1 text-lg font-semibold tabular-nums text-[var(--ink)]">
                <span className="text-[var(--brand)]">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-[var(--ink-soft)]">/</span>
                <span className="text-xs text-[var(--ink-soft)]">
                  {String(CASE_STUDIES.length).padStart(2, "0")}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--line)] sm:w-36"
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--signal)] will-change-transform"
                  style={{ transform: "scaleX(0.16)" }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                disabled={!canPrev}
                aria-label="Previous case studies"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--ink)] transition-all hover:border-[var(--brand)] hover:text-[var(--brand)] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                disabled={!canNext}
                aria-label="Next case studies"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--ink)] transition-all hover:border-[var(--brand)] hover:text-[var(--brand)] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/work/"
                className="ml-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)] underline-offset-4 hover:underline sm:ml-2"
              >
                <span>All work</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Horizontal Cinema Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`mt-8 overflow-hidden pb-3 ${!isDesktopPinned ? "cb-drag-track" : ""}`}
        >
          <div ref={trackRef} className="flex w-max gap-5 will-change-transform sm:gap-7">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.slug}
                className="w-[min(300px,calc(100vw-48px))] shrink-0 sm:w-[390px] lg:w-[440px]"
              >
                <SpotlightCard
                  enableRipple
                  spotlightColor="rgba(37, 99, 235, 0.1)"
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-[var(--brand)]/55 hover:shadow-[0_24px_54px_-28px_rgba(15,23,42,0.24)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--line)] bg-slate-950">
                      <img
                        src={study.image}
                        width={1024}
                        height={704}
                        alt={study.imageAlt}
                        loading="lazy"
                        draggable={false}
                        className="cb-cinema-img h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-950/50 to-transparent"
                      />
                      <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                        <span className="rounded-full border border-white/25 bg-slate-950/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                          {study.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxStudy(study);
                        }}
                        aria-label={`Inspect ${study.title} snapshot`}
                        className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-slate-950/55 text-white opacity-90 backdrop-blur-md transition-all hover:scale-105 hover:bg-slate-950/85"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)]">
                        <TextScramble>{study.code}</TextScramble>
                        <span>{study.timeline.split("·")[0].trim()}</span>
                      </div>
                      <h3 className="font-display mt-2.5 text-xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-[23px]">
                        {study.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.75] text-[var(--quiet)]">
                        {study.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 flex items-end justify-between gap-3 border-t border-[var(--line)] pt-4">
                    <div className="min-w-0">
                      <div className="inline-flex items-baseline rounded-md border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-2.5 py-1 font-display text-2xl font-semibold leading-none tracking-[-0.03em] text-[var(--brand)]">
                        <AnimatedMetric value={study.outcomeMetric} />
                      </div>
                      <div className="mt-1.5 truncate text-xs font-medium text-[var(--quiet)]">
                        {study.outcomeLabel}
                      </div>
                    </div>

                    <Link
                      to={`/work/${study.slug}/`}
                      draggable={false}
                      onClick={(e) => {
                        if (phys.current.dragMoved) e.preventDefault();
                      }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--paper-card)] px-3 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </article>
            ))}
          </div>
        </div>
      </Container>

      {/* Product Snapshot Zoom Lightbox (portaled to body so GSAP pin transforms never clip fixed modal) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxStudy && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxStudy(null)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`${lightboxStudy.title} snapshot preview`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:flex-nowrap sm:gap-4 sm:px-5">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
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
                        onClick={() => setLightboxStudy(null)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                      >
                        <span>Full Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setLightboxStudy(null)}
                        aria-label="Close snapshot preview"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20"
                      >
                        <X className="h-4 w-4" />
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
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
