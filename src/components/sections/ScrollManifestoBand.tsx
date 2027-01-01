import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";

const TOP_RIBBON = [
  "CUSTOM SOFTWARE",
  "CLOUD ARCHITECTURE",
  "AI AUTOMATION",
  "DIGITAL GROWTH",
  "MULTI-BRANCH ERP",
  "ZERO-DOWNTIME CI/CD",
];

const BOTTOM_RIBBON = [
  "RETAIL ERP",
  "HEALTHCARE SUITE",
  "SCHOOL ERP",
  "SALES CRM",
  "D2C E-COMMERCE",
  "99.9% UPTIME",
];

const MANIFESTO_TOKENS: { text: string; accent?: boolean }[] = [
  { text: "Scattered" },
  { text: "spreadsheets" },
  { text: "slow" },
  { text: "teams" },
  { text: "down." },
  { text: "Unified", accent: true },
  { text: "software", accent: true },
  { text: "compounds", accent: true },
  { text: "every" },
  { text: "single" },
  { text: "day." },
];

/**
 * Dark sheet-overlap manifesto interlude inspired by Orvante's monochrome contrast rhythm:
 * breaks the light scroll cadence with a rounded obsidian architectural sheet, subtle film grain,
 * editorial index bar, opposing kinetic ribbons, and scroll-painted words maintaining >= 6.8:1
 * WCAG AA contrast at every scroll position.
 */
export function ScrollManifestoBand() {
  const idleReady = useIdleReady();
  const bandRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useDeferredGsap(
    (gsap) => {
      if (!bandRef.current || prefersReducedMotion()) return;

      if (topTrackRef.current) {
        gsap.fromTo(
          topTrackRef.current,
          { xPercent: 0, force3D: true },
          {
            xPercent: -18,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      }

      if (bottomTrackRef.current) {
        gsap.fromTo(
          bottomTrackRef.current,
          { xPercent: -18, force3D: true },
          {
            xPercent: 0,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      }

      const words = bandRef.current.querySelectorAll<HTMLElement>(".cb-manifesto-word");
      if (words.length) {
        gsap.fromTo(
          words,
          { y: 10, force3D: true },
          {
            y: 0,
            color: (_idx, target) =>
              (target as HTMLElement).dataset.accent === "true" ? "#93c5fd" : "#f8fafc",
            stagger: 0.08,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top 82%",
              end: "center 42%",
              scrub: 0.35,
            },
          }
        );
      }
    },
    bandRef,
    idleReady
  );

  return (
    <section
      ref={bandRef}
      aria-label="Engineering philosophy"
      className="cb-defer-mobile relative z-10 overflow-x-clip bg-[var(--paper)] px-2.5 py-6 sm:px-4 sm:py-8"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[var(--dark-plane)] text-[var(--dark-ink)] shadow-[0_32px_80px_-34px_rgba(11,17,32,0.72)] sm:rounded-[40px]">
        {/* Subtle studio top radial sheen & inline SVG film grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 45% at 50% 0%, rgba(59, 130, 246, 0.14) 0%, rgba(11, 17, 32, 0) 72%)",
          }}
        />
        <div aria-hidden="true" className="cb-grain-overlay" />

        {/* Editorial 3-point index bar (Orvante rhythm) */}
        <div className="relative z-10 border-b border-white/10">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-3 py-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              <span>EST 2021</span>
              <span className="inline-flex items-center gap-2 text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Built for production</span>
              </span>
              <span className="hidden sm:inline">100% IP Ownership</span>
            </div>
          </Container>
        </div>

        {/* Top Opposing Scroll Ribbon */}
        <div aria-hidden="true" className="relative z-10 overflow-hidden border-b border-white/10 py-3.5">
          <div
            ref={topTrackRef}
            className="flex w-max items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300 will-change-transform"
          >
            {[...TOP_RIBBON, ...TOP_RIBBON, ...TOP_RIBBON].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-px w-6 bg-blue-400/50" />
              </span>
            ))}
          </div>
        </div>

        {/* Centerpiece Scroll-Painted Typography (>= 6.8:1 WCAG AA contrast at rest and 18:1 painted) */}
        <Container className="relative z-10 py-14 sm:py-20 lg:py-24">
          <p className="font-display mx-auto max-w-5xl text-center text-3xl font-normal leading-[1.12] tracking-[-0.035em] text-[#8d9db6] sm:text-5xl lg:text-[62px]">
            {MANIFESTO_TOKENS.map((token, idx) => (
              <span key={`${token.text}-${idx}`}>
                <span
                  data-accent={token.accent ? "true" : "false"}
                  className={`cb-manifesto-word inline-block ${
                    token.accent
                      ? "font-editorial text-[1.14em] text-blue-300"
                      : "text-[#8d9db6]"
                  }`}
                >
                  {token.text}
                </span>
                {idx < MANIFESTO_TOKENS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </Container>

        {/* Bottom Opposing Scroll Ribbon */}
        <div aria-hidden="true" className="relative z-10 overflow-hidden border-t border-white/10 py-3.5">
          <div
            ref={bottomTrackRef}
            className="flex w-max items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300 will-change-transform"
          >
            {[...BOTTOM_RIBBON, ...BOTTOM_RIBBON, ...BOTTOM_RIBBON].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-px w-6 bg-amber-300/45" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
