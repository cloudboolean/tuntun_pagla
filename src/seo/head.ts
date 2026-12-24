import { SITE_CONFIG } from "@/data/site";
import { logo, type SeoRoute } from "./routes";
import { structuredData } from "./structuredData";

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function meta(key: string, value: string) {
  const attribute = key.startsWith("og:") ? "property" : "name";
  return `<meta ${attribute}="${key}" content="${escapeHtml(value)}" data-seo>`;
}

// The same markup is used in build-time HTML and after client navigation.
export function renderHead(route: SeoRoute): string {
  const tags = [
    `<title data-seo="${escapeHtml(route.path)}">${escapeHtml(route.title)}</title>`,
    meta("description", route.description),
    meta("robots", route.indexable ? "index, follow" : "noindex, follow"),
  ];
  if (route.indexable) {
    // A literal '<' could terminate the script element even inside a JSON string.
    const json = JSON.stringify(structuredData(route)).replaceAll("<", "\\u003c");
    tags.push(
      `<link rel="canonical" href="${escapeHtml(route.canonical)}" data-seo>`,
      meta("og:type", route.kind === "case-study" ? "article" : "website"),
      meta("og:site_name", SITE_CONFIG.brandName),
      meta("og:locale", "en_IN"),
      meta("og:url", route.canonical),
      meta("og:title", route.title),
      meta("og:description", route.description),
      meta("og:image", route.image),
      meta("og:image:alt", route.imageAlt),
      meta("twitter:card", route.image === logo.image ? "summary" : "summary_large_image"),
      meta("twitter:title", route.title),
      meta("twitter:description", route.description),
      meta("twitter:image", route.image),
      meta("twitter:image:alt", route.imageAlt),
      `<script type="application/ld+json" data-seo>${json}</script>`,
    );
  }
  return tags.join("\n  ");
}

export function updateHead(route: SeoRoute): void {
  const head = document.head;
  // Hydration, StrictMode replays and query-only changes need no writes.
  if (head.querySelector("title[data-seo]")?.getAttribute("data-seo") === route.path) return;

  const template = document.createElement("template");
  template.innerHTML = renderHead(route);
  head.querySelectorAll("[data-seo]").forEach((node) => node.remove());
  head.append(...template.content.children);
}
