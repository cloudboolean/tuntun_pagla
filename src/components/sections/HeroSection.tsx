import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { assetUrl } from "@/utils/assetUrl";

export function HeroSection() {
  return (
    <section className="bg-[var(--paper)]">
      {/* Centered Editorial Copy */}
      <div className="mx-auto max-w-4xl px-5 pb-10 pt-10 text-center sm:px-9 sm:pb-12 sm:pt-14">
        <Eyebrow label="Meet CloudBoolean · Software, Cloud & Growth" dot />

        <h1 className="font-display mt-5 text-[46px] font-normal leading-[0.99] tracking-[-0.045em] text-[var(--ink)] sm:text-[68px] lg:text-[86px]">
          <span className="block">Custom software.</span>
          <span className="block text-[var(--ink-soft)]">Better operations.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-[13px] leading-[1.85] text-[var(--quiet)] sm:text-[14px]">
          Your business, made clearer. We design and engineer custom ERP &amp; CRM platforms, SaaS
          products, web and mobile apps, cloud DevOps, AI automation, and measurable acquisition
          systems built to scale.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <ActionButton
            to="/contact"
            size="lg"
            rightMeta={
              <>
                <span>48h proposal</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            }
            className="w-full sm:w-auto"
          >
            Start a Project
          </ActionButton>

          <a
            href="#pillars"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)] underline-offset-[5px] hover:underline"
          >
            <span>A clearer way to ship</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Full-bleed Studio Visual Stage with Frosted Paper Card */}
      <div className="relative h-[320px] w-full overflow-hidden border-t border-[var(--line)] bg-[var(--plane)] sm:h-[440px] lg:h-[520px]">
        <img
          src={assetUrl("assets/images/aura-hero.jpg")}
          alt="Anodized laptop displaying software code and a cloud analytics dashboard beside a companion mobile app on travertine stone"
          className="h-full w-full object-cover object-[center_52%]"
        />

        {/* Subtle warm gradient legibility edge only at bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#302b27]/45 to-transparent"
        />

        {/* Left Hairline Callout (Desktop) */}
        <div className="pointer-events-none absolute left-[4%] top-[44%] hidden items-center gap-3 lg:flex xl:left-[6%]">
          <div className="h-px w-10 bg-[#8d8171]" />
          <p className="max-w-[165px] text-xs leading-relaxed text-[#5c5349]">
            Senior architecture. Built for daily operations.
          </p>
        </div>

        {/* Right Floating Frosted Paper Card */}
        <div className="paper-glass absolute bottom-14 right-4 w-[195px] rounded-[2px] p-4 sm:bottom-auto sm:right-[4.5%] sm:top-[28%] sm:w-[215px] sm:p-5">
          <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[var(--quiet)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
            <span>Your stack, at a glance</span>
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <div className="font-display text-[32px] font-normal leading-none tracking-[-0.04em] text-[var(--ink)]">
              99.9<span className="ml-0.5 font-sans text-[11px] tracking-normal text-[var(--quiet)]">%</span>
            </div>
            <span className="text-[11px] font-medium text-[var(--quiet)]">Uptime</span>
          </div>
          <div className="mt-3 border-t border-[var(--line)] pt-2.5 text-[10px] leading-relaxed text-[var(--quiet)]">
            <div className="font-medium text-[var(--ink)]">20+ production builds shipped.</div>
            <div className="mt-0.5 opacity-80">90-day warranty included</div>
          </div>
        </div>

        {/* Bottom Visual Index Bar */}
        <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.14em] text-white/90 sm:inset-x-9">
          <span>CLOUDBOOLEAN STUDIO</span>
          <span className="hidden sm:inline">DESIGNED FOR CLARITY. BUILT FOR SCALE.</span>
        </div>
      </div>

      {/* Bottom Hero Spec Strip */}
      <div className="flex flex-col justify-between gap-3 border-y border-[var(--line)] bg-[var(--paper)] px-5 py-5 text-xs text-[var(--quiet)] sm:flex-row sm:items-center sm:px-9">
        <div className="flex flex-wrap items-center gap-2.5 font-medium text-[var(--ink)]">
          <span>ERP &amp; SaaS</span>
          <span className="h-1 w-1 rounded-full bg-[var(--signal)]" aria-hidden="true" />
          <span>Cloud &amp; DevOps</span>
          <span className="h-1 w-1 rounded-full bg-[var(--signal)]" aria-hidden="true" />
          <span>AI &amp; Growth</span>
        </div>
        <a
          href="#pillars"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--quiet)] transition-colors hover:text-[var(--ink)]"
        >
          <span>One accountable team from kickoff to support</span>
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
