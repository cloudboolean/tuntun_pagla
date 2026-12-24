import { ArrowLeft } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { usePageMeta } from "@/hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "Page Not Found — CloudBoolean Technology",
    description: "The requested page could not be found.",
    noindex: true,
  });

  return (
    <section className="flex min-h-[65vh] items-center bg-[var(--paper)] py-16">
      <Container>
        <div className="max-w-xl rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] p-8 sm:p-12">
          <Eyebrow label="404 — Page Not Found" dot />
          <h1 className="font-display mt-3 text-3xl font-normal tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            We could not find that page.
          </h1>
          <p className="mt-3 text-xs leading-[1.85] text-[var(--quiet)] sm:text-sm">
            The route you requested does not exist or has moved in our restructured multi-page
            application.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ActionButton to="/" className="w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              Return Home
            </ActionButton>
            <ActionButton to="/services" variant="secondary" className="w-full sm:w-auto">
              Browse Services
            </ActionButton>
            <ActionButton to="/contact" variant="secondary" className="w-full sm:w-auto">
              Contact Us
            </ActionButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
