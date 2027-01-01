import { ok } from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";
import { basePath, faqs, projects, redirects, routes, services, site } from "../dist-ssr/entry-server.js";
import { listFiles } from "./serve.mjs";

const origin = "https://cloudboolean.com";
const paths = new Set(routes.map(({ path }) => path));
const read = (filename) => readFileSync(resolve("dist", filename), "utf8");
const attr = (node, name) => node.attrs.find((item) => item.name === name)?.value;
const normalize = (value) => value.replace(/\s+/g, " ").trim();

function content(node) {
  if (node.nodeName === "#text") return node.value;
  return (node.childNodes ?? []).map(content).join("");
}

function elements(node, list = []) {
  if (node.tagName) list.push(node);
  for (const child of node.childNodes ?? []) elements(child, list);
  return list;
}

// Validate the parsed document, including duplicate tags, without executing any scripts.
function inspect(html) {
  ok(!/localhost|127\.0\.0\.1|\/@vite\/|\/src\/|%BASE_URL%|%VITE_\w+%|<!--\s*(?:app|seo)-(?:html|head)\s*-->|\$\{[^}]+\}|document\.write\(/i.test(html),
    "development URL, unresolved template or runtime asset injection");
  const document = parse(html, {
    scriptingEnabled: false,
    onParseError: ({ code, startLine, startCol }) => {
      throw new Error("HTML parse error " + code + " at " + startLine + ":" + startCol);
    },
  });
  const nodes = elements(document);
  function find(tag, attributes = {}) {
    return nodes.filter((node) => node.tagName === tag &&
      Object.entries(attributes).every(([name, value]) => attr(node, name) === value));
  }
  function one(tag, attributes) {
    const matches = find(tag, attributes);
    ok(matches.length === 1, "expected one " + tag + " " + JSON.stringify(attributes ?? {}) + ", found " + matches.length);
    return matches[0];
  }
  function meta(name) {
    const element = one("meta", name.startsWith("og:") ? { property: name } : { name });
    const value = attr(element, "content")?.trim();
    ok(value && element.parentNode.tagName === "head", "missing head metadata for " + name);
    return value;
  }
  ok(/^en\b/i.test(attr(one("html"), "lang")), "invalid HTML language");
  one("head");
  one("body");
  return { nodes, find, one, meta };
}

function validateGraph(route, doc) {
  const schema = JSON.parse(content(doc.one("script", { type: "application/ld+json" })));
  const graph = schema["@graph"];
  ok(schema["@context"] === "https://schema.org" && Array.isArray(graph), "invalid schema.org graph");
  const ids = graph.map((node) => node["@id"]);
  ok(new Set(ids).size === ids.length && ids.every((id) => id?.startsWith(origin + "/")), "duplicate or invalid entity ID");
  const entity = (type) => graph.find((node) => node["@type"] === type);
  const page = graph.find((node) => node["@id"] === route.canonical + "#webpage");
  ok(page?.url === route.canonical && entity("Organization") && entity("WebSite"), "missing linked page, organization or website");
  if (route.breadcrumbs.length) {
    const items = entity("BreadcrumbList")?.itemListElement;
    ok(items?.length === route.breadcrumbs.length && route.breadcrumbs.every(({ label, to }, i) =>
      items[i].name === label && items[i].item === origin + to && items[i].position === i + 1), "incorrect breadcrumb trail");
  }
  if (route.kind === "service" || route.kind === "case-study") {
    const detail = entity(route.kind === "service" ? "Service" : "CreativeWork");
    ok(detail?.url === route.canonical && detail.name === content(doc.one("h1")), "incorrect detail schema");
  }
  if (route.kind === "faq") {
    ok(page["@type"] === "FAQPage" && page.mainEntity?.length === faqs.length && faqs.every((faq, i) =>
      page.mainEntity[i].name === faq.question && page.mainEntity[i].acceptedAnswer?.text === faq.answer),
    "FAQ schema does not match the FAQ data");
  }
}

