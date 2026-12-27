import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";
import { TechnologyExplainerStage } from "@/components/sections/TechnologyExplainerSection";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  return (
    <section className="bg-[var(--paper)]">
      {/* Centered Editorial Copy — sized to occupy the clean first screen above the fold */}
      <div className="mx-auto flex min-h-[calc(100svh-76px)] max-w-4xl flex-col items-center justify-center px-5 py-10 text-center sm:px-9 md:min-h-[calc(100svh-90px)] md:py-12">
        <p className="inline-flex items-center rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--signal-text)] sm:text-[13px]">
          <span>{SITE_CONFIG.motto}</span>
        </p>

        <h1 className="font-display mt-5 text-[40px] font-normal leading-[1.06] tracking-[-0.04em] text-[var(--ink)] sm:text-[62px] lg:text-[72px]">
          <span className="block">Custom software.</span>{" "}
          <span className="block text-[var(--ink-soft)]">Better operations.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
          We create intelligent software, deliver reliable cloud solutions, and drive meaningful
          digital growth — helping businesses simplify operations, connect seamlessly, and reach
          more customers.
        </p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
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

      {/* Full-bleed Seamless Interactive Stage merged directly into the hero paper */}
      <div className="relative w-full bg-[var(--paper)]">
        <TechnologyExplainerStage />
      </div>

      {/* Unified Hero Proof & Capabilities Band */}
      <div className="border-y border-[var(--line)] bg-[var(--paper-card)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Infrastructure Uptime */}
          <div className="flex flex-col justify-between border-b border-[var(--line)] px-5 py-4 sm:border-r sm:px-7 sm:py-5 lg:border-b-0">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              <span>Your stack, at a glance</span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <span className="font-display inline-flex items-baseline rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-2 py-0.5 text-2xl font-medium leading-none tracking-[-0.03em] text-[var(--signal-text)] sm:text-[26px]">
                <AnimatedMetric value="99.9" duration={0.85} />
                <span className="ml-0.5 font-sans text-xs font-semibold tracking-normal text-[var(--signal-text)]">
                  %
                </span>
              </span>
              <span className="text-[13px] font-semibold text-[var(--ink)]">Production uptime</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)]">
              Monitored cloud availability &amp; zero-downtime releases.
            </p>
          </div>

          {/* 2. Delivery Track Record */}
          <div className="flex flex-col justify-between border-b border-[var(--line)] px-5 py-4 sm:px-7 sm:py-5 lg:border-b-0 lg:border-r">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              Proven delivery
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-medium leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]">
                20+
              </span>
              <span className="text-[13px] font-semibold text-[var(--ink)]">Production builds</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)]">
              Custom ERP, SaaS platforms &amp; workflow automation.
            </p>
          </div>

          {/* 3. Post-Launch Warranty */}
          <div className="flex flex-col justify-between border-b border-[var(--line)] px-5 py-4 sm:border-b-0 sm:border-r sm:px-7 sm:py-5">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              Post-launch protection
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-medium leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]">
                90-Day
              </span>
              <span className="text-[13px] font-semibold text-[var(--ink)]">Warranty included</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)]">
              100% source code ownership &amp; direct engineer support.
            </p>
          </div>

          {/* 4. Capabilities Anchor */}
          <a
            href="#pillars"
            className="group flex flex-col justify-between px-5 py-4 transition-colors hover:bg-[var(--paper)] sm:px-7 sm:py-5"
          >
            <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
              <span>Core capabilities</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold text-[var(--ink)]">
              <span>ERP &amp; SaaS</span>
              <span className="h-1 w-1 rounded-full bg-[var(--signal)]" aria-hidden="true" />
              <span>Cloud &amp; DevOps</span>
              <span className="h-1 w-1 rounded-full bg-[var(--signal)]" aria-hidden="true" />
              <span>AI &amp; Growth</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--quiet)] transition-colors group-hover:text-[var(--ink)]">
              One accountable team from kickoff to support
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
