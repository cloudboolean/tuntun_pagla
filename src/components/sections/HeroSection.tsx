import { ArrowUpRight, Clock } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { InteractiveBlueprintField } from "@/components/motion/InteractiveBlueprintField";
import { Magnet } from "@/components/motion/Magnet";
import { RotatingBlurText, TextShimmer } from "@/components/motion/MotionPrimitives";
import { HeroProductDeck } from "@/components/sections/HeroProductDeck";
import { TechnologyExplainerStage } from "@/components/sections/TechnologyExplainerSection";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/data/site";
import { getClientDestination, NORMAL_TESTIMONIAL_AUTHORS } from "@/data/testimonials";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";
import { logoSources } from "@/utils/responsiveImages";

const HERO_ROTATING_OUTCOMES = [
  "Better operations.",
  "Faster workflows.",
  "Smarter cloud.",
  "Built to scale.",
] as const;

export function HeroSection() {
  const idleReady = useIdleReady();
  const heroRef = useRef<HTMLElement>(null);
  const portalWrapRef = useRef<HTMLDivElement>(null);
  const portalStageRef = useRef<HTMLDivElement>(null);

  // Defer below-the-fold GSAP/ScrollTrigger import & registration until user interaction / idle
  useDeferredGsap(
    (gsap) => {
      if (prefersReducedMotion()) return;

      if (portalWrapRef.current && portalStageRef.current) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          gsap.fromTo(
            portalStageRef.current,
            {
              scale: 0.965,
              y: 22,
              opacity: 0.88,
              force3D: true,
            },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: portalWrapRef.current,
                start: "top 94%",
                end: "top 22%",
                scrub: 0.35,
              },
            }
          );

          gsap.fromTo(
            portalStageRef.current,
            {
              scale: 1,
              force3D: true,
            },
            {
              scale: 0.975,
              ease: "none",
              force3D: true,
              immediateRender: false,
              scrollTrigger: {
                trigger: portalWrapRef.current,
                start: "bottom 72%",
                end: "bottom 8%",
                scrub: 0.35,
              },
            }
          );
        });
      }
    },
    heroRef,
    idleReady
  );

  return (
    <section ref={heroRef} className="bg-[var(--paper)]">
      {/* =====================================================================
          SCREEN 1: SPLIT EDITORIAL HERO + PRODUCT DECK + CLIENT MARQUEE
         ===================================================================== */}
      <div className="relative flex min-h-[calc(100svh-84px)] flex-col justify-between overflow-hidden bg-[var(--paper)] md:min-h-[calc(100svh-96px)]">
        {/* ThreeUI-style reactive architectural blueprint field */}
        <InteractiveBlueprintField />

        {/* Main Split Editorial & Interactive Real-Product Showcase */}
        <div className="relative z-10 my-auto w-full py-4 sm:py-9 lg:py-11">
          <Container>
            <div className="grid items-center gap-6 sm:gap-9 lg:grid-cols-12 lg:gap-10 xl:gap-14">
              {/* Left Column: High-Impact Editorial Pitch */}
              <div className="lg:col-span-6">
                <div>
                  <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[1.5px] w-5 shrink-0 rounded-full bg-[var(--signal)]"
                    />
                    <TextShimmer>{SITE_CONFIG.motto}</TextShimmer>
                  </p>
                </div>

                <h1 className="font-display mt-3 text-[27px] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--ink)] min-[360px]:text-[32px] min-[400px]:text-[36px] sm:mt-4 sm:text-[48px] lg:text-[46px] xl:text-[56px] 2xl:text-[62px]">
                  <span className="block text-[var(--ink)]">
                    Custom software.
                  </span>{" "}
                  <span className="font-editorial block text-[1.14em] leading-[1.0] text-[var(--brand-dark)] sm:whitespace-nowrap">
                    <RotatingBlurText
                      phrases={HERO_ROTATING_OUTCOMES}
                      intervalMs={3400}
                    />
                  </span>
                </h1>

                <p className="mt-3 max-w-[540px] text-[14px] leading-[1.65] text-[var(--quiet)] sm:mt-5 sm:text-[15.5px] sm:leading-[1.72]">
                  We create intelligent software, deliver reliable cloud solutions, and drive
                  meaningful digital growth — helping businesses simplify operations, connect
                  seamlessly, and reach more customers.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2.5 min-[430px]:grid-cols-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                  <Magnet strength={5} className="w-full sm:w-auto">
                    <ActionButton
                      to="/contact/#inquiry-form"
                      size="lg"
                      arrowChip
                      className="w-full whitespace-nowrap !px-4 text-[13px] sm:w-auto sm:!px-6 sm:text-[13.5px]"
                    >
                      <span>Start a Project</span>
                    </ActionButton>
                  </Magnet>

                  <Magnet strength={5} className="w-full sm:w-auto">
                    <ActionButton
                      to="/work/"
                      variant="secondary"
                      size="lg"
                      className="w-full whitespace-nowrap !px-4 text-[13px] sm:w-auto sm:!px-6 sm:text-[13.5px]"
                    >
                      <span>See our work</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </ActionButton>
                  </Magnet>
                </div>

                <div className="mt-4 flex flex-wrap items-center text-xs text-[var(--quiet)] sm:mt-5">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock className="h-3.5 w-3.5 text-[var(--ink-soft)]" aria-hidden="true" />
                    <span>We reply within one business day.</span>
                  </span>
                </div>
              </div>

              {/* Right Column: Authentic Shipped Product Snapshot Switcher */}
              <div className="lg:col-span-6">
                <HeroProductDeck />
              </div>
            </div>
          </Container>
        </div>

        {/* Full-Width Edge-to-Edge Rolling Client Logo Marquee */}
        <div
          aria-label="Client organizations"
          className="relative z-10 w-full border-y border-[var(--line)] bg-white/85 py-3.5 backdrop-blur-sm"
        >
          <div className="hero-marquee relative w-full overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-20"
            />

            <div className="hero-marquee-track items-center py-0.5">
              {/* Track Half A (2 passes so wide/4K monitors stay edge-to-edge seamless) */}
              <div className="flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5">
                {NORMAL_TESTIMONIAL_AUTHORS.map((client) => {
                  const dest = getClientDestination(client.id);
                  return (
                    <Link
                      key={client.id}
                      to={dest.to}
                      title={`${client.company} — ${dest.hint}`}
                      aria-label={`${client.company} — ${dest.hint}`}
                      className="logo-plate group relative flex h-[54px] aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--logo-border)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_18px_-8px_rgba(37,99,235,0.35)] sm:h-[64px]"
                    >
                      <img
                        src={client.logo}
                        srcSet={logoSources(client.logo)}
                        sizes="(min-width: 640px) 118px, 98px"
                        width={800}
                        height={440}
                        loading="lazy"
                        decoding="async"
                        alt={`${client.company} logo`}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                  );
                })}
                {NORMAL_TESTIMONIAL_AUTHORS.slice(0, 4).map((client) => {
                  const dest = getClientDestination(client.id);
                  return (
                    <Link
                      key={`${client.id}-a2`}
                      to={dest.to}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="hero-marquee-duplicate logo-plate group relative flex h-[54px] aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--logo-border)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_18px_-8px_rgba(37,99,235,0.35)] sm:h-[64px]"
                    >
                      <img
                        src={client.logo}
                        srcSet={logoSources(client.logo)}
                        sizes="(min-width: 640px) 118px, 98px"
                        width={800}
                        height={440}
                        loading="lazy"
                        decoding="async"
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </Link>
                  );
                })}
              </div>

              {/* Track Half B (Exact mirror for seamless -50% infinite loop) */}
              <div
                aria-hidden="true"
                className="hero-marquee-duplicate flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
              >
                {[...NORMAL_TESTIMONIAL_AUTHORS, ...NORMAL_TESTIMONIAL_AUTHORS.slice(0, 4)].map(
                  (client, idx) => {
                    const dest = getClientDestination(client.id);
                    return (
                      <Link
                        key={`${client.id}-b${idx}`}
                        to={dest.to}
                        tabIndex={-1}
                        className="logo-plate group relative flex h-[54px] aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--logo-border)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_18px_-8px_rgba(37,99,235,0.35)] sm:h-[64px]"
                      >
                        <img
                          src={client.logo}
                          srcSet={logoSources(client.logo)}
                          sizes="(min-width: 640px) 118px, 98px"
                          width={800}
                          height={440}
                          loading="lazy"
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SCREEN 2: PORTAL WRAP & UNFOLD CONTINUOUS "HOW WE WORK" STAGE
         ===================================================================== */}
      <div ref={portalWrapRef} className="cb-defer-section relative w-full overflow-x-clip border-b border-[var(--line)] bg-[var(--paper)]">
        <div ref={portalStageRef} className="will-change-transform">
          <TechnologyExplainerStage />
        </div>
      </div>
    </section>
  );
}
