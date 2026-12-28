import { lazy, Suspense, useEffect, type ComponentType } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { LegalPage } from "@/pages/LegalPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getRoute, redirects, type SeoRoute } from "@/seo/routes";

// Each page's module name also identifies its client manifest entry for preloading.
function page<Name extends string>(name: Name, load: () => Promise<Record<Name, ComponentType>>) {
  const Page = lazy<ComponentType>(async () => ({ default: (await load())[name] }));
  return { source: `src/pages/${name}.tsx`, load, element: <Page /> };
}

const pages = {
  home: page("HomePage", () => import("./pages/HomePage")),
  services: page("ServicesPage", () => import("./pages/ServicesPage")),
  service: page("ServiceDetailPage", () => import("./pages/ServiceDetailPage")),
  work: page("WorkPage", () => import("./pages/WorkPage")),
  "case-study": page("CaseStudyDetailPage", () => import("./pages/CaseStudyDetailPage")),
  about: page("AboutPage", () => import("./pages/AboutPage")),
  testimonials: page("TestimonialsPage", () => import("./pages/TestimonialsPage")),
  faq: page("FaqPage", () => import("./pages/FaqPage")),
  contact: page("ContactPage", () => import("./pages/ContactPage")),
  "site-map": page("SitemapPage", () => import("./pages/SitemapPage")),
  privacy: { source: null, load: null, element: <LegalPage kind="privacy" /> },
  terms: { source: null, load: null, element: <LegalPage kind="terms" /> },
  "not-found": { source: null, load: null, element: <NotFoundPage /> },
} satisfies Record<
  SeoRoute["kind"],
  { source: string | null; load: (() => Promise<unknown>) | null; element: React.ReactNode }
>;

const PRELOADED_KINDS = new Set<string>();

function preloadPathChunk(pathname: string) {
  const route = getRoute(pathname);
  if (PRELOADED_KINDS.has(route.kind)) return;
  const loader = pages[route.kind].load;
  if (!loader) return;
  PRELOADED_KINDS.add(route.kind);
  loader().catch(() => {
    PRELOADED_KINDS.delete(route.kind);
  });
}

export function pageSource(route: SeoRoute) {
  return pages[route.kind].source;
}

export function App() {
  const { pathname, search, hash } = useLocation();
  const target = redirects[pathname.endsWith("/") ? pathname : pathname + "/"];

  // Preload destination route chunks on pointer hover/focus so page switches feel instant
  useEffect(() => {
    if (typeof document === "undefined") return;
    const handlePreload = (event: Event) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.origin === window.location.origin) {
          preloadPathChunk(url.pathname);
        }
      } catch {
        // Ignore invalid hrefs
      }
    };
    document.addEventListener("mouseover", handlePreload, { passive: true });
    document.addEventListener("focusin", handlePreload, { passive: true });
    return () => {
      document.removeEventListener("mouseover", handlePreload);
      document.removeEventListener("focusin", handlePreload);
    };
  }, []);

  if (target) return <Navigate replace to={{ pathname: target, search, hash }} />;

  // Keep the static 404 navigation state on unknown paths without a redirect.
  const route = getRoute(pathname);
  const pattern =
    route.kind === "service"
      ? "/services/:slug"
      : route.kind === "case-study"
        ? "/work/:slug"
        : route.path;

  return (
    <Suspense fallback={null}>
      <Routes location={route.indexable ? undefined : "/404.html"}>
        <Route path={pattern} element={<PageShell>{pages[route.kind].element}</PageShell>} />
      </Routes>
    </Suspense>
  );
}
