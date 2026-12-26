import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { HeroArchitectureStage } from "@/components/sections/HeroArchitectureStage";
import { SITE_CONFIG } from "@/data/site";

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

      {/* Full-bleed Architectural Line Stage with Outer-Flank Desktop Overlay Cards */}
      <div className="relative h-[300px] w-full overflow-hidden border-t border-[var(--line)] bg-[var(--plane)] sm:h-[440px] lg:h-[520px]">
        <HeroArchitectureStage />

        {/* Left Hairline Callout (Wide Desktop xl+ only, stays in empty outer flank) */}
        <div className="pointer-events-none absolute left-[3.5%] top-[46%] hidden items-center gap-2.5 xl:flex 2xl:left-[5%]">
          <div className="h-px w-6 bg-[var(--line-strong)]" />
          <p className="paper-glass max-w-[154px] rounded-[2px] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--ink)]">
            Senior architecture. Built for daily operations.
          </p>
        </div>

        {/* Right Floating Frosted Paper Card (Wide Desktop xl+ only, stays clear of 3D design) */}
        <div className="paper-glass pointer-events-none absolute right-[3.5%] top-[30%] hidden w-[202px] rounded-[2px] p-3.5 xl:block 2xl:right-[4.5%]">
          <div className="flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[var(--quiet)]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal)]" />
            <span className="whitespace-nowrap">Your stack, at a glance</span>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-1.5">
            <div className="font-display inline-flex items-baseline rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-1.5 py-0.5 text-[23px] font-medium leading-none tracking-[-0.04em] text-[var(--signal-text)]">
              <AnimatedMetric value="99.9" duration={0.85} />
              <span className="ml-0.5 font-sans text-[11px] tracking-normal text-[var(--signal-text)]">%</span>
            </div>
            <span className="text-[11px] font-medium text-[var(--quiet)]">Uptime</span>
          </div>
          <div className="mt-2.5 border-t border-[var(--line)] pt-2 text-left text-[11px] leading-snug text-[var(--quiet)]">
            <div className="font-semibold text-[var(--ink)]">20+ production builds</div>
            <div className="mt-0.5">90-day warranty included</div>
          </div>
        </div>

        {/* Bottom Visual Index Bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)] sm:inset-x-9 sm:bottom-4 sm:pr-14">
          <span>CLOUDBOOLEAN STUDIO</span>
          <span className="hidden sm:inline">{SITE_CONFIG.motto.toUpperCase()}</span>
        </div>
      </div>

      {/* Dedicated Stack Summary Bar for < xl viewports so the 3D stage is never covered */}
      <div className="border-t border-[var(--line)] bg-[var(--paper-card)] px-5 py-3.5 sm:px-9 xl:hidden">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal)]" aria-hidden="true" />
              <span>Your stack, at a glance</span>
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display inline-flex items-baseline rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-1.5 py-0.5 text-base font-medium leading-none tracking-[-0.04em] text-[var(--signal-text)] sm:text-lg">
                <AnimatedMetric value="99.9" duration={0.85} />
                <span className="ml-0.5 font-sans text-[10px] tracking-normal text-[var(--signal-text)]">%</span>
              </span>
              <span className="text-[11px] font-medium text-[var(--quiet)]">Uptime</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--quiet)]">
            <span className="font-semibold text-[var(--ink)]">20+ production builds</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--line-strong)]" />
            <span>90-day warranty included</span>
          </div>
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
