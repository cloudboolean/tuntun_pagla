import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Maximize2,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { BorderTrail } from "@/components/motion/MotionPrimitives";
import { HERO_PRODUCT_SNAPSHOTS, type HeroProductSnapshot } from "@/data/portfolio";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const AUTO_ADVANCE_MS = 5600;

function TabIcon({ icon, className }: { icon: HeroProductSnapshot["icon"]; className?: string }) {
  switch (icon) {
    case "retail":
      return <Store className={className} />;
    case "healthcare":
      return <Building2 className={className} />;
    case "education":
      return <GraduationCap className={className} />;
    case "crm":
      return <TrendingUp className={className} />;
  }
}

export function HeroProductDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<HeroProductSnapshot | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const quickRotX = useRef<gsap.QuickToFunc | null>(null);
  const quickRotY = useRef<gsap.QuickToFunc | null>(null);

  const current = HERO_PRODUCT_SNAPSHOTS[activeIndex] ?? HERO_PRODUCT_SNAPSHOTS[0];

  // Subtle 3D tilt following cursor on desktop fine pointers
  useEffect(() => {
    ensureGsapRegistered();
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    quickRotX.current = gsap.quickTo(card, "rotateX", { duration: 0.45, ease: "power3.out" });
    quickRotY.current = gsap.quickTo(card, "rotateY", { duration: 0.45, ease: "power3.out" });

    return () => {
      quickRotX.current = null;
      quickRotY.current = null;
      gsap.set(card, { clearProps: "transform" });
    };
  }, []);

  // Auto-advance through real product snapshots unless hovered or lightbox is open
  useEffect(() => {
    if (isPaused || lightboxItem) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PRODUCT_SNAPSHOTS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, lightboxItem]);

  // Close lightbox on Escape
  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!quickRotX.current || !quickRotY.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    quickRotX.current(-ny * 4.5);
    quickRotY.current(nx * 5.2);
  };

  const handlePointerLeave = () => {
    setIsPaused(false);
    if (!cardRef.current || prefersReducedMotion()) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.65,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <div className="relative w-full" style={{ perspective: "1200px" }}>
      <div
        ref={cardRef}
        onPointerEnter={() => setIsPaused(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_28px_72px_-28px_rgba(15,23,42,0.22),0_4px_18px_-6px_rgba(37,99,235,0.08)] will-change-transform"
      >
        <BorderTrail size={110} duration={7} />
        {/* Main Product Snapshot Stage */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b1120] sm:aspect-[16/10]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.slug}
              initial={{ opacity: 0.25, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.15, scale: 0.985 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={current.image}
                width={1024}
                height={704}
                alt={current.imageAlt}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle top & rich bottom editorial gradients for crystal text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/60 via-slate-950/20 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/92 via-slate-950/55 to-transparent"
          />

          {/* Top Bar: Step Progress Segments + FEATURED WORK + Zoom button */}
          <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-3 sm:inset-x-5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {HERO_PRODUCT_SNAPSHOTS.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${item.tabLabel}`}
                    className={`relative h-[3px] cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${
                      idx === activeIndex ? "w-7 bg-white/35" : "w-2.5 bg-white/40 hover:bg-white/70"
                    }`}
                  >
                    {idx === activeIndex && (
                      <motion.span
                        key={`seg-${activeIndex}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.35 : 1 }}
                        transition={{
                          duration: isPaused ? 0.2 : AUTO_ADVANCE_MS / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left bg-white"
                      />
                    )}
                  </button>
                ))}
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 drop-shadow-sm">
                Featured Work
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxItem(current)}
              aria-label={`Inspect ${current.title} snapshot fullscreen`}
              title="Inspect product snapshot"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-slate-950/45 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white/60 hover:bg-slate-950/75"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Floating Live Telemetry Pill (matching & elevating the wireframe) */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`pill-${current.slug}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-3 top-14 z-20 hidden max-w-[205px] rounded-xl border border-white/85 bg-white/95 px-3 py-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.28)] backdrop-blur-md min-[380px]:block sm:right-5 sm:top-16 sm:max-w-[240px] sm:px-3.5 sm:py-2.5"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-semibold leading-tight text-slate-900">
                    {current.statusTitle}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] leading-tight text-slate-500">
                    {current.statusDetail}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Overlay Title + Subline + Circular Action Arrow */}
          <div className="absolute inset-x-4 bottom-4 z-20 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`caption-${current.slug}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-200 backdrop-blur-md">
                  <span>{current.metricBadge}</span>
                </div>
                <h2 className="font-display text-xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-[28px]">
                  {current.title}
                </h2>
                <p className="mt-1 line-clamp-1 text-xs text-white/85 sm:text-[13.5px]">
                  {current.tagline}
                </p>
              </motion.div>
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

        {/* Bottom Switcher Tabs (Wireframe Signature Bar) */}
        <div
          role="tablist"
          aria-label="Shipped CloudBoolean products"
          className="grid grid-cols-2 divide-x divide-[var(--line)] border-t border-[var(--line)] bg-white sm:grid-cols-4"
        >
          {HERO_PRODUCT_SNAPSHOTS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex cursor-pointer items-center justify-center gap-2 px-3 py-3.5 text-xs font-semibold transition-colors sm:py-4 sm:text-[13px] ${
                  isActive
                    ? "bg-[var(--brand-tint)]/55 text-[var(--brand)]"
                    : "text-[var(--quiet)] hover:bg-[var(--paper-card)] hover:text-[var(--ink)]"
                }`}
              >
                <TabIcon
                  icon={item.icon}
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? "text-[var(--brand)]" : "text-[var(--ink-soft)]"
                  }`}
                />
                <span className="truncate">{item.tabLabel}</span>
                {isActive && (
                  <motion.span
                    layoutId="hero-product-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--brand)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Product Snapshot Inspection Lightbox (portaled to body so Shrinking Hero transforms never trap fixed framing) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxItem(null)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`${lightboxItem.title} snapshot preview`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:flex-nowrap sm:gap-4 sm:px-5">
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300">
                        {lightboxItem.tabLabel} · {lightboxItem.metricBadge}
                      </div>
                      <div className="font-display truncate text-lg font-medium text-white">
                        {lightboxItem.title} — {lightboxItem.tagline}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/work/${lightboxItem.slug}/`}
                        onClick={() => setLightboxItem(null)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setLightboxItem(null)}
                        aria-label="Close snapshot preview"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20"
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
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
