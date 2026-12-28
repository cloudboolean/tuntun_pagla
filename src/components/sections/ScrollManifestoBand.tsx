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
 * Scroll-scrubbed manifesto interlude: opposing kinetic ribbons drift in opposite
 * directions while display words rise and sharpen progressively on scroll, while
 * keeping >= 7:1 WCAG AA contrast at every scroll position (no SplitText/aria-label bloat).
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
              (target as HTMLElement).dataset.accent === "true" ? "#1d4ed8" : "#0f172a",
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
      className="cb-defer-section relative overflow-x-clip border-y border-[var(--line)] bg-[var(--paper-card)] py-14 sm:py-20"
    >
      {/* Top Opposing Scroll Ribbon */}
      <div aria-hidden="true" className="overflow-hidden border-b border-[var(--line)] pb-4">
        <div
          ref={topTrackRef}
          className="flex w-max items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--ink-soft)] will-change-transform"
        >
          {[...TOP_RIBBON, ...TOP_RIBBON, ...TOP_RIBBON].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-px w-6 bg-[var(--brand)]/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Centerpiece Scroll-Painted Typography (readable >= 7.2:1 contrast at all scroll positions) */}
      <Container className="py-12 sm:py-16">
        <p className="font-display mx-auto max-w-5xl text-center text-3xl font-medium leading-[1.14] tracking-[-0.035em] text-[var(--quiet)] sm:text-5xl lg:text-[58px]">
          {MANIFESTO_TOKENS.map((token, idx) => (
            <span key={`${token.text}-${idx}`}>
              <span
                data-accent={token.accent ? "true" : "false"}
                className={`cb-manifesto-word inline-block ${
                  token.accent ? "text-[var(--brand-dark)]" : "text-[var(--quiet)]"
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
      <div aria-hidden="true" className="overflow-hidden border-t border-[var(--line)] pt-4">
        <div
          ref={bottomTrackRef}
          className="flex w-max items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--signal-text)] will-change-transform"
        >
          {[...BOTTOM_RIBBON, ...BOTTOM_RIBBON, ...BOTTOM_RIBBON].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-px w-6 bg-[var(--signal)]/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
