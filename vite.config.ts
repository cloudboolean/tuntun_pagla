import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ isSsrBuild }) => {
  // Custom domain by default. Build separately with /tuntun_pagla/ for project Pages.
  const value = process.env.VITE_BASE_PATH || "/";
  const base = value === "./" ? "/" : value.endsWith("/") ? value : value + "/";
  if (!/^\/(?:[\w-]+\/)*$/.test(base)) {
    throw new Error("VITE_BASE_PATH must be / or a directory path such as /tuntun_pagla/");
  }
  return {
    base,
    define: { __BUILD_YEAR__: JSON.stringify(new Date().getUTCFullYear()) },
    plugins: [react(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    build: {
      manifest: isSsrBuild ? false : "client-manifest.json",
      copyPublicDir: !isSsrBuild,
      rollupOptions: isSsrBuild ? {} : {
        output: {
          manualChunks: {
            react: ["react", "react-dom", "react-dom/client", "react-router-dom"],
            motion: ["motion"],
            gsap: ["gsap", "gsap/ScrollTrigger"],
            icons: ["lucide-react"],
          },
        },
      },
    },
  };
});
