import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { m } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ActionButton } from "@/components/ui/ActionButton";
import { BrandMark } from "@/components/ui/BrandMark";
import { PRIMARY_NAV_LINKS } from "@/data/site";
import { MobileDrawer } from "./MobileDrawer";
import { MorphingNavMenu, type MorphMenuKey } from "./MorphingNavMenu";

interface NavbarProps {
  onOpenCommand: () => void;
}

const MORPH_ORDER: MorphMenuKey[] = ["services", "work", "about"];
const PATH_TO_MORPH_KEY: Record<string, MorphMenuKey> = {
  "/services/": "services",
  "/work/": "work",
  "/about/": "about",
};

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMorph, setActiveMorph] = useState<MorphMenuKey | null>(null);
  const [morphDirection, setMorphDirection] = useState(0);
  const [caretX, setCaretX] = useState(0);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [hoveringNav, setHoveringNav] = useState(false);

  const dockRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<MorphMenuKey, HTMLDivElement | null>>>({});
  const closeTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);
  const suppressHoverUntilRef = useRef(0);

  const location = useLocation();

  // Pure GPU auto-hide on downward scroll + native reading-progress bar (zero motion scroll hooks)
  useEffect(() => {
    if (typeof window === "undefined") return;
    lastScrollYRef.current = window.scrollY;

    const updateProgress = (y: number) => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, y / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    updateProgress(window.scrollY);

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollYRef.current;

      if (y <= 90) {
        setHidden(false);
      } else if (delta > 8 && y > 160) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollYRef.current = y;
      updateProgress(y);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    setHoveringNav(false);
    setHoveredLink(null);
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMorph(null);
    }, 130);
  }, [clearCloseTimer]);

  const openMorphTab = useCallback(
    (nextKey: MorphMenuKey, linkPath: string) => {
      if (performance.now() < suppressHoverUntilRef.current) return;
      setHoveringNav(true);
      setHoveredLink(linkPath);
      clearCloseTimer();
      setActiveMorph((prev) => {
        if (prev && prev !== nextKey) {
          const prevIdx = MORPH_ORDER.indexOf(prev);
          const nextIdx = MORPH_ORDER.indexOf(nextKey);
          setMorphDirection(nextIdx >= prevIdx ? 1 : -1);
        } else if (!prev) {
          setMorphDirection(0);
        }
        return nextKey;
      });

      const triggerEl = triggerRefs.current[nextKey];
      const dockEl = dockRef.current;
      if (triggerEl && dockEl) {
        const tRect = triggerEl.getBoundingClientRect();
        const dRect = dockEl.getBoundingClientRect();
        const triggerCenter = tRect.left + tRect.width / 2;
        const dockCenter = dRect.left + dRect.width / 2;
        const clamped = Math.max(-180, Math.min(180, triggerCenter - dockCenter));
        setCaretX(clamped);
      }
    },
    [clearCloseTimer]
  );

  const closeMenuAfterNavigate = useCallback(() => {
    clearCloseTimer();
    suppressHoverUntilRef.current = performance.now() + 500;
    setActiveMorph(null);
    setHoveredLink(null);
    setMobileOpen(false);
  }, [clearCloseTimer]);

  useEffect(() => {
    closeMenuAfterNavigate();
    setHidden(false);
  }, [location.pathname, closeMenuAfterNavigate]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setActiveMorph(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMorph(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [clearCloseTimer]);

  const isTucked = hidden && !activeMorph && !mobileOpen && !hoveringNav;

  const isPathMatch = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname === to.slice(0, -1) || location.pathname.startsWith(to);
  };

  return (
    <header
      className={`pointer-events-none sticky top-3 z-40 px-3 pt-3 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:top-4 sm:px-6 sm:pt-4 ${
        isTucked ? "-translate-y-[140%] opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div
        ref={dockRef}
        onMouseEnter={() => setHoveringNav(true)}
        onMouseLeave={scheduleClose}
        className={`relative mx-auto w-full max-w-[1180px] border border-white/95 bg-white/88 shadow-[0_20px_50px_-18px_rgba(15,23,42,0.22),0_0_0_1px_rgba(226,230,239,0.9)] backdrop-blur-xl ${
          isTucked ? "pointer-events-none" : "pointer-events-auto"
        } ${mobileOpen ? "rounded-2xl" : "rounded-full"}`}
      >
        <div className="flex h-[62px] w-full items-center justify-between gap-1.5 px-4 min-[360px]:gap-2 sm:gap-3 lg:px-5 xl:gap-4 xl:px-7">
          <BrandMark showSubLabel />

          {/* Desktop Navigation with Motion Primitives Sliding Hover Pill */}
          <nav
            onMouseLeave={() => setHoveredLink(null)}
            className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
            aria-label="Main navigation"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const morphKey = PATH_TO_MORPH_KEY[item.to];
              const isRouteActive = isPathMatch(item.to);
              const isPillHere = hoveredLink ? hoveredLink === item.to : isRouteActive;

              if (morphKey) {
                const isOpen = activeMorph === morphKey;

                return (
                  <div
                    key={item.to}
                    ref={(node) => {
                      triggerRefs.current[morphKey] = node;
                    }}
                    onMouseEnter={() => openMorphTab(morphKey, item.to)}
                    className="relative inline-flex shrink-0 items-center rounded-full px-2 py-1.5 xl:px-3"
                  >
                    {isPillHere && (
                      <m.span
                        layoutId="cb-nav-sliding-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 rounded-full ${
                          hoveredLink === item.to
                            ? "bg-[var(--brand-tint)] ring-1 ring-[var(--brand-tint-border)]"
                            : "bg-[var(--paper-card)] ring-1 ring-[var(--line)]"
                        }`}
                      />
                    )}
                    <NavLink
                      to={item.to}
                      onClick={closeMenuAfterNavigate}
                      className={`relative z-10 whitespace-nowrap text-[13px] transition-colors xl:text-sm ${
                        isRouteActive || isOpen || hoveredLink === item.to
                          ? "font-semibold text-[var(--ink)]"
                          : "font-medium text-[var(--ink-soft)]"
                      }`}
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMorph((prev) => (prev === morphKey ? null : morphKey))
                      }
                      aria-expanded={isOpen}
                      aria-label={`Open ${item.label} menu`}
                      className="relative z-10 -mr-1.5 ml-0.5 inline-flex h-6 w-5 cursor-pointer items-center justify-center text-[var(--quiet)] hover:text-[var(--brand)]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[var(--brand)]" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={item.to}
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setActiveMorph(null);
                    setHoveredLink(item.to);
                  }}
                  className="relative inline-flex shrink-0 items-center rounded-full"
                >
                  {isPillHere && (
                    <m.span
                      layoutId="cb-nav-sliding-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-full ${
                        hoveredLink === item.to
                          ? "bg-[var(--brand-tint)] ring-1 ring-[var(--brand-tint-border)]"
                          : "bg-[var(--paper-card)] ring-1 ring-[var(--line)]"
                      }`}
                    />
                  )}
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={`relative z-10 whitespace-nowrap px-2.5 py-1.5 text-[13px] transition-colors xl:px-3.5 xl:text-sm ${
                      isRouteActive || hoveredLink === item.to
                        ? "font-semibold text-[var(--ink)]"
                        : "font-medium text-[var(--ink-soft)]"
                    }`}
                  >
                    {item.label}
                  </NavLink>
                </div>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-1.5 lg:flex xl:gap-3">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-keyshortcuts="Control+K Meta+K"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-transparent px-2 text-sm text-[var(--quiet)] transition-colors hover:border-[var(--line)] hover:bg-[var(--paper-card)] hover:text-[var(--ink)] xl:px-2.5"
            >
              <span className="sr-only">Search site</span>
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span aria-hidden="true" className="hidden text-xs font-medium xl:inline">⌘K</span>
            </button>
            <ActionButton
              to="/contact/"
              size="sm"
              className="shrink-0 whitespace-nowrap !rounded-full px-3.5 xl:px-5"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </ActionButton>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 min-[360px]:gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Search site"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white/90 text-[var(--ink)] min-[375px]:h-10 min-[375px]:w-10"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] bg-white/90 text-[var(--ink)] min-[375px]:h-10 min-[375px]:w-10"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Subtle reading progress hairline clipped cleanly inside the rounded pill */}
        {!mobileOpen && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 bottom-0 h-[2px] overflow-hidden rounded-full"
          >
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)" }}
              className="h-full origin-left bg-gradient-to-r from-[var(--brand)] via-[#3b82f6] to-[var(--signal)] transition-transform duration-75 ease-out will-change-transform"
            />
          </div>
        )}

        {/* Shared Desktop Morphing Dropdown anchored cleanly below the floating pill */}
        <div className="hidden lg:block">
          <MorphingNavMenu
            activeTab={activeMorph}
            direction={morphDirection}
            caretX={caretX}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            onClose={closeMenuAfterNavigate}
          />
        </div>

        <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}
