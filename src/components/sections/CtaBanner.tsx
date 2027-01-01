import { ArrowUpRight, Check, FileCode2, Layers, Mail, Phone, ShieldCheck } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Magnet } from "@/components/motion/Magnet";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/data/site";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";

interface CtaBannerProps {
  title?: string;
  description?: string;
  servicePreselect?: string;
  projectPreselect?: string;
}

const DEFAULT_TITLE = "Let’s scope your build.";

const QUICK_SCOPE_TRACKS = [
  {
    short: "Custom ERP",
    service: "Custom Software Development",
    specNote: "Domain schema, role permissions, billing & multi-branch APIs",
  },
  {
    short: "Web & Mobile",
    service: "Web Development",
    specNote: "Fast SSR storefronts, customer portals & Flutter/React Native apps",
  },
  {
    short: "Cloud & DevOps",
    service: "Cloud Solutions & DevOps",
    specNote: "Azure/AWS architecture, Docker CI/CD & zero-downtime cutovers",
  },
  {
    short: "AI Automation",
    service: "AI & Automation",
    specNote: "Private RAG copilots, document extraction & ERP webhook sync",
  },
  {
    short: "SEO & Growth",
    service: "Digital Marketing & SEO",
    specNote: "Technical SEO audit, schema & GA4/CRM conversion attribution",
  },
] as const;

const RISK_REVERSAL_POINTS = [
  "Written scope & fixed milestones in 48h",
  "100% source code ownership & mutual NDA",
  "90-day post-launch warranty",
] as const;

/**
 * Dark obsidian CTA finale combining our soft-curved Cobalt Glowing Edge horizon
 * with CTA Gallery's highest-converting B2B patterns (Twohands × Modulify × Bannerbear):
 * interactive scope prompt + quick service chips, dual-path primary/secondary CTAs,
 * scannable risk-reversal strip, and a live 48-hour delivery artifact preview card.
 */
