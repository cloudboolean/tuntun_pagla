import { ArrowUpRight, Bot, CheckCircle2, Cloud, ShieldCheck, Terminal } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { assetUrl } from "@/utils/assetUrl";
import { studioPhoto } from "@/utils/responsiveImages";

const SPRINT_CHECKPOINTS = [
  { step: "Wk 01", label: "Architecture & Schema Locked" },
  { step: "Wk 02", label: "First Live Staging Build" },
  { step: "Wk 04", label: "Core Module Rollout" },
  { step: "Wk 06+", label: "OWASP Hardening & Cutover" },
];

const AI_WORKFLOWS = [
  { label: "Private RAG Copilots", meta: "Cited internal SOP answers" },
  { label: "Document Extraction", meta: "Invoices, PDFs & ERP ingestion" },
  { label: "Executive BI Sync", meta: "Automated margin & pipeline alerts" },
  { label: "Webhook Automation", meta: "Zero manual CSV copy-pasting" },
];

const IP_GUARANTEES = [
  "Mutual NDA signed before architecture review",
  "100% source code & Git repo ownership from day one",
  "Cloud accounts provisioned directly in your organization",
  "90-day post-launch warranty with direct engineer support",
];

/**
 * 4 Tonal Luxury Stacking Panels:
 * Panels enter alternately from right and left on desktop scroll, settling into
 * a tight 3D sticky stack while prior panels smoothly scale and recede into depth.
 */
