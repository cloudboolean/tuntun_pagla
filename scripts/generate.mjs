import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  basePath, notFound, pageSource, redirects, render, renderHead, routes, site,
} from "../dist-ssr/entry-server.js";

let template = readFileSync("dist/index.html", "utf8");
const root = '<div id="root"></div>';
const head = "<!--seo-head-->";
if (!template.includes(head) || !template.includes(root)) {
  throw new Error("Missing SEO or React insertion point in index.html");
}

// Inline the primary stylesheet (~17 KiB gzipped) to eliminate the render-blocking CSS network hop.
// Since navigation after first load is client-side routed, each visitor downloads HTML only once.
const cssLinkPattern = /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/;
const cssMatch = template.match(cssLinkPattern);
if (cssMatch) {
  const href = cssMatch[1];
  const relPath = href.startsWith(basePath) ? href.slice(basePath.length) : href.replace(/^\//, "");
  const cssFilePath = join("dist", relPath);
  const cssContent = readFileSync(cssFilePath, "utf8");
  template = template.replace(cssLinkPattern, () => `<style>${cssContent}</style>`);
  unlinkSync(cssFilePath);
}

function emit(file, html) {
  const path = join("dist", file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}

function directoryFile(path) {
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path)) throw new Error("Invalid route " + path);
  return path.slice(1) + "index.html";
}

// Preload the page and its static imports alongside the shared Vite entry.
const manifestPath = "dist/client-manifest.json";
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
function preloads(page) {
  const seen = new Set();
  const links = [];
  function visit(key) {
    if (!key || seen.has(key)) return;
    seen.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error("Missing client entry for " + key);
    const href = basePath + chunk.file;
    if (!template.includes('src="' + href + '"') && !template.includes('href="' + href + '"')) {
      links.push('<link rel="modulepreload" crossorigin href="' + href + '">');
    }
    for (const child of chunk.imports ?? []) visit(child);
  }
  visit(pageSource(page));
  return links.join("\n  ");
}

for (const page of [...routes, notFound]) {
  const file = page.indexable ? directoryFile(page.path) : "404.html";
  const body = await render(page.path);
  const lcpPreload =
    page.kind === "home" || page.kind === "work"
      ? `<link rel="preload" as="image" type="image/webp" imagesrcset="${basePath}assets/images/case-retail-640.webp 640w, ${basePath}assets/images/case-retail.webp 1024w" imagesizes="${
          page.kind === "home" ? "(min-width: 1024px) 48vw, 86vw" : "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 86vw"
        }" fetchpriority="high">\n  `
      : "";
  const html = template.replace(head, () => lcpPreload + preloads(page) + "\n  " + renderHead(page))
    .replace(root, () => '<div id="root">' + body + '</div>');
  emit(file, html);
}

unlinkSync(manifestPath);

// Pages has no configurable server redirects. Use replace to preserve campaigns
// and fragments, with a plain HTML fallback for browsers without JavaScript.
for (const [from, target] of Object.entries(redirects)) {
  if (!routes.some((route) => route.path === target)) throw new Error("Unknown redirect " + target);
  const href = basePath + target.slice(1);
  emit(directoryFile(from), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Page moved | CloudBoolean Technology</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${site.domain + target}">
  <script>location.replace(${JSON.stringify(href)} + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0; url=${href}"></noscript>
</head>
<body><p>This page has moved. <a href="${href}">Continue to ${target}</a></p></body>
</html>\n`);
}

const xml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const entries = routes.map(({ canonical, lastmod }) =>
  `  <url><loc>${xml(canonical)}</loc>${lastmod ? "<lastmod>" + xml(lastmod) + "</lastmod>" : ""}</url>`);
emit("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>\n`);
console.log("Rendered " + routes.length + " pages, error document, aliases and XML sitemap.");
