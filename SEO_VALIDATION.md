# CloudBoolean local validation

**24 December 2026 · Base commit 1100a98 · Local checks only**

All 24 indexable documents passed source and HTTP checks. The production site was not changed. The original main archive matched the latest commit displayed on GitHub at inspection. The selected workspace was empty, and Git metadata could not be created there. The working files were edited in that folder. A separate binary-safe patch is provided for an existing Git checkout.

## Test results

| Check | Local result |
| --- | --- |
| Original reference | Clean install and build of an isolated copy. Empty React root in the generated HTML. Captured 36 baseline screenshots |
| Install | Node 24.19.0 and npm 11.17.0 on Windows. npm ci installed 95 locked packages from an offline cache. The missing cookie 1.1.1 registry archive matched the original SHA-512 integrity field |
| Patch transfer | Applying the binary patch to a clean copy of the original archive reproduced all 138 project files. A fresh build also reproduced all 101 static output files byte for byte |
| TypeScript and build | TypeScript passed. Vite client build, build-only server module, React prerender, sitemap generation and automatic SEO validation passed |
| HTML and indexing | 24 unique main bodies, titles, descriptions, canonical links and valid linked JSON-LD graphs. All 36 FAQ answers, service FAQs and the six homepage answers checked against source data |
| Navigation and assets | Every indexable page reachable from home. Internal destinations, fragment targets, responsive image candidates, preloads, scripts, styles, icons and preview URLs checked locally |
| HTTP | 104 checks passed, including 66 local resources. Direct canonical requests returned 200 and valid slashless paths received 301 to the directory with the query preserved. No SPA fallback |
| Alternate base | Separate /tuntun_pagla/ build passed 104 HTTP checks. All 24 browser loads and a client transition succeeded, with production canonicals intact |
| Browser | Playwright 1.57.0 and Chrome 159.0.8154.113. All 24 routes and three invalid routes checked with JavaScript enabled and disabled. No unexpected console, hydration or asset errors |
| Layout | All 24 pages at six widths, 144 checks for primary heading and horizontal overflow. Also tested mobile drawer, reduced motion and FAQ controls at 390px |
| Interactions | Hero, carousel, animated metric, service preview and tabs, service and work filters, before/after comparison, next case, testimonials, roster and summary dialog, search palette, FAQ suggestions, expand/collapse, keyboard, anchors, scroll to top, reload, back/forward and head updates passed |
| Enquiries | Validation blocked an incomplete submission. Simulated failure produced zero leads. Retry received one successful EmailJS response, one Apps Script request and one generate_lead event. External requests were intercepted |
| Analytics | One application page_view per tested navigation. Filters did not add views. Verified service, case, consultation, phone, email and newsletter submission events. Synthetic form values were absent from the data layer |
| Negative tests | 29 altered HTML, XML and robots fixtures were rejected during validator development, including duplicate or missing metadata, missing content, incorrect structured data and sitemap errors |
| Release files | CNAME, .nojekyll, verification text file, robots.txt and sitemap.xml present. The 27 HTML documents exclude the configured integration keys and sheet endpoint |

## Route report

Every HTML path below was generated and inspected without executing JavaScript. Schema passes cover JSON syntax, graph identity and page-specific consistency. External validators and production indexing remain separate checks.

