import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { ensureGsapRegistered, gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";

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

/**
 * Scroll-scrubbed manifesto interlude: opposing kinetic ribbons drift in opposite
 * directions while display words light up progressively strictly tied to scroll.
 */
export function ScrollManifestoBand() {
  const bandRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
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

      if (textRef.current) {
        const split = SplitText.create(textRef.current, {
          type: "words",
          wordsClass: "inline-block",
          reduceWhiteSpace: false,
        });

        gsap.fromTo(
          split.words,
          { opacity: 0.18, y: 8, force3D: true },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top 78%",
              end: "center 40%",
              scrub: 0.35,
            },
          }
        );
      }
    },
    { scope: bandRef }
  );

  return (
    <section
      ref={bandRef}
      aria-label="Engineering philosophy"
      className="relative overflow-x-clip border-y border-[var(--line)] bg-[var(--paper-card)] py-14 sm:py-20"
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

      {/* Centerpiece Scroll-Painted Typography */}
      <Container className="py-12 sm:py-16">
        <p
          ref={textRef}
          className="font-display mx-auto max-w-5xl text-center text-3xl font-medium leading-[1.14] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[58px]"
        >
          Scattered spreadsheets slow teams down.{" "}
          <span className="text-[var(--brand)]">Unified software compounds</span> every single day.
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
