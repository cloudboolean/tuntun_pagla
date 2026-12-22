import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

interface LegalPageProps {
  kind: "privacy" | "terms";
}

export function LegalPage({ kind }: LegalPageProps) {
  const isPrivacy = kind === "privacy";

  usePageMeta({
    title: `${isPrivacy ? "Privacy Policy" : "Terms of Service"} — ${SITE_CONFIG.brandName}`,
    description: `${isPrivacy ? "Privacy Policy" : "Terms of Service"} for ${SITE_CONFIG.brandName}.`,
  });

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-8 sm:py-12">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: isPrivacy ? "Privacy Policy" : "Terms of Service" },
            ]}
          />
          <Eyebrow label={isPrivacy ? "Data & Privacy" : "Terms"} />
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl lg:text-4xl lg:leading-[1.15]">
            {isPrivacy ? "Privacy Policy" : "Terms of Service"}
          </h1>
          <p className="mt-2 text-xs font-medium text-[var(--ink-muted)]">
            {SITE_CONFIG.brandName} · Effective 2026
          </p>
        </Container>
      </section>

      <SectionWrapper bordered={false}>
        <Container>
          <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {isPrivacy ? (
              <>
                <p>
                  {SITE_CONFIG.brandName} respects your privacy. Information submitted through our
                  consultation form (such as your name, company, email address, phone number, and
                  project summary) is used solely to review your request and communicate with you
                  regarding potential or active services.
                </p>
                <p>
                  We never sell, rent, or distribute inquiry data to third-party brokers. Analytics
                  telemetry via Google Tag Manager and Google Analytics is used only to understand
                  aggregate website performance and page navigation.
                </p>
                <p>
                  For data deletion or privacy requests, contact{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-[var(--ink)] underline">
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  All technical proposals, architecture engagements, and software deliverables by{" "}
                  {SITE_CONFIG.brandName} are governed by mutually executed Statements of Work
                  (SOW), Master Service Agreements (MSA), and Non-Disclosure Agreements where
                  requested.
                </p>
                <p>
                  Unless explicitly agreed otherwise in writing, custom software source code and
                  project deliverables created under a paid engagement assign to the client upon
                  settlement of the corresponding milestones.
                </p>
                <p>
                  For contractual inquiries, email{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-[var(--ink)] underline">
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
