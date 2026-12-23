import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FOOTER_QUICK_LINKS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { assetUrl } from "@/utils/assetUrl";
import { BrandMark } from "@/components/ui/BrandMark";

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
    <footer className="border-t border-[var(--line)] bg-[var(--paper)] px-5 pb-7 pt-12 text-[var(--ink)] sm:px-9">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandMark size="lg" showSubLabel />
            <p className="mt-4 max-w-xs text-xs leading-[1.85] text-[var(--quiet)]">
              A little clarity goes a long way. Custom software, cloud infrastructure, and digital
              growth systems since {SITE_CONFIG.foundedYear}.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-[var(--ink)]">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 underline-offset-4 hover:underline"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3 text-[var(--quiet)]" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--quiet)]">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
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

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--quiet)]">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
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

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--quiet)]">
              Let’s Talk
            </h3>
            <div className="mt-4 space-y-2 text-xs">
              <div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.email}
                  <ArrowUpRight className="h-3 w-3 text-[var(--quiet)]" />
                </a>
              </div>
              <div>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.phone}
                  <ArrowUpRight className="h-3 w-3 text-[var(--quiet)]" />
                </a>
              </div>
              <p className="pt-1 text-[11px] leading-relaxed text-[var(--quiet)]">
                {SITE_CONFIG.address.full}
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="mt-5 flex flex-col gap-2 min-[380px]:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Newsletter email"
                className="min-w-0 flex-1 rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--quiet)] focus:border-[var(--ink)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="aura-btn aura-btn-dark px-4 py-2 text-xs disabled:cursor-default disabled:opacity-70"
              >
                {subscribed ? "Joined" : "Join"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--line)] pt-5 text-[11px] text-[var(--quiet)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.brandName}</span>
            <span>Thoughtfully engineered. Built to last.</span>
          </div>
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
      </div>
    </footer>
  );
}
