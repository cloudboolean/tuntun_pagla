import { ok } from "node:assert/strict";
import { once } from "node:events";
import { parseArgs } from "node:util";
import { basePath, redirects, routes } from "../dist-ssr/entry-server.js";
import { createStaticServer } from "./serve.mjs";
import { validateNotFound, validatePage, validateRedirect, validateRobots, validateSitemap } from "./validate-seo.mjs";

// Production checks are deliberately opt-in. Only GET or HEAD the public site.
// The default always tests the local artifact on an ephemeral loopback port.
const { values: { production } } = parseArgs({ options: { production: { type: "boolean" } } });
const base = production ? "/" : basePath;
const server = production ? null : createStaticServer(base);
let origin = "https://cloudboolean.com";
if (server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  origin = "http://127.0.0.1:" + server.address().port;
}
const absolute = (path) => origin + base + path.slice(1);
const request = (path, method = "GET") =>
  fetch(absolute(path), { method, redirect: "manual", signal: AbortSignal.timeout(15000) });

const errors = [];
const assets = new Set();
let passed = 0;

async function check(label, test) {
  try {
    await test();
    passed++;
  } catch (error) {
    errors.push(label + " — " + error.message);
  }
}

async function read(path, status = 200) {
  const response = await request(path);
  ok(response.status === status, "expected " + status + ", received " + response.status);
  return response.text();
}

async function checkSlash(path) {
  const dest = new URL(absolute(path));
  const response = await request(path);
  const text = await response.text();
  if (response.status === 200) return text;
  ok([301, 308].includes(response.status), "expected 200 or permanent redirect, received " + response.status);
  dest.pathname += "/";
  const location = new URL(response.headers.get("location"), response.url);
  ok(location.href === dest.href, "unexpected destination " + location.href);
  return read(dest.pathname.slice(base.length - 1) + dest.search);
}

try {
  console.log("Testing " + origin + base + " with JavaScript disabled (HTTP only)");
  await check("/sitemap.xml", async () => validateSitemap(await read("/sitemap.xml")));
  await check("/robots.txt", async () => validateRobots(await read("/robots.txt")));
  console.log("Status  Canonical path  |  Generated HTML  |  Title, canonical, schema and content");
  for (const route of routes) {
    await check(route.path, async () => {
      const html = await read(route.path);
      const page = validatePage(route, html, base);
      for (const asset of page.assets) assets.add(asset);
      if (route.path !== "/") {
        const variant = await checkSlash(route.path.slice(0, -1));
        ok(variant === html, "slashless page body differs from the canonical page");
      }
      console.log("200     " + route.path + "  |  dist" + route.path + "index.html  |  PASS");
    });
  }

  for (const [path, target] of Object.entries(redirects)) {
    await check(path, async () => {
      const html = await read(path);
      validateRedirect(html, target, base);
      ok(await checkSlash(path.slice(0, -1)) === html, "alternate route does not serve the redirect document");
      console.log("200     " + path + "  |  HTML redirect to " + target + "  |  PASS");
    });
  }
  for (const path of ["/missing-page/", "/services/no-such-service", "/work/no-such-case/", "/about/invalid/"]) {
    await check(path, async () => {
      validateNotFound(await read(path, 404), base);
      console.log("404     " + path + "  |  Branded noindex page  |  PASS");
    });
  }
  // Fragments never reach the HTTP server. The static validator checks anchor
  // targets, and browser tests cover scrolling and client-side preselection.
  for (const path of [
    "/contact?service=Custom%20Software%20Development",
    "/contact?call=1",
    "/services?pillar=Engineering",
    "/testimonials?client=nt-1",
    "/faq?q=pricing",
    "/about?utm_source=example&utm_medium=referral",
  ]) {
    await check(path, async () => {
      const route = routes.find(({ path: canonical }) => canonical === path.split("?")[0] + "/");
      validatePage(route, await checkSlash(path), base);
    });
  }
  for (const asset of assets) {
    await check(asset, async () => {
      const response = await request(asset, "HEAD");
      ok(response.status === 200 && !response.headers.get("content-type")?.includes("text/html"),
        "missing asset or unexpected HTML response (" + response.status + ")");
    });
  }
} finally {
  if (server) await new Promise((done) => server.close(done));
}
if (errors.length) throw new Error("HTTP checks failed\n" + errors.join("\n"));
console.log(passed + " HTTP checks passed including query variants and " + assets.size + " local references.");
