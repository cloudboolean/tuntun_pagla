import { ArrowUpRight, Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "@/components/forms/ContactForm";
import { ActionButton } from "@/components/ui/ActionButton";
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
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label="Contact" dot />
              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                Tell us what you are building.
              </h1>
            </div>
            <p className="max-w-md text-[13px] leading-[1.85] text-[var(--quiet)] sm:text-sm">
              Share your operational goals or technical scope. We review every inquiry with a senior
              lead and reply within one business day.
            </p>
          </div>
        </Container>
      </section>

      <SectionWrapper bordered={false} className="pt-8 sm:pt-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 sm:p-7">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal)]">
                  Direct Channels
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-normal text-[var(--ink)]">
                  {SITE_CONFIG.brandName}
                </h2>

                <dl className="mt-6 space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal)]" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                        Office Address
                      </dt>
                      <dd className="mt-0.5 text-[var(--ink)]">{SITE_CONFIG.address.full}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal)]" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="font-semibold text-[var(--ink)] hover:underline"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal)]" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                        Phone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="font-semibold text-[var(--ink)] hover:underline"
                        >
                          {SITE_CONFIG.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal)]" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                        Website
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_CONFIG.domain}
                          className="font-semibold text-[var(--ink)] hover:underline"
                        >
                          cloudboolean.com
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-5 text-xs font-medium text-[var(--ink)]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--signal)]" />
                    <span>24h reply SLA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--signal)]" />
                    <span>NDA available</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal)]">
                      Studio Location
                    </span>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
                      {SITE_CONFIG.address.short}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--quiet)]">
                      {SITE_CONFIG.address.full}
                    </p>
                  </div>
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal)]" />
                </div>
                <div className="mt-5 border-t border-[var(--line)] pt-4">
                  <ActionButton
                    href={SITE_CONFIG.address.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="secondary"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </ActionButton>
                </div>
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
