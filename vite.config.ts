import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

interface StaticSeoRoute {
  outFile: string;
  canonicalPath: string;
  title: string;
  description: string;
  image?: string;
}

const DOMAIN = "https://cloudboolean.com";
const DEFAULT_OG_IMAGE = `${DOMAIN}/assets/images/logo.png`;

const SEO_STATIC_ROUTES: StaticSeoRoute[] = [
  {
    outFile: "services/index.html",
    canonicalPath: "/services/",
    title: "Services — CloudBoolean Technology",
    description:
      "Explore CloudBoolean Technology services across custom software, SaaS, web development, mobile apps, Azure/AWS DevOps, AI automation, UI/UX design, and digital marketing.",
  },
  {
    outFile: "services/custom-software.html",
    canonicalPath: "/services/custom-software",
    title: "Custom Software Development — CloudBoolean Technology",
    description:
      "We replace fragmented spreadsheets and rigid off-the-shelf tools with secure, modular enterprise software built for your internal rules, billing flows, and multi-branch reporting.",
  },
  {
    outFile: "services/saas-development.html",
    canonicalPath: "/services/saas-development",
    title: "SaaS Product Development — CloudBoolean Technology",
    description:
      "From v1 MVP validation to enterprise tenant isolation, we engineer SaaS platforms with clean onboarding, metered or tiered billing, SSO, and usage telemetry.",
  },
  {
    outFile: "services/web-development.html",
    canonicalPath: "/services/web-development",
    title: "Web Development — CloudBoolean Technology",
    description:
      "We build responsive, accessible, SEO-ready web properties and browser-based applications engineered for sub-second interaction, clean maintainability, and measurable conversions.",
  },
  {
    outFile: "services/mobile-apps.html",
    canonicalPath: "/services/mobile-apps",
    title: "Mobile Application Development — CloudBoolean Technology",
    description:
      "We ship reliable mobile products with offline resilience, biometric auth, push notifications, and seamless synchronization with your web and ERP backends.",
  },
  {
    outFile: "services/cloud-devops.html",
    canonicalPath: "/services/cloud-devops",
    title: "Cloud Solutions & DevOps — CloudBoolean Technology",
    description:
      "We modernize deployments from manual server setups into reproducible infrastructure-as-code with zero-downtime releases, automated observability, and predictable cloud bills.",
  },
  {
    outFile: "services/ai-automation.html",
    canonicalPath: "/services/ai-automation",
    title: "AI & Automation — CloudBoolean Technology",
    description:
      "We deploy applied AI and deterministic automation where it actually removes manual overhead — connecting internal documents, support queues, CRM data, and executive reporting safely.",
  },
  {
    outFile: "services/digital-marketing.html",
    canonicalPath: "/services/digital-marketing",
    title: "Digital Marketing & SEO — CloudBoolean Technology",
    description:
      "We align technical SEO, Generative Engine Optimization (GEO), paid search/social campaigns, and landing page conversion under clear revenue metrics — never vanity impressions.",
  },
  {
    outFile: "services/ui-ux-design.html",
    canonicalPath: "/services/ui-ux-design",
    title: "UI / UX & Product Design — CloudBoolean Technology",
    description:
      "We design calm, structured digital products that reduce cognitive load for enterprise operators and make customer conversion paths effortless.",
  },
  {
    outFile: "work/index.html",
    canonicalPath: "/work/",
    title: "Case Studies & Work — CloudBoolean Technology",
    description:
      "Selected production outcomes across Retail ERP, Healthcare Systems, School ERP, Sales CRM, D2C E-Commerce, and B2B Digital Marketing.",
  },
  {
    outFile: "work/retail-erp-platform.html",
    canonicalPath: "/work/retail-erp-platform",
    title: "Retail ERP Platform — Case Study | CloudBoolean Technology",
    description:
      "Inventory, billing, sales, purchase, and reporting unified into one cloud ERP for a multi-store retailer.",
    image: `${DOMAIN}/assets/images/case-retail.jpg`,
  },
  {
    outFile: "work/healthcare-management-system.html",
    canonicalPath: "/work/healthcare-management-system",
    title: "Healthcare Management System — Case Study | CloudBoolean Technology",
    description:
      "Appointments, doctors, patients, billing, and analytics unified into one organized clinical operations platform.",
    image: `${DOMAIN}/assets/images/case-healthcare.jpg`,
  },
  {
    outFile: "work/school-erp.html",
    canonicalPath: "/work/school-erp",
    title: "School ERP — Case Study | CloudBoolean Technology",
    description:
      "Attendance, fee collection, exam results, and student records centralized across multiple school branches.",
    image: `${DOMAIN}/assets/images/case-school.jpg`,
  },
  {
    outFile: "work/sales-crm-platform.html",
    canonicalPath: "/work/sales-crm-platform",
    title: "Sales CRM Platform — Case Study | CloudBoolean Technology",
    description:
      "Lead tracking, visual deal pipeline, customer 360 timelines, and conversion analytics for an outbound sales team.",
    image: `${DOMAIN}/assets/images/case-crm.jpg`,
  },
  {
    outFile: "work/d2c-ecommerce-website.html",
    canonicalPath: "/work/d2c-ecommerce-website",
    title: "D2C E-Commerce Website — Case Study | CloudBoolean Technology",
    description:
      "High-converting storefront with payment gateway, real-time inventory sync, order management, and growth marketing.",
    image: `${DOMAIN}/assets/images/case-ecom.jpg`,
  },
  {
    outFile: "work/digital-marketing-campaign.html",
    canonicalPath: "/work/digital-marketing-campaign",
    title: "Digital Marketing Campaign — Case Study | CloudBoolean Technology",
    description:
      "Integrated technical SEO, Google Ads, LinkedIn positioning, and conversion landing pages for measurable pipeline growth.",
    image: `${DOMAIN}/assets/images/case-marketing.jpg`,
  },
  {
    outFile: "about.html",
    canonicalPath: "/about",
    title: "About & Process — CloudBoolean Technology",
    description:
      "Learn about CloudBoolean Technology, our engineering team since 2021, mission, delivery process, and IP ownership commitments.",
  },
  {
    outFile: "testimonials.html",
    canonicalPath: "/testimonials",
    title: "Client Logos & Testimonials — CloudBoolean Technology",
    description:
      "Browse CloudBoolean Technology client partners and company logos across industries.",
  },
  {
    outFile: "faq.html",
    canonicalPath: "/faq",
    title: "Frequently Asked Questions — CloudBoolean Technology",
    description:
      "Comprehensive answers on custom software pricing, timelines, NDA & IP ownership, cloud migrations, security, applied AI, digital marketing, and SLAs.",
  },
  {
    outFile: "contact.html",
    canonicalPath: "/contact",
    title: "Contact & Consultation — CloudBoolean Technology",
    description:
      "Schedule a consultation with CloudBoolean Technology. Share your software, cloud, AI, or digital marketing requirements for a 48-hour proposal.",
  },
  {
    outFile: "privacy.html",
    canonicalPath: "/privacy",
    title: "Privacy Policy — CloudBoolean Technology",
    description: "Privacy Policy for CloudBoolean Technology.",
  },
  {
    outFile: "terms.html",
    canonicalPath: "/terms",
    title: "Terms of Service — CloudBoolean Technology",
    description: "Terms of Service for CloudBoolean Technology.",
  },
  {
    outFile: "sitemap.html",
    canonicalPath: "/sitemap",
    title: "Sitemap — CloudBoolean Technology",
    description:
      "Browse all pages, engineering services, case studies, and policies on CloudBoolean Technology.",
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Rewrites built relative asset tags in dist/index.html to select `/tuntun_pagla/`
 * when served from GitHub project pages or `/` on custom root domains (e.g. cloudboolean.com).
 */
function dualHostBasePlugin(): Plugin {
  return {
    name: "dual-host-base",
    apply: "build",
    enforce: "post",
    transformIndexHtml(html) {
      const stylesheets: string[] = [];
      const modulepreloads: string[] = [];
      let entryScript = "";

      const stripped = html
        .replace(/<link[^>]+rel="(?:icon|apple-touch-icon)"[^>]*>\s*/gi, "")
        .replace(
          /<link[^>]+rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>\s*/gi,
          (_, href: string) => {
            stylesheets.push(href);
            return "";
          }
        )
        .replace(
          /<link[^>]+rel="modulepreload"[^>]*href="\.\/([^"]+)"[^>]*>\s*/gi,
          (_, href: string) => {
            modulepreloads.push(href);
            return "";
          }
        )
        .replace(
          /<script[^>]+type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>\s*/gi,
          (_, src: string) => {
            entryScript = src;
            return "";
          }
        );

      const tags: string[] = [
        `<link rel="icon" type="image/png" href="' + base + 'assets/images/logo.png" />`,
        `<link rel="apple-touch-icon" href="' + base + 'assets/images/logo.png" />`,
        ...stylesheets.map(
          (href) => `<link rel="stylesheet" crossorigin href="' + base + '${href}" />`
        ),
        ...modulepreloads.map(
          (href) => `<link rel="modulepreload" crossorigin href="' + base + '${href}" />`
        ),
        ...(entryScript
          ? [`<script type="module" crossorigin src="' + base + '${entryScript}"><\\/script>`]
          : []),
      ];

      const loaderScript = `  <!-- Dynamic base asset loader for GitHub project pages & custom domains -->
  <script>
    (function () {
      var isGhSubpath =
        location.hostname.endsWith('.github.io') &&
        (location.pathname === '/tuntun_pagla' || location.pathname.indexOf('/tuntun_pagla/') === 0);
      var base = isGhSubpath ? '/tuntun_pagla/' : '/';
      document.write('${tags.join("")}');
    })();
  </script>
</head>`;

      return stripped.replace("</head>", loaderScript);
    },
  };
}

