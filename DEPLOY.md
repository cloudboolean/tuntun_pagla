# CloudBoolean Technology — Development & Deployment Guide

This site is built as a modular **React + TypeScript + Vite + Tailwind CSS** web application that compiles into a 100% static production bundle (`dist/`). It can be deployed to Hostinger, Netlify, Vercel, Cloudflare Pages, or GitHub Pages.

## 1. Local Development

```bash
npm install
npm run dev
```

## 2. Production Build

```bash
npm run typecheck
npm run build
```

The production static files are emitted to `dist/` (including `assets/images/logo.png`, `CNAME`, `robots.txt`, `sitemap.xml`, `404.html`, `_redirects`, and `.htaccess` for clean SPA deep-link routing).

## 3. Deploy Targets

- **Hostinger**: Upload the contents of `dist/` (including `.htaccess`) into `public_html/`.
- **Netlify / Cloudflare Pages**: Build command `npm run build`, publish directory `dist` (`public/_redirects` handles SPA fallback).
- **Vercel**: Framework preset `Vite`, build command `npm run build`, output directory `dist`.
- **GitHub Pages (configured)**: Push to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` with `VITE_BASE_PATH=/tuntun_pagla/` and deploys to `https://cloudboolean.github.io/tuntun_pagla/`. In the GitHub repo, go to **Settings → Pages → Source** and select **GitHub Actions**. When ready to switch to the custom domain `cloudboolean.com`, change `VITE_BASE_PATH` to `/`, set `pathSegmentsToKeep = 0` in `public/404.html`, and add `public/CNAME` containing `cloudboolean.com`.

## 4. EmailJS & Analytics Configuration

- Contact form configuration lives in `src/data/site.ts` (`SITE_CONFIG.emailjs`).
- Google Tag Manager (`GTM-TCFM968R`) and GA4 (`G-XM1V4WVWLF`) are configured in `index.html`.
- Video testimonial URLs can be wired in `src/data/testimonials.ts` (`VIDEO_TESTIMONIALS[i].videoUrl`).
