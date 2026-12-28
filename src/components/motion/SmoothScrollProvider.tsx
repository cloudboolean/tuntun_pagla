import type Lenis from "lenis";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ensureGsapRegistered, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

declare global {
  interface Window {
    __cbLenis?: Lenis;
  }
}

/**
 * Whole-site inertial smooth scrolling powered by Lenis and synced directly to
 * GSAP's ticker & ScrollTrigger so every pinned/scrubbed animation glides at 60fps.
 */
export function SmoothScrollProvider() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;
    // Let native touch physics run naturally on coarse touch devices while keeping desktop inertial.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    ensureGsapRegistered();
    let cancelled = false;
    let tickerFn: ((time: number) => void) | null = null;
    let instance: Lenis | null = null;

    const handleHashClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || !instance) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      instance.scrollTo(target, { offset: -86, duration: 1.1 });
      window.history.replaceState(null, "", hash);
    };

    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          lerp: 0.13,
          smoothWheel: true,
          wheelMultiplier: 1,
          anchors: false,
        });

        instance = lenis;
        window.__cbLenis = lenis;

        lenis.on("scroll", ScrollTrigger.update);

        tickerFn = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);

        document.addEventListener("click", handleHashClick);
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      })
      .catch(() => {
        // Gracefully fall back to native scroll if Lenis fails to initialize.
      });

    return () => {
      cancelled = true;
      document.removeEventListener("click", handleHashClick);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (instance) {
        instance.destroy();
        if (window.__cbLenis === instance) {
          delete window.__cbLenis;
        }
      }
    };
  }, []);

  // Re-sync ScrollTrigger & Lenis measurements after client-side route transitions.
  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();
    const timer = window.setTimeout(() => {
      window.__cbLenis?.resize();
      ScrollTrigger.refresh();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
