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
- **GitHub Pages**: Publish `dist/` (`public/CNAME` + `public/404.html` handle custom domain and SPA routing).

## 4. EmailJS & Analytics Configuration

- Contact form configuration lives in `src/data/site.ts` (`SITE_CONFIG.emailjs`).
- Google Tag Manager (`GTM-TCFM968R`) and GA4 (`G-XM1V4WVWLF`) are configured in `index.html`.
- Video testimonial URLs can be wired in `src/data/testimonials.ts` (`VIDEO_TESTIMONIALS[i].videoUrl`).