export function LivingShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!stackRef.current || prefersReducedMotion()) return;
      const boards = Array.from(stackRef.current.querySelectorAll<HTMLElement>(".cb-stack-board"));
      if (boards.length < 2) return;

      const mm = gsap.matchMedia();

      // Desktop: alternating right/left glide entrance + 3D recession stack
      mm.add("(min-width: 1024px)", () => {
        boards.forEach((board, index) => {
          // Alternating horizontal glide into the stack for panels 2, 3, 4
          if (index > 0) {
            const fromRight = index % 2 === 1;
            gsap.fromTo(
              board,
              {
                xPercent: fromRight ? 11 : -11,
                rotate: fromRight ? 1.5 : -1.5,
                scale: 0.965,
                force3D: true,
              },
              {
                xPercent: 0,
                rotate: 0,
                scale: 1,
                ease: "power2.out",
                force3D: true,
                scrollTrigger: {
                  trigger: board,
                  start: "top 96%",
                  end: "top 26%",
                  scrub: 0.35,
                },
              }
            );
          }

          // Previous board smoothly scales backward as the incoming board stacks over it
          const nextBoard = boards[index + 1];
          if (nextBoard) {
            gsap.to(board, {
              scale: 0.935,
              y: -14,
              opacity: 0.76,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: nextBoard,
                start: "top 82%",
                end: "top 20%",
                scrub: 0.35,
              },
            });
          }
        });
      });

      // Tablet & Mobile: smooth non-sticky vertical entrance so tall panels never trap scroll
      mm.add("(max-width: 1023px)", () => {
        boards.forEach((board) => {
          gsap.from(board, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: board,
              start: "top 90%",
              once: true,
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="overflow-x-clip border-b border-[var(--line)] bg-[var(--paper-split)] py-16 sm:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <Eyebrow label="Four Disciplines. One Stack." dot />
          <h2 className="font-display mt-3 text-3xl font-normal leading-[1.1] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[46px]">
            Quietly reliable. Built to scale.
          </h2>
          <p className="mt-3.5 text-sm leading-[1.8] text-[var(--quiet)] sm:text-base">
            Software, cloud, practical AI, and growth engineered under one senior team — replacing
            scattered tools with structured systems your organization owns outright.
          </p>
        </div>

        {/* 4 Tonal Alternating Left/Right Stacking Panels */}
        <div ref={stackRef} className="mt-12 space-y-8 sm:space-y-12">
          {/* PANEL 01 — Warm Alabaster Ivory (Custom Software & ERP) */}
          <article className="cb-stack-board overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-[0_28px_70px_-30px_rgba(15,23,42,0.18)] lg:sticky lg:top-[98px] lg:z-[11]">
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-3 py-1 text-xs font-semibold text-[var(--brand)]">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>01 · Custom Software &amp; ERP</span>
                    </span>
                    <span className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)]/10">
                      01
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-3xl lg:text-[34px]">
                    Senior engineers directly on every build.
                  </h3>
                  <p className="mt-3.5 text-sm leading-[1.85] text-[var(--quiet)] sm:text-[15px]">
                    No hand-offs to junior pools after kickoff. The engineers who design your
                    multi-branch ERP schema and APIs are the exact engineers shipping your daily
                    commits.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-6">
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--paper-card)] p-4">
                    <div className="font-display text-2xl font-semibold text-[var(--brand)]">1-Day</div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--quiet)]">
                      Direct engineering reply
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--paper-card)] p-4">
                    <div className="font-display text-2xl font-semibold text-[var(--ink)]">20+</div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--quiet)]">
                      Production launches
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[250px] overflow-hidden border-t border-[var(--line)] bg-slate-900 lg:col-span-6 lg:min-h-[410px] lg:border-l lg:border-t-0">
                <img
                  src={assetUrl("assets/images/aura-studio.jpg")}
                  srcSet={studioPhoto("aura-studio")}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  width={1152}
                  height={864}
                  alt="Minimal architectural studio workspace in warm oak and linen"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 to-transparent"
                />
                <div className="absolute bottom-5 left-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  ENGINEERED FOR LONGEVITY
                </div>
              </div>
            </div>
          </article>

          {/* PANEL 02 — Soft Architectural Ice-Blue (Glides in from RIGHT) */}
          <article className="cb-stack-board overflow-hidden rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#f6faff] via-[#eef5ff] to-[#e4eeff] shadow-[0_30px_74px_-28px_rgba(37,99,235,0.22)] lg:sticky lg:top-[114px] lg:z-[12]">
            <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-[var(--brand)]">
                    <Cloud className="h-3.5 w-3.5" />
                    <span>02 · Cloud &amp; Zero-Downtime DevOps</span>
                  </span>
                  <span className="font-display text-4xl font-semibold tracking-tight text-blue-900/12">
                    02
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-3xl lg:text-[34px]">
                  Predictable two-week sprint cadence.
                </h3>
                <p className="mt-3.5 text-sm leading-[1.85] text-[var(--quiet)] sm:text-[15px]">
                  Azure and AWS infrastructure with automated CI/CD, live staging builds every two
                  weeks, and monitored releases with zero midnight deployment surprises.
                </p>
              </div>

              <div className="space-y-3 lg:col-span-6">
                {SPRINT_CHECKPOINTS.map((item, idx) => (
                  <div
                    key={item.step}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-blue-200/70 bg-white/95 px-5 py-3.5 shadow-[0_10px_24px_-16px_rgba(37,99,235,0.22)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-8 w-14 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-tint)] text-xs font-bold text-[var(--brand)]">
                        {item.step}
                      </span>
                      <span className="text-sm font-semibold text-[var(--ink)]">{item.label}</span>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-600">
                      {idx === SPRINT_CHECKPOINTS.length - 1 ? "Live ✓" : "Verified"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* PANEL 03 — Warm Stone Linen (Glides in from LEFT) */}
          <article className="cb-stack-board overflow-hidden rounded-3xl border border-[#e4dac8] bg-gradient-to-br from-[#fcf9f2] via-[#f6f0e4] to-[#efe7d7] shadow-[0_32px_76px_-28px_rgba(146,96,24,0.2)] lg:sticky lg:top-[130px] lg:z-[13]">
            <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--signal-tint-border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--signal-text)]">
                    <Bot className="h-3.5 w-3.5" />
                    <span>03 · Practical AI &amp; Automation</span>
                  </span>
                  <span className="font-display text-4xl font-semibold tracking-tight text-amber-900/12">
                    03
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-3xl lg:text-[34px]">
                  Private AI copilots wired into real operations.
                </h3>
                <p className="mt-3.5 text-sm leading-[1.85] text-[var(--quiet)] sm:text-[15px]">
                  Skip noisy chatbots. We build private document extraction, RAG knowledge
                  assistants, and automated executive reporting that run securely on your own data.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                {AI_WORKFLOWS.map((wf) => (
                  <div
                    key={wf.label}
                    className="rounded-2xl border border-[#e3d7c3] bg-white/95 p-4.5 shadow-[0_10px_24px_-16px_rgba(120,76,16,0.16)]"
                  >
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                      Automated
                    </div>
                    <div className="font-display mt-1.5 text-base font-semibold text-[var(--ink)]">
                      {wf.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--quiet)]">{wf.meta}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* PANEL 04 — Deep Midnight Obsidian (Glides in from RIGHT) */}
          <article className="cb-stack-board relative overflow-hidden rounded-3xl border border-slate-700/80 bg-[var(--dark-plane)] text-white shadow-[0_34px_84px_-24px_rgba(11,17,32,0.58)] lg:sticky lg:top-[146px] lg:z-[14]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(50% 65% at 86% 24%, rgba(37, 99, 235, 0.28) 0%, rgba(11, 17, 32, 0) 70%), radial-gradient(38% 50% at 12% 88%, rgba(201, 130, 30, 0.14) 0%, rgba(11, 17, 32, 0) 70%)",
              }}
            />
            <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>04 · Growth, Security &amp; Ownership</span>
                  </span>
                  <span className="font-display text-4xl font-semibold tracking-tight text-white/10">
                    04
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-3xl lg:text-[34px]">
                  NDAs, full IP ownership &amp; 90-day warranty.
                </h3>
                <p className="mt-3.5 text-sm leading-[1.85] text-slate-300 sm:text-[15px]">
                  OWASP security hardening, clean documentation, measurable SEO/ads attribution,
                  and 100% repository ownership assigned directly to your business.
                </p>

                <div className="mt-7">
                  <Link
                    to="/about/"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    <span>Explore our process &amp; values</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-6">
                {IP_GUARANTEES.map((line) => (
                  <div
                    key={line}
                    className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/6 px-5 py-3.5 backdrop-blur-md"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span className="text-sm font-medium text-slate-100">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