| Canonical route | Generated file | HTTP | Title | Canonical | JSON-LD | XML | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | `dist/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/` | `dist/services/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/custom-software/` | `dist/services/custom-software/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/saas-development/` | `dist/services/saas-development/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/web-development/` | `dist/services/web-development/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/mobile-apps/` | `dist/services/mobile-apps/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/cloud-devops/` | `dist/services/cloud-devops/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/ai-automation/` | `dist/services/ai-automation/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/digital-marketing/` | `dist/services/digital-marketing/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/services/ui-ux-design/` | `dist/services/ui-ux-design/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/` | `dist/work/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/retail-erp-platform/` | `dist/work/retail-erp-platform/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/healthcare-management-system/` | `dist/work/healthcare-management-system/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/school-erp/` | `dist/work/school-erp/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/sales-crm-platform/` | `dist/work/sales-crm-platform/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/d2c-ecommerce-website/` | `dist/work/d2c-ecommerce-website/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/work/digital-marketing-campaign/` | `dist/work/digital-marketing-campaign/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/about/` | `dist/about/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/testimonials/` | `dist/testimonials/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/faq/` | `dist/faq/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/contact/` | `dist/contact/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/privacy/` | `dist/privacy/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/terms/` | `dist/terms/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |
| `/site-map/` | `dist/site-map/index.html` | 200 | Pass | Pass | Pass | Yes | Pass |

| Additional request | Generated document | Observed response and behavior |
| --- | --- | --- |
| /portfolio/ | dist/portfolio/index.html | 200 HTML redirect to /work/, noindex, excluded from XML |
| /sitemap/ | dist/sitemap/index.html | 200 HTML redirect to /site-map/, noindex, excluded from XML |
| /missing-page/, /services/no-such-service, /work/no-such-case/, /about/invalid/ | dist/404.html | 404, noindex, no redirect or canonical. Home, services and contact links work |

Both aliases reached their target in Chrome with and without JavaScript. The script branch retained a sample UTM and fragment. The no-script branch uses a fixed destination. The test server returned the branded error document with HTTP 404 when the requested file was missing.

| Requested URL | Browser result |
| --- | --- |
| `/contact?service=Custom%20Software%20Development` | Service radio preselected |
| `/contact?call=1#inquiry-form` | Preferred time visible, anchor retained and scrolled into view |
| `/services?pillar=Engineering` | Correct initial selection, switching and resetting preserved the sample UTM |
| `/testimonials?client=nt-1` | Target client highlighted |
| `/faq?q=pricing` | Search hydrated, results filtered, clear and suggestions worked. The search string was excluded from manual analytics |

## Visual comparison

Compared first viewports on home, services, custom software, retail ERP, FAQ and contact across the six widths below. Both builds used the same Chrome settings, local images, mocked third-party requests, settled fallback fonts and a wait for initial animations. The comparison counted pixels where at least one RGB channel differed by more than eight levels.

| Width | Height | Unchanged within tolerance | Changed homepage pixels |
| --- | --- | --- | --- |
| 360 | 844 | 5 of 6 | 1.412% |
| 390 | 844 | 5 of 6 | 1.447% |
| 768 | 900 | 5 of 6 | 0.599% |
| 1024 | 900 | 5 of 6 | 0.004% |
| 1440 | 900 | 5 of 6 | 0.007% |
| 1920 | 900 | 5 of 6 | 0.009% |

All six differences occurred in the hero photo region after responsive WebP encoding. The photo retains its crop and dimensions. The small mobile derivative looks slightly softer at 1× density. The client roster originally made the homepage 392px wide at both 360 and 390px. The grid correction removed that overflow without changing desktop breakpoints. The screenshots cover initial viewports, not every scroll position. Live Google Fonts, external widgets and physical-device rendering require production review.

## Performance measurements

| Measurement | Baseline | Static build |
| --- | ---: | ---: |
| Homepage initial JS, raw | 701,358 B | 623,785 B |
| Homepage initial JS, gzip | 216,069 B | 206,431 B |
| Homepage HTML, gzip | 2,213 B | 17,408 B |
| Hero at 390px, 1× | 576,185 B | 39,212 B |
| Hero at 1440px, 1× | 576,185 B | 170,902 B |
| Studio photo, full size | 578,446 B | 183,470 B |
| Ten client logos, 400px variant vs originals | 1,069,440 B | 263,088 B |
| Median local homepage LCP at 390px | 176 ms | 140 ms |
| Median local homepage LCP at 1440px | 196 ms | 160 ms |
| Median initial layout shift sum, 390px | 0.000081 | 0.000081 |
| Median initial layout shift sum, 1440px | 0.000005 | 0.000005 |

JavaScript counts include the entry and its initial preloaded modules. The HTML now carries actual content and schema. Gzip figures are local compression estimates, not network transfers. Timing samples used three cold browser contexts per build and viewport with local file responses, no throttling, external traffic mocked and PerformanceObserver during the initial load. The shift measurement covers the short load window only. These numbers do not predict field Core Web Vitals. Lighthouse was unavailable locally. No INP, Lighthouse score, live indexing or external rich-result outcome is claimed.

## Files and dependencies

The baseline archive did not contain DEPLOY.md, .htaccess or _redirects. The generated 404 and XML replace the two removed public files. The route registry, head builder and structured data share the same application data. The build scripts generate and inspect the output. The layout and page edits handle canonical navigation, visibility, responsive assets, keyboard access and deterministic hydration.

