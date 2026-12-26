// Optional local suite. Install Playwright and pngjs outside the app and set NODE_PATH.
// --baseline captures the original app. --compare compares a new build with those images.
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { once } from "node:events";
import { createStaticServer } from "./serve.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const mode = process.argv[2];
assert([undefined, "--baseline", "--compare"].includes(mode), "Unknown test mode");
const baseline = mode === "--baseline";
// Use a separate build of the original checkout for visual comparisons.
const server = baseline || process.env.TEST_URL ? null : createStaticServer();
if (server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  server.unref();
}
const base = new URL(process.env.TEST_URL || `http://127.0.0.1:${server?.address().port ?? 4174}/`);
assert(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Use a local preview");
const screenshots = process.env.SCREENSHOT_DIR || "browser-tests.local";
const widths = [360, 390, 768, 1024, 1440, 1920];
const viewport = width => ({ width, height: width < 768 ? 844 : 900 });
const errors = [];
const mock = { emails: 0, sheets: 0, fail: false };
const browser = await chromium.launch(process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : { channel: "chrome" });

// Only preview GETs go to the network. Exercise real SDK code with synthetic responses.
async function intercept(route) {
  const req = route.request();
  const url = new URL(req.url());
  if (url.origin === base.origin && req.method() === "GET") {
    if (baseline && process.env.BASELINE_DIST) {
      const file = join(process.env.BASELINE_DIST, url.pathname + (url.pathname.endsWith("/") ? "index.html" : url.pathname.includes(".") ? "" : ".html"));
      return route.fulfill({ path: file });
    }
    // Fetch only the loopback origin. Redirects must go back through this handler.
    const response = await fetch(url, { redirect: "manual" });
    return route.fulfill({
      status: response.status,
      headers: Object.fromEntries([...response.headers].filter(([key]) =>
        ["content-type", "location", "cache-control"].includes(key))),
      body: Buffer.from(await response.arrayBuffer()),
    });
  }
  const headers = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
  if (req.method() === "POST") {
    if (url.hostname === "api.emailjs.com") {
      mock.emails++;
      return route.fulfill({ headers, status: mock.fail ? 400 : 200, body: mock.fail ? "Mock failure" : "OK" });
    }
    if (req.postDataJSON()?.action === "create") mock.sheets++;
    else errors.push("Unexpected POST was blocked");
  }
  const contentType = { stylesheet: "text/css", script: "application/javascript", document: "text/html" };
  await route.fulfill({ headers, contentType: contentType[req.resourceType()] || "text/plain", body: "" });
}

async function openTab(javaScriptEnabled = true, width = 1440) {
  const page = await browser.newPage({
    javaScriptEnabled, viewport: viewport(width),
    serviceWorkers: "block", timezoneId: "Asia/Kolkata",
  });
  await page.context().route("**/*", intercept);
  page.setDefaultTimeout(8000);
  page.on("pageerror", error => errors.push(`${page.url()} ${error.message}`));
  page.on("console", msg => {
    if (msg.type() !== "error" && !/hydration|did not match/i.test(msg.text())) return;
    if (msg.location().url.startsWith("https://api.emailjs.com/") && msg.text().includes("400")) return;
    if (msg.text().includes("404") && msg.location().url.includes("missing-test-page")) return;
    errors.push(`${page.url()} ${msg.text()}`);
  });
  page.on("response", res => {
    if (res.status() >= 400 && res.url().startsWith(base.origin) && !res.url().includes("missing-test-page")) {
      errors.push(`${res.status()} ${res.url()}`);
    }
  });
  return page;
}

async function checkLayout(page) {
  assert.equal(await page.locator("main h1").count(), 1, page.url());
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 1) {
    const issue = `${page.url()} overflows ${page.viewportSize().width}px viewport by ${overflow}px`;
    if (mode) console.warn(issue);
    else errors.push(issue);
  }
}

