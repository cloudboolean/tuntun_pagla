import { ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface CtaBannerProps {
  title?: string;
  description?: string;
  servicePreselect?: string;
}

export function CtaBanner({
  title = "Make room for better software.",
  description = "Request a 30-minute discovery call. We reply within one business day and send a written proposal within 48 hours after the call.",
  servicePreselect,
}: CtaBannerProps) {
  const target = servicePreselect
    ? `/contact/?service=${encodeURIComponent(servicePreselect)}&call=1#inquiry-form`
    : "/contact/?call=1#inquiry-form";

  return (
    <section className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--dark-plane)] py-16 text-[var(--dark-ink)] sm:py-20">
      {/* Aura Labs signature decorative squircle outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 hidden h-[340px] w-[340px] -translate-y-1/2 rotate-[13deg] rounded-[72px] border border-[var(--dark-accent-ring)] lg:block"
      />

      <Container className="relative z-10">
        <Eyebrow label="The Next Chapter of Your Stack" dot inverted />

        <h2 className="font-display mt-5 max-w-4xl text-4xl font-normal leading-[1.02] tracking-[-0.04em] text-[var(--dark-ink)] sm:text-6xl lg:text-[82px]">
          {title}
        </h2>

        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="max-w-md text-[13px] leading-[1.9] text-[var(--dark-copy)] sm:text-sm">
              {description}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--dark-muted)]">
              Mutual NDA on request · 90-day post-launch warranty
            </p>
          </div>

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
        </div>
      </Container>
    </section>
  );
}
