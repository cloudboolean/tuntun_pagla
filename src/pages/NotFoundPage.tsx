import { ArrowLeft } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { usePageMeta } from "@/hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "Page Not Found — CloudBoolean Technology",
    description: "The requested page could not be found.",
  });

  return (
    <section className="flex min-h-[70vh] items-center bg-[var(--bg)] py-20">
      <Container>
        <div className="max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-8 sm:p-12">
          <Eyebrow label="404 — Page Not Found" />
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
            We could not find that page
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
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
