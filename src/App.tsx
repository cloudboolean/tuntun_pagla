import { lazy, Suspense, type ComponentType } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { CurvedRouteTransition } from "@/components/motion/CurvedRouteTransition";
import { HeroRevealPreloader } from "@/components/motion/HeroRevealPreloader";
import { getRoute, redirects, type SeoRoute } from "@/seo/routes";
import { LegalPage } from "@/pages/LegalPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

// Each page's module name also identifies its client manifest entry for preloading.
function page<Name extends string>(name: Name, load: () => Promise<Record<Name, ComponentType>>) {
  const Page = lazy<ComponentType>(async () => ({ default: (await load())[name] }));
  return { source: `src/pages/${name}.tsx`, element: <Page /> };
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
  privacy: { source: null, element: <LegalPage kind="privacy" /> },
  terms: { source: null, element: <LegalPage kind="terms" /> },
  "not-found": { source: null, element: <NotFoundPage /> },
} satisfies Record<SeoRoute["kind"], { source: string | null; element: React.ReactNode }>;

export function pageSource(route: SeoRoute) {
  return pages[route.kind].source;
}

export function App() {
  const { pathname, search, hash } = useLocation();
  const target = redirects[pathname.endsWith("/") ? pathname : pathname + "/"];
  if (target) return <Navigate replace to={{ pathname: target, search, hash }} />;

  // Keep the static 404 navigation state on unknown paths without a redirect.
  const route = getRoute(pathname);
  const pattern = route.kind === "service" ? "/services/:slug"
    : route.kind === "case-study" ? "/work/:slug" : route.path;
  return (
    <>
      <HeroRevealPreloader />
      <CurvedRouteTransition />
      <Suspense fallback={null}>
        <Routes location={route.indexable ? undefined : "/404.html"}>
          <Route path={pattern} element={<PageShell>{pages[route.kind].element}</PageShell>} />
        </Routes>
      </Suspense>
    </>
  );
}
