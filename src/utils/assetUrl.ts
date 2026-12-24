export function getAppBasePath(): string {
  return import.meta.env.BASE_URL;
}

export function assetUrl(path: string): string {
  return getAppBasePath() + path.replace(/^\/+/, "");
}
