import { LazyMotion, MotionConfig, m } from "motion/react";
import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { waitForIdleReady } from "@/hooks/useIdleReady";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface PageShellProps {
  children: ReactNode;
}

const CommandPalette = lazy(() => import("./CommandPalette").then((m) => ({ default: m.CommandPalette })));
let motionFeaturesPromise: Promise<typeof import("@/lib/motionFeatures").default> | null = null;
const loadMotionFeatures = () => {
  if (!motionFeaturesPromise) {
    motionFeaturesPromise = waitForIdleReady().then(() =>
      import("@/lib/motionFeatures").then((mod) => mod.default)
    );
  }
  return motionFeaturesPromise;
};

const SCROLL_KEY_PREFIX = "cb_scroll_";

export function PageShell({ children }: PageShellProps) {
  const { pathname, search, hash, key } = useLocation();
  usePageMeta();
  const hydrated = useHydrated();
  const [searchLoaded, setSearchLoaded] = useState(false);
  const navigationType = useNavigationType();
  const [commandOpen, setCommandOpen] = useState(false);
  const closeCommand = useCallback(() => setCommandOpen(false), []);

  useEffect(() => {
    let y = window.scrollY;
    const rememberPosition = () => { y = window.scrollY; };
    const saveScroll = () => {
      try {
        sessionStorage.setItem(`${SCROLL_KEY_PREFIX}${key}`, String(y));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    };
    window.addEventListener("scroll", rememberPosition, { passive: true });
    window.addEventListener("pagehide", saveScroll);
    return () => {
      saveScroll();
      window.removeEventListener("scroll", rememberPosition);
      window.removeEventListener("pagehide", saveScroll);
    };
  }, [key]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }

    if (navigationType === "POP") {
      try {
        const saved = sessionStorage.getItem(`${SCROLL_KEY_PREFIX}${key}`);
        if (saved !== null) {
          const y = Number(saved);
          if (Number.isFinite(y)) {
            window.requestAnimationFrame(() => {
              window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
            });
            return;
          }
        }
      } catch {
        // Fall through to top scroll
      }
    }

    if (window.__cbLenis) {
      window.__cbLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, search, hash, key, navigationType]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchLoaded(true);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider />
      <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
        <div className="site-frame flex min-h-[calc(100vh-20px)] flex-col md:min-h-[calc(100vh-36px)]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:border focus:border-[var(--line-strong)] focus:bg-[var(--paper)] focus:px-4 focus:py-2 focus:text-xs"
          >
            Skip to content
          </a>
          {/* Solid upper page curtain covering 100% from y=0 to bottom of main so sticky footer never bleeds behind transparent navbar */}
          <div className="relative z-20 flex flex-1 flex-col rounded-t-[10px] rounded-b-[20px] bg-[var(--paper)] shadow-[0_34px_82px_-24px_rgba(11,17,32,0.34)] md:rounded-t-[14px] sm:rounded-b-[26px]">
            <div aria-hidden="true" className="cb-arch-rails" />
            <Navbar onOpenCommand={() => { setSearchLoaded(true); setCommandOpen(true); }} />
            <m.main
              key={pathname}
              id="main-content"
              tabIndex={-1}
              className="flex-1"
              initial={hydrated ? { opacity: 0.92, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </m.main>
          </div>
          <div className="cb-sticky-footer">
            <Footer />
          </div>
        </div>
        <ScrollToTopButton />
        {searchLoaded && (
          <Suspense fallback={null}>
            <CommandPalette open={commandOpen} onClose={closeCommand} />
          </Suspense>
        )}
      </div>
    </MotionConfig>
    </LazyMotion>
  );
}
