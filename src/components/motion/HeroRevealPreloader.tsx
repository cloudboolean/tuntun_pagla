import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

/**
 * Tunable configuration for the Minimal Hero Reveal initial-load preloader.
 * Runs briefly (~0.98s total) on fresh sessions (and explicit page reloads)
 * while keeping SSR HTML immediately indexable and accessible.
 */
export const HERO_REVEAL_CONFIG = {
  /** Session storage flag preventing replay on subsequent navigations in the same session. */
  sessionKey: "cb_hero_reveal_seen",
  /** Duration (s) for emblem pulse + directional wordmark unmask. */
  logoRevealDuration: 0.42,
  /** Delay (ms) before the curtain wipes upward & dissolves into the hero. */
  dissolveStartMs: 560,
  /** Duration (s) of the directional curtain wipe / dissolve exit. */
  dissolveDuration: 0.42,
  /** Unconditional failsafe unmount ceiling (ms) so hero content is never trapped. */
  failsafeUnmountMs: 1350,
} as const;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

let activeInCurrentLoad = false;

/** Allows HeroSection to subtly coordinate its entrance timing with the initial preloader. */
export function isHeroRevealPlaying(): boolean {
  return activeInCurrentLoad;
}

type RevealPhase = "idle" | "showing" | "exiting" | "done";

function isExplicitBrowserReload(): boolean {
  try {
    const entries = window.performance?.getEntriesByType?.("navigation");
    const nav = entries?.[0] as PerformanceNavigationTiming | undefined;
    return nav?.type === "reload";
  } catch {
    return false;
  }
}

/**
 * Minimal Hero Reveal preloader:
 * - Renders `null` during SSR so the hero is immediately indexable & visible without JS.
 * - Safe under React 19 StrictMode (persists sessionStorage only once exit begins).
 * - Plays once per initial browser session (and on explicit page reload); skips under
 *   `prefers-reduced-motion: reduce` and during SPA navigation / back-forward revisits.
 */
export function HeroRevealPreloader() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<RevealPhase>("idle");

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const reduced =
      prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      activeInCurrentLoad = false;
      setPhase("done");
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(HERO_REVEAL_CONFIG.sessionKey) === "1";
    } catch {
      // Continue cleanly in strict privacy modes where sessionStorage is blocked.
    }

    if (alreadySeen && !isExplicitBrowserReload()) {
      activeInCurrentLoad = false;
      setPhase("done");
      return;
    }

    activeInCurrentLoad = true;
    setPhase("showing");

    const dissolveTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(HERO_REVEAL_CONFIG.sessionKey, "1");
      } catch {
        // Ignore storage errors
      }
      setPhase("exiting");
      activeInCurrentLoad = false;
    }, HERO_REVEAL_CONFIG.dissolveStartMs);

    const finishTimer = window.setTimeout(
      () => {
        setPhase("done");
        activeInCurrentLoad = false;
      },
      HERO_REVEAL_CONFIG.dissolveStartMs + Math.round(HERO_REVEAL_CONFIG.dissolveDuration * 1000) + 60
    );

    const failsafeTimer = window.setTimeout(() => {
      setPhase("done");
      activeInCurrentLoad = false;
    }, HERO_REVEAL_CONFIG.failsafeUnmountMs);

    return () => {
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(failsafeTimer);
      activeInCurrentLoad = false;
    };
  }, [prefersReduced]);

  const isVisible = phase === "showing" || phase === "exiting";
  const isExiting = phase === "exiting";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cb-hero-reveal"
          data-hero-preloader="true"
          aria-hidden="true"
          initial={{ opacity: 1, y: "0%" }}
          animate={
            isExiting
              ? { opacity: 0.96, y: "-100%" }
              : { opacity: 1, y: "0%" }
          }
          exit={{ opacity: 0 }}
          transition={{
            y: {
              duration: HERO_REVEAL_CONFIG.dissolveDuration,
              ease: [0.76, 0, 0.24, 1],
            },
            opacity: {
              duration: HERO_REVEAL_CONFIG.dissolveDuration * 0.85,
              delay: isExiting ? 0.1 : 0,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className={`fixed inset-0 z-[110] flex items-center justify-center bg-[#0b1120] will-change-transform ${
            isExiting ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Diffused Studio Cobalt ambient aura on the dark obsidian curtain */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(48% 44% at 50% 48%, rgba(37, 99, 235, 0.2) 0%, rgba(11, 17, 32, 0) 74%)",
            }}
          />

          <motion.div
            animate={isExiting ? { opacity: 0, y: -14, scale: 0.97 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: HERO_REVEAL_CONFIG.dissolveDuration * 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            <div className="flex items-center gap-3.5">
              {/* Emblem subtle scale + opacity pulse */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: [0.8, 1.06, 1] }}
                transition={{
                  duration: HERO_REVEAL_CONFIG.logoRevealDuration,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/12 sm:h-14 sm:w-14"
              >
                <img
                  src={SITE_CONFIG.logoPath}
                  width={310}
                  height={360}
                  alt=""
                  className="h-7 w-7 object-contain sm:h-8 sm:w-8"
                />
              </motion.div>

              {/* Directional left-to-right clip-path wipe reveal for the wordmark */}
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.25, x: -8 }}
                animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1, x: 0 }}
                transition={{
                  duration: HERO_REVEAL_CONFIG.logoRevealDuration,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-baseline gap-1.5 whitespace-nowrap"
              >
                <span className="font-display text-2xl font-medium tracking-[-0.04em] text-[#f8fafc] sm:text-[32px]">
                  CloudBoolean
                  <span className="relative -top-[0.16em] ml-[1px] font-sans text-[0.65em] font-semibold tracking-normal text-[#93c5fd]">
                    ™
                  </span>
                </span>
                <span className="text-xs font-medium tracking-[-0.01em] text-[#94a3b8] sm:text-sm">
                  Technology
                </span>
              </motion.div>
            </div>

            {/* Crisp directional hairline sweep beneath logo */}
            <div className="mt-5 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: HERO_REVEAL_CONFIG.dissolveStartMs / 1000,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full origin-left bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#ebb04d]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
