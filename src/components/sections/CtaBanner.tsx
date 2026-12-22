import { ArrowUpRight, Clock, ShieldCheck } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

interface CtaBannerProps {
  title?: string;
  description?: string;
  servicePreselect?: string;
}

export function CtaBanner({
  title = "Ready to start your next project?",
  description = "Book a 30-minute discovery call. We review your goals, outline a clean technical approach, and send a written proposal within 48 hours.",
  servicePreselect,
}: CtaBannerProps) {
  const target = servicePreselect
    ? `/contact?service=${encodeURIComponent(servicePreselect)}`
    : "/contact";

  return (
    <SectionWrapper tone="default" bordered={false} className="border-t border-[var(--border)]">
      <Container>
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:rounded-3xl sm:p-10 lg:flex-row lg:items-center lg:gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
            <ActionButton to={target} variant="primary" size="lg" className="w-full sm:w-auto">
              Schedule Free Consultation
              <ArrowUpRight className="h-4 w-4" />
            </ActionButton>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--ink)]" />
                NDA on request
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[var(--ink)]" />
                48-hour proposal
              </span>
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
