import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Clock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { AppIcon } from "@/components/ui/AppIcon";
import { TagList } from "@/components/ui/TagList";
import { SERVICES } from "@/data/services";

export function InteractiveServicesShowcase() {
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);
  const active = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];

  return (
    <>
      {/* Mobile & Tablet Inline Accordion (< 1024px) */}
      <div className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:hidden">
        {SERVICES.map((service) => {
          const isOpen = service.slug === activeSlug;
          return (
            <div key={service.slug}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveSlug(isOpen ? "" : service.slug)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-[var(--surface-subtle)] sm:px-5"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <AppIcon
                    name={service.icon}
                    className={`h-4 w-4 shrink-0 ${
                      isOpen ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                    }`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-[var(--ink)]">
                      {service.shortTitle}
                    </span>
                    <span className="block truncate text-xs text-[var(--ink-muted)]">
                      {service.pillar}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--ink)]" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden bg-[var(--bg)]"
                  >
                    <div className="space-y-4 border-t border-[var(--border)] px-4 py-4 sm:px-5">
                      <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {service.summary}
                      </p>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {service.deliverables.map((del) => (
                          <div
                            key={del.title}
                            className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-xs"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                            <span className="font-medium text-[var(--ink)]">{del.title}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                          <Clock className="h-3.5 w-3.5" />
                          {service.timelineEstimate}
                        </span>
                        <Link
                          to={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--inverted-bg)] px-4 py-2 text-xs font-medium text-[var(--inverted-ink)]"
                        >
                          Open service page
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Desktop Hover/Click Split Showcase (>= 1024px) */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-12 lg:items-stretch">
        <div className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:col-span-5">
          {SERVICES.map((service) => {
            const isActive = service.slug === active.slug;
            return (
              <button
                key={service.slug}
                type="button"
                onMouseEnter={() => setActiveSlug(service.slug)}
                onFocus={() => setActiveSlug(service.slug)}
                onClick={() => setActiveSlug(service.slug)}
                className="relative flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="home-service-active-bg"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 bg-[var(--surface-subtle)]"
                  />
                )}
                <span className="relative z-10 flex min-w-0 items-center gap-3">
                  <AppIcon
                    name={service.icon}
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                    }`}
                  />
                  <span className="min-w-0">
                    <span
                      className={`block truncate text-sm font-semibold ${
                        isActive ? "text-[var(--ink)]" : "text-[var(--ink-secondary)]"
                      }`}
                    >
                      {service.shortTitle}
                    </span>
                    <span className="block truncate text-xs text-[var(--ink-muted)]">
                      {service.pillar}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className={`relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isActive
                      ? "translate-x-0.5 text-[var(--accent)]"
                      : "text-[var(--ink-muted)] opacity-45"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <div className="h-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                      <AppIcon name={active.icon} className="h-3.5 w-3.5" />
                      {active.pillar}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                      <Clock className="h-3.5 w-3.5" />
                      {active.timelineEstimate}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[var(--ink)]">{active.title}</h3>
                  <p className="mt-2 text-sm font-medium text-[var(--ink-secondary)]">
                    {active.tagline}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {active.summary}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {active.deliverables.map((del) => (
                      <div
                        key={del.title}
                        className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <div>
                          <div className="font-semibold text-[var(--ink)]">{del.title}</div>
                          <div className="mt-0.5 line-clamp-2 text-[var(--ink-muted)]">
                            {del.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                  <TagList items={active.techStack} variant="subtle" limit={4} />
                  <Link
                    to={`/services/${active.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--inverted-bg)] px-4 py-2 text-xs font-medium text-[var(--inverted-ink)] transition-opacity hover:opacity-90"
                  >
                    Open service page
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}