function validateContent(route, doc, main) {
  const h1 = normalize(content(doc.one("h1")));
  const body = normalize(content(main));
  const contains = (text) => body.includes(normalize(text));
  ok(h1 && contains(h1) && body.length > 100, "missing primary heading or page content");
  const item = route.kind === "service" ? services.find((s) => s.slug === route.slug)
    : route.kind === "case-study" ? projects.find((p) => p.slug === route.slug) : null;
  if (item) {
    ok(item.title === h1 && contains(item.summary), "incorrect detail heading or summary");
    if (route.kind === "case-study") {
      ok(contains(item.challenge) && contains(item.solution), "case study missing challenge or solution");
    }
  }
  const questions = route.kind === "faq" ? faqs : route.kind === "home" ? faqs.slice(0, 6)
    : route.kind === "service" ? faqs.filter((f) => item.faqIds.includes(f.id) || f.relatedServiceSlug === item.slug) : [];
  for (const faq of questions) {
    ok(contains(faq.question) && contains(faq.answer), "missing question or answer for " + faq.id);
  }
  if (route.kind === "home") {
    ok(h1.includes("Custom software.") && h1.includes("Better operations.") && contains("We create intelligent software"),
      "missing homepage hero");
  }
  if (route.kind === "contact") {
    ok(contains(site.phone) && contains(site.email), "missing contact information");
    const inquiry = elements(main).find((node) => attr(node, "id") === "inquiry-form");
    ok(inquiry, "missing inquiry form anchor");
    const form = elements(inquiry).find((node) => node.tagName === "form");
    ok(form && ["cf-name", "cf-email", "cf-phone", "cf-message"].every((id) =>
      elements(form).some((field) => attr(field, "id") === id)), "missing inquiry form or fields");
  }
  return body;
}

// Keep the site-relative asset paths separate from absolute production canonicals.
function references(doc, path, base) {
  const assets = new Set();
  const links = [];
  function add(ref, anchor = false) {
    ok(ref && !/^javascript:/i.test(ref), "empty or non-crawlable URL");
    const url = new URL(ref, origin + base + path.slice(1));
    if (url.origin !== origin) return;
    ok(url.pathname.startsWith(base), "URL outside build base " + ref);
    const target = decodeURIComponent(url.pathname.slice(base.length - 1));
    if (anchor && (paths.has(target) || (target === path && url.hash))) {
      links.push({ target, fragment: decodeURIComponent(url.hash.slice(1)) });
    } else {
      ok(!anchor || target === "/sitemap.xml", "unknown or noncanonical link " + ref);
      assets.add(target);
    }
  }
  for (const node of doc.nodes) {
    const tag = node.tagName;
    if (tag === "a") add(attr(node, "href"), true);
    if (tag === "link" && attr(node, "rel") !== "canonical" && attr(node, "href")) add(attr(node, "href"));
    if (attr(node, "src") !== undefined) add(attr(node, "src"));
    if (tag === "img") {
      ok(attr(node, "alt") !== undefined, "image missing alt attribute");
      ok(Number(attr(node, "width")) > 0 && Number(attr(node, "height")) > 0, "missing image dimensions");
    }
    for (const name of ["srcset", "imagesrcset"]) {
      const sources = attr(node, name);
      if (sources && !sources.startsWith("data:")) {
        for (const source of sources.split(",")) add(source.trim().split(/\s+/)[0]);
      }
    }
  }
  return { assets, links, ids: new Set(doc.nodes.map((node) => attr(node, "id")).filter(Boolean)) };
}

