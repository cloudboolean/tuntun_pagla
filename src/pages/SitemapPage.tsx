import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CASE_STUDIES } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { FOOTER_QUICK_LINKS, SITE_CONFIG } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { assetUrl } from "@/utils/assetUrl";

export function SitemapPage() {
  usePageMeta({
    title: `Sitemap — ${SITE_CONFIG.brandName}`,
    description: `Browse all pages, engineering services, case studies, and policies on ${SITE_CONFIG.brandName}.`,
  });

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Sitemap" }]} />
          <Eyebrow label="Site directory" dot />
          <h1 className="font-display mt-3 text-3xl font-normal tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Website directory
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
            Direct links to every page, service specification, case study, and legal notice across{" "}
            {SITE_CONFIG.brandName}.
          </p>
        </Container>
      </section>

      <SectionWrapper bordered={false}>
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                Main pages
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_QUICK_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[var(--ink)] underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                Services ({SERVICES.length})
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      to={`/services/${srv.slug}`}
                      className="text-[var(--ink)] underline-offset-4 hover:underline"
                    >
                      {srv.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                Case studies ({CASE_STUDIES.length})
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CASE_STUDIES.map((study) => (
                  <li key={study.slug}>
                    <Link
                      to={`/work/${study.slug}`}
                      className="text-[var(--ink)] underline-offset-4 hover:underline"
                    >
                      {study.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                Policies &amp; crawler feed
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/privacy"
                    className="text-[var(--ink)] underline-offset-4 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="text-[var(--ink)] underline-offset-4 hover:underline"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <a
                    href={assetUrl("sitemap.xml")}
                    className="inline-flex items-center gap-1 text-[var(--quiet)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
                  >
                    <span>XML Sitemap (crawlers)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
