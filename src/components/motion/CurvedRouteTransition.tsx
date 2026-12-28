import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CASE_STUDIES } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

interface RouteLabel {
  eyebrow: string;
  title: string;
}

const PRELOADED_CHUNKS = new Set<string>();

function preloadRouteChunk(pathname: string): void {
  const norm = normalizePath(pathname);
  let key = "home";
  let load: (() => Promise<unknown>) | null = null;

  if (norm === "/") {
    key = "home";
    load = () => import("@/pages/HomePage");
  } else if (norm === "/services/") {
    key = "services";
    load = () => import("@/pages/ServicesPage");
  } else if (norm.startsWith("/services/")) {
    key = "service-detail";
    load = () => import("@/pages/ServiceDetailPage");
  } else if (norm === "/work/" || norm === "/portfolio/") {
    key = "work";
    load = () => import("@/pages/WorkPage");
  } else if (norm.startsWith("/work/")) {
    key = "case-study";
    load = () => import("@/pages/CaseStudyDetailPage");
  } else if (norm === "/about/") {
    key = "about";
    load = () => import("@/pages/AboutPage");
  } else if (norm === "/testimonials/") {
    key = "testimonials";
    load = () => import("@/pages/TestimonialsPage");
  } else if (norm === "/faq/") {
    key = "faq";
    load = () => import("@/pages/FaqPage");
  } else if (norm === "/contact/") {
    key = "contact";
    load = () => import("@/pages/ContactPage");
  }

  if (!load || PRELOADED_CHUNKS.has(key)) return;
  PRELOADED_CHUNKS.add(key);
  load().catch(() => {
    PRELOADED_CHUNKS.delete(key);
  });
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

function resolveRouteLabel(pathname: string): RouteLabel {
  const norm = normalizePath(pathname);

  if (norm === "/") {
    return { eyebrow: "CLOUDBOOLEAN TECHNOLOGY", title: "Home" };
  }
  if (norm === "/services/") {
    return { eyebrow: "EIGHT FOCUSED PRACTICES", title: "Services" };
  }
  if (norm === "/work/" || norm === "/portfolio/") {
    return { eyebrow: "SHIPPED SYSTEMS", title: "Selected Work" };
  }
  if (norm === "/about/") {
    return { eyebrow: "PROCESS & VALUES", title: "About CloudBoolean" };
  }
  if (norm === "/testimonials/") {
    return { eyebrow: "PRODUCTION PARTNERS", title: "Client Testimonials" };
  }
  if (norm === "/faq/") {
    return { eyebrow: "CLEAR ANSWERS", title: "FAQ" };
  }
  if (norm === "/contact/") {
    return { eyebrow: "1-BUSINESS-DAY REPLY", title: "Start a Project" };
  }
  if (norm === "/privacy/") {
    return { eyebrow: "LEGAL", title: "Privacy Policy" };
  }
  if (norm === "/terms/") {
    return { eyebrow: "LEGAL", title: "Terms of Service" };
  }
  if (norm === "/site-map/" || norm === "/sitemap/") {
    return { eyebrow: "DIRECTORY", title: "Sitemap" };
  }

  if (norm.startsWith("/services/")) {
    const slug = norm.replace(/^\/services\//, "").replace(/\/$/, "");
    const found = SERVICES.find((s) => s.slug === slug);
    if (found) {
      return { eyebrow: found.pillar.toUpperCase(), title: found.shortTitle };
    }
  }

  if (norm.startsWith("/work/")) {
    const slug = norm.replace(/^\/work\//, "").replace(/\/$/, "");
    const found = CASE_STUDIES.find((c) => c.slug === slug);
    if (found) {
      return { eyebrow: `${found.code} · ${found.category.toUpperCase()}`, title: found.title };
    }
  }

  const last = norm.split("/").filter(Boolean).pop() ?? "CloudBoolean";
  const titled = last
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
  return { eyebrow: "CLOUDBOOLEAN", title: titled };
}

/**
 * Osmo Supply / Dennis Snellenberg–style Curved Obsidian Veil page transition:
 * Intercepts internal cross-route link clicks globally, sweeps a curved obsidian
 * curtain rimmed with a soft CloudBoolean Cobalt glow upward across the viewport,
 * stamps the destination title while React Router swaps invisibly behind it, and
 * lifts away cleanly off the top edge.
 */
export function CurvedRouteTransition() {
  const location = useLocation();
  const navigate = useNavigate();

  const veilRef = useRef<HTMLDivElement>(null);
  const topCurveRef = useRef<HTMLDivElement>(null);
  const bottomCurveRef = useRef<HTMLDivElement>(null);
  const labelWrapRef = useRef<HTMLDivElement>(null);

  const phaseRef = useRef<"idle" | "entering" | "holding" | "exiting">("idle");
  const safetyTimerRef = useRef<number | null>(null);
  const exitDelayRef = useRef<number | null>(null);

  const [label, setLabel] = useState<RouteLabel>({
    eyebrow: "CLOUDBOOLEAN TECHNOLOGY",
    title: "Home",
  });

  const clearTimers = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (exitDelayRef.current !== null) {
      window.clearTimeout(exitDelayRef.current);
      exitDelayRef.current = null;
    }
  }, []);

  const playExit = useCallback(() => {
    if (phaseRef.current !== "holding") return;
    clearTimers();
    phaseRef.current = "exiting";

    const veil = veilRef.current;
    const bottomCurve = bottomCurveRef.current;
    const labelWrap = labelWrapRef.current;
    const incomingMain = document.getElementById("main-content");

    if (!veil) {
      phaseRef.current = "idle";
      return;
    }

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        // Prepare the newly arrived page to glide gently upward into focus as the veil lifts
        if (incomingMain) {
          gsap.set(incomingMain, { y: 20, opacity: 0.78, scale: 0.992, force3D: true });
        }

        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(veil, { visibility: "hidden", yPercent: 108, force3D: true });
            if (topCurveRef.current) gsap.set(topCurveRef.current, { scaleY: 1, force3D: true });
            if (bottomCurve) gsap.set(bottomCurve, { scaleY: 0, force3D: true });
            if (incomingMain) gsap.set(incomingMain, { clearProps: "transform,opacity" });
            phaseRef.current = "idle";
            window.requestAnimationFrame(() => {
              ScrollTrigger.refresh();
            });
          },
        });

        if (labelWrap) {
          tl.to(
            labelWrap,
            {
              y: -18,
              opacity: 0,
              duration: 0.18,
              ease: "power2.in",
              force3D: true,
            },
            0
          );
        }

        if (bottomCurve) {
          tl.fromTo(
            bottomCurve,
            { scaleY: 0, force3D: true },
            {
              scaleY: 1,
              duration: 0.22,
              ease: "power2.out",
              force3D: true,
            },
            0.04
          );
        }

        tl.to(
          veil,
          {
            yPercent: -115,
            duration: 0.42,
            ease: "power4.inOut",
            force3D: true,
          },
          0.06
        );

        if (incomingMain) {
          tl.to(
            incomingMain,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.4,
              ease: "power3.out",
              force3D: true,
            },
            0.14
          );
        }
      })
      .catch(() => {
        veil.style.visibility = "hidden";
        phaseRef.current = "idle";
      });
  }, [clearTimers]);

  // Trigger veil lift once React Router commits the incoming route
  useEffect(() => {
    if (phaseRef.current !== "holding") return;
    clearTimers();
    exitDelayRef.current = window.setTimeout(() => {
      playExit();
    }, 115);
  }, [location.pathname, clearTimers, playExit]);

  // Global document capture interceptor for internal cross-page navigation
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (prefersReducedMotion()) return;
      if (phaseRef.current !== "idle") {
        event.preventDefault();
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;

      const currentNorm = normalizePath(window.location.pathname);
      const nextNorm = normalizePath(targetUrl.pathname);

      // Same-page hash / query filter navigation -> let React Router & Lenis handle directly
      if (currentNorm === nextNorm) return;

      // Prevent immediate React Router navigation so the curved veil sweeps in first,
      // while allowing React onClick menu/modal close handlers to run normally.
      event.preventDefault();

      const veil = veilRef.current;
      const topCurve = topCurveRef.current;
      const bottomCurve = bottomCurveRef.current;
      const labelWrap = labelWrapRef.current;

      const destPath = `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;

      if (!veil) {
        navigate(destPath);
        return;
      }

      setLabel(resolveRouteLabel(targetUrl.pathname));
      phaseRef.current = "entering";
      clearTimers();

      loadGsap()
        .then(({ gsap }) => {
          gsap.set(veil, { visibility: "visible", yPercent: 108 });
          if (topCurve) gsap.set(topCurve, { scaleY: 1 });
          if (bottomCurve) gsap.set(bottomCurve, { scaleY: 0 });
          if (labelWrap) gsap.set(labelWrap, { y: 20, opacity: 0 });

          const enterTl = gsap.timeline({
            onComplete: () => {
              phaseRef.current = "holding";
              const outgoingMain = document.getElementById("main-content");
              if (outgoingMain) gsap.set(outgoingMain, { clearProps: "transform,opacity" });
              navigate(destPath);
              // Safety release in case a redirect keeps pathname unchanged
              safetyTimerRef.current = window.setTimeout(() => {
                if (phaseRef.current === "holding") {
                  playExit();
                }
              }, 750);
            },
          });

          // Gently recede the outgoing page in depth while the curved veil sweeps over it
          const outgoingMain = document.getElementById("main-content");
          if (outgoingMain) {
            enterTl.to(
              outgoingMain,
              {
                scale: 0.98,
                opacity: 0.76,
                duration: 0.3,
                ease: "power3.inOut",
                force3D: true,
              },
              0
            );
          }

          enterTl.to(
            veil,
            {
              yPercent: 0,
              duration: 0.34,
              ease: "power4.inOut",
              force3D: true,
            },
            0
          );

          if (topCurve) {
            enterTl.to(
              topCurve,
              {
                scaleY: 0,
                duration: 0.26,
                ease: "power3.out",
                force3D: true,
              },
              0.1
            );
          }

          if (labelWrap) {
            enterTl.to(
              labelWrap,
              {
                y: 0,
                opacity: 1,
                duration: 0.24,
                ease: "power3.out",
                force3D: true,
              },
              0.12
            );
          }
        })
        .catch(() => {
          phaseRef.current = "idle";
          navigate(destPath);
        });
    };

    const handleHoverPreload = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.origin === window.location.origin) {
          preloadRouteChunk(url.pathname);
        }
      } catch {
        // Ignore invalid URLs
      }
    };

    document.addEventListener("click", handleClick, true);
    document.addEventListener("mouseover", handleHoverPreload, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("mouseover", handleHoverPreload);
      clearTimers();
    };
  }, [navigate, clearTimers, playExit]);

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1120] will-change-transform"
      style={{ visibility: "hidden", transform: "translateY(108%)" }}
    >
      {/* Top Curved Leading Horizon Edge (sweeps in from bottom with soft Cobalt rim glow) */}
      <div
        ref={topCurveRef}
        className="pointer-events-none absolute -inset-x-[12%] -top-16 h-20 origin-bottom rounded-t-[100%] bg-[#0b1120] shadow-[0_-18px_52px_-4px_rgba(37,99,235,0.55)] will-change-transform sm:-top-24 sm:h-28"
      >
        <div
          className="absolute inset-x-[20%] top-0 h-[2px] rounded-full opacity-80 blur-[1px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(147,197,253,0.85) 38%, rgba(255,255,255,0.95) 50%, rgba(147,197,253,0.85) 62%, transparent 100%)",
          }}
        />
      </div>

      {/* Subtle Ambient Cobalt Glow inside Obsidian Veil */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 50%, rgba(37, 99, 235, 0.2) 0%, rgba(11, 17, 32, 0) 70%)",
        }}
      />

      {/* Centered Destination Route Title Stamp */}
      <div ref={labelWrapRef} className="relative z-10 px-6 text-center will-change-transform">
        <div className="inline-flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-blue-300/90">
          <span className="h-[1.5px] w-5 rounded-full bg-[var(--signal)]" />
          <span>{label.eyebrow}</span>
        </div>
        <div className="font-display mt-3 text-3xl font-medium tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px]">
          {label.title}
        </div>
      </div>

      {/* Bottom Curved Trailing Edge (bows gently as the veil lifts upward off the top) */}
      <div
        ref={bottomCurveRef}
        className="pointer-events-none absolute -inset-x-[12%] -bottom-16 h-20 origin-top rounded-b-[100%] bg-[#0b1120] shadow-[0_18px_52px_-4px_rgba(37,99,235,0.45)] will-change-transform sm:-bottom-24 sm:h-28"
      />
    </div>
  );
}
