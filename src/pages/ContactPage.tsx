import { ArrowUpRight, Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "@/components/forms/ContactForm";
import { ActionButton } from "@/components/ui/ActionButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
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
  const preselectedCall = searchParams.get("call") === "1";

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-7 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h1 className="font-display text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                Tell us about your project.
              </h1>
            </div>
            <p className="max-w-md text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
              What would you like to build, fix or improve? We reply within one business day and
              send a written proposal within 48 hours after a discovery call.
            </p>
          </div>
        </Container>
      </section>

      <SectionWrapper bordered={false} className="pt-8 sm:pt-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="order-last space-y-6 lg:order-first lg:col-span-5">
              <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 sm:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                  Direct channels
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-normal text-[var(--ink)]">
                  Contact us
                </h2>

                <dl className="mt-6 space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                        Office Address
                      </dt>
                      <dd className="mt-0.5 text-[var(--ink)]">{SITE_CONFIG.address.full}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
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
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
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
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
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
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                    <span>One-business-day reply</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--signal-text)]" />
                    <span>Mutual NDA on request</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                      Studio location
                    </span>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
                      {SITE_CONFIG.address.full}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--quiet)]">
                      Map code: {SITE_CONFIG.address.short}
                    </p>
                  </div>
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" />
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
                    <span>Get directions on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </ActionButton>
                </div>
              </div>
            </div>

            <div id="inquiry-form" className="order-first scroll-mt-24 lg:order-last lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] px-4 py-3 text-xs lg:hidden">
                <span className="font-semibold text-[var(--ink)]">Prefer direct contact?</span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--signal-text)] underline-offset-4 hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call us</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--signal-text)] underline-offset-4 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email team</span>
                  </a>
                </div>
              </div>

              <ContactForm
                defaultService={preselectedService}
                defaultModel={preselectedModel}
                defaultCall={preselectedCall}
              />
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
