import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Magnet } from "@/components/motion/Magnet";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";

interface CtaBannerProps {
  title?: string;
  description?: string;
  servicePreselect?: string;
  projectPreselect?: string;
}

/**
 * Dark obsidian CTA finale featuring a soft-curved Cobalt Glowing Edge horizon
 * that melts the light ivory page seamlessly into the dark architectural stage,
 * paired with a rounded curtain bottom edge lifting cleanly over the Footer.
 */
export function CtaBanner({
  title = "Make room for better software.",
  description = "Request a 30-minute discovery call. We reply within one business day and send a written proposal within 48 hours after the call.",
  servicePreselect,
  projectPreselect,
}: CtaBannerProps) {
  const idleReady = useIdleReady();
  const wrapRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const queryParams = new URLSearchParams();
  if (servicePreselect) queryParams.set("service", servicePreselect);
  if (projectPreselect) queryParams.set("project", projectPreselect);
  queryParams.set("call", "1");
  const target = `/contact/?${queryParams.toString()}#inquiry-form`;

  const titleWords = title.split(" ");

  useDeferredGsap(
    (gsap) => {
      if (prefersReducedMotion()) return;

      // Soft curved horizon gently flattens and glows brighter as you scroll in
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
              end: "top 20%",
              scrub: 0.45,
            },
          }
        );
      }

      if (ringRef.current && wrapRef.current) {
        gsap.fromTo(
          ringRef.current,
          { rotate: 4, scale: 0.94, force3D: true },
          {
            rotate: 28,
            scale: 1.06,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
            },
          }
        );
      }

      if (innerRingRef.current && wrapRef.current) {
        gsap.fromTo(
          innerRingRef.current,
          { rotate: -8, scale: 1.04, force3D: true },
          {
            rotate: -28,
            scale: 0.94,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll(".cb-cta-word");
        if (words.length) {
          gsap.from(words, {
            y: 20,
            opacity: 0,
            duration: 0.62,
            stagger: 0.055,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 90%",
              once: true,
            },
          });
        }
      }
    },
    wrapRef,
    idleReady,
    [title]
  );

  return (
    <div ref={wrapRef} className="cb-defer-section relative overflow-x-clip bg-[var(--paper)] pt-14 sm:pt-20">
      {/* =====================================================================
          GLOWING EDGE: Soft curved Cobalt atmospheric horizon melting light -> dark
         ===================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-16 w-full sm:h-24"
      >
        {/* Heavily feathered Cobalt & Sky ambient aura behind the curve */}
        <div
          ref={glowRef}
          className="absolute -inset-x-[12%] -top-10 h-32 rounded-[100%] blur-[46px] will-change-transform sm:-top-14 sm:h-44 sm:blur-[58px]"
          style={{
            background:
              "radial-gradient(56% 78% at 50% 62%, rgba(37, 99, 235, 0.54) 0%, rgba(56, 189, 248, 0.28) 42%, rgba(252, 251, 248, 0) 78%)",
          }}
        />

        {/* Sculpted soft convex obsidian dome rising gently into the ivory canvas */}
        <div
          ref={archRef}
          className="absolute -inset-x-[14%] bottom-0 top-2 origin-bottom rounded-t-[100%] bg-[var(--dark-plane)] shadow-[0_-18px_54px_-6px_rgba(37,99,235,0.42)] will-change-transform"
        >
          {/* Soft feathered luminous rim light along the horizon ridge */}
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
      <section className="relative -mt-1 overflow-hidden rounded-b-[20px] bg-[var(--dark-plane)] pb-16 pt-8 text-[var(--dark-ink)] sm:rounded-b-[26px] sm:pb-24 sm:pt-10">
        {/* Ambient Cobalt & Warm Brass interior illumination (feathered cleanly below curve) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(46% 62% at 88% 58%, rgba(37, 99, 235, 0.2) 0%, rgba(11, 17, 32, 0) 70%), radial-gradient(38% 52% at 14% 88%, rgba(201, 130, 30, 0.12) 0%, rgba(11, 17, 32, 0) 70%)",
          }}
        />

        {/* Concentric scrubbed architectural squircle outlines */}
        <div
          ref={ringRef}
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-1/2 hidden h-[360px] w-[360px] -translate-y-1/2 rotate-[13deg] rounded-[76px] border border-[var(--dark-accent-ring)] will-change-transform lg:block"
        />
        <div
          ref={innerRingRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-1/2 hidden h-[220px] w-[220px] -translate-y-1/2 -rotate-[12deg] rounded-[52px] border border-amber-400/20 will-change-transform lg:block"
        />

        <Container className="relative z-10">
          <Eyebrow label="The Next Chapter of Your Stack" dot inverted />

          <h2
            ref={headingRef}
            className="font-display mt-5 max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-[var(--dark-ink)] sm:text-6xl lg:text-[80px]"
          >
            {titleWords.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="cb-cta-word inline-block">{word}</span>
                {idx < titleWords.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="space-y-4">
              <p className="max-w-md text-[14px] leading-[1.85] text-[var(--dark-copy)]">
                {description}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--dark-muted)]">
                Mutual NDA on request · 90-day post-launch warranty
              </p>
            </div>

            <Magnet strength={5} className="w-full shrink-0 sm:w-auto">
              <ActionButton
                to={target}
                variant="inverted"
                size="lg"
                rightMeta={
                  <>
                    <span>48h post-call</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </>
                }
                className="w-full shrink-0 sm:w-auto"
              >
                Request a 30-minute call
              </ActionButton>
            </Magnet>
          </div>
        </Container>
      </section>
    </div>
  );
}