/**
 * Emits route-specific static HTML files in dist/ so every canonical URL in sitemap.xml
 * returns HTTP 200 OK with accurate SEO/OpenGraph metadata on static hosts (GitHub Pages).
 */
function seoStaticRoutesPlugin(): Plugin {
  return {
    name: "seo-static-routes",
    apply: "build",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const templatePath = path.join(distDir, "index.html");
      if (!fs.existsSync(templatePath)) return;

      const baseHtml = fs.readFileSync(templatePath, "utf8");

      for (const route of SEO_STATIC_ROUTES) {
        const canonicalUrl = `${DOMAIN}${route.canonicalPath}`;
        const ogImage = route.image ?? DEFAULT_OG_IMAGE;
        const safeTitle = escapeHtml(route.title);
        const safeDesc = escapeHtml(route.description);

        const routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:image" content="[^"]*"\s*\/?>/,
            `<meta property="og:image" content="${ogImage}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:image" content="${ogImage}" />`
          );

        const outPath = path.join(distDir, route.outFile);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, routeHtml, "utf8");
      }
    },
  };
}

export default defineConfig(({ command }) => {
  const explicitBase = process.env.VITE_BASE_PATH;
  const base = command === "serve" ? explicitBase || "/" : explicitBase || "./";

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      ...(base === "./" ? [dualHostBasePlugin()] : []),
      seoStaticRoutesPlugin(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom", "react-router-dom"],
            motion: ["motion"],
            icons: ["lucide-react"],
          },
        },
      },
    },
  };
});
