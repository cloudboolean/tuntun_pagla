import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { PRIMARY_NAV_LINKS } from "@/data/site";
import { ActionButton } from "@/components/ui/ActionButton";
import { BrandMark } from "@/components/ui/BrandMark";
import { MobileDrawer } from "./MobileDrawer";
import { ServicesDropdown } from "./ServicesDropdown";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownWrapperRef.current && !dropdownWrapperRef.current.contains(e.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] w-full max-w-[1380px] items-center justify-between gap-1.5 px-3 min-[360px]:gap-2 min-[360px]:px-4 sm:gap-4 sm:px-9">
        <BrandMark showSubLabel />

        <nav className="hidden items-center gap-5 xl:gap-6 min-[1160px]:flex" aria-label="Main navigation">
          {PRIMARY_NAV_LINKS.map((item) => {
            if (item.to === "/services/") {
              const isServicesActive = location.pathname === "/services" || location.pathname.startsWith("/services/");
              return (
                <div
                  key={item.to}
                  ref={dropdownWrapperRef}
                  className="relative shrink-0"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <div className="inline-flex items-center">
                    <NavLink
                      to="/services/"
                      className={`whitespace-nowrap py-2 text-sm transition-opacity hover:opacity-65 ${
                        isServicesActive
                          ? "font-semibold text-[var(--ink)] underline decoration-[var(--signal)] decoration-2 underline-offset-[8px]"
                          : "font-normal text-[var(--ink)]"
                      }`}
                    >
                      Services
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setServicesMenuOpen((v) => !v)}
                      aria-expanded={servicesMenuOpen}
                      aria-label="Open services directory"
                      className="-mr-2 inline-flex h-11 w-9 cursor-pointer items-center justify-center text-[var(--quiet)] hover:text-[var(--ink)]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          servicesMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <AnimatePresence>
                    {servicesMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                      >
                        <ServicesDropdown
                          open={servicesMenuOpen}
                          onClose={() => setServicesMenuOpen(false)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-2 text-sm transition-opacity hover:opacity-65 ${
                    isActive
                      ? "font-semibold text-[var(--ink)] underline decoration-[var(--signal)] decoration-2 underline-offset-[8px]"
                      : "font-normal text-[var(--ink)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:gap-4 min-[1160px]:flex">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search site"
            className="inline-flex h-11 cursor-pointer items-center gap-1.5 px-2 text-sm text-[var(--quiet)] transition-colors hover:text-[var(--ink)]"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden xl:inline">Search</span>
          </button>
          <ActionButton to="/contact/" size="sm" className="shrink-0 whitespace-nowrap">
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </ActionButton>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 min-[360px]:gap-2 min-[1160px]:hidden">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search site"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)] min-[375px]:h-10 min-[375px]:w-10"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)] min-[375px]:h-10 min-[375px]:w-10"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Scroll reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[var(--signal)]"
      />
    </header>
  );
}
