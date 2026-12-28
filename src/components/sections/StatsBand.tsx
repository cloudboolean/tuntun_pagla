import { ArrowUpRight, Cloud, Code2, Megaphone } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const SOFTWARE_MODULES = [
  { name: "ERP Stock Ledger", status: "Synced", badge: "SQL" },
  { name: "GST POS Billing", status: "Active", badge: "API" },
  { name: "Multi-Tenant SaaS", status: "Live", badge: "RBAC" },
  { name: "Flutter & Web Apps", status: "v2.4", badge: "iOS/Web" },
];

const UPTIME_BARS = [74, 86, 82, 92, 96, 88, 98, 95, 99, 97, 100, 99, 98, 100];

export function StatsBand() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!gridRef.current || prefersReducedMotion()) return;
      const cards = Array.from(gridRef.current.querySelectorAll<HTMLElement>(".pillar-bento-card"));
      if (cards.length) {
        const mm = gsap.matchMedia();

        // Desktop: Wrapped Deck -> Scroll-Scrubbed Fan-Out Deal (and re-wraps on reverse scroll)
        mm.add("(min-width: 1024px)", () => {
          const dealTl = gsap.timeline({
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 92%",
              end: "center 56%",
              scrub: 0.4,
            },
          });

          if (cards[0]) {
            dealTl.fromTo(
              cards[0],
              { x: 96, y: 42, rotate: -5, scale: 0.93, opacity: 0.92, force3D: true },
              { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, ease: "power2.out", force3D: true },
              0
            );
          }
          if (cards[1]) {
            dealTl.fromTo(
              cards[1],
              { x: -96, y: 32, rotate: 5, scale: 0.94, opacity: 0.92, force3D: true },
              { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, ease: "power2.out", force3D: true },
              0
            );
          }
          if (cards[2]) {
            dealTl.fromTo(
              cards[2],
              { y: -74, rotate: -1.6, scale: 0.93, opacity: 0.92, force3D: true },
              { y: 0, rotate: 0, scale: 1, opacity: 1, ease: "power2.out", force3D: true },
              0.08
            );
          }
        });

        // Mobile & Tablet: crisp clean reveal without horizontal spread
        mm.add("(max-width: 1023px)", () => {
          gsap.from(cards, {
            y: 24,
            opacity: 0,
            duration: 0.62,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 90%",
              once: true,
            },
          });
        });
      }

      const growthPath = gridRef.current.querySelector<SVGPathElement>(".cb-growth-curve");
      if (growthPath) {
        const len = growthPath.getTotalLength();
        gsap.set(growthPath, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(growthPath, {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: growthPath,
            start: "top 92%",
            once: true,
          },
        });
      }
    },
    { scope: gridRef }
  );

  return (
    <SectionWrapper id="pillars">
      <Container>
        <SectionHeader
          eyebrow="Core Engineering & Growth"
          title="Everything you need to build, run, and grow."
          description="Custom software, cloud architecture, and digital marketing delivered together under one accountable team."
        />

        {/* 21st.dev-inspired Asymmetric Interactive Bento Grid (Wrapped Deck -> Scroll Fan-Out) */}
        <div ref={gridRef} className="mt-10 grid gap-5 overflow-x-clip py-2 lg:grid-cols-12">
          {/* 1. DOMINANT ANCHOR CARD: Software (7 cols) */}
          <SpotlightCard
            enableRipple
            spotlightColor="rgba(37, 99, 235, 0.11)"
            className="pillar-bento-card rounded-2xl border border-[var(--line)] bg-[var(--paper-card)] transition-[border-color,background-color,box-shadow] duration-200 will-change-transform hover:border-[var(--brand)]/50 hover:bg-white hover:shadow-[0_22px_50px_-30px_rgba(37,99,235,0.28)] lg:col-span-7"
          >
            <Link to="/services/?pillar=Engineering" className="group flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] text-[var(--brand)] transition-transform duration-200 group-hover:scale-105">
                    <Code2 className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-semibold text-[var(--ink-soft)]">
                    Engineering services (4)
                  </span>
                </div>

                <h3 className="font-display mt-6 text-[28px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[32px]">
                  Software
                </h3>
                <p className="mt-1.5 text-[14px] font-semibold text-[var(--ink)]">
                  Systems tailored around your workflow.
                </p>
                <p className="mt-2 max-w-xl text-[13.5px] leading-[1.8] text-[var(--quiet)]">
                  Custom ERP, CRM, HRMS, multi-tenant SaaS platforms, web portals, and cross-platform
                  Flutter &amp; React Native apps.
                </p>

                {/* Live Mini System Module Matrix */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SOFTWARE_MODULES.map((mod) => (
                    <div
                      key={mod.name}
                      className="rounded-xl border border-[var(--line)] bg-white p-3 transition-colors group-hover:border-[var(--brand-tint-border)]"
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--brand)]">
                        <span>{mod.badge}</span>
                        <span className="text-emerald-600">{mod.status}</span>
                      </div>
                      <div className="mt-1.5 truncate text-[12px] font-semibold text-[var(--ink)]">
                        {mod.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--line)] pt-5">
                <div className="inline-flex items-baseline gap-2 rounded-lg border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-3.5 py-1.5">
                  <AnimatedMetric
                    value="20+"
                    className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em] text-[var(--brand)] sm:text-[38px]"
                  />
                  <span className="text-xs font-semibold text-[var(--brand-dark)]">systems</span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--brand)] group-hover:underline">
                  <span>Explore engineering</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* 2. CLOUD & AI CARD (5 cols) */}
          <SpotlightCard
            enableRipple
            spotlightColor="rgba(37, 99, 235, 0.11)"
            className="pillar-bento-card rounded-2xl border border-[var(--line)] bg-[var(--paper-card)] transition-[border-color,background-color,box-shadow] duration-200 will-change-transform hover:border-[var(--brand)]/50 hover:bg-white hover:shadow-[0_22px_50px_-30px_rgba(37,99,235,0.28)] lg:col-span-5"
          >
            <Link
              to={`/services/?pillar=${encodeURIComponent("Cloud & AI")}`}
              className="group flex h-full flex-col justify-between p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] text-[var(--signal-text)] transition-transform duration-200 group-hover:scale-105">
                    <Cloud className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-semibold text-[var(--ink-soft)]">
                    Cloud &amp; AI (2)
                  </span>
                </div>

                <h3 className="font-display mt-6 text-[28px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[32px]">
                  Cloud &amp; AI
                </h3>
                <p className="mt-1.5 text-[14px] font-semibold text-[var(--ink)]">
                  Reliable infrastructure &amp; practical automation.
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.8] text-[var(--quiet)]">
                  Azure and AWS migrations, Docker/Kubernetes CI/CD pipelines, private RAG
                  assistants, and automated BI reporting.
                </p>

                {/* Live Availability Telemetry Bars */}
                <div className="mt-6 rounded-xl border border-[var(--line)] bg-white p-3.5">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[var(--ink)]">Cluster health</span>
                    <span className="text-emerald-600">Zero-downtime CI/CD</span>
                  </div>
                  <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
                    {UPTIME_BARS.map((height, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${height}%` }}
                        className={`flex-1 rounded-sm transition-all duration-300 ${
                          idx >= UPTIME_BARS.length - 4
                            ? "bg-[var(--brand)] group-hover:bg-[var(--brand-dark)]"
                            : "bg-blue-200/80 group-hover:bg-blue-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--line)] pt-5">
                <div className="inline-flex items-baseline gap-1 rounded-lg border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-3.5 py-1.5">
                  <AnimatedMetric
                    value="99.9"
                    className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em] text-[var(--brand)] sm:text-[38px]"
                  />
                  <span className="text-xs font-semibold text-[var(--brand-dark)]">%</span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--brand)] group-hover:underline">
                  <span>Explore cloud</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </SpotlightCard>

          {/* 3. WIDE HORIZONTAL GROWTH CARD (12 cols) */}
          <SpotlightCard
            enableRipple
            spotlightColor="rgba(201, 130, 30, 0.12)"
            className="pillar-bento-card rounded-2xl border border-[var(--line)] bg-[var(--paper-card)] transition-[border-color,background-color,box-shadow] duration-200 will-change-transform hover:border-[var(--signal)]/50 hover:bg-white hover:shadow-[0_22px_50px_-30px_rgba(201,130,30,0.22)] lg:col-span-12"
          >
            <Link
              to={`/services/?pillar=${encodeURIComponent("Design & Growth")}`}
              className="group grid items-center gap-8 p-7 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] text-[var(--signal-text)] transition-transform duration-200 group-hover:scale-105">
                    <Megaphone className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-semibold text-[var(--ink-soft)]">
                    Design &amp; Growth services (2)
                  </span>
                </div>

                <h3 className="font-display mt-5 text-[28px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[32px]">
                  Growth
                </h3>
                <p className="mt-1.5 text-[14px] font-semibold text-[var(--ink)]">
                  Search visibility and steady pipeline.
                </p>
                <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.8] text-[var(--quiet)]">
                  Product UI/UX design systems, technical SEO &amp; GEO markup, Google and Meta Ads,
                  and conversion-tracked lead funnels engineered for measurable pipeline.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <div className="inline-flex items-baseline gap-2 rounded-lg border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-3.5 py-1.5">
                    <AnimatedMetric
                      value="+300"
                      className="font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-[var(--signal-text)] sm:text-[36px]"
                    />
                    <span className="text-xs font-semibold text-[var(--signal-text)]">
                      % qualified leads
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline-offset-4 group-hover:text-[var(--brand)] group-hover:underline">
                    <span>Explore design &amp; growth</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>

              {/* Rising Attribution Curve Visual */}
              <div className="rounded-xl border border-[var(--line)] bg-white p-5 lg:col-span-5">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--ink)]">Qualified pipeline velocity</span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    GTM + GA4 verified
                  </span>
                </div>
                <svg
                  viewBox="0 0 360 110"
                  fill="none"
                  className="h-[104px] w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cb-growth-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="98" x2="360" y2="98" stroke="#e2e6ef" strokeDasharray="3 4" />
                  <line x1="0" y1="54" x2="360" y2="54" stroke="#e2e6ef" strokeDasharray="3 4" />
                  <path
                    d="M8 94 C 72 90, 118 76, 174 62 C 232 46, 286 30, 352 10 L 352 98 L 8 98 Z"
                    fill="url(#cb-growth-fill)"
                  />
                  <path
                    className="cb-growth-curve"
                    d="M8 94 C 72 90, 118 76, 174 62 C 232 46, 286 30, 352 10"
                    stroke="#2563eb"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="352" cy="10" r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                </svg>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--quiet)]">
                  <span>Month 1 · Audit &amp; Schema</span>
                  <span>Month 6 · Compounding SQLs</span>
                </div>
              </div>
            </Link>
          </SpotlightCard>
        </div>

        <p className="mt-5 text-xs text-[var(--quiet)]">
          Full source code, infrastructure accounts, and IP remain 100% owned by your organization.
        </p>
      </Container>
    </SectionWrapper>
  );
}
