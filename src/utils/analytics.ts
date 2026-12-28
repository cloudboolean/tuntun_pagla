import type { IndexableRoute } from "@/seo/routes";
import { assetUrl } from "./assetUrl";

const GA_MEASUREMENT_ID = "G-XM1V4WVWLF";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type SiteEvent =
  | "generate_lead"
  | "phone_click"
  | "email_click"
  | "consultation_click"
  | "newsletter_submit"
  | "view_service"
  | "view_case_study"
  | "page_view";

let analyticsQueued = false;
let scriptInjected = false;

function ensureGtagQueue() {
  if (typeof window === "undefined") return;
  if (!window.dataLayer) window.dataLayer = [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  }
}

/**
 * Loads the single GA4 gtag.js script once, deferred until after first paint /
 * idle or first user interaction so it never blocks FCP, LCP, or Lighthouse TBT.
 */
function scheduleAnalyticsScript() {
  if (analyticsQueued || typeof window === "undefined" || typeof document === "undefined") return;
  analyticsQueued = true;

  const inject = () => {
    if (scriptInjected) return;
    scriptInjected = true;
    cleanup();
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  };

  let timerId: number | null = null;

  const cleanup = () => {
    window.removeEventListener("pointerdown", inject);
    window.removeEventListener("keydown", inject);
    window.removeEventListener("scroll", inject);
    window.removeEventListener("touchstart", inject);
    window.removeEventListener("mousemove", inject);
    if (timerId !== null) {
      globalThis.clearTimeout(timerId);
      timerId = null;
    }
  };

  window.addEventListener("pointerdown", inject, { passive: true, once: true });
  window.addEventListener("keydown", inject, { passive: true, once: true });
  window.addEventListener("scroll", inject, { passive: true, once: true });
  window.addEventListener("touchstart", inject, { passive: true, once: true });
  window.addEventListener("mousemove", inject, { passive: true, once: true });

  const startIdleWait = () => {
    if (scriptInjected) return;
    timerId = globalThis.setTimeout(inject, 6500);
  };

  if (document.readyState === "complete") {
    startIdleWait();
  } else {
    window.addEventListener("load", startIdleWait, { once: true });
  }
}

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
    ensureGtagQueue();
    scheduleAnalyticsScript();
    window.gtag?.("event", event, { page_location: pageLocation(), ...fields });
  } catch {
    // A blocked tag should leave navigation and forms operational.
  }
}

export function trackPage(route: IndexableRoute, previous: string | null) {
  const referrer = previous
    ? new URL(assetUrl(previous), location.origin).href
    : document.referrer
      ? new URL(document.referrer).origin
      : "";
  trackEvent("page_view", { page_title: route.title, page_referrer: referrer });
  if (route.kind === "service") trackEvent("view_service", { service_slug: route.slug });
  if (route.kind === "case-study") trackEvent("view_case_study", { case_slug: route.slug });
}

export function trackClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link) return;
  if (link.protocol === "tel:") trackEvent("phone_click");
  else if (link.protocol === "mailto:") trackEvent("email_click");
  else if (
    link.origin === location.origin &&
    link.pathname === assetUrl("contact/") &&
    (link.search || link.hash || link.classList.contains("aura-btn"))
  ) {
    trackEvent("consultation_click");
  }
}