async function visualChecks() {
  const { PNG } = require("pngjs");
  const dir = join(screenshots, baseline ? "before" : "after");
  await mkdir(dir, { recursive: true });
  const results = [];
  const routes = ["/", "/services/", "/services/custom-software/", "/work/retail-erp-platform/", "/faq/", "/contact/"];
  for (const width of widths) {
    const page = await openTab(true, width);
    for (const path of routes) {
      // The original Vite plugin used .html files on detail pages, not directories.
      const source = baseline && path !== "/services/" ? path.slice(0, -1) || "/" : path;
      const response = await page.goto(new URL(source, base).href);
      assert.equal(response.status(), 200, source);
      await page.locator("main h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1300); // Includes the original metric animation.
      await checkLayout(page);
      const file = `${width}-${path.slice(1, -1).replaceAll("/", "-") || "home"}.png`;
      const image = await page.screenshot({ path: join(dir, file), animations: "disabled", caret: "hide" });
      if (baseline) continue;
      const a = PNG.sync.read(await readFile(join(screenshots, "before", file)));
      const b = PNG.sync.read(image);
      assert.equal(a.width, b.width);
      assert.equal(a.height, b.height);
      let changed = 0;
      for (let i = 0; i < a.data.length; i += 4) {
        if ([0, 1, 2].some(c => Math.abs(a.data[i+c] - b.data[i+c]) > 8)) changed++;
      }
      results.push({ file, changed, percent: 100 * changed / (b.width * b.height) });
    }
    console.log(`${width}px: ${routes.length} screenshots`);
    await page.close();
  }
  if (!baseline) {
    await writeFile(join(screenshots, "comparison.json"), JSON.stringify(results, null, 2));
    if (results.some(r => r.changed)) console.table(results.filter(r => r.changed));
    console.log(`${results.filter(r => !r.changed).length}/${results.length} unchanged within 8 RGB levels. Review differences in ${screenshots}.`);
  }
}

const button = (page, name) => page.getByRole("button", { name });
const tab = (page, name) => page.getByRole("tab", { name });
const events = (page, name) => page.evaluate(key =>
  window.dataLayer.filter(e => e[0] === "event" && e[1] === key).map(e => e[2] ?? {}),
name);

async function checkHead(page, path, views) {
  const canonical = "https://cloudboolean.com" + path;
  await page.locator(`head link[rel=canonical][href="${canonical}"]`).waitFor({ state: "attached" });
  for (const tag of ["title", 'meta[name=description]', 'link[rel=canonical]', 'script[type="application/ld+json"]']) {
    assert.equal(await page.locator("head " + tag).count(), 1, `${path} ${tag}`);
  }
  if (!views) return;
  await page.waitForFunction(n => window.dataLayer?.filter(e => e[1] === "page_view").length >= n, views);
  const history = await events(page, "page_view");
  assert.equal(await page.locator("meta[property=\"og:url\"]").getAttribute("content"), canonical);
  const structured = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  assert(structured["@graph"].some(entity => entity["@id"] === canonical + "#webpage"));
  assert.equal(history.length, views, `Duplicate page_view on ${path}`);
  assert.equal(history.at(-1).page_title, await page.title());
}

async function visit(page, path) {
  const response = await page.goto(new URL(path, base).href);
  assert.equal(response.status(), 200, path);
  await checkHead(page, new URL(page.url()).pathname, 1);
}

async function checkRoutes(javaScriptEnabled) {
  const page = await openTab(javaScriptEnabled);
  const xml = await (await fetch(new URL("sitemap.xml", base))).text();
  const paths = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => new URL(m[1]).pathname);
  assert(paths.length > 0);
  for (const path of paths) {
    const response = await page.goto(new URL(path, base).href);
    assert.equal(response.status(), 200, path);
    await checkHead(page, path, javaScriptEnabled ? 1 : 0);
    await checkLayout(page);
    await page.waitForFunction(() => document.querySelector("main h1")?.checkVisibility({ checkOpacity: true }));
    if (javaScriptEnabled && process.env.CHECK_WIDTHS === "1") {
      for (const width of widths) {
        await page.setViewportSize(viewport(width));
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        await checkLayout(page);
      }
      await page.setViewportSize(viewport(1440));
    }
    if (javaScriptEnabled && /^\/(services|work)\/.+/.test(path)) {
      const name = path.startsWith("/services/") ? "view_service" : "view_case_study";
      assert.equal((await events(page, name)).length, 1, path);
    }
    if (path === "/faq/") {
      const answersReady = await page.locator("main button[aria-controls]").evaluateAll(items =>
        items.length > 1 && items.every(item => document.getElementById(item.getAttribute("aria-controls"))?.textContent.trim()));
      assert(answersReady, "Missing FAQ answers");
    }
  }
  for (const prefix of ["/", "/services/", "/work/"]) {
    const path = prefix + "missing-test-page/";
    assert.equal((await page.goto(new URL(path, base).href)).status(), 404);
    assert.match(await page.locator("main h1").textContent(), /not find|not found/i);
    assert.match(await page.locator("meta[name=robots]").getAttribute("content"), /noindex/);
    assert.equal(new URL(page.url()).pathname, path);
  }
  {
    for (const [from, to] of [["/portfolio/", "/work/"], ["/sitemap/", "/site-map/"]]) {
      const suffix = javaScriptEnabled ? "?utm_source=fixture#main-content" : "";
      await page.goto(new URL(from + suffix, base).href, {waitUntil:"commit"});
      await page.waitForURL(new URL(to + suffix, base).href);
      await checkHead(page, to, javaScriptEnabled ? 1 : 0);
    }
  }
  await page.close();
  if (javaScriptEnabled && process.env.CHECK_WIDTHS === "1") {
    console.log(`${paths.length * widths.length} route/viewport layouts checked`);
  }
  console.log(`${paths.length} direct routes, 3 invalid routes, JavaScript ${javaScriptEnabled ? "enabled" : "disabled"}`);
}