Vite 7.3.8 is now an explicit development dependency at the original locked version. The HTML checker adds parse5 8.1.1 and its transitive entities 9.0.0. No dependency was removed or downgraded. Playwright and pngjs are optional local test tools. No new runtime dependency was added.

### New (32)

| Directory | Files |
| --- | --- |
| Root | `DEPLOY.md`, `POST_DEPLOYMENT_CHECKLIST.md`, `SEO_IMPLEMENTATION.md`, `SEO_VALIDATION.md` |
| `public/assets/images/` | `aura-hero-1344.webp`, `aura-hero-640.webp`, `aura-hero-960.webp`, `aura-studio-1152.webp`, `aura-studio-640.webp`, `aura-studio-960.webp` |
| `public/assets/images/logos/` | `arghya-engineering-400.webp`, `audio-pulse-mark-400.webp`, `bentley-spices-400.webp`, `calcutta-sweets-savouries-400.webp`, `kangaroo-estate-400.webp`, `medaxis-400.webp`, `prime-safety-compliance-400.webp`, `rhythm-oo-ratri-400.webp`, `shreenex-digital-400.webp`, `srishti-green-energy-400.webp` |
| `scripts/` | `browser-tests.mjs`, `generate.mjs`, `serve.mjs`, `test-routes.mjs`, `validate-seo.mjs` |
| `src/` | `entry-server.tsx` |
| `src/hooks/` | `useHydratedSearchParams.ts` |
| `src/seo/` | `head.ts`, `routes.ts`, `structuredData.ts` |
| `src/utils/` | `analytics.ts`, `responsiveImages.ts` |

### Modified (57)

| Directory | Files |
| --- | --- |
| `.github/workflows/` | `deploy.yml` |
| Root | `index.html`, `package-lock.json`, `package.json`, `vite.config.ts` |
| `public/` | `robots.txt` |
| `src/` | `App.tsx`, `main.tsx`, `vite-env.d.ts` |
| `src/components/cards/` | `CaseStudyCard.tsx`, `ClientWordmarkItem.tsx`, `EngagementCard.tsx`, `NormalTestimonialCard.tsx`, `ServiceCard.tsx`, `ValueCard.tsx`, `VideoTestimonialCard.tsx` |
| `src/components/forms/` | `ContactForm.tsx` |
| `src/components/layout/` | `CommandPalette.tsx`, `Footer.tsx`, `MobileDrawer.tsx`, `Navbar.tsx`, `PageShell.tsx`, `ServicesDropdown.tsx` |
| `src/components/motion/` | `Reveal.tsx`, `SlidingTabs.tsx` |
| `src/components/sections/` | `ClientWordmarkStrip.tsx`, `CtaBanner.tsx`, `FaqExplorer.tsx`, `HeroClientStrip.tsx`, `HeroSection.tsx`, `InteractiveServicesShowcase.tsx`, `LivingShowcaseSection.tsx`, `ServiceLivePreview.tsx`, `StatsBand.tsx`, `VideoTestimonialModal.tsx` |
| `src/components/ui/` | `AccordionItem.tsx`, `BrandMark.tsx`, `Breadcrumbs.tsx`, `ModalDialog.tsx`, `ScrollToTopButton.tsx` |
| `src/data/` | `site.ts`, `testimonials.ts` |
| `src/hooks/` | `usePageMeta.ts` |
| `src/pages/` | `AboutPage.tsx`, `CaseStudyDetailPage.tsx`, `ContactPage.tsx`, `FaqPage.tsx`, `HomePage.tsx`, `LegalPage.tsx`, `NotFoundPage.tsx`, `ServiceDetailPage.tsx`, `ServicesPage.tsx`, `SitemapPage.tsx`, `TestimonialsPage.tsx`, `WorkPage.tsx` |
| `src/styles/` | `index.css` |
| `src/utils/` | `assetUrl.ts` |

### Removed (2)

| Directory | Files |
| --- | --- |
| `public/` | `404.html`, `sitemap.xml` |

## Release limits

See [implementation details and case-study review](SEO_IMPLEMENTATION.md), [PowerShell deployment instructions](DEPLOY.md) and [the production checklist](POST_DEPLOYMENT_CHECKLIST.md). The live GitHub Pages edge, external analytics configuration, real email delivery, professional indexing tools and crawler behavior have not been verified. No email, real lead, commit, push or deployment was made.
