import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { FOOTER_QUICK_LINKS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { assetUrl } from "@/utils/assetUrl";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)]">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandMark showSubLabel />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              Custom software engineering, cloud infrastructure, applied AI, and measurable digital
              marketing for growing organizations since {SITE_CONFIG.foundedYear}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[var(--ink)]">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[var(--ink)]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                  >
                    {srv.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[var(--ink)]">Newsletter &amp; Office</h3>
            <p className="mt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
              Monthly engineering notes on cloud, software architecture, and growth.
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex flex-col gap-2 min-[380px]:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Newsletter email"
                className="min-w-0 flex-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink)] focus:outline-none sm:py-2"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="cursor-pointer rounded-full bg-[var(--inverted-bg)] px-4 py-2.5 text-xs font-medium text-[var(--inverted-ink)] transition-opacity hover:opacity-90 disabled:cursor-default disabled:opacity-70 sm:py-2"
              >
                {subscribed ? "Joined" : "Join"}
              </button>
            </form>

            <div className="mt-6 space-y-2.5 text-xs text-[var(--ink-secondary)]">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
                <a href={SITE_CONFIG.phoneHref} className="hover:underline">
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[var(--ink)]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[var(--ink)]">
              Terms of Service
            </Link>
            <a href={assetUrl("sitemap.xml")} className="hover:text-[var(--ink)]">
              Sitemap
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
