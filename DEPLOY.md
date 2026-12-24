# Build and deploy CloudBoolean

Use Node.js 22.12 or newer on the Node 22 line, or Node 24, with npm. The workflow uses Node 22. Run these commands in the VS Code PowerShell terminal from the source root. The .cmd suffix avoids PowerShell script execution policy issues.

## Local verification

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run build
npm.cmd run validate:seo
npm.cmd run test:routes
npm.cmd run preview:static -- --host 127.0.0.1 --port 4173
```

Open http://127.0.0.1:4173/ and refresh a nested page. Stop with Ctrl+C. Both preview commands serve actual files with no SPA fallback. `npm.cmd run dev` is the Vite editing server and does not verify static routes. The full build already includes type checking, generation and SEO validation. Rebuild when data or code changes. Keep `dist-ssr/` for local validation, never publish it.

### Optional browser tests

The browser suite uses installed Chrome. It mocks all external traffic, including fonts, analytics, EmailJS and Apps Script. Install its optional tools separately so a Pages build does not need a browser.

```powershell
$qa = Join-Path $env:TEMP 'cloudboolean-browser-tools'
npm.cmd install --prefix $qa --no-save playwright@1.57.0 pngjs@7.0.0
$env:NODE_PATH = Join-Path $qa 'node_modules'
$env:CHECK_WIDTHS = '1'
npm.cmd run test:browser
```

The default starts a private local preview on a free port and closes it after testing. Use a custom-domain root build for this suite. For a visual comparison, set `BASELINE_DIST` to the absolute path of the old production build and run `npm.cmd run test:browser -- --baseline`, then `npm.cmd run test:browser -- --compare`. The original build used slashless flat files. Captures and comparison.json go in browser-tests.local unless SCREENSHOT_DIR is set. Review screenshot differences before release.

## GitHub Pages

Keep the production base at `/`. The existing workflow triggers on main pushes and manual dispatch. A push to main can deploy immediately. Only release after approval and review of the Git diff. In repository Settings → Pages, keep GitHub Actions as the source, cloudboolean.com as the custom domain and HTTPS enabled. Retain the existing DNS configuration and verification file.

The workflow installs the lockfile, runs the full build and static HTTP checks, then uploads only `dist/`. Hidden file inclusion preserves .nojekyll. The validator rejects unexpected hidden files in that folder. A separate deployment job publishes the artifact to the github-pages environment. There is no runtime Node dependency. Do not upload the working tree, .env files, tests, node_modules or build-time server modules.

The optional `VITE_INQUIRY_SHEET_URL` remains a public browser endpoint. Leave it unset to use the configured fallback. Never put private tokens into VITE_ variables. For a separate project-prefix test, run the following and then rebuild for production.

```powershell
$env:VITE_BASE_PATH = '/tuntun_pagla/'
npm.cmd run build
npm.cmd run test:routes
Remove-Item Env:VITE_BASE_PATH
npm.cmd run build
```

The project build prefixes links and assets but still identifies the custom domain as canonical. A single static artifact uses one base. For the production domain, deploy the root build only.

## Transferring the local patch to Git

The local source already contains these changes. The patch includes all four Markdown documents and the WebP files. In a separate clean Git checkout of the original revision, apply the accompanying patch once. Do not apply it over the edited workspace.

```powershell
git clone https://github.com/cloudboolean/tuntun_pagla.git
Set-Location .\tuntun_pagla
git switch -c technical-seo-ssg 1100a987ec4dd6e969c5779e424d689a90ff5789
$patch = 'D:\workspace\CloudBoolean-SSG\CloudBoolean-SSG.patch'
git apply --check $patch
if ($LASTEXITCODE -ne 0) { throw 'Resolve the baseline mismatch before applying the patch.' }
git apply --index $patch
git diff --cached --stat
code .
```

Repeat local verification, review and commit the staged changes on that branch. Reconcile any newer main commits in review before approving a merge. Once the approved merge deploys, run `npm.cmd run test:production` from the matching root build. This performs read-only public GET and HEAD checks. Follow [the production checklist](POST_DEPLOYMENT_CHECKLIST.md).

## Rollback

Identify the last known good workflow run and its commit. Revert the release commit on a review branch with `git revert <commit>`. For a merge commit use `git revert -m 1 <merge-commit>` after confirming the first parent is main. Review and merge the revert to release through the same workflow. Verify the domain, homepage, sitemap, critical nested pages, 404 and contact entry points. If rolling back to the original SPA, its earlier SEO limitations will return.

## Adding content

- For a service or case, add a unique code, slug, summary and required fields to src/data/services.ts or src/data/portfolio.ts. Use existing type definitions, check related records, provide real image paths and alt text, and review the optional snippet overrides. Route discovery and sitemap generation follow the data automatically.
- For a new general page, add a typed kind and registry entry in src/seo/routes.ts, register its component in src/App.tsx and assign its page type in src/seo/structuredData.ts. Link it from existing navigation or the HTML directory and add a content assertion to scripts/validate-seo.mjs. Keep display breadcrumbs consistent with the registry.
- Update FAQS in src/data/faqs.ts. The dedicated page and schema share those entries. Only add lastmod for real, visible content changes. Keep the policy dates in sync with LegalPage.
- Regenerate photo and logo variants when originals change. Rebuild and run static, browser and visual tests before release. Never hand-edit dist/sitemap.xml.
