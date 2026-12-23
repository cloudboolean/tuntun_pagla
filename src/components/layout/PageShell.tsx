import { MotionConfig, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface PageShellProps {
  children: ReactNode;
}

const SCROLL_KEY_PREFIX = "cb_scroll_";

export function PageShell({ children }: PageShellProps) {
  const { pathname, search, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const saveScroll = () => {
      try {
        sessionStorage.setItem(`${SCROLL_KEY_PREFIX}${key}`, String(window.scrollY));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    };
    window.addEventListener("scroll", saveScroll, { passive: true });
    return () => {
      saveScroll();
      window.removeEventListener("scroll", saveScroll);
    };
  }, [key]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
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

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, search, hash, key, navigationType]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
        <div className="site-frame flex min-h-[calc(100vh-20px)] flex-col md:min-h-[calc(100vh-36px)]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:border focus:border-[var(--line-strong)] focus:bg-[var(--paper)] focus:px-4 focus:py-2 focus:text-xs"
          >
            Skip to content
          </a>
          <Navbar onOpenCommand={() => setCommandOpen(true)} />
          <motion.main
            key={pathname}
            id="main-content"
            className="flex-1"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.main>
          <Footer />
        </div>
        <ScrollToTopButton />
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      </div>
    </MotionConfig>
  );
}
