import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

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

export default defineConfig(({ command }) => {
  const explicitBase = process.env.VITE_BASE_PATH;
  const base = command === "serve" ? explicitBase || "/" : explicitBase || "./";

  return {
    base,
    plugins: [react(), tailwindcss(), ...(base === "./" ? [dualHostBasePlugin()] : [])],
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
