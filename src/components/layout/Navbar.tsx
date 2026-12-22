import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { PRIMARY_NAV_LINKS } from "@/data/site";
import { useScrolled } from "@/hooks/useScrolled";
import { ActionButton } from "@/components/ui/ActionButton";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { MobileDrawer } from "./MobileDrawer";
import { ServicesDropdown } from "./ServicesDropdown";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const scrolled = useScrolled(16);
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
      if (e.key === "Escape") setServicesMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? "border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md"
          : "border-[var(--border)] bg-[var(--bg)]"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <BrandMark showSubLabel />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {PRIMARY_NAV_LINKS.map((item) => {
              if (item.to === "/services") {
                const isServicesActive = location.pathname.startsWith("/services");
                return (
                  <div
                    key={item.to}
                    ref={dropdownWrapperRef}
                    className="relative"
                    onMouseEnter={() => setServicesMenuOpen(true)}
                    onMouseLeave={() => setServicesMenuOpen(false)}
                  >
                    <div className="inline-flex items-center">
                      <NavLink
                        to="/services"
                        className={`px-3 py-2 text-sm font-medium transition-colors ${
                          isServicesActive
                            ? "text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-8"
                            : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        Services
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setServicesMenuOpen((v) => !v)}
                        aria-expanded={servicesMenuOpen}
                        aria-label="Open services directory"
                        className="-ml-1.5 inline-flex h-6 w-5 cursor-pointer items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)]"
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
                          className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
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
                    `px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-8"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Search site"
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
            </button>
            <ActionButton to="/contact" size="sm">
              Free Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ActionButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Search site"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </Container>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Reading scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[var(--accent)] opacity-85"
      />
    </header>
  );
}
