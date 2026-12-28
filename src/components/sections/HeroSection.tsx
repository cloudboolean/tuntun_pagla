import { ArrowDown, ArrowUpRight, Clock } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { isHeroRevealPlaying } from "@/components/motion/HeroRevealPreloader";
import { InteractiveBlueprintField } from "@/components/motion/InteractiveBlueprintField";
import { Magnet } from "@/components/motion/Magnet";
import { RotatingBlurText, TextShimmer } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { HeroProductDeck } from "@/components/sections/HeroProductDeck";
import { TechnologyExplainerStage } from "@/components/sections/TechnologyExplainerSection";
import { ActionButton } from "@/components/ui/ActionButton";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/data/site";
import { getClientDestination, NORMAL_TESTIMONIAL_AUTHORS } from "@/data/testimonials";
import { ensureGsapRegistered, gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";
import { logoSources } from "@/utils/responsiveImages";

const HERO_ROTATING_OUTCOMES = [
  "Better operations.",
  "Faster workflows.",
  "Smarter cloud.",
  "Built to scale.",
] as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const portalWrapRef = useRef<HTMLDivElement>(null);
  const portalStageRef = useRef<HTMLDivElement>(null);
  const proofGridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion()) return;

      // Sync entrance slightly behind initial Minimal Hero Reveal preloader if active
      const initialDelay = isHeroRevealPlaying() ? 0.42 : 0;
      const tl = gsap.timeline({ delay: initialDelay, defaults: { ease: "power3.out" } });

      if (eyebrowRef.current) {
        tl.from(eyebrowRef.current, {
          y: 12,
          opacity: 0,
          duration: 0.45,
          clearProps: "transform,opacity",
        });
      }

      if (headlineLine1Ref.current) {
        const split = SplitText.create(headlineLine1Ref.current, {
          type: "words",
          wordsClass: "inline-block",
          reduceWhiteSpace: false,
        });
        tl.from(
          split.words,
          {
            y: 20,
            opacity: 0,
            duration: 0.56,
            stagger: 0.055,
            force3D: true,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        );
      }

      if (headlineLine2Ref.current) {
        tl.from(
          headlineLine2Ref.current,
          {
            y: 18,
            opacity: 0,
            duration: 0.56,
            force3D: true,
            clearProps: "transform,opacity",
          },
          "-=0.42"
        );
      }

      if (summaryRef.current) {
        tl.from(
          summaryRef.current,
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            clearProps: "transform,opacity",
          },
          "-=0.38"
        );
      }

      if (ctaRef.current) {
        tl.from(
          ctaRef.current.children,
          {
            y: 12,
            opacity: 0,
            duration: 0.46,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.34"
        );
      }

      if (noteRef.current) {
        tl.from(
          noteRef.current,
          {
            y: 8,
            opacity: 0,
            duration: 0.4,
            clearProps: "transform,opacity",
          },
          "-=0.28"
        );
      }

      if (deckRef.current) {
        tl.from(
          deckRef.current,
          {
            y: 20,
            opacity: 0,
            scale: 0.975,
            duration: 0.72,
            clearProps: "transform,opacity",
          },
          "-=0.58"
        );
      }

      if (portalWrapRef.current && portalStageRef.current) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          // Pure GPU compositor depth glide on entry (no per-frame clip-path raster thrash)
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

          // Gentle depth recede on exit as the next section approaches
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

      if (proofGridRef.current) {
        const cells = proofGridRef.current.querySelectorAll(".hero-proof-cell");
        if (cells.length) {
          gsap.from(cells, {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.075,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: proofGridRef.current,
              start: "top 92%",
              once: true,
            },
          });
        }
      }
    },
    { scope: heroRef }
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
        <div className="relative z-10 my-auto w-full py-8 sm:py-10 lg:py-12">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
              {/* Left Column: High-Impact Editorial Pitch */}
              <div className="lg:col-span-6">
                <div ref={eyebrowRef}>
                  <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[1.5px] w-5 shrink-0 rounded-full bg-[var(--signal)]"
                    />
                    <TextShimmer>{SITE_CONFIG.motto}</TextShimmer>
                  </p>
                </div>

                <h1 className="font-display mt-4 text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] min-[375px]:text-[36px] min-[430px]:text-[42px] sm:text-[56px] xl:text-[68px]">
                  <span ref={headlineLine1Ref} className="block text-[var(--ink)]">
                    Custom software.
                  </span>{" "}
                  <span ref={headlineLine2Ref} className="block text-[var(--brand)]">
                    <RotatingBlurText
                      phrases={HERO_ROTATING_OUTCOMES}
                      intervalMs={3200}
                    />
                  </span>
                </h1>

                <p
                  ref={summaryRef}
                  className="mt-5 max-w-[520px] text-[15px] leading-[1.72] text-[var(--quiet)] sm:text-[16.5px]"
                >
                  We create intelligent software, deliver reliable cloud solutions, and drive
                  meaningful digital growth — helping businesses simplify operations, connect
                  seamlessly, and reach more customers.
                </p>

                <div
                  ref={ctaRef}
                  className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
                >
                  <Magnet strength={5} className="w-full sm:w-auto">
                    <ActionButton
                      to="/contact/#inquiry-form"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      <span>Start a Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </ActionButton>
                  </Magnet>

                  <Magnet strength={5} className="w-full sm:w-auto">
                    <ActionButton
                      to="/work/"
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      <span>See our work</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </ActionButton>
                  </Magnet>
                </div>

                <div
                  ref={noteRef}
                  className="mt-5 flex flex-wrap items-center text-xs text-[var(--quiet)]"
                >
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock className="h-3.5 w-3.5 text-[var(--ink-soft)]" aria-hidden="true" />
                    <span>We reply within one business day.</span>
                  </span>
                </div>
              </div>

              {/* Right Column: Authentic Shipped Product Snapshot Switcher */}
              <div ref={deckRef} className="lg:col-span-6">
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
                        loading="eager"
                        alt={`${client.company} logo`}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                  );
                })}
                {NORMAL_TESTIMONIAL_AUTHORS.map((client) => {
                  const dest = getClientDestination(client.id);
                  return (
                    <Link
                      key={`${client.id}-a2`}
                      to={dest.to}
                      tabIndex={-1}
                      aria-hidden="true"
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
                })}
              </div>

              {/* Track Half B (Exact mirror for seamless -50% infinite loop) */}
              <div
                aria-hidden="true"
                className="hero-marquee-duplicate flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
              >
                {[0, 1].flatMap((pass) =>
                  NORMAL_TESTIMONIAL_AUTHORS.map((client) => {
                    const dest = getClientDestination(client.id);
                    return (
                      <Link
                        key={`${client.id}-b${pass}`}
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
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SCREEN 2: PORTAL WRAP & UNFOLD CONTINUOUS "HOW WE WORK" STAGE
         ===================================================================== */}
      <div ref={portalWrapRef} className="relative w-full overflow-x-clip bg-[var(--paper)]">
        <div ref={portalStageRef} className="will-change-transform">
          <TechnologyExplainerStage />
        </div>
      </div>

      {/* Unified Proof & Capabilities Telemetry Strip */}
      <div className="border-y border-[var(--line)] bg-[var(--paper-card)]">
        <div ref={proofGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Infrastructure Uptime */}
          <SpotlightCard
            enableRipple
            className="hero-proof-cell flex flex-col justify-between border-b border-[var(--line)] px-5 py-4 sm:border-r sm:px-7 sm:py-5 lg:border-b-0"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              <span>Your stack, at a glance</span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <span className="font-display inline-flex items-baseline rounded-md border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-2.5 py-0.5 text-2xl font-semibold leading-none tracking-[-0.03em] text-[var(--brand)] sm:text-[26px]">
                <AnimatedMetric value="99.9" duration={0.95} />
                <span className="ml-0.5 font-sans text-xs font-semibold tracking-normal text-[var(--brand)]">
                  %
                </span>
              </span>
              <span className="text-[13px] font-semibold text-[var(--ink)]">Production uptime</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)]">
              Monitored cloud availability &amp; zero-downtime releases.
            </p>
          </SpotlightCard>

          {/* 2. Delivery Track Record */}
          <SpotlightCard
            enableRipple
            className="hero-proof-cell flex flex-col justify-between border-b border-[var(--line)] px-5 py-4 sm:px-7 sm:py-5 lg:border-b-0 lg:border-r"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              Proven delivery
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <AnimatedMetric
                value="20+"
                duration={0.9}
                className="font-display text-2xl font-semibold leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]"
              />
              <span className="text-[13px] font-semibold text-[var(--ink)]">Production builds</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)]">
              Custom ERP, SaaS platforms &amp; workflow automation.
            </p>
          </SpotlightCard>

          {/* 3. Post-Launch Warranty */}
          <SpotlightCard
            enableRipple
            className="hero-proof-cell flex flex-col justify-between border-b border-[var(--line)] px-5 py-4 sm:border-b-0 sm:border-r sm:px-7 sm:py-5"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              Post-launch protection
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-semibold leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]">
                90-Day
              </span>
              <span className="text-[13px] font-semibold text-[var(--ink)]">Warranty included</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)]">
              100% source code ownership &amp; direct engineer support.
            </p>
          </SpotlightCard>

          {/* 4. Capabilities Anchor */}
          <SpotlightCard
            enableRipple
            className="hero-proof-cell transition-colors hover:bg-white"
          >
            <a
              href="#pillars"
              className="group flex h-full flex-col justify-between px-5 py-4 sm:px-7 sm:py-5"
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                <span>Core capabilities</span>
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold text-[var(--ink)]">
                <span>ERP &amp; SaaS</span>
                <span className="text-[var(--line-strong)]" aria-hidden="true">/</span>
                <span>Cloud &amp; DevOps</span>
                <span className="text-[var(--line-strong)]" aria-hidden="true">/</span>
                <span>AI &amp; Growth</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)] transition-colors group-hover:text-[var(--ink)]">
                One accountable team from kickoff to support
              </p>
            </a>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
