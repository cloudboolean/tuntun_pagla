import { ArrowRight, ArrowUpRight, Globe2, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { ActionButton } from "@/components/ui/ActionButton";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICES } from "@/data/services";
import { assetUrl } from "@/utils/assetUrl";

const HERO_LINKS = SERVICES.slice(0, 4);

export function HeroSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)] py-10 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Eyebrow label="Software, Cloud & Growth Partner · Since 2021" />
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Software, Cloud &amp; Digital Systems Built for Real Operations.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              CloudBoolean Technology partners with founders, SMEs, and growing organizations to
              build custom ERP and CRM platforms, web and mobile apps, cloud infrastructure, and
              measurable acquisition channels.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionButton to="/contact" size="lg" className="w-full sm:w-auto">
                Schedule Consultation
                <ArrowRight className="h-4 w-4" />
              </ActionButton>
              <ActionButton to="/services" variant="secondary" size="lg" className="w-full sm:w-auto">
                Explore Services
              </ActionButton>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[var(--border)] pt-5 text-xs font-medium text-[var(--ink-secondary)]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--ink)]" />
                <span>NDA &amp; Full IP Ownership</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 shrink-0 text-[var(--ink)]" />
                <span>India &amp; Global Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 shrink-0 text-[var(--ink)]" />
                <span>4.9 / 5 Client Rating</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <img
                src={assetUrl("assets/images/about-team.jpg")}
                alt="CloudBoolean Technology team collaborating on software architecture"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:gap-3">
              {HERO_LINKS.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
                >
                  <span className="truncate">{item.shortTitle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