export function validatePage(route, html, base = basePath) {
  const doc = inspect(html);
  const { title, description, canonical, image, path } = route;
  ok(route.indexable && /^\/(?:[a-z0-9-]+\/)*$/.test(path) && canonical === origin + path, "invalid canonical route");
  const headTitle = doc.one("title");
  ok(title.trim() && headTitle.parentNode.tagName === "head" && content(headTitle) === title, "incorrect title");
  const link = doc.one("link", { rel: "canonical" });
  ok(attr(link, "href") === canonical && link.parentNode.tagName === "head", "incorrect canonical");
  const robots = doc.meta("robots");
  ok(/\bindex\b/i.test(robots) && !/\b(?:noindex|nofollow|none)\b/i.test(robots), "incorrect robots directives");
  ok(!doc.find("meta", { "http-equiv": "refresh" }).length, "redirect on an indexable page");
  ok(image.startsWith(origin + "/assets/"), "invalid preview URL");
  const expected = {
    description, "og:title": title, "og:description": description, "og:url": canonical,
    "og:site_name": site.brandName, "og:image": image, "og:image:alt": route.imageAlt,
    "twitter:title": title, "twitter:description": description, "twitter:image": image, "twitter:image:alt": route.imageAlt,
  };
  for (const [key, value] of Object.entries(expected)) ok(doc.meta(key) === value, "incorrect " + key);
  for (const key of ["viewport", "theme-color", "og:locale"]) doc.meta(key);
  ok(doc.meta("og:type") === (route.kind === "case-study" ? "article" : "website"), "incorrect og:type");
  ok(["summary", "summary_large_image"].includes(doc.meta("twitter:card")), "incorrect Twitter card type");
  ok(doc.find("meta").some((node) => attr(node, "charset")?.toLowerCase() === "utf-8"), "missing UTF-8 charset");
  ok(doc.find("link", { rel: "icon" }).length && doc.find("link", { rel: "stylesheet" }).length &&
    doc.find("script", { type: "module" }).some((node) => attr(node, "src")), "missing icon, stylesheet or hydration script");
  validateGraph(route, doc);
  const main = doc.one("main");
  ok(!/opacity:\s*0(?:;|$)|display:\s*none/.test(attr(main, "style") ?? ""), "hidden main content");
  const body = validateContent(route, doc, main);
  const ids = doc.nodes.map(node => attr(node, "id")).filter(Boolean);
  ok(ids.length === new Set(ids).size, "duplicate HTML id");
  for (const button of doc.find("button")) {
    const controls = attr(button, "aria-controls");
    if (controls) ok(ids.includes(controls), "unresolved button target " + controls);
  }
  const refs = references(doc, path, base);
  refs.assets.add(new URL(image).pathname);
  return { ...refs, body };
}