async function homeAndHistory(page) {
  await visit(page, "/?utm_source=fixture");
  assert.match((await events(page, "page_view"))[0].page_location, /utm_source=fixture/);
  assert(await page.locator('main [data-hero-architecture="true"] svg').evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.width > 200 && r.height > 200;
  }));
  assert(await page.locator(".hero-marquee-track a[aria-label]").count() > 0);
  assert.equal(await page.locator(".hero-marquee-track").evaluate(el => getComputedStyle(el).animationName), "hero-marquee-scroll");
  await page.locator('a[href="#pillars"]').click();
  await page.locator("#pillars").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1400);
  assert.equal(await page.locator('#pillars [aria-label="20+"]').textContent(), "20+");
  await button(page, "Scroll back to top").click();
  await page.waitForFunction(() => scrollY < 5);
  const choice = page.locator("#capabilities").getByRole("button", { name: /SaaS Development/ });
  await choice.click();
  assert.equal(await choice.getAttribute("aria-expanded"), "true");
  for (const name of ["Scope", "Phases", "Live UI"]) {
    const toggle = button(page, new RegExp("^" + name + "$"));
    await toggle.click();
    assert.equal(await toggle.getAttribute("aria-pressed"), "true");
  }
  await button(page, "Open services directory").press("Enter");
  await page.getByRole("region", { name: "Services directory" }).waitFor();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+k");
  const input = page.getByRole("dialog").locator("input");
  await input.focus();
  await input.press("Shift+Tab");
  assert(await page.getByRole("dialog").locator("button").last().evaluate(el => el === document.activeElement));
  await page.keyboard.press("Tab");
  await input.fill("Retail ERP Platform");
  await input.press("Enter");
  const retail = "/work/retail-erp-platform/";
  await checkHead(page, retail, 2);
  const title = await page.title();
  await page.goBack();
  await checkHead(page, "/", 3);
  await page.goForward();
  await checkHead(page, retail, 4);
  assert.equal(await page.title(), title);
  assert.equal((await page.reload()).status(), 200);
  await checkHead(page, retail, 1);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Work" }).click();
  await checkHead(page, "/work/", 2);
  await tab(page, /^ERP/).click();
  await page.waitForURL(/category=ERP/);
  assert.equal((await events(page, "page_view")).length, 2);
  await page.locator('[data-case-slug="retail-erp-platform"] a').click();
  await checkHead(page, retail, 3);
  for (const name of ["Before", "After Rollout", "Side by Side"]) {
    await tab(page, name).click();
    assert.equal(await tab(page, name).getAttribute("aria-selected"), "true");
  }
  const next = page.getByRole("link", { name: /Next case study/i });
  const href = await next.getAttribute("href");
  await next.click();
  await checkHead(page, href, 4);
}

async function filtersAndFaq(page) {
  await visit(page, "/services?pillar=Engineering&utm_source=fixture");
  await page.locator('[role=tab][aria-selected=true]').filter({ hasText: "Engineering" }).waitFor();
  await tab(page, /^Cloud & AI/).click();
  await page.waitForURL(url => url.searchParams.get("pillar") === "Cloud & AI");
  await button(page, "Show all services").click();
  await page.waitForURL(url => !url.searchParams.has("pillar") && url.searchParams.has("utm_source"));
  assert.equal((await events(page, "page_view")).length, 1);
  await visit(page, "/testimonials?client=nt-1");
  await page.locator("#nt-1.ring-2").waitFor();
  await tab(page, "Roster").click();
  await page.locator("main table").waitFor();
  await tab(page, /Video Testimonials/).click();
  await button(page, /Play video testimonial/).first().click();
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await visit(page, "/faq?q=pricing");
  assert(!new URL((await events(page, "page_view"))[0].page_location).searchParams.has("q"));
  const search = page.getByRole("combobox", { name: /Search frequently/ });
  await page.waitForFunction(() => document.querySelector('main [role=combobox]').value === "pricing");
  const questions = page.locator("main button[aria-expanded][aria-controls]");
  const matched = await questions.count();
  await button(page, "Clear FAQ search").click();
  await search.press("Escape");
  const total = await questions.count();
  assert(matched > 0 && total > matched);
  await tab(page, /^General & Discovery/).click();
  assert((await questions.count()) < total);
  await tab(page, /^All topics/).click();
  await button(page, /Expand all/).click();
  assert.equal(await page.locator('main button[aria-controls][aria-expanded=true]').count(), total);
  await button(page, /Collapse all/).click();
  assert.equal(await page.locator('main button[aria-controls][aria-expanded=true]').count(), 0);
  await questions.first().press("Enter");
  assert.equal(await questions.first().getAttribute("aria-expanded"), "true");
  await questions.first().press("Space");
  assert(await questions.first().evaluate(b => document.getElementById(b.getAttribute("aria-controls")).inert));
  await search.fill("pricing");
  await page.locator("#faq-search-suggestions").waitFor();
  await search.press("ArrowDown");
  await search.press("Enter");
  assert((await search.inputValue()).length > 7);
}


