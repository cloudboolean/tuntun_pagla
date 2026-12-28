import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { useIdleReady } from "@/hooks/useIdleReady";
import { trackEvent } from "@/utils/analytics";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { prefersReducedMotion, useDeferredGsap } from "@/lib/gsap";
import { FOOTER_QUICK_LINKS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { BrandMark } from "@/components/ui/BrandMark";
import { validateEmail } from "@/utils/validation";

function SocialIcon({ label }: { label: string }): ReactNode {
  switch (label) {
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return <ArrowUpRight className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer() {
  const hydrated = useHydrated();
  const idleReady = useIdleReady();
  const footerRef = useRef<HTMLElement>(null);
  const footerInnerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [subscribed, setSubscribed] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useDeferredGsap(
    (gsap) => {
      if (prefersReducedMotion() || !footerRef.current) return;

      if (footerInnerRef.current) {
        gsap.fromTo(
          footerInnerRef.current,
          { y: -28, scale: 0.98, opacity: 0.7, force3D: true },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.4,
            },
          }
        );
      }

      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { yPercent: 24, scale: 0.95, opacity: 0.35, force3D: true },
          {
            yPercent: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.45,
            },
          }
        );
      }
    },
    footerRef,
    idleReady
  );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }
    setEmailError(undefined);
    setSubscribed(true);
    trackEvent("newsletter_submit");
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      className="rounded-b-[10px] bg-[var(--paper-card)] px-5 pb-5 pt-9 text-[var(--ink)] sm:px-9 md:rounded-b-[14px]"
    >
      <div ref={footerInnerRef} className="mx-auto max-w-[1340px] will-change-transform">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandMark size="lg" showSubLabel />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
              {SITE_CONFIG.motto}
            </p>
            <p className="mt-2.5 max-w-xs text-sm leading-[1.7] text-[var(--quiet)]">
              Custom IT solutions that drive growth. Software engineering, cloud infrastructure, and
              digital growth systems since {SITE_CONFIG.foundedYear}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {SITE_CONFIG.socials.map((social) => {
                const platformName = social.label === "X" ? "X (Twitter)" : social.label;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${SITE_CONFIG.brandShort} on ${platformName} (opens in new tab)`}
                    title={platformName}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-card)] text-[var(--ink)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[2px_2px_0_var(--signal)]"
                  >
                    <SocialIcon label={social.label} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation column (collapsible disclosure on mobile) */}
          <div className="border-t border-[var(--line)] pt-4 md:border-t-0 md:pt-0 lg:col-span-2">
            <button
              type="button"
              onClick={() => setPagesOpen((v) => !v)}
              aria-expanded={pagesOpen}
              aria-controls="footer-pages-list"
              className="flex w-full cursor-pointer items-center justify-between py-1 text-left md:hidden"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                Pages
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--quiet)] transition-transform ${
                  pagesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h2 className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[var(--quiet)] md:block">
              Pages
            </h2>
            <ul
              id="footer-pages-list"
              className={`mt-3 space-y-2.5 text-sm md:mt-4 md:block ${pagesOpen ? "block" : "hidden"}`}
            >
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

          {/* Services column (collapsible disclosure on mobile) */}
          <div className="border-t border-[var(--line)] pt-4 md:border-t-0 md:pt-0 lg:col-span-3">
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              aria-controls="footer-capabilities-list"
              className="flex w-full cursor-pointer items-center justify-between py-1 text-left md:hidden"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                Capabilities
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--quiet)] transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h2 className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[var(--quiet)] md:block">
              Capabilities
            </h2>
            <ul
              id="footer-capabilities-list"
              className={`mt-3 space-y-2.5 text-sm md:mt-4 md:block ${
                servicesOpen ? "block" : "hidden"
              }`}
            >
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    to={`/services/${srv.slug}/`}
                    className="text-[var(--ink)] underline-offset-4 hover:underline"
                  >
                    {srv.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter (always visible) */}
          <div className="border-t border-[var(--line)] pt-6 md:border-t-0 md:pt-0 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
              Let’s talk
            </h2>
            <div className="mt-4 space-y-2 text-sm">
              <div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.email}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--quiet)]" />
                </a>
              </div>
              <div>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.phone}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--quiet)]" />
                </a>
              </div>
              <p className="pt-1 text-xs leading-relaxed text-[var(--quiet)]">
                {SITE_CONFIG.address.full}
              </p>
              <div>
                <a
                  href={SITE_CONFIG.address.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--signal-text)] underline-offset-4 hover:underline"
                >
                  <span>View studio on Google Maps (opens in new tab)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--line)] pt-5">
              <h3 className="[font-family:Manrope,system-ui,sans-serif] text-sm font-semibold text-[var(--ink)]">
                Quarterly engineering brief
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--quiet)]">
                Occasional case studies and engineering notes—sent quarterly. See our{" "}
                <Link to="/privacy/" className="font-semibold text-[var(--ink)] underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <form
                inert={!hydrated}
                onSubmit={handleSubscribe}
                noValidate
                className="mt-3 flex flex-col gap-2 min-[380px]:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(validateEmail(e.target.value));
                  }}
                  placeholder="you@company.com"
                  aria-label="Newsletter email"
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? "footer-newsletter-error" : undefined}
                  className={`min-h-[42px] min-w-0 flex-1 rounded-[3px] border bg-[var(--paper-card)] px-3 py-2 text-base text-[var(--ink)] placeholder:text-[var(--quiet)] focus:border-[var(--ink)] focus:outline-none sm:text-[13px] ${
                    emailError ? "border-[var(--error)]" : "border-[var(--line-strong)]"
                  }`}
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="aura-btn aura-btn-dark min-h-[42px] shrink-0 px-3.5 py-2 text-xs disabled:cursor-default disabled:opacity-70"
                >
                  {subscribed ? "Joined" : "Join"}
                </button>
              </form>
              {emailError && (
                <p id="footer-newsletter-error" role="alert" className="mt-1.5 text-xs font-semibold text-[var(--error-text)]">
                  {emailError}
                </p>
              )}
              {subscribed && (
                <p role="status" className="mt-2 text-xs font-medium text-[var(--signal-text)]">
                  Subscribed to quarterly engineering notes.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[var(--line)] pr-12 pt-4 text-sm text-[var(--quiet)] sm:flex-row sm:items-center sm:pr-14">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {__BUILD_YEAR__} {SITE_CONFIG.brandName}</span>
            <span>Thoughtfully engineered. Built to last.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy/" className="underline-offset-4 hover:text-[var(--ink)] hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms/" className="underline-offset-4 hover:text-[var(--ink)] hover:underline">
              Terms of Service
            </Link>
            <Link to="/site-map/" className="underline-offset-4 hover:text-[var(--ink)] hover:underline">
              Sitemap
            </Link>
          </div>
        </div>

        {/* Editorial architectural brand watermark strip (rendered as decorative SVG to satisfy WCAG contrast) */}
        <div
          aria-hidden="true"
          className="mt-4 select-none overflow-hidden border-t border-[var(--line)] pt-3 text-center"
        >
          <div
            ref={watermarkRef}
            className="mx-auto max-w-[920px] text-[var(--ink)]/[0.065] transition-colors duration-500 will-change-transform hover:text-[var(--brand)]/[0.12]"
          >
            <svg
              viewBox="0 0 920 118"
              role="presentation"
              aria-hidden="true"
              className="h-auto w-full"
            >
              <text
                x="460"
                y="94"
                textAnchor="middle"
                fill="currentColor"
                style={{
                  fontFamily: '"Space Grotesk", "Space Grotesk Fallback", system-ui, sans-serif',
                  fontSize: "102px",
                  fontWeight: 600,
                  letterSpacing: "-0.05em",
                }}
              >
                CloudBoolean
                <tspan dy="-42" dx="4" style={{ fontSize: "28px", fontWeight: 500, letterSpacing: "0" }}>
                  ™
                </tspan>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
