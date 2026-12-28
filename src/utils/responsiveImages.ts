import { assetUrl } from "./assetUrl";

export function studioPhoto(name: "aura-studio") {
  const widths = [640, 960, 1152];
  return widths.map((width) => assetUrl(`assets/images/${name}-${width}.webp`) + " " + width + "w").join(", ");
}

export function logoSources(src: string) {
  return src.replace(/\.png$/, "-240.webp") + " 240w, " + src.replace(/\.png$/, "-400.webp") + " 400w";
}

export function casePhotoSources(src: string) {
  return src.replace(/\.jpg$/, "-640.webp") + " 640w, " + src.replace(/\.jpg$/, ".webp") + " 1024w";
}
