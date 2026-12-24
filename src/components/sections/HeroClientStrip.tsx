import { logoSources } from "@/utils/responsiveImages";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { getClientDestination, NORMAL_TESTIMONIAL_AUTHORS } from "@/data/testimonials";

export function HeroClientStrip() {
  return (
    <section
      aria-label="Trusted client organizations"
      className="border-b border-[var(--line)] bg-[var(--paper)] py-5"
    >
      <Container>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
            Trusted in production by growing organizations
            <span className="hidden font-normal normal-case tracking-normal text-[var(--quiet)] sm:inline">
              {" "}
              · Hover to pause &amp; inspect
            </span>
          </p>
          <Link
            to="/testimonials/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--signal-text)] underline-offset-4 hover:underline"
          >
            <span>View all client logos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="hero-marquee relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--paper)] to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--paper)] to-transparent sm:w-14"
          />

          <div className="hero-marquee-track items-center py-1">
            {/* Primary track */}
            <div className="flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5">
              {NORMAL_TESTIMONIAL_AUTHORS.map((client) => {
                const dest = getClientDestination(client.id);
                return (
                  <Link
                    key={client.id}
                    to={dest.to}
                    title={`${client.company} — ${dest.hint}`}
                    aria-label={`${client.company} — ${dest.hint}`}
                    className="logo-plate group relative flex h-[74px] aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--logo-border)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[2px_2px_0_var(--signal)] sm:h-24"
                  >
                    <img
                      src={client.logo}
                      srcSet={logoSources(client.logo)}
                      sizes="(min-width: 640px) 175px, 135px"
                      width={800}
                      height={440}
                      loading="lazy"
                      alt={`${client.company} logo`}
                      className="h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 hidden items-center justify-between gap-1 truncate rounded-[2px] bg-[var(--ink)] px-2 py-0.5 text-[10px] font-semibold text-[var(--paper)] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 lg:inline-flex">
                      <span className="truncate">{client.company}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Duplicate track for seamless loop */}
            <div
              aria-hidden="true"
              className="hero-marquee-duplicate flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
            >
              {NORMAL_TESTIMONIAL_AUTHORS.map((client) => {
                const dest = getClientDestination(client.id);
                return (
                  <Link
                    key={`${client.id}-dup`}
                    to={dest.to}
                    tabIndex={-1}
                    className="logo-plate group relative flex h-[74px] aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--logo-border)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[2px_2px_0_var(--signal)] sm:h-24"
                  >
                    <img
                      src={client.logo}
                      srcSet={logoSources(client.logo)}
                      sizes="(min-width: 640px) 175px, 135px"
                      width={800}
                      height={440}
                      loading="lazy"
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-1.5 bottom-1.5 hidden items-center justify-between gap-1 truncate rounded-[2px] bg-[var(--ink)] px-2 py-0.5 text-[10px] font-semibold text-[var(--paper)] opacity-0 transition-opacity duration-150 group-hover:opacity-100 lg:inline-flex"
                    >
                      <span className="truncate">{client.company}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
