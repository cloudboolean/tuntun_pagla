import type { IndexableRoute } from "@/seo/routes";
import { assetUrl } from "./assetUrl";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type SiteEvent = "generate_lead" | "phone_click" | "email_click" | "consultation_click"
  | "newsletter_submit" | "view_service" | "view_case_study" | "page_view";

// Do not pass free-text search, form prefill values or arbitrary fragments to GA.
function pageLocation() {
  const clean = new URL(location.pathname, location.origin);
  for (const [name, value] of new URLSearchParams(location.search)) {
    if (/^(utm_[a-z_]+|gclid|dclid|gbraid|wbraid|msclkid|fbclid)$/i.test(name)) {
      clean.searchParams.append(name, value);
    }
  }
  return clean.href;
}

export function trackEvent(event: SiteEvent, fields: Record<string, string> = {}) {
  // Tracking is optional and must never affect a successful enquiry.
  try {
    window.gtag?.("event", event, { page_location: pageLocation(), ...fields });
  } catch {
    // A blocked tag should leave navigation and forms operational.
  }
}

export function trackPage(route: IndexableRoute, previous: string | null) {
  const referrer = previous ? new URL(assetUrl(previous), location.origin).href
    : document.referrer ? new URL(document.referrer).origin : "";
  trackEvent("page_view", { page_title: route.title, page_referrer: referrer });
  if (route.kind === "service") trackEvent("view_service", { service_slug: route.slug });
  if (route.kind === "case-study") trackEvent("view_case_study", { case_slug: route.slug });
}

export function trackClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link) return;
  if (link.protocol === "tel:") trackEvent("phone_click");
  else if (link.protocol === "mailto:") trackEvent("email_click");
  else if (link.origin === location.origin && link.pathname === assetUrl("contact/") &&
    (link.search || link.hash || link.classList.contains("aura-btn"))) {
    trackEvent("consultation_click");
  }
}
