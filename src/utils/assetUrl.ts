/**
 * Resolves the runtime base path ("/tuntun_pagla/" on GitHub project pages,
 * or "/" on custom domains such as cloudboolean.com and local root previews).
 */
export function getAppBasePath(): string {
  if (typeof window !== "undefined") {
    const { hostname, pathname } = window.location;
    if (
      hostname.endsWith(".github.io") &&
      (pathname === "/tuntun_pagla" || pathname.startsWith("/tuntun_pagla/"))
    ) {
      return "/tuntun_pagla/";
    }
  }
  const viteBase = import.meta.env.BASE_URL;
  return viteBase && viteBase !== "./" ? viteBase : "/";
}

export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return `${getAppBasePath()}${clean}`;
}
