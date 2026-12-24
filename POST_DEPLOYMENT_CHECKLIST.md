# CloudBoolean release verification

Use this list after an approved release. Record the workflow run, commit, time, test URLs and any failures. Local validation cannot establish live edge routing, indexing, account settings or real-user performance.

## Routing and discovery

- [ ] Confirm the Pages workflow deployed the intended commit, with HTTPS on cloudboolean.com. Check the preferred host and any configured www redirect.
- [ ] From the matching root build run `npm.cmd run test:production`. Investigate any non-200 canonical URL, incorrect slash redirect, missing asset, 404 mismatch or changed HTML. Check the 24 sitemap entries and a hard refresh on at least one service and one case.
- [ ] Inspect source with JavaScript off. Verify the title, heading, body, canonical, schema, image tags and links. Check that query or campaign variants use the clean canonical.
- [ ] Verify /site-map/ is HTML, /sitemap.xml is XML and /robots.txt allows intended crawlers. Check /sitemap and /portfolio with and without JavaScript. Record any extensionless routing difference on the live host.
- [ ] Verify an unknown URL, service and case each return HTTP 404 with the branded noindex document. A direct request for the file /404.html itself may return 200.
- [ ] Test contact preselection, the inquiry-form anchor, FAQ search, client highlighting, service filters and campaign parameters. Use staging or a controlled mock for form testing.

## Search and previews

- [ ] In [Google Search Console](https://search.google.com/search-console), run live URL Inspection for home, a service, a case, FAQ and contact. Verify crawl permission, rendered content, declared canonical and, once available, Google's chosen canonical.
- [ ] Submit https://cloudboolean.com/sitemap.xml to Google and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Check discovery, crawl errors, stale 404s, duplicate canonical choices and excluded URLs after recrawling.
- [ ] Use [Schema Markup Validator](https://validator.schema.org/) for graph semantics and [Rich Results Test](https://search.google.com/test/rich-results) for supported features. Compare visible questions, names and breadcrumbs. FAQ markup carries no guarantee of a rich result.
- [ ] Check LinkedIn Post Inspector, Facebook Sharing Debugger and a private messaging preview. Confirm a case photo, service preview and fallback logo resolve directly and crop legibly.
- [ ] Test public HTML, CSS, JS, images and robots with Googlebot, Bingbot, OAI-SearchBot and PerplexityBot user agents. Check actual crawler access in available logs or webmaster tools. A user-agent simulation alone cannot prove crawling or inclusion. Preserve the owner's separate training policy.

## Performance, analytics and owner checks

- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on mobile and desktop for home, services, a case, FAQ and contact. Check production fonts, redirects, cache behavior and third-party scripts. Review field data when available, targeting 75th-percentile LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1.
- [ ] In [Tag Assistant](https://tagassistant.google.com/) and GA4 DebugView verify one page_view on initial load, route changes, back and forward. Ensure hash and filter changes do not inflate counts. Review the GTM container for duplicate Google tags, history triggers and conversion tags. In the GA4 web stream review enhanced measurement, especially browser-history page changes, automatic form events and site search.
- [ ] Check campaign attribution, service and case views, contact intent, and phone and email events. Confirm no personal fields, unfiltered search strings or form values enter analytics. In a controlled non-production test confirm no lead on validation or send failure and one lead on success. Verify the expected EmailJS delivery and sheet logging through authorized account access.
- [ ] Confirm the newsletter provider before tracking completed subscriptions. Verify mobile-app evidence for the linked healthcare case, SaaS scope for CRM and any AI-specific claims. Add real video URLs or visitor-facing business details only after owner confirmation.

Reference documentation includes [GitHub Pages custom errors](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site), [artifact options](https://github.com/actions/upload-pages-artifact) and [GA4 manual pageviews](https://developers.google.com/analytics/devguides/collection/ga4/views).