export function validateNotFound(html, base = basePath) {
  const doc = inspect(html);
  ok(/\bnoindex\b/i.test(doc.meta("robots")) && !doc.find("link", { rel: "canonical" }).length, "404 must be noindex without canonical");
  ok(!doc.find("meta", { "http-equiv": "refresh" }).length && !/location\.replace\(/.test(html), "unexpected redirect from 404");
  ok(/not found|could not find/i.test(content(doc.one("main"))), "missing 404 message");
  const refs = references(doc, "/404.html", base);
  for (const path of ["/", "/services/", "/contact/"]) {
    ok(refs.links.some(({ target }) => target === path), "missing recovery link " + path);
  }
  return refs;
}

export function validateRedirect(html, target, base = basePath) {
  const doc = inspect(html);
  ok(paths.has(target) && /\bnoindex\b/i.test(doc.meta("robots")), "invalid redirect destination or missing noindex");
  ok(attr(doc.one("link", { rel: "canonical" }), "href") === origin + target, "incorrect redirect canonical");
  const local = base + target.slice(1);
  ok(doc.find("a", { href: local }).length && /location\.replace\(/.test(html), "missing redirect or fallback link");
}

// Check the precise subset emitted by this generator (loc and optional ISO date).
export function validateSitemap(xml) {
  const root = xml.trim().match(/^(?:<\?xml[^?]*\?>\s*)?<urlset\s+xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">([\s\S]*)<\/urlset>$/);
  ok(root, "missing XML sitemap namespace or invalid urlset");
  const remaining = new Map(routes.map((route) => [route.canonical, route]));
  const entries = /<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>\s*)?<\/url>/g;
  const extra = root[1].replace(entries, (_, url, lastmod) => {
    ok(remaining.has(url), "duplicate or unexpected sitemap URL " + url);
    ok(remaining.get(url).lastmod === lastmod, "incorrect lastmod " + url);
    remaining.delete(url);
    return "";
  });
  ok(!extra.trim(), "unrecognized sitemap markup");
  ok(!remaining.size, "missing sitemap URLs " + [...remaining.keys()].join(", "));
}

export function validateRobots(robots) {
  ok(/^User-agent:\s*\*\s*$/im.test(robots) && /^Allow:\s*\/\s*$/im.test(robots) &&
    !/^Disallow:\s*\/\s*$/im.test(robots), "robots.txt must allow public pages");
  ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"), "incorrect robots.txt sitemap");
}

function validateBuild() {
  const files = listFiles();
  const pages = new Map();
  const assets = new Set();
  const errors = [];
  const check = (label, test) => {
    try { test(); } catch (error) { errors.push(label + " — " + error.message); }
  };

  check("GitHub Pages", () => {
    ok(read("CNAME").trim() === "cloudboolean.com" && files.has(".nojekyll"), "missing domain or .nojekyll");
    ok(files.has("llms.txt") && read("llms.txt").includes("CloudBoolean"), "missing or invalid llms.txt");
    ok(read("19782ef3d32744f999bdd309a09258f6.txt").trim() === "19782ef3d32744f999bdd309a09258f6", "missing Bing Webmaster key file");
    ok(read("654d50de213d4ed183955b8c9f46aab1.txt").trim() === "654d50de213d4ed183955b8c9f46aab1", "missing IndexNow verification file");
    validateRobots(read("robots.txt"));
    for (const file of files) {
      ok(file === ".nojekyll" || !/(^|\/)\./.test(file), "unexpected hidden file in dist: " + file);
    }
  });
  check("sitemap.xml", () => validateSitemap(read("sitemap.xml")));
  check("registry", () => {
    for (const property of ["path", "title", "description", "canonical"]) {
      ok(new Set(routes.map((route) => route[property])).size === routes.length, "duplicate " + property);
    }
    for (const s of services) ok(paths.has("/services/" + s.slug + "/"), "missing service " + s.slug);
    for (const p of projects) ok(paths.has("/work/" + p.slug + "/"), "missing case study " + p.slug);
    ok(paths.has("/") && paths.has("/site-map/"), "missing home page or HTML sitemap");
  });
  for (const route of routes) {
    check(route.path, () => {
      const page = validatePage(route, read(route.path.slice(1) + "index.html"));
      pages.set(route.path, page);
      if (route.title.length > 70 || route.description.length > 175) {
        console.warn("Review search snippet length for " + route.path);
      }
    });
  }
  for (const [path, target] of Object.entries(redirects)) {
    check(path, () => {
      ok(!paths.has(path), "redirect overlaps indexable page");
      validateRedirect(read(path.slice(1) + "index.html"), target);
    });
  }
  check("404.html", () => {
    for (const file of validateNotFound(read("404.html")).assets) assets.add(file);
  });

  if (pages.size === routes.length) {
    check("content", () => {
      ok(new Set([...pages.values()].map(({ body }) => body)).size === pages.size, "duplicate main content");
    });
    const reachable = new Set(["/"]);
    for (const path of reachable) {
      const page = pages.get(path);
      if (!page) continue;
      for (const { target, fragment } of page.links) {
        reachable.add(target);
        if (fragment && !pages.get(target)?.ids.has(fragment)) errors.push(path + " — broken fragment " + target + "#" + fragment);
      }
    }
    for (const [path, page] of pages) {
      if (!reachable.has(path)) errors.push(path + " — unreachable from home");
      for (const file of page.assets) assets.add(file);
    }
  }
  for (const file of files) {
    if (!file.endsWith(".css")) continue;
    for (const [, ref] of read(file).matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)) {
      const url = new URL(ref, origin + basePath + file);
      if (url.origin === origin && !ref.startsWith("#")) assets.add(url.pathname.slice(basePath.length - 1));
    }
  }
  for (const file of assets) {
    if (!files.has(file.slice(1))) errors.push("Missing asset " + file);
  }
  if (errors.length) throw new Error("SEO checks failed\n" + errors.join("\n"));
  console.log("SEO passed for " + pages.size + " pages, " + assets.size + " local references, " +
    Object.keys(redirects).length + " redirects, 404, sitemap and crawler settings.");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) validateBuild();
