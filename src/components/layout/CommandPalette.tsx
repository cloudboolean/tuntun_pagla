import { ArrowRight, FileText, HelpCircle, Layers, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FAQS } from "@/data/faqs";
import { CASE_STUDIES } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { PRIMARY_NAV_LINKS } from "@/data/site";

interface CommandItem {
  id: string;
  group: "Pages" | "Services" | "Case Studies" | "FAQ";
  title: string;
  subtitle: string;
  to: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const PAGE_DESCRIPTIONS: Record<string, string> = {
  "/": "Overview, core capabilities, and selected production work",
  "/services/": "All 8 engineering, cloud, AI, and growth practices",
  "/work/": "6 production case studies with architecture and outcomes",
  "/about/": "Mission, 8-step process, values, and client guarantees",
  "/testimonials/": "Client partners, engagements, and project highlights",
  "/faq/": "Answers on pricing, NDA, timelines, cloud, and support",
  "/contact/": "Request a 30-minute call or 48-hour written proposal",
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const navigatedRef = useRef(false);
  const navigate = useNavigate();

  const allItems = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = PRIMARY_NAV_LINKS.map((p) => ({
      id: `page-${p.to}`,
      group: "Pages",
      title: p.label,
      subtitle: PAGE_DESCRIPTIONS[p.to] ?? `Open ${p.label} page`,
      to: p.to,
    }));

    const services: CommandItem[] = SERVICES.map((s) => ({
      id: `srv-${s.slug}`,
      group: "Services",
      title: s.title,
      subtitle: `${s.pillar} · ${s.timelineEstimate}`,
      to: `/services/${s.slug}/`,
    }));

    const studies: CommandItem[] = CASE_STUDIES.map((c) => ({
      id: `case-${c.slug}`,
      group: "Case Studies",
      title: c.title,
      subtitle: `${c.category} · ${c.outcomeMetric} ${c.outcomeLabel}`,
      to: `/work/${c.slug}/`,
    }));

    const faqs: CommandItem[] = FAQS.map((f) => ({
      id: `faq-${f.id}`,
      group: "FAQ",
      title: f.question,
      subtitle: f.category,
      to: `/faq/?q=${encodeURIComponent(f.question.slice(0, 36))}`,
    }));

    return [...pages, ...services, ...studies, ...faqs];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.filter((item) => item.group !== "FAQ").slice(0, 10);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) document.getElementById("command-option-" + activeIndex)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      if (!navigatedRef.current && previousFocusRef.current) {
        const toFocus = previousFocusRef.current;
        previousFocusRef.current = null;
        window.requestAnimationFrame(() => toFocus.focus());
      }
      navigatedRef.current = false;
      return;
    }
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    navigatedRef.current = false;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleSelect = (item: CommandItem) => {
    navigatedRef.current = true;
    previousFocusRef.current = null;
    navigate(item.to);
    onClose();
  };

  const handleGoContact = () => {
    navigatedRef.current = true;
    previousFocusRef.current = null;
    navigate("/contact/#inquiry-form");
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Tab" && dialogRef.current) {
        const elements = dialogRef.current.querySelectorAll<HTMLElement>("input, button:not(:disabled)");
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
      } else if (e.target !== inputRef.current) {
        return;
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        handleSelect(results[activeIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIndex]);

  const groupIcon = (group: CommandItem["group"]) => {
    switch (group) {
      case "Services":
        return <Layers className="h-3.5 w-3.5" />;
      case "Case Studies":
        return <FileText className="h-3.5 w-3.5" />;
      case "FAQ":
        return <HelpCircle className="h-3.5 w-3.5" />;
      default:
        return <ArrowRight className="h-3.5 w-3.5" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--scrim)] px-4 pt-20 backdrop-blur-xs sm:pt-28"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation search"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] shadow-[8px_8px_0_var(--float-shadow)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[var(--paper-card)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--quiet)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search pages, services and FAQs"
                aria-describedby={results[activeIndex] ? "command-option-" + activeIndex : undefined}
                placeholder="Jump to a service, case study, page, or FAQ..."
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--quiet)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] text-[var(--quiet)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm font-medium text-[var(--ink)]">
                    No matches found for “{query}”.
                  </p>
                  <p className="mt-1 text-xs text-[var(--quiet)]">
                    Try another keyword or reach out to our team directly.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        inputRef.current?.focus();
                      }}
                      className="aura-btn aura-btn-outline px-3.5 py-2 text-xs"
                    >
                      Clear search
                    </button>
                    <button
                      type="button"
                      onClick={handleGoContact}
                      className="aura-btn aura-btn-dark px-3.5 py-2 text-xs"
                    >
                      Contact us
                    </button>
                  </div>
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          id={"command-option-" + idx}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(item)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[3px] px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? "bg-[var(--paper-card)] text-[var(--ink)]"
                              : "text-[var(--ink)] hover:bg-[var(--paper-card)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border border-[var(--line)] bg-[var(--paper)] text-[var(--signal-text)]">
                              {groupIcon(item.group)}
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium text-[var(--ink)]">
                                {item.title}
                              </span>
                              <span className="block truncate text-xs text-[var(--quiet)]">
                                {item.subtitle}
                              </span>
                            </span>
                          </span>
                          <span className="shrink-0 rounded-[3px] border border-[var(--line)] bg-[var(--paper)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--quiet)]">
                            {item.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