async function forms(page) {
  await visit(page, "/contact?call=1#inquiry-form");
  await page.locator("#cf-preferred-time").waitFor();
  assert.equal(new URL(page.url()).hash, "#inquiry-form");
  await page.waitForFunction(() => {
    const top = document.querySelector("#inquiry-form").getBoundingClientRect().top;
    return top >= 0 && top < innerHeight / 2;
  });
  await visit(page, "/contact?service=Custom%20Software%20Development");
  await page.locator('input[name=service][value="Custom Software Development"]:checked').waitFor({ state: "attached" });
  // Prevent external app handoff for phone and email links.
  for (const [scheme, event] of [["tel", "phone_click"], ["mailto", "email_click"]]) {
    await page.locator(`main a[href^="${scheme}:"]`).first().evaluate(el => {
      el.addEventListener("click", e => e.preventDefault(), { once: true });
      el.click();
    });
    assert.equal((await events(page, event)).length, 1, event);
  }
  const submit = button(page, /Send inquiry/);
  await submit.click();
  await page.locator("#cf-name-error").waitFor();
  assert.equal(mock.emails, 0);
  const inputs = {
    name: "Example Tester", email: "test@example.invalid", phone: "2025550146",
    message: "Synthetic enquiry for offline regression tests",
  };
  for (const [key, value] of Object.entries(inputs)) await page.locator("#cf-" + key).fill(value);
  await page.locator("main input[type=checkbox][required]").check();
  mock.fail = true;
  await submit.click();
  await page.getByText(/Unable to send right now/).waitFor();
  assert.equal((await events(page, "generate_lead")).length, 0);
  assert.equal(mock.sheets, 0);
  mock.fail = false;
  await button(page, "Retry").click();
  await page.getByText(/Your inquiry has been received/).waitFor();
  assert.deepEqual(mock, { emails: 2, sheets: 1, fail: false });
  assert.equal((await events(page, "generate_lead")).length, 1);
  const footer = page.locator("footer");
  assert.equal(await footer.locator("a[aria-label*='opens in new tab'][href^='https://']").count(), 4);
  await footer.getByLabel("Newsletter email").fill("not-an-email");
  await button(footer, "Join").click();
  await page.locator("#footer-newsletter-error").waitFor();
  await footer.getByLabel("Newsletter email").fill(inputs.email);
  await button(footer, "Join").click();
  await button(footer, "Joined").waitFor();
  assert.equal((await events(page, "newsletter_submit")).length, 1);
  assert.equal((await events(page, "generate_lead")).length, 1);
  const data = await page.evaluate(() => JSON.stringify(window.dataLayer));
  for (const value of Object.values(inputs)) assert(!data.includes(value), "Form data in analytics");
}

async function mobile() {
  const page = await openTab(true, 390);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/");
  await checkLayout(page);
  await button(page, "Toggle navigation menu").click();
  await button(page, "Toggle service pages").click();
  await page.locator('header a[href="/services/custom-software/"]:visible').click();
  await checkHead(page, "/services/custom-software/", 2);
  assert.equal(await button(page, "Toggle navigation menu").getAttribute("aria-expanded"), "false");
  await page.getByRole("link", { name: /Request Custom Software Proposal/ }).click();
  await checkHead(page, "/contact/", 3);
  assert.equal((await events(page, "consultation_click")).length, 1);
  await page.locator("input[name=service]:checked").waitFor({ state: "attached" });
  await visit(page, "/faq/");
  await page.locator("#faq-topic-select").selectOption({ index: 1 });
  await button(page, /^Expand/).click();
  await button(page, /^Collapse/).waitFor();
  await checkLayout(page);
  await page.close();
}

try {
  if (mode) {
    await visualChecks();
  } else {
    await checkRoutes(false);
    await checkRoutes(true);
    const page = await openTab();
    for (const test of [homeAndHistory, filtersAndFaq, forms, mobile]) {
      await test(page);
      console.log("Passed", test.name);
    }
  }
} finally {
  await browser.close();
  server?.close();
  if (errors.length) console.error([...new Set(errors)].join("\n"));
}
assert.equal(errors.length, 0, "Unexpected browser or network errors");
