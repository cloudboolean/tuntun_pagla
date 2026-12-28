import { useEffect, useId, useRef, useState, Fragment, type KeyboardEvent } from "react";
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, ChevronRight, Pause, Play, Rocket, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { prefersReducedMotion } from "@/lib/gsap";
import "@/styles/explainer.css";

const DURATION_SECONDS = 28;

const BEATS = [
  { id: 0, start: 0, end: 7, label: "Problem" },
  { id: 1, start: 7, end: 15, label: "What We Build" },
  { id: 2, start: 15, end: 22, label: "How We Deliver" },
  { id: 3, start: 22, end: 28, label: "Outcome" },
] as const;

const SPRINT_GATES = [
  { tag: "Scope", title: "Discovery", desc: "Scope & 48h written proposal.", status: "Scoping build" },
  { tag: "Design", title: "Architecture", desc: "Schema, APIs & UI locked.", status: "Locking schema" },
  { tag: "Build", title: "Staging Demo", desc: "Working build every 2 weeks.", status: "Staging active" },
  { tag: "Security", title: "OWASP Hardening", desc: "Audits, tests & QA gates.", status: "Hardening QA" },
  { tag: "Release", title: "Zero-Downtime Release", desc: "CI/CD cutover & monitoring.", status: "v2.4 deployed ✓" },
] as const;

interface ExplainerSnapshot {
  activeBeat: number;
  beat1Retries: number;
  cursorState: "idle" | "hover" | "click";
  autoSyncActive: boolean;
  invoiceCount: number;
  litGatesCount: number;
  currentGateIdx: number;
  deployText: string;
}

function computeSnapshot(elapsed: number, manualSyncOverride: boolean | null): ExplainerSnapshot {
  let activeBeat = BEATS.length - 1;
  for (let i = 0; i < BEATS.length; i++) {
    if (elapsed >= BEATS[i].start && elapsed < BEATS[i].end) {
      activeBeat = i;
      break;
    }
  }

  const beat1Retries = elapsed < 7 ? 2 + Math.floor((elapsed / 7) * 3) : 2;

  let cursorState: "idle" | "hover" | "click" = "idle";
  let autoSyncActive = false;

  if (elapsed >= 7 && elapsed < 15) {
    const local = elapsed - 7;
    if (local > 2.2 && local < 3.1) {
      cursorState = "hover";
    } else if (local >= 3.1 && local < 3.45) {
      cursorState = "click";
      autoSyncActive = true;
    } else if (local >= 3.45) {
      cursorState = "hover";
      autoSyncActive = true;
    }
  }

  const syncOn = manualSyncOverride ?? autoSyncActive;

  let invoiceCount = 412;
  if (elapsed >= 7 && elapsed < 15) {
    const local = elapsed - 7;
    if (syncOn) {
      const surgeStart = local >= 3.1 ? 3.1 : 0;
      invoiceCount = 419 + Math.floor(Math.max(0, local - surgeStart) * 4.6);
    } else {
      invoiceCount = 412 + Math.floor(local * 2.2);
    }
  } else if (syncOn) {
    invoiceCount = 432;
  }

  let pipelineRatio = 0;
  if (elapsed >= 22) {
    pipelineRatio = 1;
  } else if (elapsed >= 15) {
    pipelineRatio = Math.max(0, Math.min(1, (elapsed - 15) / 6.2));
  }

  const litGatesCount =
    elapsed < 15 ? 0 : Math.min(SPRINT_GATES.length, Math.floor(pipelineRatio * 5 + 0.35));
  const currentGateIdx =
    elapsed < 15 || litGatesCount >= SPRINT_GATES.length
      ? -1
      : Math.max(0, Math.min(SPRINT_GATES.length - 1, litGatesCount));
  const activeGateIdx = Math.max(0, Math.min(SPRINT_GATES.length - 1, litGatesCount - 1));
  const deployText = litGatesCount >= 5 ? "v2.4 deployed" : SPRINT_GATES[activeGateIdx].status;

  return {
    activeBeat,
    beat1Retries,
    cursorState,
    autoSyncActive,
    invoiceCount,
    litGatesCount,
    currentGateIdx,
    deployText,
  };
}

