import { ArrowUpRight, Compass, HelpCircle, MessageSquareQuote, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AppIcon } from "@/components/ui/AppIcon";
import { HERO_PRODUCT_SNAPSHOTS } from "@/data/portfolio";
import { SERVICE_PILLARS, SERVICES } from "@/data/services";

export type MorphMenuKey = "services" | "work" | "about";

interface MorphingNavMenuProps {
  activeTab: MorphMenuKey | null;
  direction: number;
  caretX: number;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

const PANEL_WIDTHS: Record<MorphMenuKey, number> = {
  services: 740,
  work: 610,
  about: 460,
};

const ABOUT_LINKS = [
  {
    to: "/about/",
    title: "About CloudBoolean",
    desc: "Our engineering culture, values, and 90-day post-launch warranty.",
    icon: Compass,
  },
  {
    to: "/testimonials/",
    title: "Client Testimonials",
    desc: "Production partners, real logos, and verified client feedback.",
    icon: MessageSquareQuote,
  },
  {
    to: "/faq/",
    title: "Technical FAQ",
    desc: "Transparent answers on pricing, NDAs, IP ownership, and SLAs.",
    icon: HelpCircle,
  },
];

/**
 * Stripe/Linear-inspired Morphing Navigation Panel:
 * Never closes and reopens between nav items — smoothly springs width, height,
 * and pointer caret while sliding inner content directionally left or right.
 */
export function MorphingNavMenu({
  activeTab,
  direction,
  caretX,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: MorphingNavMenuProps) {
  const measureRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    const el = measureRef.current;
    if (!el || !activeTab) return;

    const updateHeight = () => {
      const next = Math.ceil(el.getBoundingClientRect().height);
      if (next > 0) setContentHeight(next);
    };

    updateHeight();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeTab]);

  return (
    <AnimatePresence>
      {activeTab && (
        <motion.div
          key="morph-menu-shell"
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="pointer-events-auto absolute left-0 right-0 top-full z-50 flex justify-center pt-2.5"
        >
          {/* Floating Glass Shell that morphs smoothly between widths & heights */}
          <motion.div
            animate={{
              width: PANEL_WIDTHS[activeTab],
              height: contentHeight,
            }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 34,
              mass: 0.85,
            }}
            role="region"
            aria-label={`${activeTab} navigation panel`}
            className="relative max-w-[92vw] overflow-hidden rounded-2xl border border-[var(--line)] bg-white/[0.98] shadow-[0_30px_70px_-24px_rgba(15,23,42,0.24),0_4px_16px_-6px_rgba(37,99,235,0.08)] backdrop-blur-xl"
          >
            {/* Subtle top Cobalt hairline sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--brand)]/45 to-transparent"
            />

            {/* Sliding Indicator Bar inside top edge tracking hovered trigger */}
            <motion.div
              aria-hidden="true"
              animate={{ x: caretX }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="pointer-events-none absolute left-1/2 top-0 h-[2.5px] w-12 -translate-x-1/2 rounded-b-full bg-[var(--brand)]"
            />

            {/* Inner Directional Slide Viewport */}
            <div ref={measureRef} className="w-full">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={activeTab}
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({
                      opacity: 0,
                      x: dir >= 0 ? 28 : -28,
                    }),
                    center: {
                      opacity: 1,
                      x: 0,
                    },
                    exit: (dir: number) => ({
                      opacity: 0,
                      x: dir >= 0 ? -28 : 28,
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 will-change-transform"
                >
                  {activeTab === "services" && (
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                            Service Directory
                          </span>
                          <p className="mt-0.5 text-xs text-[var(--ink)]">
                            Eight dedicated practices across software, cloud, AI, and growth.
                          </p>
                        </div>
                        <Link
                          to="/services/"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--paper-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                        >
                          <span>All {SERVICES.length} services</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-3 gap-5">
                        {SERVICE_PILLARS.map((pillar) => {
                          const items = SERVICES.filter((s) => s.pillar === pillar.id);
                          return (
                            <div key={pillar.id}>
                              <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                                {pillar.id}
                              </div>
                              <ul className="space-y-1">
                                {items.map((service) => (
                                  <li key={service.slug}>
                                    <Link
                                      to={`/services/${service.slug}/`}
                                      onClick={onClose}
                                      className="group flex items-start gap-2.5 rounded-xl border border-transparent p-2 transition-colors hover:border-[var(--line)] hover:bg-[var(--paper-card)]"
                                    >
                                      <AppIcon
                                        name={service.icon}
                                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-soft)] transition-colors group-hover:text-[var(--brand)]"
                                      />
                                      <span className="min-w-0">
                                        <span className="block text-xs font-semibold text-[var(--ink)]">
                                          {service.shortTitle}
                                        </span>
                                        <span className="mt-0.5 block line-clamp-1 text-[11px] text-[var(--quiet)]">
                                          {service.highlights.slice(0, 2).join(" · ")}
                                        </span>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === "work" && (
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                            Shipped Products
                          </span>
                          <p className="mt-0.5 text-xs text-[var(--ink)]">
                            Real operational systems running across retail, clinics, and campuses.
                          </p>
                        </div>
                        <Link
                          to="/work/"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--paper-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                        >
                          <span>All case studies</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {HERO_PRODUCT_SNAPSHOTS.map((proj) => (
                          <Link
                            key={proj.slug}
                            to={`/work/${proj.slug}/`}
                            onClick={onClose}
                            className="group flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--paper-card)]/60 p-2.5 transition-all hover:border-[var(--brand)]/50 hover:bg-white hover:shadow-sm"
                          >
                            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                              <img
                                src={proj.image}
                                alt={proj.imageAlt}
                                width={160}
                                height={112}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
                                {proj.metricBadge}
                              </div>
                              <div className="truncate text-xs font-semibold text-[var(--ink)]">
                                {proj.title}
                              </div>
                              <div className="mt-0.5 line-clamp-1 text-[11px] text-[var(--quiet)]">
                                {proj.tagline}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "about" && (
                    <div>
                      <div className="mb-3.5 border-b border-[var(--line)] pb-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                          Company &amp; Process
                        </span>
                        <p className="mt-0.5 text-xs text-[var(--ink)]">
                          Direct senior engineers, transparent milestones, 100% IP ownership.
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {ABOUT_LINKS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={onClose}
                              className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-[var(--line)] hover:bg-[var(--paper-card)]"
                            >
                              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-white text-[var(--ink-soft)] transition-colors group-hover:border-[var(--brand-tint-border)] group-hover:text-[var(--brand)]">
                                <Icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-[var(--ink)]">
                                  {item.title}
                                </div>
                                <div className="mt-0.5 text-[11px] leading-snug text-[var(--quiet)]">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--brand-tint-border)] bg-[var(--brand-tint)]/65 px-3.5 py-2.5">
                        <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
                          <Sparkles className="h-3.5 w-3.5 text-[var(--brand)]" />
                          <span>Written proposal in 48h</span>
                        </div>
                        <Link
                          to="/contact/?call=1#inquiry-form"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)] hover:underline"
                        >
                          <span>Book call</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
