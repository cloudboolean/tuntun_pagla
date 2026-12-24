import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { updateHead } from "@/seo/head";
import { getRoute } from "@/seo/routes";
import { trackClick, trackPage } from "@/utils/analytics";

export function usePageMeta() {
  const { pathname } = useLocation();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const route = getRoute(pathname);
    updateHead(route);
    if (route.path === previous.current) return;
    const referrer = previous.current;
    previous.current = route.path;
    if (route.indexable) trackPage(route, referrer);
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", trackClick, true);
    return () => document.removeEventListener("click", trackClick, true);
  }, []);
}
