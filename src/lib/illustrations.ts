export const ILLUSTRATION_SWATCHES = [
  "#0f172a",
  "#ffffff",
  "#2563eb",
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#f43f5e",
] as const;

export function isSvgIllustration(el: { src: string; illustrationFormat?: string }): boolean {
  if (el.illustrationFormat === "svg") return true;
  const clean = el.src.split("?")[0].toLowerCase();
  return el.src.startsWith("/illustrations/") && clean.endsWith(".svg");
}

export function isColorableIllustration(el: {
  src: string;
  illustrationFormat?: string;
  assetKind?: string;
}): boolean {
  return (
    isSvgIllustration(el) ||
    el.illustrationFormat === "png" ||
    el.src.startsWith("/illustrations/") ||
    el.assetKind === "icon"
  );
}

export function isDarkSlideBackground(bgColor?: string): boolean {
  if (!bgColor) return false;
  const m = bgColor.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const lum = (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
  return lum < 135;
}