function sameSnapshot(a: ExplainerSnapshot, b: ExplainerSnapshot): boolean {
  return (
    a.activeBeat === b.activeBeat &&
    a.beat1Retries === b.beat1Retries &&
    a.cursorState === b.cursorState &&
    a.autoSyncActive === b.autoSyncActive &&
    a.invoiceCount === b.invoiceCount &&
    a.litGatesCount === b.litGatesCount &&
    a.currentGateIdx === b.currentGateIdx &&
    a.deployText === b.deployText
  );
}

export function TechnologyExplainerStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const elapsedRef = useRef(0);
  const manualSyncRef = useRef<boolean | null>(null);

  const uid = useId().replace(/:/g, "");
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reducedMotion = hydrated && (Boolean(prefersReduced) || prefersReducedMotion());

  const leftGradId = `cbx-rib-left-${uid}`;
  const rightGradId = `cbx-rib-right-${uid}`;

  const [inView, setInView] = useState(false);
  const [userPlayOverride, setUserPlayOverride] = useState<boolean | null>(null);
  const [manualSyncOverride, setManualSyncOverride] = useState<boolean | null>(null);
  const [snap, setSnap] = useState<ExplainerSnapshot>(() => computeSnapshot(0, null));

  manualSyncRef.current = manualSyncOverride;

  // Default to still when prefers-reduced-motion is active; allow explicit play/pause override
  const isPlaying = userPlayOverride !== null ? userPlayOverride : !reducedMotion;
  const shouldTick = hydrated && inView && isPlaying;

  // Observe viewport intersection so offscreen explainer consumes 0 CPU during initial load
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !inView) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    el.style.setProperty("--cbx-px", nx.toFixed(3));
    el.style.setProperty("--cbx-py", ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--cbx-px", "0");
    el.style.setProperty("--cbx-py", "0");
  };

  const syncProgressDom = (sec: number) => {
    if (progressFillRef.current) {
      const ratio = Math.max(0, Math.min(1, sec / DURATION_SECONDS));
      progressFillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  // Lightweight RAF loop: ONLY runs while visible & playing, updates progress bar directly via GPU
  // transform, and triggers React state ONLY when discrete visual milestones actually change.
  useEffect(() => {
    if (!shouldTick) return;
    let rafId = 0;
    let lastTs: number | null = null;

    const tick = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.1, (ts - lastTs) / 1000);
      lastTs = ts;

      const nextElapsed = elapsedRef.current + dt;
      elapsedRef.current = nextElapsed >= DURATION_SECONDS ? 0 : nextElapsed;
      syncProgressDom(elapsedRef.current);

      const nextSnap = computeSnapshot(elapsedRef.current, manualSyncRef.current);
      setSnap((prev) => (sameSnapshot(prev, nextSnap) ? prev : nextSnap));

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldTick]);

  // Keep discrete snapshot updated immediately when user manually toggles sync
  useEffect(() => {
    const nextSnap = computeSnapshot(elapsedRef.current, manualSyncOverride);
    setSnap((prev) => (sameSnapshot(prev, nextSnap) ? prev : nextSnap));
  }, [manualSyncOverride]);

  const {
    activeBeat,
    beat1Retries,
    cursorState,
    autoSyncActive,
    invoiceCount,
    litGatesCount,
    currentGateIdx,
    deployText,
  } = snap;

  const syncOn = manualSyncOverride ?? autoSyncActive;
  const animateSvgs = shouldTick;

  const jumpToBeat = (beatIndex: number) => {
    setManualSyncOverride(null);
    const targetTime = BEATS[beatIndex].start + 0.05;
    elapsedRef.current = targetTime;
    syncProgressDom(targetTime);
    setSnap(computeSnapshot(targetTime, null));
  };

  const jumpToGate = (gateIdx: number) => {
    setManualSyncOverride(null);
    const gateTime = 15 + ((gateIdx + 0.5) / 5) * 6.2;
    elapsedRef.current = gateTime;
    syncProgressDom(gateTime);
    setSnap(computeSnapshot(gateTime, null));
  };

  const handleReplay = () => {
    setManualSyncOverride(null);
    elapsedRef.current = 0;
    syncProgressDom(0);
    setSnap(computeSnapshot(0, null));
    setUserPlayOverride(true);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = BEATS.length;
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
      jumpToBeat(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-explainer-stage="true"
      className={`cbx-stage ${!shouldTick ? "cbx-paused" : ""}`}
      aria-label="Interactive CloudBoolean architecture overview"
    >
      <div className="cbx-ambient-wash" aria-hidden="true" />
      <div className="cbx-grid" aria-hidden="true" />

      {/* Shared SVG gradients for the CloudBoolean ribbon inside Beats 2 and 4 */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id={leftGradId} x1="12" y1="14" x2="36" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="48%" stopColor="#1D6FD6" />
            <stop offset="100%" stopColor="#0B2E6B" />
          </linearGradient>
          <linearGradient id={rightGradId} x1="52" y1="50" x2="28" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60B5FF" />
            <stop offset="52%" stopColor="#1565C0" />
            <stop offset="100%" stopColor="#0D3B82" />
          </linearGradient>
        </defs>
      </svg>

      <div className="cbx-inner">
        {/* Clean Editorial Header + Accessible Pause / Replay Controls */}
        <div className="cbx-hud-top">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-5 rounded-full bg-[var(--signal)]" aria-hidden="true" />
            <span className="font-display text-sm font-semibold tracking-[-0.01em] text-[var(--ink)] sm:text-base">
              How we work
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-dark)]">
              {BEATS[activeBeat]?.label}
            </div>
            <button
              type="button"
              onClick={() => setUserPlayOverride((prev) => !(prev ?? !reducedMotion))}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? "Pause overview animation" : "Play overview animation"}
              title={isPlaying ? "Pause overview" : "Play overview"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay overview from chapter one"
              title="Replay overview"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive 4-Beat Stage */}
        <div className="cbx-viewport">
          {/* BEAT 1: PROBLEM (0–7s) */}
          <div
            id={`cbx-panel-0-${uid}`}
            role="tabpanel"
            aria-labelledby={`cbx-tab-0-${uid}`}
            aria-hidden={activeBeat !== 0}
            inert={activeBeat !== 0}
            className={`cbx-scene ${activeBeat === 0 ? "cbx-active" : activeBeat > 0 ? "cbx-exiting" : ""}`}
          >
            <div className="cbx-b1-left">
              <div className="cbx-eyebrow">
                <span>The Problem</span>
              </div>
              <h2 className="cbx-headline">
                <span className="cbx-mask-line">
                  <span>Three systems.</span>
                </span>
                <span className="cbx-mask-line">
                  <span>Zero sync.</span>
                </span>
              </h2>
              <p className="cbx-subcopy">
                Orders, billing, and customer updates get re-typed across disconnected tools—creating delays and duplicate errors.
              </p>
              <div className="cbx-dup-badge">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{beat1Retries} duplicate entries detected</span>
              </div>
            </div>

            <div className="cbx-b1-right">
              <svg className="cbx-b1-svg" viewBox="0 0 560 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                {/* Faint disconnected radar rings around the failed sync point */}
                <circle
                  cx="275"
                  cy="168"
                  r="54"
                  fill="none"
                  stroke="#DC2626"
                  strokeOpacity="0.14"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="275"
                  cy="168"
                  r="96"
                  fill="none"
                  stroke="#C88A2E"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                />

                {/* Curved dashed wires converging toward the broken center */}
                <path
                  d="M 142 86 Q 214 102 252 150"
                  stroke="#C88A2E"
                  strokeWidth="2.1"
                  className="cbx-broken-wire"
                  fill="none"
                />
                <path
                  d="M 432 108 Q 352 118 298 152"
                  stroke="#DC2626"
                  strokeWidth="2.1"
                  className="cbx-broken-wire"
                  fill="none"
                />
                <path
                  d="M 248 282 Q 262 232 272 192"
                  stroke="#DC2626"
                  strokeWidth="2.1"
                  className="cbx-broken-wire"
                  fill="none"
                />

                {/* Traveling data packets stalling at the central conflict hub (only while visible & playing) */}
                {animateSvgs && (
                  <>
                    <circle r="4.5" fill="#D49B38">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path="M 142 86 Q 214 102 252 150" />
                      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                    <circle r="4.5" fill="#DC2626">
                      <animateMotion dur="1.65s" begin="0.45s" repeatCount="indefinite" path="M 432 108 Q 352 118 298 152" />
                      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="1.65s" begin="0.45s" repeatCount="indefinite" />
                    </circle>
                    <circle r="4.5" fill="#DC2626">
                      <animateMotion dur="1.95s" begin="0.9s" repeatCount="indefinite" path="M 248 282 Q 262 232 272 192" />
                      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="1.95s" begin="0.9s" repeatCount="indefinite" />
                    </circle>

                    {/* Expanding conflict shockwave ring */}
                    <circle cx="275" cy="168" r="18" fill="none" stroke="#DC2626" strokeWidth="1.5">
                      <animate attributeName="r" values="18;38" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.48;0" dur="2s" repeatCount="indefinite" />
                    </circle>
                  </>
                )}
              </svg>

              {/* Center Conflict Node */}
              <div className="cbx-b1-break-hub" aria-hidden="true">
                <span className="cbx-b1-break-x">✕</span>
                <span>No sync</span>
              </div>

              <div className="cbx-card cbx-iso-float cbx-b1-card-1">
                <div className="cbx-tool-icon bg-[#fbf1df] text-[#854506]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 3v18" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="cbx-tool-title">Spreadsheets / ERP</div>
                  <div className="cbx-tool-meta text-[#854506]">Manual CSV · v4_final</div>
                  <div className="cbx-mini-bar">
                    <span className="cbx-mini-fill-amber" />
                  </div>
                </div>
                <span className="cbx-warn-dot cbx-warn-amber" aria-hidden="true" />
              </div>

              <div className="cbx-card cbx-iso-float cbx-b1-card-2">
                <div className="cbx-tool-icon bg-[#feecec] text-[#b91c1c]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="cbx-tool-title">WhatsApp / Email</div>
                  <div className="cbx-tool-meta text-[#b91c1c]">4 unlogged handoffs</div>
                  <div className="cbx-mini-pill-red">Delayed reply</div>
                </div>
                <span className="cbx-warn-dot cbx-warn-red" aria-hidden="true" />
              </div>

              <div className="cbx-card cbx-iso-float cbx-b1-card-3">
                <div className="cbx-tool-icon bg-[#feecec] text-[#b91c1c]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="cbx-tool-title">Legacy Admin</div>
                  <div className="cbx-tool-meta text-[#b91c1c]">Out of sync · No API</div>
                  <div className="cbx-mini-pill-red">Stock mismatch</div>
                </div>
                <span className="cbx-warn-dot cbx-warn-red" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* BEAT 2: WHAT WE BUILD (7–15s) */}
          <div
            id={`cbx-panel-1-${uid}`}
            role="tabpanel"
            aria-labelledby={`cbx-tab-1-${uid}`}
            aria-hidden={activeBeat !== 1}
            inert={activeBeat !== 1}
            className={`cbx-scene cbx-b2-scene ${
              activeBeat === 1 ? "cbx-active" : activeBeat > 1 ? "cbx-exiting" : ""
            }`}
          >
            <div className="cbx-b2-header">
              <div className="cbx-eyebrow">
                <span>What We Build</span>
              </div>
              <h2 className="cbx-headline mb-0">
                <span className="cbx-mask-line">
                  <span>One stack.</span>
                </span>
                <span className="cbx-mask-line">
                  <span>Synced live.</span>
                </span>
              </h2>
            </div>

            <div className="cbx-b2-stage">
              <svg className="cbx-b2-svg" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 500 150 C 410 150, 390 78, 300 78" stroke="#1565C0" strokeWidth="2.2" fill="none" className={`cbx-b2-wire ${syncOn ? "cbx-wire-fast" : ""}`} opacity={syncOn ? 0.8 : 0.55} />
                <path d="M 500 150 C 410 150, 390 222, 300 222" stroke="#C88A2E" strokeWidth="2.2" fill="none" className={`cbx-b2-wire ${syncOn ? "cbx-wire-fast" : ""}`} opacity={syncOn ? 0.85 : 0.6} />
                <path d="M 500 150 C 590 150, 610 150, 700 150" stroke="#15803D" strokeWidth="2.2" fill="none" className={`cbx-b2-wire ${syncOn ? "cbx-wire-fast" : ""}`} opacity={syncOn ? 0.85 : 0.6} />
                {animateSvgs && (
                  <>
                    <circle r="5.5" fill="#1565C0">
                      <animateMotion dur="2s" repeatCount="indefinite" path="M 500 150 C 410 150, 390 78, 300 78" />
                    </circle>
                    <circle r="5.5" fill="#D49B38">
                      <animateMotion dur="2s" begin="0.55s" repeatCount="indefinite" path="M 500 150 C 410 150, 390 222, 300 222" />
                    </circle>
                    <circle r="5.5" fill="#16A34A">
                      <animateMotion dur="1.9s" begin="1.1s" repeatCount="indefinite" path="M 500 150 C 590 150, 610 150, 700 150" />
                    </circle>
                    {syncOn && (
                      <>
                        <circle r="4.5" fill="#16A34A">
                          <animateMotion dur="1.05s" repeatCount="indefinite" path="M 500 150 C 410 150, 390 78, 300 78" />
                        </circle>
                        <circle r="4.5" fill="#16A34A">
                          <animateMotion dur="1.05s" begin="0.35s" repeatCount="indefinite" path="M 500 150 C 410 150, 390 222, 300 222" />
                        </circle>
                        <circle r="4.5" fill="#16A34A">
                          <animateMotion dur="1s" begin="0.65s" repeatCount="indefinite" path="M 500 150 C 590 150, 610 150, 700 150" />
                        </circle>
                      </>
                    )}
                  </>
                )}
              </svg>

              <div className="cbx-pillar-col">
                <Link
                  to="/services/?pillar=Engineering"
                  tabIndex={activeBeat === 1 ? undefined : -1}
                  className="cbx-card cbx-pillar-card cbx-p1 group"
                >
                  <div className="cbx-pillar-head">
                    <span className="inline-flex items-center gap-1 cbx-pillar-title">
                      <span>Software</span>
                      <ArrowUpRight className="h-3 w-3 text-[var(--quiet)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" aria-hidden="true" />
                    </span>
                    <span className="cbx-pillar-tick">✓ Live</span>
                  </div>
                  <p className="cbx-pillar-desc">
                    ERP, CRM, SaaS, Flutter &amp; React Native apps engineered for daily ops.
                  </p>
                </Link>

                <Link
                  to={`/services/?pillar=${encodeURIComponent("Cloud & AI")}`}
                  tabIndex={activeBeat === 1 ? undefined : -1}
                  className="cbx-card cbx-pillar-card cbx-p2 group"
                >
                  <div className="cbx-pillar-head">
                    <span className="inline-flex items-center gap-1 cbx-pillar-title">
                      <span>Cloud &amp; AI</span>
                      <ArrowUpRight className="h-3 w-3 text-[var(--quiet)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" aria-hidden="true" />
                    </span>
                    <span className="cbx-pillar-tick">✓ Deployed</span>
                  </div>
                  <p className="cbx-pillar-desc">
                    Azure / AWS, Docker &amp; K8s CI/CD, private RAG &amp; BI dashboards.
                  </p>
                </Link>
              </div>

              <div className="cbx-hub-col">
                <div className={`cbx-hub-core ${syncOn ? "cbx-sync-burst" : ""}`}>
                  <svg className="h-[52%] w-[52%]" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path
                      d="M26.5 11 L13.5 24 C8.8 28.7 8.8 36.3 13.5 41 L26.5 54 C28 55.5 30.6 54.4 30.6 52.3 L30.6 43.2 C30.6 41.9 30.1 40.7 29.2 39.8 L22.1 32.7 C20.8 31.4 20.8 29.3 22.1 28 L33.4 16.7 C35 15.1 33.9 12.3 31.6 12.3 L29.2 12.3 C28.2 12.3 27.2 11.7 26.5 11 Z"
                      fill={`url(#${leftGradId})`}
                    />
                    <path
                      d="M37.5 53 L50.5 40 C55.2 35.3 55.2 27.7 50.5 23 L37.5 10 C36 8.5 33.4 9.6 33.4 11.7 L33.4 20.8 C33.4 22.1 33.9 23.3 34.8 24.2 L41.9 31.3 C43.2 32.6 43.2 34.7 41.9 36 L30.6 47.3 C29 48.9 30.1 51.7 32.4 51.7 L34.8 51.7 C35.8 51.7 36.8 52.3 37.5 53 Z"
                      fill={`url(#${rightGradId})`}
                    />
                  </svg>
                  <span className="cbx-hub-label">Core Hub</span>
                </div>

                <div className="cbx-hub-metrics">
                  <div className={`cbx-metric-chip ${syncOn ? "cbx-metric-highlight" : ""}`}>
                    Invoices: <span>{invoiceCount}</span>
                  </div>
                  <div className="cbx-metric-chip cbx-ok">
                    Branch Sync: {syncOn ? "Live" : "OK"}
                  </div>
                </div>
              </div>

              <div className="cbx-pillar-col">
                <div className="cbx-card cbx-pillar-card cbx-p3 group">
                  <Link
                    to={`/services/?pillar=${encodeURIComponent("Design & Growth")}`}
                    tabIndex={activeBeat === 1 ? undefined : -1}
                    className="block no-underline"
                  >
                    <div className="cbx-pillar-head">
                      <span className="inline-flex items-center gap-1 cbx-pillar-title">
                        <span>Growth</span>
                        <ArrowUpRight className="h-3 w-3 text-[var(--quiet)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" aria-hidden="true" />
                      </span>
                      <span className="cbx-pillar-tick">✓ Tracked</span>
                    </div>
                    <p className="cbx-pillar-desc">
                      UI/UX systems, SEO / GEO &amp; paid funnels wired straight to revenue.
                    </p>
                  </Link>

                  <button
                    type="button"
                    tabIndex={activeBeat === 1 ? undefined : -1}
                    onClick={() => setManualSyncOverride((prev) => !(prev ?? autoSyncActive))}
                    aria-pressed={syncOn}
                    className="cbx-sync-toggle-row"
                  >
                    <span>Live Auto-Sync</span>
                    <span className={`cbx-toggle-track ${syncOn ? "cbx-on" : ""}`}>
                      <span className="cbx-toggle-knob" />
                    </span>
                    <svg
                      className={`cbx-demo-cursor ${
                        cursorState === "hover"
                          ? "cbx-hover"
                          : cursorState === "click"
                            ? "cbx-click"
                            : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="#16181D"
                      aria-hidden="true"
                    >
                      <path d="M4 2l16 10-7 2-3 7z" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BEAT 3: HOW WE DELIVER (15–22s) */}
          <div
            id={`cbx-panel-2-${uid}`}
            role="tabpanel"
            aria-labelledby={`cbx-tab-2-${uid}`}
            aria-hidden={activeBeat !== 2}
            inert={activeBeat !== 2}
            className={`cbx-scene cbx-b3-scene ${
              activeBeat === 2 ? "cbx-active" : activeBeat > 2 ? "cbx-exiting" : ""
            }`}
          >
            <div className="cbx-b3-top">
              <div>
                <div className="cbx-eyebrow">
                  <span>How We Deliver</span>
                </div>
                <h2 className="cbx-headline mb-0">
                  <span className="cbx-mask-line">
                    <span>Shipped in</span>
                  </span>
                  <span className="cbx-mask-line">
                    <span>two-week sprints.</span>
                  </span>
                </h2>
              </div>

              <div className="cbx-deploy-pill">
                {litGatesCount >= 5 ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ade80]" aria-hidden="true" />
                ) : (
                  <Rocket className="h-3.5 w-3.5 shrink-0 text-[var(--signal-bright)]" aria-hidden="true" />
                )}
                <span>{deployText}</span>
              </div>
            </div>

            <div className="cbx-pipeline-wrap">
              <div className="cbx-gates-flow">
                {SPRINT_GATES.map((gate, i) => {
                  const lit = i < litGatesCount;
                  const isCurrent = i === currentGateIdx;
                  const isLast = i === SPRINT_GATES.length - 1;
                  return (
                    <Fragment key={gate.title}>
                      <button
                        type="button"
                        tabIndex={activeBeat === 2 ? undefined : -1}
                        onClick={() => jumpToGate(i)}
                        className={`cbx-card cbx-gate-card ${lit ? "cbx-lit" : ""} ${
                          isCurrent ? "cbx-current" : ""
                        } ${isLast ? "cbx-gate-card-last" : ""}`}
                      >
                        <div className="cbx-gate-top">
                          <span className="cbx-gate-num">{gate.tag}</span>
                          <span className="cbx-gate-check" aria-hidden="true">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                        </div>
                        <div className="cbx-gate-title">{gate.title}</div>
                        <div className="cbx-gate-desc">{gate.desc}</div>
                        <div className="cbx-gate-bar">
                          <span />
                        </div>
                      </button>

                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className={`cbx-gate-arrow ${
                            lit ? "cbx-arrow-lit" : isCurrent ? "cbx-arrow-active" : ""
                          }`}
                        >
                          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                        </span>
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          {/* BEAT 4: OUTCOME & TRUST (22–28s) */}
          <div
            id={`cbx-panel-3-${uid}`}
            role="tabpanel"
            aria-labelledby={`cbx-tab-3-${uid}`}
            aria-hidden={activeBeat !== 3}
            inert={activeBeat !== 3}
            className={`cbx-scene cbx-b4-scene ${activeBeat === 3 ? "cbx-active" : ""}`}
          >
            <div className="cbx-b4-emblem-stage" aria-hidden="true">
              <div className="cbx-b4-halo" />
              <div className="cbx-b4-emblem-wrap">
                <svg className="h-[72%] w-[72%]" viewBox="0 0 64 64" fill="none">
                  <path
                    d="M26.5 11 L13.5 24 C8.8 28.7 8.8 36.3 13.5 41 L26.5 54 C28 55.5 30.6 54.4 30.6 52.3 L30.6 43.2 C30.6 41.9 30.1 40.7 29.2 39.8 L22.1 32.7 C20.8 31.4 20.8 29.3 22.1 28 L33.4 16.7 C35 15.1 33.9 12.3 31.6 12.3 L29.2 12.3 C28.2 12.3 27.2 11.7 26.5 11 Z"
                    fill={`url(#${leftGradId})`}
                  />
                  <path
                    d="M37.5 53 L50.5 40 C55.2 35.3 55.2 27.7 50.5 23 L37.5 10 C36 8.5 33.4 9.6 33.4 11.7 L33.4 20.8 C33.4 22.1 33.9 23.3 34.8 24.2 L41.9 31.3 C43.2 32.6 43.2 34.7 41.9 36 L30.6 47.3 C29 48.9 30.1 51.7 32.4 51.7 L34.8 51.7 C35.8 51.7 36.8 52.3 37.5 53 Z"
                    fill={`url(#${rightGradId})`}
                  />
                </svg>
              </div>
            </div>

            <div className="cbx-eyebrow">
              <span>Outcome &amp; Trust</span>
            </div>

            <h2 className="cbx-headline mb-0">
              <span className="cbx-mask-line">
                <span>Built to scale.</span>
              </span>
              <span className="cbx-mask-line">
                <span>Yours to own.</span>
              </span>
            </h2>

            <div className="cbx-trust-row">
              <Link to="/terms/" tabIndex={activeBeat === 3 ? undefined : -1} className="cbx-trust-pill group">
                <span className="cbx-trust-check" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
                  </svg>
                </span>
                <span>100% IP &amp; Source Code Ownership</span>
              </Link>
              <Link to="/faq/" tabIndex={activeBeat === 3 ? undefined : -1} className="cbx-trust-pill group">
                <span className="cbx-trust-check" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
                  </svg>
                </span>
                <span>90-Day Post-Launch Warranty</span>
              </Link>
              <Link to="/contact/#inquiry-form" tabIndex={activeBeat === 3 ? undefined : -1} className="cbx-trust-pill group">
                <span className="cbx-trust-check" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
                  </svg>
                </span>
                <span>48h Architecture Proposal</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Flush Architectural Bottom Tabs + GPU Progress Bar */}
        <div className="cbx-hud-bottom">
          <div className="cbx-tabs-bar" role="tablist" aria-label="Architecture chapters">
            {BEATS.map((beat, i) => (
              <button
                key={beat.id}
                id={`cbx-tab-${i}-${uid}`}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={activeBeat === i}
                aria-controls={`cbx-panel-${i}-${uid}`}
                tabIndex={activeBeat === i ? 0 : -1}
                onClick={() => jumpToBeat(i)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className={`cbx-tab-btn ${activeBeat === i ? "cbx-tab-active" : ""}`}
              >
                {beat.label}
              </button>
            ))}
            <div className="cbx-progress-track" aria-hidden="true">
              <div
                ref={progressFillRef}
                className="cbx-progress-fill"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
