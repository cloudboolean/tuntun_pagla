import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

export function ContactPage() {
  usePageMeta({
    title: "Contact & Consultation — CloudBoolean Technology",
    description:
      "Schedule a consultation with CloudBoolean Technology. Share your software, cloud, AI, or digital marketing requirements for a 48-hour proposal.",
  });

  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";
  const preselectedModel = searchParams.get("model") ?? "";

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-10">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label="Contact" />
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                Tell us what you are building
              </h1>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Share your operational goals or technical scope. We review every inquiry with a senior
              lead and reply within one business day.
            </p>
          </div>
        </Container>
      </section>

      <SectionWrapper bordered={false} className="pt-8 sm:pt-10">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
                <span className="text-xs font-medium text-[var(--ink-muted)]">Direct Channels</span>
                <h2 className="mt-1 text-lg font-semibold text-[var(--ink)]">
                  {SITE_CONFIG.brandName}
                </h2>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                    <div>
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">Office Address</dt>
                      <dd className="mt-0.5 text-[var(--ink-secondary)]">
                        {SITE_CONFIG.address.full}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                    <div>
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="font-medium text-[var(--ink)] hover:underline"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                    <div>
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">Phone</dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="font-medium text-[var(--ink)] hover:underline"
                        >
                          {SITE_CONFIG.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                    <div>
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">Website</dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_CONFIG.domain}
                          className="font-medium text-[var(--ink)] hover:underline"
                        >
                          cloudboolean.com
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5 text-xs font-medium text-[var(--ink-secondary)]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
                    <span>24h reply SLA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
                    <span>NDA available</span>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="border-b border-[var(--border)] px-4 py-3 text-xs font-medium text-[var(--ink-muted)]">
                  {SITE_CONFIG.address.short}
                </div>
                <iframe
                  title="CloudBoolean Technology office location"
                  src={SITE_CONFIG.address.mapEmbedUrl}
                  className="h-56 w-full border-0 sm:h-64"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                defaultService={preselectedService}
                defaultModel={preselectedModel}
              />
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
