import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_CONFIG } from "@/data/site";

interface PageMetaOptions {
  title: string;
  description: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

let isInitialPageLoad = true;

export function usePageMeta({ title, description }: PageMetaOptions) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    const canonicalUrl = `${SITE_CONFIG.domain}${pathname === "/" ? "/" : pathname}`;
    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", canonicalUrl);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    if (isInitialPageLoad) {
      isInitialPageLoad = false;
      return;
    }

    if (typeof window.gtag === "function") {
      window.gtag("config", "G-XM1V4WVWLF", {
        page_title: title,
        page_path: pathname,
        page_location: canonicalUrl,
      });
    }
  }, [title, description, pathname]);
}
