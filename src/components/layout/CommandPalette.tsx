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

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const allItems = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = PRIMARY_NAV_LINKS.map((p) => ({
      id: `page-${p.to}`,
      group: "Pages",
      title: p.label,
      subtitle: `Navigate to ${p.label}`,
      to: p.to,
    }));

    const services: CommandItem[] = SERVICES.map((s) => ({
      id: `srv-${s.slug}`,
      group: "Services",
      title: s.title,
      subtitle: `${s.pillar} · ${s.timelineEstimate}`,
      to: `/services/${s.slug}`,
    }));

    const studies: CommandItem[] = CASE_STUDIES.map((c) => ({
      id: `case-${c.slug}`,
      group: "Case Studies",
      title: c.title,
      subtitle: `${c.category} · ${c.outcomeMetric} ${c.outcomeLabel}`,
      to: `/work/${c.slug}`,
    }));

    const faqs: CommandItem[] = FAQS.map((f) => ({
      id: `faq-${f.id}`,
      group: "FAQ",
      title: f.question,
      subtitle: f.category,
      to: `/faq?q=${encodeURIComponent(f.question.slice(0, 36))}`,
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
    if (!open) {
      setQuery("");
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleSelect = (item: CommandItem) => {
    navigate(item.to);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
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
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-20 backdrop-blur-xs sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation search"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a service, case study, page, or FAQ..."
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--ink-muted)]">
                  No matches found for "{query}".
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {results.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(item)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                              : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg)] text-[var(--accent)]">
                              {groupIcon(item.group)}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-[var(--ink)]">
                                {item.title}
                              </div>
                              <div className="truncate text-xs text-[var(--ink-muted)]">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-medium text-[var(--ink-muted)]">
                            {item.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-xs text-[var(--ink-muted)]">
              <span className="hidden sm:inline">Use ↑↓ arrows to move · Enter to open</span>
              <span className="sm:hidden">Tap any result to open</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
