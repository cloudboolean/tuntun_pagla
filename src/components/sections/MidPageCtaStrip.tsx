import { Phone } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SITE_CONFIG } from "@/data/site";

/**
 * Compact peak-intent conversion checkpoint positioned directly beneath the Selected Work
 * Playing Cards deck (inspired by CTA Gallery's Twohands & Greenboard dual-path bars).
 */
export function MidPageCtaStrip() {
  return (
    <section
      aria-label="Scope a similar system"
      className="cb-defer-compact border-b border-[var(--line)] bg-[var(--paper-card)] py-8 sm:py-10"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--line)] bg-white p-6 shadow-[0_18px_46px_-28px_rgba(15,23,42,0.16)] sm:p-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="max-w-2xl">
            <Eyebrow label="Custom System Scoping" dot />
            <h2 className="font-display mt-2 text-2xl font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-[30px]">
              Need a similar system built around{" "}
              <em className="font-editorial text-[1.14em] font-normal text-[var(--brand-dark)]">
                your workflow?
              </em>
            </h2>
            <p className="mt-2 text-xs leading-[1.75] text-[var(--quiet)] sm:text-sm">
              Talk directly with the senior engineers who built these—get a written architecture
              scope and fixed milestones in 48 hours.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
            <ActionButton
              to="/contact/#inquiry-form"
              size="md"
              arrowChip
              className="w-full whitespace-nowrap sm:w-auto"
            >
              <span>Scope your build</span>
            </ActionButton>
            <ActionButton
              href={SITE_CONFIG.phoneHref}
              variant="secondary"
              size="md"
              className="w-full whitespace-nowrap sm:w-auto"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--brand-dark)]" aria-hidden="true" />
              <span>{SITE_CONFIG.phone}</span>
            </ActionButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
