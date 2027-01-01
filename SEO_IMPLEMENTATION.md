# CloudBoolean technical SEO implementation

The build publishes 24 complete React pages, two redirect documents and a branded 404. All page content comes from the same components and data as client navigation. The custom domain remains https://cloudboolean.com. Only `dist/` is published.

## What the source audit found

The baseline was the GitHub main archive at `1100a987ec4dd6e969c5779e424d689a90ff5789`. That revision already wrote 23 additional HTML files with route-specific titles, descriptions and some social metadata. The React mount was empty in all 24 documents. The earlier report of 22 HTTP 404s predated this revision and was not treated as a fresh measurement.

| Area | Before | Now |
| --- | --- | --- |
| Rendering | React created the body in the browser | React 19 prerenders every page at build time and hydrates the resulting markup |
| Direct requests | A mix of flat .html files, directories and SPA recovery | Directory index documents for all canonical URLs. The error document stays on the missing URL |
| Canonicals | Two URL conventions and a duplicated Vite list | One typed registry, absolute production URLs, trailing slashes |
| Social previews | Static plugin and client hook could diverge | Shared head builder with page-specific titles, descriptions, images and alt text |
| Structured data | Static organization only | Linked website, organization, page, breadcrumb and content entities |
| FAQs | Collapsed answers unmounted | Answer panels stay in the HTML. Hidden panels are inert |
| Sitemap | Manual list and uniform modification dates | Automatic entries, only the two dated policies carry lastmod |
| Assets | Runtime document.write chose a host | Vite root or explicit project prefix. Static CSS, JS, icons and page preloads |
| Analytics | Auto config and repeated config calls | Manual route events, campaign fields and a conversion after successful submission |
| Validation | No content or HTTP checks | Parsed HTML, XML and HTTP checks block a bad build or deployment |

## Rendering and routing

1. The client build writes the Vite template, fingerprints the assets and emits a temporary manifest. Tailwind scans the application sources.
2. A second Vite build compiles `src/entry-server.tsx` into `dist-ssr/`. Its StaticRouter supplies each route to the existing App. React's `prerender` waits for lazy page modules and returns complete HTML. No browser, runtime rendering server or extra framework is needed.
3. `scripts/generate.mjs` inserts the route head and markup, preloads the page module and its static imports, and removes the client manifest. It also writes the XML sitemap, aliases and error document. The build then runs `validate:seo`.
4. In production `src/main.tsx` hydrates with BrowserRouter and StrictMode. Vite development uses an empty mount and createRoot. Initial filters match the unfiltered static document. A React external-store hydration snapshot then activates query data without changing the URL. Direct index.html visits normalize to the same directory in the browser.
5. Static content is visible at first paint. The main page transition still runs for client navigation. Reveal sections animate when scrolling into view. Counters start with the actual value in HTML and animate in the browser. Reduced-motion preferences, keyboard tabs, focus management and the original accordion defaults are retained. One mobile client grid received a zero-minimum track to remove an existing horizontal overflow.

The directory policy follows the host's index-document layout. The preview models a permanent slash-adding redirect. Actual edge responses must be checked after deployment. The legacy directories `/portfolio/` and `/sitemap/` contain noindex HTML pointing to `/work/` and `/site-map/`. JavaScript preserves the query and fragment with location.replace. Without JavaScript a meta refresh and link point to the canonical destination. These files return 200 and cannot issue a server-side 301. Invalid URLs use a separate noindex 404 that has no redirect or homepage canonical.

## Metadata and content

- `src/seo/routes.ts` derives page paths, navigation labels, snippets and social image choices from the catalogues and editorial overrides. Missing overrides fall back to the existing record. Page types and source modules are checked by TypeScript in `src/App.tsx`. The same breadcrumbs feed the rendered navigation and JSON-LD.
- `src/seo/head.ts` escapes HTML and JSON-LD. Only tags with data-seo are updated on navigation. Initial hydration and query-only changes leave the existing head intact. OG and Twitter use existing case photos, the hero, the studio or the brand mark.
- `src/seo/structuredData.ts` shares stable Organization and WebSite IDs. Each service has a Service, each case has a CreativeWork and internal pages have a BreadcrumbList. FAQPage uses all 36 published questions once on the FAQ page. The implementation makes no rich-result, ranking or AI citation guarantee.
- The office address is available. Public customer access and opening hours are unconfirmed, so LocalBusiness was omitted. No ratings, invented authors or publication dates were added. The two policy dates reflect the displayed update date.
- `public/robots.txt` allows crawling and declares the XML sitemap. The previous rule for /404.html was removed so crawlers can read noindex. No specific search or training bot rule changed. There is no dependency on llms.txt.
- Direct contact information stays available without JavaScript. The forms are inert until hydration. The original Google Fonts families, weights, swap behavior and preconnects are retained. The footer year is fixed at build time.
- Responsive variants keep the original JPG and PNG files for fallback and sharing. The two photos use WebP at 640, 960 and original width with quality 94. The client logos have losslessly encoded 400 × 220 WebP derivatives. When changing the originals, regenerate matching variants and check the crops. The asset converter is not a build dependency.

## Analytics and existing integrations

The existing tag IDs, EmailJS configuration, Apps Script fallback and optional Vite overrides remain. A delegated click listener reports phone, email and consultation intent. The route hook issues one manual page_view per indexable page change plus view_service or view_case_study on details. It ignores filter-only and fragment changes. The manual page location keeps campaign parameters and drops free text, form selections and fragments. No form fields are passed into analytics.

The enquiry flow validates first, loads EmailJS on demand, sends the message and runs the original best-effort sheet log. A successful email remains the acceptance condition. The form issues generate_lead once on success. Failed sends and validation errors produce no such event. The newsletter only changes local state in the original project. It records newsletter_submit, with no claim of an account-backed newsletter_signup. Configure a provider before measuring completed subscriptions. External GTM tags and GA4 enhanced measurement require account checks.

## Service and case-study review

| Existing relationship | Evidence and follow-up |
| --- | --- |
| Custom software → retail ERP | Inventory and billing are documented |
| SaaS → sales CRM | The catalogue connects them. Multi-tenancy and subscription billing are unconfirmed for this project |
| Web development → D2C store | Storefront and checkout are documented |
| Mobile apps → healthcare | The case describes a clinical web interface. Confirm a mobile deliverable or supply a more relevant approved case |
| Cloud → school ERP | The case includes AWS scaling |
| AI and automation → sales CRM | Workflow automation is supported. AI delivery is unconfirmed |
| Digital marketing → campaign | The campaign discusses SEO and paid acquisition |
| UI/UX → D2C store | Checkout usability is relevant. The case's primary service is web development |

All mappings and client claims were preserved. Four video entries lack video URLs and retain the existing summary modal. See [deployment and maintenance](DEPLOY.md), [local validation](SEO_VALIDATION.md) and the [production checklist](POST_DEPLOYMENT_CHECKLIST.md).
