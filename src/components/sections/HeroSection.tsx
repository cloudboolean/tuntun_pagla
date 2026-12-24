import { studioPhoto } from "@/utils/responsiveImages";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { SITE_CONFIG } from "@/data/site";
import { assetUrl } from "@/utils/assetUrl";

export function HeroSection() {
  return (
    <section className="bg-[var(--paper)]">
      {/* Centered Editorial Copy */}
      <div className="mx-auto max-w-4xl px-5 pb-10 pt-10 text-center sm:px-9 sm:pb-12 sm:pt-14">
        <p className="inline-flex items-center gap-2 rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--signal-text)] sm:text-[13px]">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal)]"
          />
          <span>{SITE_CONFIG.motto}</span>
        </p>

        <h1 className="font-display mt-5 text-[40px] font-normal leading-[1.06] tracking-[-0.04em] text-[var(--ink)] sm:text-[62px] lg:text-[76px]">
          <span className="block">Custom software.</span>{" "}
          <span className="block text-[var(--ink-soft)]">Better operations.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
          We create intelligent software, deliver reliable cloud solutions, and drive meaningful
          digital growth — helping businesses simplify operations, connect seamlessly, and reach
          more customers.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <ActionButton
            to="/contact/#inquiry-form"
            size="lg"
            rightMeta={
              <>
                <span>1-day reply</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            }
            className="w-full sm:w-auto"
          >
            Start a Project
          </ActionButton>

          <ActionButton to="/work/" variant="secondary" size="lg" className="w-full sm:w-auto">
            <span>See our work</span>
            <ArrowUpRight className="h-4 w-4" />
          </ActionButton>
        </div>
      </div>

      {/* Full-bleed Studio Visual Stage with Frosted Paper Card */}
      <div className="relative h-[320px] w-full overflow-hidden border-t border-[var(--line)] bg-[var(--plane)] sm:h-[440px] lg:h-[520px]">
        <img
          src={assetUrl("assets/images/aura-hero.jpg")}
          srcSet={studioPhoto("aura-hero")}
          sizes="(max-width: 570px) 570px, 100vw"
          width={1344}
          height={756}
          fetchPriority="high"
          alt="Anodized laptop displaying software code and a cloud analytics dashboard beside a companion mobile app on travertine stone"
          className="h-full w-full object-cover object-[center_52%]"
        />

        {/* Subtle warm gradient legibility edge only at bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1b1815]/65 to-transparent"
        />

        {/* Left Hairline Callout (Desktop) */}
        <div className="pointer-events-none absolute left-[4%] top-[44%] hidden items-center gap-3 lg:flex xl:left-[6%]">
          <div className="h-px w-8 bg-[#4d453d]" />
          <p className="paper-glass max-w-[175px] rounded-[2px] px-3 py-2 text-xs leading-relaxed text-[var(--ink)]">
            Senior architecture. Built for daily operations.
          </p>
        </div>

        {/* Right Floating Frosted Paper Card (compact bottom strip on mobile, floating card on sm+) */}
        <div className="paper-glass absolute inset-x-3 bottom-10 flex items-center justify-between gap-2.5 rounded-[2px] px-3 py-2 min-[360px]:px-3.5 min-[360px]:py-2.5 sm:inset-x-auto sm:bottom-auto sm:right-[4.5%] sm:top-[28%] sm:block sm:w-[224px] sm:p-5">
          <div className="hidden items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)] sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
            <span>Your stack, at a glance</span>
          </div>
          <div className="flex items-baseline gap-1.5 min-[360px]:gap-2 sm:mt-3 sm:justify-between">
            <div className="font-display inline-flex items-baseline rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-2 py-0.5 text-lg font-medium leading-none tracking-[-0.04em] text-[var(--signal-text)] min-[360px]:text-xl sm:text-[30px]">
              <AnimatedMetric value="99.9" duration={0.85} />
              <span className="ml-0.5 font-sans text-[11px] tracking-normal text-[var(--signal-text)] sm:text-xs">%</span>
            </div>
            <span className="text-[11px] font-medium text-[var(--quiet)] min-[360px]:text-xs">Uptime</span>
          </div>
          <div className="text-right text-[10.5px] leading-snug text-[var(--quiet)] min-[360px]:text-[11px] sm:mt-3 sm:border-t sm:border-[var(--line)] sm:pt-2.5 sm:text-left sm:leading-relaxed">
            <div className="font-semibold text-[var(--ink)]">20+ production builds</div>
            <div className="mt-0.5">90-day warranty included</div>
          </div>
        </div>

        {/* Bottom Visual Index Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-white sm:inset-x-9 sm:bottom-4">
          <span>CLOUDBOOLEAN STUDIO</span>
          <span className="hidden sm:inline">{SITE_CONFIG.motto.toUpperCase()}</span>
        </div>
      </div>

      {/* Bottom Hero Spec Strip */}
      <div className="flex flex-col justify-between gap-3 border-y border-[var(--line)] bg-[var(--paper)] px-5 py-5 text-[13px] text-[var(--quiet)] sm:flex-row sm:items-center sm:px-9">
        <div className="flex flex-wrap items-center gap-2.5 font-medium text-[var(--ink)]">
          <span>ERP &amp; SaaS</span>
          <span className="h-1 w-1 rounded-full bg-[var(--signal)]" aria-hidden="true" />
          <span>Cloud &amp; DevOps</span>
          <span className="h-1 w-1 rounded-full bg-[var(--signal)]" aria-hidden="true" />
          <span>AI &amp; Growth</span>
        </div>
        <a
          href="#pillars"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--quiet)] transition-colors hover:text-[var(--ink)]"
        >
          <span>One accountable team from kickoff to support</span>
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