export function CtaBanner({
  title = DEFAULT_TITLE,
  description = "Share a one-line overview or jump straight to a 30-minute discovery call. We reply within one business day and deliver a written architectural scope in 48 hours.",
  servicePreselect,
  projectPreselect,
}: CtaBannerProps) {
  const idleReady = useIdleReady();
  const navigate = useNavigate();
  const briefInputId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const initialTrack =
    QUICK_SCOPE_TRACKS.find((t) => t.service === servicePreselect)?.service ??
    servicePreselect ??
    QUICK_SCOPE_TRACKS[0].service;

  const [selectedService, setSelectedService] = useState(initialTrack);
  const [brief, setBrief] = useState("");

  const activeTrack =
    QUICK_SCOPE_TRACKS.find((t) => t.service === selectedService) ?? QUICK_SCOPE_TRACKS[0];

  const buildContactUrl = (opts: { includeBrief?: boolean; call?: boolean }) => {
    const params = new URLSearchParams();
    if (selectedService) params.set("service", selectedService);
    if (projectPreselect) params.set("project", projectPreselect);
    if (opts.includeBrief && brief.trim()) params.set("brief", brief.trim());
    if (opts.call) params.set("call", "1");
    return `/contact/?${params.toString()}#inquiry-form`;
  };

  const handleScopeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(buildContactUrl({ includeBrief: true, call: true }));
  };

  useDeferredGsap(
    (gsap) => {
      if (prefersReducedMotion()) return;

      if (archRef.current && wrapRef.current) {
        gsap.fromTo(
          archRef.current,
          { scaleY: 1.25, y: 14, force3D: true },
          {
            scaleY: 0.72,
            y: 0,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 95%",
              end: "top 25%",
              scrub: 0.45,
            },
          }
        );
      }

      if (glowRef.current && wrapRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.55, scale: 0.92, force3D: true },
          {
            opacity: 1,
            scale: 1.06,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 95%",
              end: "top 30%",
              scrub: 0.5,
            },
          }
        );
      }
    },
    wrapRef,
    idleReady
  );

  const callTarget = buildContactUrl({ call: true });

  return (
    <div ref={wrapRef} className="cb-defer-compact relative overflow-x-clip bg-[var(--paper)] pt-14 sm:pt-20">
      {/* =====================================================================
          GLOWING EDGE: Soft curved Cobalt atmospheric horizon melting light -> dark
         ===================================================================== */}
      <div aria-hidden="true" className="pointer-events-none relative h-16 w-full sm:h-24">
        <div
          ref={glowRef}
          className="absolute -inset-x-[12%] -top-10 h-32 rounded-[100%] blur-[46px] will-change-transform sm:-top-14 sm:h-44 sm:blur-[58px]"
          style={{
            background:
              "radial-gradient(56% 78% at 50% 62%, rgba(37, 99, 235, 0.54) 0%, rgba(56, 189, 248, 0.28) 42%, rgba(252, 251, 248, 0) 78%)",
          }}
        />

        <div
          ref={archRef}
          className="absolute -inset-x-[14%] bottom-0 top-2 origin-bottom rounded-t-[100%] bg-[var(--dark-plane)] shadow-[0_-18px_54px_-6px_rgba(37,99,235,0.42)] will-change-transform"
        >
          <div
            className="absolute inset-x-[18%] top-0 h-[2px] rounded-full opacity-75 blur-[1px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(147, 197, 253, 0.75) 35%, rgba(255, 255, 255, 0.9) 50%, rgba(147, 197, 253, 0.75) 65%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Main Dark Obsidian CTA Curtain Body */}
      <section className="relative -mt-1 overflow-hidden rounded-b-[20px] bg-[var(--dark-plane)] pb-16 pt-8 text-[var(--dark-ink)] sm:rounded-b-[26px] sm:pb-24 sm:pt-12">
        {/* Ambient Cobalt & Warm Brass illumination + subtle film grain + architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(46% 62% at 86% 42%, rgba(37, 99, 235, 0.2) 0%, rgba(11, 17, 32, 0) 70%), radial-gradient(38% 52% at 12% 88%, rgba(201, 130, 30, 0.12) 0%, rgba(11, 17, 32, 0) 70%)",
          }}
        />
        <div aria-hidden="true" className="cb-grain-overlay" />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="cb-cta-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#93c5fd" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cb-cta-grid)" />
        </svg>

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Editorial Headline + Interactive Scope Capture + Dual CTAs */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl font-normal leading-[1.03] tracking-[-0.04em] text-[var(--dark-ink)] sm:text-5xl lg:text-[64px]">
                {title === DEFAULT_TITLE ? (
                  <>
                    Let’s scope{" "}
                    <em className="font-editorial text-[1.14em] font-normal text-blue-300">
                      your build.
                    </em>
                  </>
                ) : (
                  title
                )}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-[1.75] text-slate-300 sm:text-[15px]">
                {description}
              </p>

              {/* Quick Scope Chips (1:1 synced to ContactForm services) */}
              <div
                role="group"
                aria-label="Select project focus"
                className="mt-6 flex flex-wrap gap-2"
              >
                {QUICK_SCOPE_TRACKS.map((track) => {
                  const active = selectedService === track.service;
                  return (
                    <button
                      key={track.service}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedService(track.service)}
                      className={`inline-flex min-h-8 cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-blue-300 bg-white text-[var(--dark-plane)]"
                          : "border-white/15 bg-white/[0.05] text-slate-200 hover:border-white/35 hover:bg-white/[0.1]"
                      }`}
                    >
                      {track.short}
                    </button>
                  );
                })}
              </div>

              {/* Interactive Inline Brief Capture Bar + Dual-Path CTAs */}
              <form onSubmit={handleScopeSubmit} className="mt-4 max-w-xl">
                <label htmlFor={briefInputId} className="sr-only">
                  Briefly describe what you are looking to build
                </label>
                <div className="flex flex-col gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] p-2 backdrop-blur-md focus-within:border-blue-300/70 sm:flex-row sm:items-center sm:rounded-full sm:p-1.5 sm:pl-4">
                  <input
                    id={briefInputId}
                    type="text"
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="What are you building? e.g. multi-branch ERP, clinic portal..."
                    className="min-h-[42px] w-full flex-1 bg-transparent px-2 text-sm text-white placeholder:text-slate-400 focus:outline-none sm:px-0"
                  />
                  <Magnet strength={4} className="w-full shrink-0 sm:w-auto">
                    <ActionButton
                      type="submit"
                      variant="inverted"
                      size="md"
                      arrowChip
                      className="w-full whitespace-nowrap sm:w-auto"
                    >
                      <span>Get a 48h Scope</span>
                    </ActionButton>
                  </Magnet>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <ActionButton
                    to={callTarget}
                    size="sm"
                    className="!border-white/20 !bg-white/[0.07] !text-white hover:!border-white/45 hover:!bg-white/[0.14]"
                  >
                    <span>Book a 30-min discovery call</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </ActionButton>
                  <span className="text-xs text-slate-300">
                    Or call{" "}
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-semibold text-white underline-offset-4 hover:text-blue-200 hover:underline"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </span>
                </div>
              </form>

              {/* Scannable 3-item Risk-Reversal Micro-Trust Strip */}
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-200">
                {RISK_REVERSAL_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300"
                    >
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Live 48-Hour Delivery Artifact Card (Bannerbear × Langchain pattern) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-white/[0.045] p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                    What you receive in 48h
                  </span>
                  <span className="inline-flex items-center rounded-full border border-blue-400/35 bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-200">
                    {activeTrack.short}
                  </span>
                </div>

                <ol className="mt-5 space-y-4">
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/15 text-blue-200">
                      <FileCode2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-200">
                        01 · Architecture Spec
                      </div>
                      <p className="mt-1 text-xs leading-[1.65] text-slate-200">
                        {activeTrack.specNote}.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-300/30 bg-amber-400/15 text-amber-200">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-200">
                        02 · Fixed Milestone Quote
                      </div>
                      <p className="mt-1 text-xs leading-[1.65] text-slate-200">
                        Phased deliverables, clear engineering timeline, and transparent milestone
                        pricing with zero hidden fees.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-200">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-200">
                        03 · Weekly Demos &amp; Full IP
                      </div>
                      <p className="mt-1 text-xs leading-[1.65] text-slate-200">
                        Your own Git repository and cloud accounts from sprint one, backed by our
                        90-day post-launch warranty.
                      </p>
                    </div>
                  </li>
                </ol>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-300">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
