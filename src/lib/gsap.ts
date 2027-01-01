import { useEffect, type DependencyList, type RefObject } from "react";

type GsapInstance = typeof import("gsap").default;
type ScrollTriggerInstance = typeof import("gsap/ScrollTrigger").ScrollTrigger;

export interface LoadedGsap {
  gsap: GsapInstance;
  ScrollTrigger: ScrollTriggerInstance;
}

let cachedPromise: Promise<LoadedGsap> | null = null;
let fontsRefreshBound = false;

/**
 * Dynamically imports GSAP + ScrollTrigger on demand (after first paint / user interaction)
 * so ~180 KiB of scroll animation code is never parsed or executed during critical page load.
 */
export function loadGsap(): Promise<LoadedGsap> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("GSAP is browser-only"));
  }
  if (!cachedPromise) {
    cachedPromise = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapMod, stMod]) => {
        const gsap = gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        if (!fontsRefreshBound && typeof document !== "undefined") {
          fontsRefreshBound = true;
          let refreshTimer: number | null = null;
          const scheduleRefresh = () => {
            if (refreshTimer !== null) window.clearTimeout(refreshTimer);
            refreshTimer = window.setTimeout(() => {
              refreshTimer = null;
              ScrollTrigger.refresh();
              window.__cbLenis?.resize();
            }, 90);
          };

          document.fonts?.ready
            .then(() => {
              ScrollTrigger.refresh();
            })
            .catch(() => {});

          document.addEventListener("contentvisibilityautostatechange", scheduleRefresh, {
            passive: true,
          });
        }

        return { gsap, ScrollTrigger };
      }
    );
  }
  return cachedPromise;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Deferred GSAP context hook: does zero work until `enabled` is true (e.g. `useIdleReady()`),
 * dynamically loads GSAP + ScrollTrigger, scopes animations to `scopeRef`, and reverts cleanly.
 */
export function useDeferredGsap(
  setup: (gsap: GsapInstance, ScrollTrigger: ScrollTriggerInstance) => void | (() => void),
  scopeRef: RefObject<Element | null>,
  enabled: boolean,
  deps: DependencyList = []
): void {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    let cancelled = false;
    let ctx: ReturnType<GsapInstance["context"]> | null = null;
    let extraCleanup: void | (() => void);

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled || !scopeRef.current) return;
        ctx = gsap.context(() => {
          extraCleanup = setup(gsap, ScrollTrigger);
        }, scopeRef.current);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (typeof extraCleanup === "function") extraCleanup();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps]);
}
