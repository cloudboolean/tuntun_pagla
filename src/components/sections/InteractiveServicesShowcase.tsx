import { ArrowUpRight, Check, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AppIcon } from "@/components/ui/AppIcon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICES } from "@/data/services";
import { ServiceLivePreview } from "./ServiceLivePreview";

const AUTO_CYCLE_MS = 4000;

export function InteractiveServicesShowcase() {
  const hydrated = useHydrated();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);
  const [previewTab, setPreviewTab] = useState<"live" | "overview" | "workflow">("live");
  const [lockedByUser, setLockedByUser] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const activeIndex = Math.max(0, SERVICES.findIndex((s) => s.slug === activeSlug));
  const active = SERVICES[activeIndex] ?? SERVICES[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncViewport = () => setIsDesktop(window.innerWidth >= 1024);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isAutoCycling = isDesktop && inView && !lockedByUser && !isHovering;

  useEffect(() => {
    if (!isAutoCycling) return;
    const timer = window.setInterval(() => {
      setActiveSlug((currentSlug) => {
        const idx = SERVICES.findIndex((s) => s.slug === currentSlug);
        const nextIdx = idx < 0 ? 0 : (idx + 1) % SERVICES.length;
        return SERVICES[nextIdx].slug;
      });
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoCycling]);

  const handleSelectService = (slug: string, lock = true) => {
    setActiveSlug(slug);
    if (lock) setLockedByUser(true);
  };

  const roadmapWidthPct = `${Math.min(92, 48 + (activeIndex % 4) * 14)}%`;

  return (
    <div
      ref={containerRef}
      className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
    >
      {/* Left Column — Service Selector List */}
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Eyebrow label="Eight Capabilities" />
          <button
            type="button"
            onClick={() => setLockedByUser((prev) => !prev)}
            className="hidden cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--quiet)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] lg:inline-flex"
            aria-label={lockedByUser ? "Resume auto-preview across capabilities" : "Pause auto-preview"}
          >
            {isAutoCycling ? (
              <>
                <Play className="h-2.5 w-2.5 text-[var(--signal-text)]" aria-hidden="true" />
                <span>Auto-preview</span>
                <Pause className="h-2.5 w-2.5" aria-hidden="true" />
              </>
            ) : (
              <>
                <Play className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{lockedByUser ? "Locked · Resume" : "Paused"}</span>
              </>
            )}
          </button>
        </div>
        <h2 className="font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
          Your product.
          <br />
          The bigger picture.
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
          Select any practice below to preview deliverables, timeline, and delivery workflow inside
          the interactive console — or open its dedicated specification page.
        </p>

        {/* Interactive Numbered Practice Selector */}
        <div
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]"
        >
          {SERVICES.map((srv, idx) => {
            const isSelected = srv.slug === active.slug;
            return (
              <div key={srv.slug} className="relative py-1">
                <button
                  type="button"
                  onClick={() => handleSelectService(srv.slug, true)}
                  onMouseEnter={() => {
                    if (isDesktop) {
                      setActiveSlug(srv.slug);
                    }
                  }}
                  aria-expanded={isSelected}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left transition-colors ${
                    isSelected ? "text-[var(--ink)]" : "text-[var(--quiet)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? "text-[var(--signal-text)]" : "text-[var(--quiet)]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-[13px] ${isSelected ? "font-semibold" : "font-medium"}`}>
                      {srv.shortTitle}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-[var(--quiet)]">
                    <span>{srv.pillar}</span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="hidden h-1.5 w-1.5 rounded-full bg-[var(--signal)] lg:inline-block"
                      />
                    )}
                  </span>
                </button>
                {isSelected && isAutoCycling && (
                  <motion.span
                    key={`progress-${active.slug}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_CYCLE_MS / 1000, ease: "linear" }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[2px] origin-left bg-[var(--signal)] lg:block"
                  />
                )}

                {/* Inline preview drawer on phones/tablets (< lg) */}
                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="mb-3 mt-1 rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-4">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold uppercase tracking-[0.12em] text-[var(--signal-text)]">
                            {srv.timelineEstimate}
                          </span>
                          <AppIcon name={srv.icon} className="h-4 w-4 text-[var(--ink)]" />
                        </div>

                        <p className="mt-2 text-[13px] leading-relaxed text-[var(--quiet)]">
                          {srv.tagline}
                        </p>

                        <div className="mt-3">
                          <ServiceLivePreview service={srv} compact />
                        </div>

                        <ul className="mt-3 space-y-1.5">
                          {srv.deliverables.slice(0, 3).map((del) => (
                            <li
                              key={del.title}
                              className="flex items-start gap-2 text-xs text-[var(--ink)]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                              <span>{del.title}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                          <Link
                            to={`/services/${srv.slug}/`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:text-[var(--signal-text)] hover:underline"
                          >
                            <span>Open {srv.shortTitle} page</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            to={`/contact/?service=${encodeURIComponent(srv.title)}`}
                            className="text-xs font-semibold text-[var(--signal-text)] underline-offset-4 hover:underline"
                          >
                            Request proposal
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Aura-style bordered platform strip */}
        <div className="mt-7 border-y border-[var(--line)] py-3.5">
          <Link
            to="/services/"
            className="flex items-center justify-between text-[13px] font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
          >
            <span>Explore all {SERVICES.length} dedicated service pages</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Right Column — Aura-style Framed Device / Console Mockup (Desktop) */}
      <div className="relative hidden flex-col items-center lg:col-span-7 lg:flex">
        <div
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onPointerDownCapture={() => setLockedByUser(true)}
          className="relative w-full max-w-[340px] sm:max-w-[360px]"
        >
          <div className="overflow-hidden rounded-[36px] border-[6px] border-[var(--phone-frame)] bg-[var(--phone-screen)] p-5 shadow-[12px_15px_0_var(--phone-shadow)]">
            {/* Notch & Status bar */}
            <div className="mb-4 flex items-center justify-between text-[10px] font-semibold text-[var(--ink)]">
              <span>CloudBoolean</span>
              <span className="h-3.5 w-20 rounded-full bg-[var(--phone-frame)]" aria-hidden="true" />
              <span>{active.pillar.split(" ")[0]}</span>
            </div>

            <AnimatePresence mode="wait" initial={hydrated}>
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--signal-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
                    <span>{active.pillar}</span>
                  </span>
                  <AppIcon name={active.icon} className="h-4 w-4 text-[var(--ink)]" />
                </div>

                <h3 className="font-display mt-2 text-2xl font-normal leading-tight tracking-[-0.025em] text-[var(--ink)]">
                  {active.shortTitle}
                </h3>

                {/* Highlight Score Box (.air-score style) */}
                <div className="mt-4 rounded-[8px] bg-[var(--phone-score)] p-3.5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                    Delivery Timeline
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-display text-[16px] font-medium leading-snug text-[var(--ink)]">
                      {active.timelineEstimate}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--signal-text)]" />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[10px] font-medium text-[var(--quiet)]">
                    <span>Delivery timeline</span>
                    <span>{active.workflow.length} phases: Discovery → Launch</span>
                  </div>
                  <div
                    className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]"
                    role="img"
                    aria-label={`${active.workflow.length}-phase delivery roadmap`}
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      style={{ width: roadmapWidthPct }}
                      className="h-1.5 origin-left rounded-full bg-[var(--signal)]"
                    />
                  </div>
                </div>

                {/* Toggle: Live UI vs Scope vs Phases */}
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[var(--ink)]">
                    {previewTab === "live"
                      ? "Live Preview"
                      : previewTab === "overview"
                      ? "Key Deliverables"
                      : "Delivery Phases"}
                  </span>
                  <div className="inline-flex rounded-[6px] bg-[var(--phone-metric)] p-0.5 text-[10px] font-semibold">
                    <button
                      type="button"
                      aria-pressed={previewTab === "live"}
                      onClick={() => {
                        setLockedByUser(true);
                        setPreviewTab("live");
                      }}
                      className={`cursor-pointer rounded-[5px] px-2 py-1 transition-colors ${
                        previewTab === "live"
                          ? "bg-[var(--phone-toggle)] text-[var(--ink)]"
                          : "text-[var(--quiet)]"
                      }`}
                    >
                      Live UI
                    </button>
                    <button
                      type="button"
                      aria-pressed={previewTab === "overview"}
                      onClick={() => {
                        setLockedByUser(true);
                        setPreviewTab("overview");
                      }}
                      className={`cursor-pointer rounded-[5px] px-2 py-1 transition-colors ${
                        previewTab === "overview"
                          ? "bg-[var(--phone-toggle)] text-[var(--ink)]"
                          : "text-[var(--quiet)]"
                      }`}
                    >
                      Scope
                    </button>
                    <button
                      type="button"
                      aria-pressed={previewTab === "workflow"}
                      onClick={() => {
                        setLockedByUser(true);
                        setPreviewTab("workflow");
                      }}
                      className={`cursor-pointer rounded-[5px] px-2 py-1 transition-colors ${
                        previewTab === "workflow"
                          ? "bg-[var(--phone-toggle)] text-[var(--ink)]"
                          : "text-[var(--quiet)]"
                      }`}
                    >
                      Phases
                    </button>
                  </div>
                </div>

                {/* Content inside screen */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${active.slug}-${previewTab}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-3 space-y-2"
                  >
                    {previewTab === "live" ? (
                      <ServiceLivePreview service={active} />
                    ) : previewTab === "overview" ? (
                      active.deliverables.map((del, dIdx) => (
                        <motion.div
                          key={del.title}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: dIdx * 0.045 }}
                          className="flex items-start gap-2 rounded-[6px] bg-[var(--phone-metric)] p-2.5"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-[var(--ink)]">
                              {del.title}
                            </div>
                            <div className="line-clamp-1 text-[11px] text-[var(--quiet)]">
                              {del.description}
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      active.workflow.map((w, wIdx) => (
                        <motion.div
                          key={w.step}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: wIdx * 0.045 }}
                          className="flex items-start gap-2.5 rounded-[6px] bg-[var(--phone-metric)] p-2.5"
                        >
                          <span className="text-xs font-semibold text-[var(--signal-text)]">
                            {w.step}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-[var(--ink)]">
                              {w.title}
                            </div>
                            <div className="line-clamp-1 text-[11px] text-[var(--quiet)]">
                              {w.detail}
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom inside-screen link */}
                <div className="mt-4 rounded-[6px] bg-[var(--paper-card)] p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                    Core Stack
                  </div>
                  <div className="mt-1 truncate text-xs font-medium text-[var(--ink)]">
                    {active.techStack.join(" · ")}
                  </div>
                  <Link
                    to={`/services/${active.slug}/`}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                  >
                    <span>Open {active.shortTitle} page</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Home bar */}
            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-[var(--line-strong)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
