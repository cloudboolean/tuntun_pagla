import { assetUrl } from "./assetUrl";

export function studioPhoto(name: "aura-hero" | "aura-studio") {
  const widths = [640, 960, name === "aura-hero" ? 1344 : 1152];
  return widths.map((width) => assetUrl(`assets/images/${name}-${width}.webp`) + " " + width + "w").join(", ");
}

export function logoSources(src: string) {
  return src.replace(/\.png$/, "-400.webp") + " 400w, " + src + " 800w";
}
