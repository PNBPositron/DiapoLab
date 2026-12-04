import {
  KEYFRAME_EASINGS,
  UI_STYLE_THEMES,
  useEditor,
  type AnyElement,
  type ElementKeyframe,
  type MotionPath,
  type Page,
  type SlideTransition,
} from "@/store/editor";
import { ensureFontsForPages, getCustomFontCss, parseFirstFamily } from "@/lib/fontLoader";
import { getDefaultTransitionDurationMs } from "@/lib/motion-catalog";
import { resolveThreeScene } from "@/lib/three-scene";
import { escapeHtmlAttr, isSafeBrowserUrl } from "@/lib/url-safety";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function waitForDomAssets() {
  if (document.fonts?.ready) await document.fonts.ready;
  const images = Array.from(document.querySelectorAll<HTMLImageElement>("#canvas-export img"));
  await Promise.all(
    images.map(async (image) => {
      if (!image.complete) {
        await new Promise<void>((resolve) => {
          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        });
      }
      await image.decode?.().catch(() => undefined);
    }),
  );
  await wait(80);
}

function escapeHtmlText(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function safeJsonForHtmlScript(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read asset"));
    reader.readAsDataURL(blob);
  });
}

async function inlineAssetUrl(
  rawUrl: string | undefined | null,
  cache: Map<string, string>,
  maxBytes = 10 * 1024 * 1024,
): Promise<string | null> {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith("data:") || trimmed.startsWith("#")) return trimmed;
  if (cache.has(trimmed)) return cache.get(trimmed)!;

  // Only inline blob: URLs, same-origin assets (/...), or explicit http(s) URLs.
  const isBlob = trimmed.startsWith("blob:");
  const isSameOrigin = trimmed.startsWith("/") && !trimmed.startsWith("//");
  let absolute = trimmed;
  if (isSameOrigin) {
    absolute = `${window.location.origin}${trimmed}`;
  } else if (!isBlob) {
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
      absolute = parsed.toString();
    } catch {
      return null;
    }
  }

  try {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), 5000) : null;
    const res = await fetch(absolute, controller ? { signal: controller.signal } : undefined);
    if (timer !== null) window.clearTimeout(timer);
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!isBlob && blob.size > maxBytes) return trimmed;
    const dataUrl = await blobToDataUrl(blob);
    cache.set(trimmed, dataUrl);
    return dataUrl;
  } catch {
    return null;
  }
}

async function inlineCssUrls(cssValue: string, cache: Map<string, string>): Promise<string> {
  const matches = Array.from(cssValue.matchAll(/url\((['"]?)([^)'"]+)\1\)/g));
  if (matches.length === 0) return cssValue;
  let next = cssValue;
  for (const m of matches) {
    const raw = m[2];
    if (!raw || raw.startsWith("data:") || raw.startsWith("#")) continue;
    const inlined = await inlineAssetUrl(raw, cache);
    if (inlined) {
      next = next.replaceAll(m[0], `url("${inlined.replace(/"/g, "%22")}")`);
    }
  }
  return next;
}

/** Rewrite SVG IDs inside a slide so multi-slide exports never collide on url(#id) refs. */
function namespaceSlideSvgIds(slideRoot: HTMLElement, prefix: string) {
  const idMap = new Map<string, string>();
  const svgs = Array.from(slideRoot.querySelectorAll("svg"));
  for (const svg of svgs) {
    const withIds = [svg, ...Array.from(svg.querySelectorAll("[id]"))];
    for (const node of withIds) {
      const oldId = node.getAttribute("id");
      if (!oldId || oldId.startsWith(prefix)) continue;
      const nextId = `${prefix}${oldId}`;
      idMap.set(oldId, nextId);
      node.setAttribute("id", nextId);
    }
  }
  if (idMap.size === 0) return;

  const rewriteRefStr = (val: string) => {
    let out = val;
    for (const [oldId, nextId] of idMap.entries()) {
      out = out
        .replaceAll(`url(#${oldId})`, `url(#${nextId})`)
        .replaceAll(`url("#${oldId}")`, `url("#${nextId}")`)
        .replaceAll(`url('#${oldId}')`, `url('#${nextId}')`);
      if (out === `#${oldId}`) out = `#${nextId}`;
    }
    return out;
  };

  const allNodes = [slideRoot, ...Array.from(slideRoot.querySelectorAll("*"))];
  for (const node of allNodes) {
    const el = node as HTMLElement;
    const styleAttr = el.getAttribute("style");
    if (styleAttr && styleAttr.includes("#")) {
      const nextStyle = rewriteRefStr(styleAttr);
      if (nextStyle !== styleAttr) el.setAttribute("style", nextStyle);
    }
    for (const attr of ["clip-path", "filter", "mask", "fill", "stroke", "href", "xlink:href"]) {
      const val = el.getAttribute(attr);
      if (val && val.includes("#")) {
        const nextVal = rewriteRefStr(val);
        if (nextVal !== val) el.setAttribute(attr, nextVal);
      }
    }
  }
}

function collectDocumentCss(): string {
  const chunks: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      // Cross-origin stylesheet (Google Fonts link); re-included separately via <link>.
      continue;
    }
    for (const rule of Array.from(rules)) {
      const text = rule.cssText;
      if (!text) continue;
      // Skip the blanket reduced-motion override so exported animations play reliably.
      if (
        rule instanceof CSSMediaRule &&
        rule.conditionText.includes("prefers-reduced-motion") &&
        text.includes("0.01ms")
      ) {
        continue;
      }
      chunks.push(text);
    }
  }
  const customFonts = getCustomFontCss();
  if (customFonts) chunks.push(customFonts);
  return chunks.join("\n");
}

function collectGoogleFontUrls(pages: Page[]): string[] {
  const families = new Set<string>(["Plus Jakarta Sans", "JetBrains Mono", "Inter"]);
  for (const page of pages) {
    for (const el of page.elements) {
      if ("fontFamily" in el && el.fontFamily) {
        const parsed = parseFirstFamily(el.fontFamily);
        if (parsed) families.add(parsed);
      }
      if ("uiStyle" in el && el.uiStyle) {
        const themeFont = UI_STYLE_THEMES[el.uiStyle]?.font;
        if (themeFont) {
          const parsed = parseFirstFamily(themeFont);
          if (parsed) families.add(parsed);
        }
      }
      if ("tableStyle" in el && el.tableStyle) {
        const themeFont = UI_STYLE_THEMES[el.tableStyle]?.font;
        if (themeFont) {
          const parsed = parseFirstFamily(themeFont);
          if (parsed) families.add(parsed);
        }
      }
    }
  }

  const familyList = Array.from(families).filter(Boolean);
  if (familyList.length === 0) return [];
  // Chunk into small groups so Google Fonts css2 URL length stays well under limits.
  const urls: string[] = [];
  for (let i = 0; i < familyList.length; i += 12) {
    const batch = familyList.slice(i, i + 12);
    const params = batch
      .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}`)
      .join("&");
    urls.push(`https://fonts.googleapis.com/css2?${params}&display=swap`);
  }
  return urls;
}

type ExportElementMeta = {
  id: string;
  type: AnyElement["type"];
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  rotateX?: number;
  rotateY?: number;
  perspective?: number;
  hoverTilt?: boolean;
  animation?: string;
  animationDelay?: number;
  audioCue?: number;
  keyframes?: ElementKeyframe[];
  keyframeDuration?: number;
  motionPath?: MotionPath;
  interaction?: AnyElement["interaction"];
  text?: string;
  bullet?: boolean;
  href?: string;
  src?: string;
  typeSpeed?: number;
  countUp?: { duration: number; decimals?: number };
  buttonAction?: string;
  quiz?: {
    mode?: "quiz" | "poll";
    correctId: string;
    accentColor: string;
    fgColor: string;
    uiStyle?: string;
    options: Array<{ id: string; text: string }>;
  };
  video?: {
    rate?: number;
    start?: number;
    end?: number;
    loop?: boolean;
    muted?: boolean;
  };
  glitchAmount?: number;
};

type ExportSlideMeta = {
  id: string;
  index: number;
  transition: SlideTransition;
  transitionDurationMs: number;
  transitionZoom: number;
  durationSec: number;
  bgColor: string;
  threeScene: ReturnType<typeof resolveThreeScene>;
  bgMusic?: { src: string; loop: boolean; volume: number };
  notes: string;
  elements: ExportElementMeta[];
};

const PLAYER_EXTRA_CSS = `
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #090d16;
    color: #f8fafc;
    font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
    user-select: none;
    -webkit-font-smoothing: antialiased;
  }
  .dl-app {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: radial-gradient(circle at 50% 40%, #131c31 0%, #090d16 78%);
    transition: background 420ms ease;
  }
  .dl-app.is-idle { cursor: none; }
  .dl-viewport {
    position: relative;
    flex-shrink: 0;
    box-shadow: 0 32px 90px -20px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.08);
    overflow: hidden;
    background: #000;
  }
  .dl-stage {
    position: absolute;
    left: 0;
    top: 0;
    transform-origin: top left;
    overflow: hidden;
    perspective: 1800px;
    transform-style: preserve-3d;
  }
  .dl-slide-template { display: none !important; }
  .dl-slide-frame {
    position: absolute;
    left: 0;
    top: 0;
    overflow: hidden;
    transform-style: preserve-3d;
    backface-visibility: hidden;
    transform-origin: center center;
  }
  .dl-slide-frame.is-outgoing {
    pointer-events: none;
    z-index: 1;
  }
  .dl-slide-frame.is-incoming {
    z-index: 2;
  }
  .dl-slide-fx {
    position: absolute;
    inset: 0;
    z-index: 30;
    pointer-events: none;
    overflow: hidden;
  }
  .dl-slide-frame [data-canvas-element="true"] {
    z-index: 1;
  }

  /* Complete CSS slide transitions matching Framer Motion & Three.js modes */
  @keyframes dl-tv-in {
    0% { opacity: 0; clip-path: inset(49.5% 0 49.5% 0); filter: brightness(3) saturate(1.8) contrast(1.25); }
    34% { opacity: 1; clip-path: inset(10% 0 10% 0); filter: brightness(1.6) saturate(1.35) contrast(1.1); }
    72% { opacity: 1; clip-path: inset(0 0 0 0); filter: none; }
    100% { opacity: 1; clip-path: inset(0 0 0 0); filter: none; }
  }
  .dl-slide-transition-tv {
    animation: dl-tv-in var(--tx-dur, 780ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-neon-in {
    0% { opacity: 0; transform: translateX(0); clip-path: inset(0 0 100% 0); filter: brightness(2.4) saturate(2.8) contrast(1.5); }
    20% { opacity: 1; transform: translateX(calc(-14px * var(--tx-dir, 1))); clip-path: inset(0 0 58% 0); filter: brightness(1.7) saturate(2.2) contrast(1.4); }
    46% { opacity: 1; transform: translateX(calc(11px * var(--tx-dir, 1))); clip-path: inset(18% 0 28% 0); filter: brightness(1.35) saturate(1.6) contrast(1.15); }
    75% { opacity: 1; transform: translateX(calc(-6px * var(--tx-dir, 1))); clip-path: inset(0 0 0 0); filter: none; }
    100% { opacity: 1; transform: none; clip-path: inset(0 0 0 0); filter: none; }
  }
  .dl-slide-transition-neon {
    animation: dl-neon-in var(--tx-dur, 780ms) linear both;
  }

  @keyframes dl-prism-in {
    0% { opacity: 0; filter: blur(14px) hue-rotate(80deg) saturate(2) brightness(1.25); }
    100% { opacity: 1; filter: none; }
  }
  .dl-slide-transition-prism {
    animation: dl-prism-in var(--tx-dur, 740ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-origami-in {
    0% { opacity: 0; transform: perspective(1400px) rotateX(-48deg); }
    65% { opacity: 1; transform: perspective(1400px) rotateX(3deg); }
    100% { opacity: 1; transform: none; }
  }
  .dl-slide-transition-origami {
    transform-origin: top center;
    animation: dl-origami-in var(--tx-dur, 780ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-cube-in {
    0% { opacity: 0; transform: perspective(1400px) rotateY(calc(-22deg * var(--tx-dir, 1))) translateX(calc(3% * var(--tx-dir, 1))); }
    68% { opacity: 1; transform: perspective(1400px) rotateY(calc(1.5deg * var(--tx-dir, 1))) translateX(calc(-0.25% * var(--tx-dir, 1))); }
    100% { opacity: 1; transform: none; }
  }
  .dl-slide-transition-cube {
    transform-origin: center center;
    animation: dl-cube-in var(--tx-dur, 820ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* 3D Perspective Stage Transitions (3d-cube, 3d-carousel, 3d-flip, 3d-fold, 3d-helix) */
  @keyframes dl-3d-cube-in {
    0% { transform: perspective(1800px) translateZ(-260px) rotateY(calc(88deg * var(--tx-dir, 1))) translateX(calc(52% * var(--tx-dir, 1))); opacity: 0.2; filter: brightness(0.75); }
    100% { transform: none; opacity: 1; filter: none; }
  }
  @keyframes dl-3d-cube-out {
    0% { transform: none; opacity: 1; filter: none; }
    100% { transform: perspective(1800px) translateZ(-260px) rotateY(calc(-88deg * var(--tx-dir, 1))) translateX(calc(-52% * var(--tx-dir, 1))); opacity: 0; filter: brightness(0.55); }
  }
  .dl-slide-transition-3d-cube {
    animation: dl-3d-cube-in var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .dl-slide-exit-3d-cube {
    animation: dl-3d-cube-out var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-3d-carousel-in {
    0% { transform: perspective(2000px) translateX(calc(85% * var(--tx-dir, 1))) translateZ(-420px) rotateY(calc(-42deg * var(--tx-dir, 1))) scale(0.84); opacity: 0; }
    30% { opacity: 1; }
    100% { transform: none; opacity: 1; }
  }
  @keyframes dl-3d-carousel-out {
    0% { transform: none; opacity: 1; }
    100% { transform: perspective(2000px) translateX(calc(-85% * var(--tx-dir, 1))) translateZ(-420px) rotateY(calc(42deg * var(--tx-dir, 1))) scale(0.84); opacity: 0; }
  }
  .dl-slide-transition-3d-carousel {
    animation: dl-3d-carousel-in var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .dl-slide-exit-3d-carousel {
    animation: dl-3d-carousel-out var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-3d-flip-in {
    0% { transform: perspective(1800px) rotateY(calc(180deg * var(--tx-dir, 1))) scale(0.86); opacity: 0; }
    49% { opacity: 0; }
    50% { opacity: 1; }
    100% { transform: none; opacity: 1; }
  }
  @keyframes dl-3d-flip-out {
    0% { transform: perspective(1800px) rotateY(0deg) scale(1); opacity: 1; }
    49% { opacity: 1; }
    50% { opacity: 0; }
    100% { transform: perspective(1800px) rotateY(calc(-180deg * var(--tx-dir, 1))) scale(0.86); opacity: 0; }
  }
  .dl-slide-transition-3d-flip {
    animation: dl-3d-flip-in var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .dl-slide-exit-3d-flip {
    animation: dl-3d-flip-out var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-3d-fold-in {
    0% { transform: perspective(1800px) rotateX(-86deg) translateY(-18%) scale(0.92); opacity: 0; }
    35% { opacity: 1; }
    100% { transform: none; opacity: 1; }
  }
  @keyframes dl-3d-fold-out {
    0% { transform: perspective(1800px) rotateX(0deg); opacity: 1; }
    100% { transform: perspective(1800px) rotateX(72deg) translateY(20%) scale(0.88); opacity: 0; }
  }
  .dl-slide-transition-3d-fold {
    transform-origin: top center;
    animation: dl-3d-fold-in var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .dl-slide-exit-3d-fold {
    transform-origin: bottom center;
    animation: dl-3d-fold-out var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes dl-3d-helix-in {
    0% { transform: perspective(1800px) translateZ(-480px) rotateY(calc(110deg * var(--tx-dir, 1))) rotateZ(calc(-18deg * var(--tx-dir, 1))) scale(0.75); opacity: 0; }
    40% { opacity: 1; }
    100% { transform: none; opacity: 1; }
  }
  @keyframes dl-3d-helix-out {
    0% { transform: none; opacity: 1; }
    100% { transform: perspective(1800px) translateZ(-480px) rotateY(calc(-110deg * var(--tx-dir, 1))) rotateZ(calc(18deg * var(--tx-dir, 1))) scale(0.75); opacity: 0; }
  }
  .dl-slide-transition-3d-helix {
    animation: dl-3d-helix-in var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .dl-slide-exit-3d-helix {
    animation: dl-3d-helix-out var(--tx-dur, 1250ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* Reveal / shutter / swirl / warp soft exit */
  .slide-exit-reveal,
  .slide-exit-shutter,
  .slide-exit-swirl,
  .slide-exit-warp,
  .slide-exit-prism,
  .slide-exit-origami,
  .slide-exit-cube {
    animation: slide-soft-out var(--tx-dur, 740ms) cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* Progress bar at bottom edge */
  .dl-progress-track {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    z-index: 60;
    background: rgba(255, 255, 255, 0.08);
    pointer-events: none;
  }
  .dl-progress-fill {
    height: 100%;
    width: 0%;
    background: #3b82f6;
    transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  /* Floating viewer control HUD */
  .dl-hud {
    position: fixed;
    left: 50%;
    bottom: 18px;
    transform: translateX(-50%);
    z-index: 65;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 8px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(15, 23, 42, 0.84);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.65);
    color: #e2e8f0;
    transition: opacity 260ms ease, transform 260ms ease;
  }
  .dl-app.is-idle .dl-hud {
    opacity: 0;
    transform: translateX(-50%) translateY(8px);
    pointer-events: none;
  }
  .dl-hud-btn {
    appearance: none;
    border: 0;
    background: transparent;
    color: inherit;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    display: inline-grid;
    place-items: center;
    cursor: pointer;
    transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;
  }
  .dl-hud-btn:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }
  .dl-hud-btn:disabled {
    opacity: 0.32;
    cursor: default;
  }
  .dl-hud-btn.is-active {
    background: #2563eb;
    color: #ffffff;
  }
  .dl-hud-counter {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 12px;
    font-weight: 600;
    padding: 0 8px;
    font-variant-numeric: tabular-nums;
    color: #cbd5e1;
    white-space: nowrap;
  }
  .dl-hud-sep {
    width: 1px;
    height: 16px;
    background: rgba(255, 255, 255, 0.14);
    margin: 0 4px;
  }

  /* Notes drawer */
  .dl-notes-panel {
    position: fixed;
    left: 20px;
    bottom: 66px;
    z-index: 66;
    width: 360px;
    max-width: calc(100vw - 40px);
    max-height: 260px;
    display: none;
    flex-direction: column;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(15, 23, 42, 0.92);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
    overflow: hidden;
  }
  .dl-notes-panel.is-open { display: flex; }
  .dl-notes-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 12px;
    font-weight: 600;
    color: #93c5fd;
  }
  .dl-notes-body {
    padding: 12px 14px;
    font-size: 13px;
    line-height: 1.55;
    color: #e2e8f0;
    white-space: pre-wrap;
    overflow-y: auto;
  }

  /* Slide overview modal */
  .dl-grid-modal {
    position: fixed;
    inset: 0;
    z-index: 80;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(2, 6, 23, 0.78);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .dl-grid-modal.is-open { display: flex; }
  .dl-grid-card {
    width: 100%;
    max-width: 1020px;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: #0f172a;
    box-shadow: 0 32px 80px rgba(0, 0, 0, 0.75);
    overflow: hidden;
  }
  .dl-grid-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 18px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 14px;
    font-weight: 600;
    color: #f8fafc;
  }
  .dl-grid-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 14px;
    padding: 18px;
    overflow-y: auto;
  }
  .dl-grid-item {
    position: relative;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(30, 41, 59, 0.65);
    padding: 6px;
    cursor: pointer;
    text-align: left;
    transition: border-color 140ms ease, transform 140ms ease;
  }
  .dl-grid-item:hover {
    border-color: #60a5fa;
    transform: translateY(-1px);
  }
  .dl-grid-item.is-active {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.35);
  }
  .dl-grid-thumb {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 6px;
    background: #020617;
  }
  .dl-grid-num {
    position: absolute;
    left: 12px;
    top: 12px;
    z-index: 3;
    border-radius: 5px;
    background: rgba(15, 23, 42, 0.85);
    color: #fff;
    padding: 2px 7px;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
  }
  .dl-grid-item.is-active .dl-grid-num {
    background: #2563eb;
  }
  .dl-toast {
    position: fixed;
    top: 18px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 90;
    padding: 6px 12px;
    border-radius: 8px;
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #f1f5f9;
    font-size: 12px;
    font-weight: 500;
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms ease;
  }
  .dl-toast.is-visible { opacity: 1; }
`;

function buildViewerRuntimeScript(): string {
  return `(function () {
  var dataNode = document.getElementById("dl-deck-data");
  if (!dataNode) return;
  var DECK = JSON.parse(dataNode.textContent || "{}");
  var SLIDES = Array.isArray(DECK.slides) ? DECK.slides : [];
  var W = Number(DECK.canvasW) || 1280;
  var H = Number(DECK.canvasH) || 720;
  if (!SLIDES.length) return;

  var app = document.getElementById("dl-app");
  var viewport = document.getElementById("dl-viewport");
  var stage = document.getElementById("dl-stage");
  var counter = document.getElementById("dl-counter");
  var progressFill = document.getElementById("dl-progress-fill");
  var prevBtn = document.getElementById("dl-prev");
  var nextBtn = document.getElementById("dl-next");
  var playBtn = document.getElementById("dl-play");
  var replayBtn = document.getElementById("dl-replay");
  var gridBtn = document.getElementById("dl-grid-btn");
  var notesBtn = document.getElementById("dl-notes-btn");
  var muteBtn = document.getElementById("dl-mute-btn");
  var fsBtn = document.getElementById("dl-fs-btn");
  var notesPanel = document.getElementById("dl-notes-panel");
  var notesTitle = document.getElementById("dl-notes-title");
  var notesBody = document.getElementById("dl-notes-body");
  var notesClose = document.getElementById("dl-notes-close");
  var gridModal = document.getElementById("dl-grid-modal");
  var gridList = document.getElementById("dl-grid-list");
  var gridClose = document.getElementById("dl-grid-close");
  var toastEl = document.getElementById("dl-toast");

  viewport.style.width = W + "px";
  viewport.style.height = H + "px";
  stage.style.width = W + "px";
  stage.style.height = H + "px";

  var KF_EASE_CSS = {
    linear: "linear",
    ease: "ease",
    "ease-in": "ease-in",
    "ease-out": "ease-out",
    "ease-in-out": "ease-in-out",
    "cubic-in": "cubic-bezier(0.32,0,0.67,0)",
    "cubic-out": "cubic-bezier(0.33,1,0.68,1)",
    "cubic-in-out": "cubic-bezier(0.65,0,0.35,1)",
    "expo-out": "cubic-bezier(0.16,1,0.3,1)",
    "back-out": "cubic-bezier(0.34,1.56,0.64,1)"
  };

  var KF_EASE_FN = {
    linear: function (t) { return t; },
    ease: function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
    "ease-in": function (t) { return t * t; },
    "ease-out": function (t) { return 1 - (1 - t) * (1 - t); },
    "ease-in-out": function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
    "cubic-in": function (t) { return t * t * t; },
    "cubic-out": function (t) { return 1 - Math.pow(1 - t, 3); },
    "cubic-in-out": function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    "expo-out": function (t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); },
    "back-out": function (t) {
      var c1 = 1.70158, c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }
  };

  var EL_KEYFRAMES = {
    "fade-up": [
      { opacity: 0, transform: "translateY(24px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    pop: [
      { opacity: 0, transform: "scale(0.6)", offset: 0 },
      { opacity: 1, transform: "scale(1.08)", offset: 0.7 },
      { opacity: 1, transform: "scale(1)", offset: 1 }
    ],
    glitch: [
      { opacity: 0, transform: "translate(-6px)", filter: "hue-rotate(0deg) saturate(2)", offset: 0 },
      { opacity: 1, transform: "translate(6px, -3px)", filter: "hue-rotate(120deg)", offset: 0.5 },
      { opacity: 1, transform: "translate(0)", filter: "none", offset: 1 }
    ],
    "move-left": [
      { opacity: 0, transform: "translateX(90px)" },
      { opacity: 1, transform: "translateX(0)" }
    ],
    "move-right": [
      { opacity: 0, transform: "translateX(-90px)" },
      { opacity: 1, transform: "translateX(0)" }
    ],
    "move-up": [
      { opacity: 0, transform: "translateY(70px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    "move-down": [
      { opacity: 0, transform: "translateY(-70px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    "blur-in": [
      { opacity: 0, filter: "blur(14px)", transform: "scale(0.98)" },
      { opacity: 1, filter: "blur(0)", transform: "scale(1)" }
    ],
    "spin-in": [
      { opacity: 0, transform: "rotate(-180deg) scale(0.72)" },
      { opacity: 1, transform: "rotate(0) scale(1)" }
    ],
    "bounce-in": [
      { opacity: 0, transform: "translateY(28px) scale(0.82)", offset: 0 },
      { opacity: 1, transform: "translateY(-6px) scale(1.03)", offset: 0.6 },
      { opacity: 1, transform: "translateY(0) scale(1)", offset: 1 }
    ],
    "flip-in": [
      { opacity: 0, transform: "perspective(900px) rotateY(-70deg)" },
      { opacity: 1, transform: "none" }
    ],
    "swing-in": [
      { opacity: 0, transform: "rotate(-14deg) translateY(-18px)", offset: 0 },
      { opacity: 1, transform: "rotate(4deg) translateY(0)", offset: 0.55 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "wobble-in": [
      { opacity: 0, transform: "translateX(-46px) skewX(-7deg)", offset: 0 },
      { opacity: 1, transform: "translateX(10px) skewX(3deg)", offset: 0.55 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "slingshot-in": [
      { opacity: 0, transform: "scale(1.28) rotate(5deg)", offset: 0 },
      { opacity: 1, transform: "scale(0.95) rotate(-2deg)", offset: 0.6 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "flicker-in": [
      { opacity: 0, offset: 0 },
      { opacity: 0.85, offset: 0.16 },
      { opacity: 0.25, offset: 0.26 },
      { opacity: 1, offset: 0.42 },
      { opacity: 0.45, offset: 0.56 },
      { opacity: 1, offset: 0.72 },
      { opacity: 1, offset: 1 }
    ],
    "stretch-in": [
      { opacity: 0, transform: "scaleX(0.4) scaleY(1.18)", offset: 0 },
      { opacity: 1, transform: "scaleX(1.04) scaleY(0.97)", offset: 0.65 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "3d-flip-x": [
      { opacity: 0, transform: "perspective(1000px) rotateX(-64deg) translateZ(-70px)", offset: 0 },
      { opacity: 1, transform: "perspective(1000px) rotateX(3deg) translateZ(8px)", offset: 0.55 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "3d-flip-y": [
      { opacity: 0, transform: "perspective(1000px) rotateY(64deg) translateZ(-70px)", offset: 0 },
      { opacity: 1, transform: "perspective(1000px) rotateY(-3deg) translateZ(8px)", offset: 0.55 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "3d-tumble": [
      { opacity: 0, transform: "perspective(1000px) rotate3d(0.85,1,0.25,-56deg) translateZ(-110px) scale(0.84)", offset: 0 },
      { opacity: 1, transform: "perspective(1000px) rotate3d(0.2,0.3,0.1,3deg) translateZ(10px) scale(1.01)", offset: 0.6 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "3d-orbit-in": [
      { opacity: 0, transform: "perspective(1000px) translate3d(56px,-18px,-140px) rotateY(-36deg) rotateX(10deg)", offset: 0 },
      { opacity: 1, transform: "perspective(1000px) translate3d(-4px,1px,8px) rotateY(2deg) rotateX(-1deg)", offset: 0.65 },
      { opacity: 1, transform: "none", offset: 1 }
    ],
    "3d-pop-depth": [
      { opacity: 0, transform: "perspective(1000px) translateZ(-200px) rotateX(14deg) scale(0.88)", offset: 0 },
      { opacity: 1, transform: "perspective(1000px) translateZ(14px) rotateX(-2deg) scale(1.02)", offset: 0.6 },
      { opacity: 1, transform: "none", offset: 1 }
    ]
  };

  var currentIndex = 0;
  var initialHash = (window.location.hash || "").match(/slide=(\\d+)/);
  if (initialHash) {
    var parsedHash = parseInt(initialHash[1], 10) - 1;
    if (parsedHash >= 0 && parsedHash < SLIDES.length) currentIndex = parsedHash;
  }

  var activeFrame = null;
  var outgoingFrame = null;
  var cleanups = [];
  var outgoingTimer = null;
  var autoPlayTimer = null;
  var autoPlayOn = false;
  var muted = false;
  var bgAudio = null;
  var idleTimer = null;
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 1800);
  }

  function resizeViewport() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var s = Math.min(vw / W, vh / H);
    viewport.style.width = Math.round(W * s) + "px";
    viewport.style.height = Math.round(H * s) + "px";
    stage.style.transform = "scale(" + s + ")";
  }
  resizeViewport();
  window.addEventListener("resize", resizeViewport);

  function wakeHud() {
    app.classList.remove("is-idle");
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      if (!gridModal.classList.contains("is-open") && !notesPanel.classList.contains("is-open")) {
        app.classList.add("is-idle");
      }
    }, 2400);
  }
  window.addEventListener("mousemove", wakeHud);
  window.addEventListener("touchstart", wakeHud, { passive: true });
  wakeHud();

  function contentKey(el) {
    if (el.type === "text") return "text:" + String(el.text || "").trim();
    if (el.type === "image") return "image:" + String(el.src || "");
    return null;
  }

  function matchMorphElements(outgoing, incoming) {
    var remaining = outgoing.slice();
    var matches = {};
    function assign(target, idx) {
      if (idx < 0) return;
      var src = remaining.splice(idx, 1)[0];
      matches[target.id] = { x: src.x, y: src.y, w: src.width, h: src.height, rotation: src.rotation };
    }
    incoming.forEach(function (t) {
      var idx = remaining.findIndex(function (s) { return s.id === t.id; });
      assign(t, idx);
    });
    incoming.forEach(function (t) {
      if (matches[t.id]) return;
      var k = contentKey(t);
      if (!k) return;
      var idx = remaining.findIndex(function (s) { return contentKey(s) === k; });
      assign(t, idx);
    });
    incoming.forEach(function (t) {
      if (matches[t.id]) return;
      var idx = remaining.findIndex(function (s) { return s.type === t.type; });
      assign(t, idx);
    });
    return matches;
  }

  function addCleanup(fn) {
    cleanups.push(fn);
  }

  function clearCleanups() {
    while (cleanups.length) {
      try { cleanups.pop()(); } catch (e) {}
    }
  }

  function stopBgMusic() {
    if (bgAudio) {
      try {
        bgAudio.pause();
        bgAudio.src = "";
      } catch (e) {}
      bgAudio = null;
    }
  }

  function startBgMusic(slide) {
    stopBgMusic();
    if (!slide.bgMusic || !slide.bgMusic.src) return;
    try {
      var audio = new Audio(slide.bgMusic.src);
      audio.loop = slide.bgMusic.loop !== false;
      audio.volume = muted ? 0 : Math.max(0, Math.min(1, slide.bgMusic.volume ?? 0.6));
      audio.play().catch(function () {});
      bgAudio = audio;
    } catch (e) {}
  }

  function baseTransformFor(meta, pathPose, tiltPose) {
    var pathT = pathPose
      ? "translate(" + pathPose.x.toFixed(1) + "px, " + pathPose.y.toFixed(1) + "px) rotate(" + pathPose.rot.toFixed(1) + "deg) "
      : "";
    var rot = Number(meta.rotation) || 0;
    var allow3d = meta.type !== "embed" && (meta.perspective || 0) > 0;
    if (tiltPose) {
      return pathT + "perspective(" + (meta.perspective || 800) + "px) rotateX(" + tiltPose.rx + "deg) rotateY(" + tiltPose.ry + "deg) rotate(" + rot + "deg)";
    }
    if (allow3d) {
      return pathT + "perspective(" + meta.perspective + "px) rotateX(" + (meta.rotateX || 0) + "deg) rotateY(" + (meta.rotateY || 0) + "deg) rotate(" + rot + "deg)";
    }
    return pathT + "rotate(" + rot + "deg)";
  }

  function parseCssColor(c) {
    if (!c) return null;
    var s = String(c).trim();
    if (s[0] === "#") {
      var h = s.slice(1);
      if (h.length === 3) return [parseInt(h[0]+h[0],16), parseInt(h[1]+h[1],16), parseInt(h[2]+h[2],16), 1];
      if (h.length === 6 || h.length === 8) return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16), h.length===8?parseInt(h.slice(6,8),16)/255:1];
    }
    var m = s.match(/rgba?\\(([^)]+)\\)/);
    if (m) {
      var p = m[1].split(",").map(parseFloat);
      if (p.length >= 3) return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
    }
    return null;
  }

  function mixColor(c1, c2, p) {
    var a = parseCssColor(c1), b = parseCssColor(c2);
    if (!a || !b) return p < 1 ? c1 : c2;
    var lerp = function (u, v) { return Math.round(u + (v - u) * p); };
    var al = a[3] + (b[3] - a[3]) * p;
    return al >= 1 ? "rgb(" + lerp(a[0],b[0]) + "," + lerp(a[1],b[1]) + "," + lerp(a[2],b[2]) + ")" : "rgba(" + lerp(a[0],b[0]) + "," + lerp(a[1],b[1]) + "," + lerp(a[2],b[2]) + "," + al.toFixed(3) + ")";
  }

  function mountTransitionFx(frame, name, durMs) {
    if (!name) return;
    var sec = Math.max(0.25, durMs / 1000);
    var fx = document.createElement("div");
    fx.className = "dl-slide-fx";
    if (name === "glitch") {
      var bands = [
        { top: "14%", h: "8%", bg: "rgba(34,211,238,0.45)", x0: "-10%", x1: "8%" },
        { top: "38%", h: "5%", bg: "rgba(244,63,94,0.42)", x0: "12%", x1: "-9%" },
        { top: "63%", h: "11%", bg: "rgba(168,85,247,0.38)", x0: "-14%", x1: "6%" },
        { top: "84%", h: "4%", bg: "rgba(56,189,248,0.5)", x0: "9%", x1: "-5%" }
      ];
      bands.forEach(function (b, idx) {
        var band = document.createElement("div");
        band.style.cssText = "position:absolute;left:0;width:100%;top:" + b.top + ";height:" + b.h + ";background:" + b.bg + ";mix-blend-mode:screen;";
        fx.appendChild(band);
        band.animate([
          { transform: "translateX(" + b.x0 + ")", opacity: 0.9 },
          { transform: "translateX(" + b.x1 + ")", opacity: 0.55 },
          { transform: "translateX(0%)", opacity: 0 }
        ], { duration: durMs * 0.85, delay: idx * 30, easing: "linear", fill: "both" });
      });
      var scan = document.createElement("div");
      scan.style.cssText = "position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 3px,rgba(255,255,255,0.12) 3px 4px);mix-blend-mode:overlay;";
      fx.appendChild(scan);
      scan.animate([{ opacity: 0.9 }, { opacity: 0.3 }, { opacity: 0.7 }, { opacity: 0 }], { duration: durMs * 0.9, easing: "linear", fill: "both" });
    } else if (name === "glitch-rgb") {
      var rgb = document.createElement("div");
      rgb.style.cssText = "position:absolute;inset:0;background:linear-gradient(90deg,rgba(239,68,68,0.34),transparent 28%,transparent 72%,rgba(34,211,238,0.34));mix-blend-mode:screen;";
      fx.appendChild(rgb);
      rgb.animate([
        { transform: "translateX(-4%) scaleX(1.08)", opacity: 1 },
        { transform: "translateX(3%) scaleX(1.03)", opacity: 0.75 },
        { transform: "translateX(-1.5%) scaleX(1.01)", opacity: 0.35 },
        { transform: "none", opacity: 0 }
      ], { duration: durMs * 0.95, easing: "ease-out", fill: "both" });
    } else if (name === "glitch-slice") {
      for (var i = 0; i < 5; i++) {
        var sl = document.createElement("div");
        sl.style.cssText = "position:absolute;left:-5%;width:110%;top:" + (i * 20) + "%;height:20%;border-top:2px solid rgba(56,189,248,0.55);border-bottom:1px solid rgba(244,114,182,0.45);mix-blend-mode:screen;background:" + (i % 2 === 0 ? "linear-gradient(90deg,rgba(56,189,248,0.2),transparent 60%)" : "linear-gradient(270deg,rgba(244,114,182,0.2),transparent 60%)");
        fx.appendChild(sl);
        sl.animate([
          { transform: "translateX(" + (i % 2 === 0 ? "-14%" : "14%") + ")", opacity: 0.95 },
          { transform: "translateX(0%)", opacity: 0 }
        ], { duration: durMs * 0.75, delay: i * 28, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "both" });
      }
    } else if (name === "glitch-vhs") {
      var bar = document.createElement("div");
      bar.style.cssText = "position:absolute;left:0;height:14%;width:100%;background:linear-gradient(to bottom,transparent,rgba(255,255,255,0.45) 28%,rgba(56,189,248,0.3) 50%,rgba(244,63,94,0.25) 72%,transparent);mix-blend-mode:screen;";
      fx.appendChild(bar);
      bar.animate([{ top: "-15%" }, { top: "68%" }, { top: "105%" }], { duration: durMs * 0.92, easing: "linear", fill: "both" });
      var snow = document.createElement("div");
      snow.style.cssText = "position:absolute;inset:0;background:repeating-linear-gradient(to bottom,rgba(255,255,255,0.22) 0 2px,rgba(15,23,42,0.22) 2px 5px);mix-blend-mode:overlay;";
      fx.appendChild(snow);
      snow.animate([{ opacity: 0.95 }, { opacity: 0.4 }, { opacity: 0.7 }, { opacity: 0 }], { duration: durMs * 0.9, easing: "linear", fill: "both" });
    } else if (name === "tv") {
      var tv = document.createElement("div");
      tv.style.cssText = "position:absolute;inset:0;background:repeating-linear-gradient(to bottom,rgba(255,255,255,.55) 0 2px,rgba(15,23,42,.18) 2px 6px);mix-blend-mode:screen;transform-origin:center;";
      fx.appendChild(tv);
      tv.animate([
        { opacity: 1, transform: "scaleY(0.02)", filter: "brightness(3)", offset: 0 },
        { opacity: 0.95, transform: "scaleY(0.18)", filter: "brightness(2)", offset: 0.24 },
        { opacity: 0.7, transform: "scaleY(1)", filter: "brightness(1.2)", offset: 0.68 },
        { opacity: 0, transform: "scaleY(1)", filter: "brightness(1)", offset: 1 }
      ], { duration: durMs, easing: "ease-out", fill: "both" });
    } else if (name === "neon") {
      ["18%", "43%", "67%", "82%"].forEach(function (top, idx) {
        var ln = document.createElement("div");
        var col = idx % 2 ? "#22d3ee" : "#f0abfc";
        ln.style.cssText = "position:absolute;left:-8%;height:3px;width:116%;top:" + top + ";background:" + col + ";box-shadow:0 0 18px " + col + ";mix-blend-mode:screen;";
        fx.appendChild(ln);
        ln.animate([
          { transform: "translateX(-8%) scaleX(0.3)" },
          { transform: "translateX(6%) scaleX(1.15)" },
          { transform: "translateX(-3%) scaleX(0.65)" },
          { transform: "translateX(0%) scaleX(1)" }
        ], { duration: durMs * 0.8, delay: idx * 35, easing: "linear", fill: "both" });
      });
      var grid = document.createElement("div");
      grid.style.cssText = "position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 5px,rgba(34,211,238,.14) 6px 7px);";
      fx.appendChild(grid);
      grid.animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0 }], { duration: durMs * 0.9, easing: "linear", fill: "both" });
    } else if (name === "cube") {
      var rim = document.createElement("div");
      rim.style.cssText = "position:absolute;inset:0;border:10px solid rgba(252,211,77,0.7);box-shadow:inset 0 0 0 999px rgba(15,23,42,.08),0 0 40px rgba(251,191,36,.38);transform-origin:center;";
      fx.appendChild(rim);
      rim.animate([
        { opacity: 1, transform: "perspective(1400px) rotateY(-14deg) scale(0.96)" },
        { opacity: 0, transform: "perspective(1400px) rotateY(0deg) scale(1)" }
      ], { duration: durMs, easing: "ease-out", fill: "both" });
    } else {
      return;
    }
    frame.appendChild(fx);
    var rm = setTimeout(function () { if (fx.parentNode) fx.parentNode.removeChild(fx); }, Math.max(300, sec * 1000 + 80));
    addCleanup(function () { clearTimeout(rm); if (fx.parentNode) fx.parentNode.removeChild(fx); });
  }

  function bindElementBehaviors(frame, slide, morphMap) {
    var nodes = frame.querySelectorAll('[data-canvas-element="true"]');
    var metaById = {};
    slide.elements.forEach(function (el) { metaById[el.id] = el; });

    nodes.forEach(function (node) {
      var id = node.getAttribute("data-element-id");
      var meta = metaById[id];
      if (!meta) return;

      var cueDelayMs = Math.max(0, Math.min(120000, (meta.audioCue || 0) * 1000));
      var entryDelayMs = Math.max(0, Math.min(120000, (meta.animationDelay || 0) + cueDelayMs));
      var hasDynamicMotion = !!(meta.motionPath || meta.hoverTilt);

      // 1. Morph or Entrance Animation
      var prevGeom = morphMap ? morphMap[id] : null;
      var baseRot = Number(meta.rotation) || 0;
      var hasStatic3d = meta.type !== "embed" && (meta.perspective || 0) > 0 && ((meta.rotateX || 0) !== 0 || (meta.rotateY || 0) !== 0);
      var baseT = (baseRot !== 0 || hasStatic3d) ? baseTransformFor(meta, null, null) : "";
      if (morphMap && prevGeom) {
        var wrap = document.createElement("div");
        wrap.style.position = "absolute";
        wrap.style.left = meta.x + "px";
        wrap.style.top = meta.y + "px";
        wrap.style.width = meta.width + "px";
        wrap.style.height = meta.height + "px";
        wrap.style.transformOrigin = "top left";
        wrap.style.willChange = "transform, opacity";
        node.parentNode.insertBefore(wrap, node);
        node.style.left = "0px";
        node.style.top = "0px";
        wrap.appendChild(node);
        var from = "translate(" + (prevGeom.x - meta.x) + "px, " + (prevGeom.y - meta.y) + "px) scale(" + (prevGeom.w / (meta.width || 1)) + ", " + (prevGeom.h / (meta.height || 1)) + ") rotate(" + (prevGeom.rotation - meta.rotation) + "deg)";
        var morphAnim = wrap.animate([
          { transform: from, opacity: 1 },
          { transform: "none", opacity: 1 }
        ], { duration: 620, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "both" });
        addCleanup(function () { morphAnim.cancel(); });
      } else if (meta.animation && meta.animation !== "none" && EL_KEYFRAMES[meta.animation]) {
        var rawFrames = EL_KEYFRAMES[meta.animation];
        var entryFrames = baseT
          ? rawFrames.map(function (kf) {
              var copy = Object.assign({}, kf);
              copy.transform = (kf.transform && kf.transform !== "none") ? (kf.transform + " " + baseT) : baseT;
              return copy;
            })
          : rawFrames;
        var anim = node.animate(entryFrames, {
          duration: 760,
          delay: entryDelayMs,
          easing: "cubic-bezier(0.16,1,0.3,1)",
          fill: hasDynamicMotion ? "backwards" : "both"
        });
        anim.onfinish = function () {
          try { anim.cancel(); } catch (e) {}
        };
        addCleanup(function () { anim.cancel(); });
      } else if (morphMap) {
        var fadeNew = node.animate([
          { opacity: 0, filter: "blur(6px)" },
          { opacity: 1, filter: "blur(0)" }
        ], { duration: 520, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "both" });
        addCleanup(function () { fadeNew.cancel(); });
      }

      // 2. Custom Keyframes (transform + opacity WAAPI + shadow rAF)
      if (Array.isArray(meta.keyframes) && meta.keyframes.length >= 2 && (!morphMap || !prevGeom)) {
        var sorted = meta.keyframes.slice().sort(function (a, b) { return a.t - b.t; });
        var base = sorted[0];
        var end = sorted[sorted.length - 1];
        var kfDur = Math.max(200, meta.keyframeDuration || end.t);
        var frames = sorted.map(function (k, i) {
          var f = {
            transform: "translate(" + ((k.x ?? base.x ?? 0) - (base.x ?? 0)) + "px, " + ((k.y ?? base.y ?? 0) - (base.y ?? 0)) + "px) rotate(" + (baseRot + ((k.rotation ?? 0) - (base.rotation ?? 0))) + "deg) scale(" + (k.width != null && base.width ? k.width / base.width : 1) + ")",
            opacity: k.opacity ?? 1,
            offset: Math.min(1, k.t / kfDur)
          };
          if (i < sorted.length - 1) {
            f.easing = KF_EASE_CSS[sorted[i + 1].easing || "linear"] || "linear";
          }
          return f;
        });
        var kfAnim = node.animate(frames, {
          duration: kfDur,
          delay: cueDelayMs,
          easing: "linear",
          fill: "forwards"
        });
        addCleanup(function () { kfAnim.cancel(); });

        var anyShadow = sorted.some(function (k) { return k.shadow || (k.snapshot && k.snapshot.shadow); });
        if (anyShadow) {
          var kfStart = performance.now() + cueDelayMs;
          var kfRaf = 0;
          var tickKf = function (now) {
            var t = Math.min(kfDur, Math.max(0, now - kfStart));
            var i = 0;
            while (i < sorted.length - 2 && sorted[i + 1].t <= t) i++;
            var a = sorted[i], b = sorted[Math.min(i + 1, sorted.length - 1)];
            var raw = b.t > a.t ? (t - a.t) / (b.t - a.t) : 1;
            var easeFn = KF_EASE_FN[b.easing || "linear"] || KF_EASE_FN.linear;
            var p = easeFn(Math.min(1, Math.max(0, raw)));
            var s1 = a.shadow || (a.snapshot && a.snapshot.shadow) || (base.shadow || (base.snapshot && base.snapshot.shadow));
            var s2 = b.shadow || (b.snapshot && b.snapshot.shadow) || s1;
            if (s1 && s2) {
              var sx = s1.x + (s2.x - s1.x) * p;
              var sy = s1.y + (s2.y - s1.y) * p;
              var sb = s1.blur + (s2.blur - s1.blur) * p;
              var sc = mixColor(s1.color, s2.color, p);
              node.style.filter = "drop-shadow(" + sx.toFixed(1) + "px " + sy.toFixed(1) + "px " + sb.toFixed(1) + "px " + sc + ")";
            }
            if (now - kfStart < kfDur) kfRaf = requestAnimationFrame(tickKf);
          };
          kfRaf = requestAnimationFrame(tickKf);
          addCleanup(function () { cancelAnimationFrame(kfRaf); });
        }
      }

      // 3. Motion Path (rAF)
      var currentPathPose = null;
      var currentTiltPose = null;
      if (meta.motionPath && (!morphMap || !prevGeom)) {
        var mp = meta.motionPath;
        var mpEase = KF_EASE_FN[mp.easing || "expo-out"] || KF_EASE_FN.linear;
        var mpDur = Math.max(200, mp.duration || 1200);
        var mpDelay = Math.max(0, (mp.delay || 0) + cueDelayMs);
        var mpPoint = function (t) {
          var dx = mp.dx || 0, dy = mp.dy || 0;
          if (mp.shape === "arc") {
            var cx = dx / 2, cy = dy / 2 - (Math.abs(dx) + Math.abs(dy)) * 0.28;
            return { x: 2 * (1 - t) * t * cx + t * t * dx, y: 2 * (1 - t) * t * cy + t * t * dy, rot: 0 };
          }
          if (mp.shape === "s-curve") {
            var u = 1 - t;
            return {
              x: 3 * u * u * t * (dx * 0.25) + 3 * u * t * t * (dx * 0.75) + t * t * t * dx,
              y: 3 * u * t * t * dy + t * t * t * dy,
              rot: 0
            };
          }
          if (mp.shape === "zigzag") {
            return { x: dx * t, y: dy * (t < 0.5 ? 2 * t : 2 * (1 - t)), rot: 0 };
          }
          if (mp.shape === "orbit") {
            var R = Math.hypot(dx, dy) / 2 || 60;
            var loops = Math.max(1, Math.round(mp.loops || 1));
            var ang = 2 * Math.PI * loops * t;
            return { x: R * (Math.cos(ang) - 1), y: R * Math.sin(ang), rot: 0 };
          }
          return { x: dx * t, y: dy * t, rot: 0 };
        };
        var mpStart = 0;
        var mpRaf = 0;
        var tickMp = function (now) {
          if (!mpStart) mpStart = now;
          var t = now - mpStart - mpDelay;
          if (t < 0) { mpRaf = requestAnimationFrame(tickMp); return; }
          var p = mpEase(Math.min(1, Math.max(0, t / mpDur)));
          var pose = mpPoint(p);
          if (mp.rotateAlong) {
            var ahead = mpPoint(Math.min(1, p + 0.01));
            pose.rot = (Math.atan2(ahead.y - pose.y, ahead.x - pose.x) * 180) / Math.PI;
          }
          currentPathPose = pose;
          node.style.transform = baseTransformFor(meta, currentPathPose, currentTiltPose);
          if (t < mpDur) mpRaf = requestAnimationFrame(tickMp);
        };
        mpRaf = requestAnimationFrame(tickMp);
        addCleanup(function () { cancelAnimationFrame(mpRaf); });
      }

      // 4. Hover Tilt (3D perspective cursor tracking)
      if (meta.hoverTilt) {
        node.style.transformStyle = "preserve-3d";
        var onTiltMove = function (ev) {
          var r = node.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var px = (ev.clientX - r.left) / r.width - 0.5;
          var py = (ev.clientY - r.top) / r.height - 0.5;
          currentTiltPose = { rx: -py * 24, ry: px * 24 };
          node.style.transition = "transform 60ms linear";
          node.style.transform = baseTransformFor(meta, currentPathPose, currentTiltPose);
        };
        var onTiltLeave = function () {
          currentTiltPose = null;
          node.style.transition = "transform 420ms cubic-bezier(0.22,1,0.36,1)";
          node.style.transform = baseTransformFor(meta, currentPathPose, null);
        };
        node.addEventListener("mousemove", onTiltMove);
        node.addEventListener("mouseleave", onTiltLeave);
      }

      // 5. Typewriter & Count-up reveal
      if (meta.type === "text" && meta.text && (!morphMap || !prevGeom)) {
        var textTarget = node.querySelector("[data-text-content]") || node.firstElementChild;
        var fullDisplay = meta.bullet
          ? meta.text.split("\\n").map(function (l) { return l.trim() ? "• " + l : l; }).join("\\n")
          : meta.text;
        if (textTarget && meta.countUp) {
          var m = fullDisplay.match(/-?\\d[\\d\\s,]*/);
          if (m) {
            var targetNum = parseFloat(m[0].replace(/[^\\d.-]/g, "")) || 0;
            var cDur = Math.max(200, meta.countUp.duration || 1500);
            var dec = Math.max(0, Math.min(3, Math.round(meta.countUp.decimals || 0)));
            var cStart = performance.now() + cueDelayMs;
            var cRaf = 0;
            var tickCount = function () {
              var p = Math.min(1, Math.max(0, (performance.now() - cStart) / cDur));
              var eased = 1 - Math.pow(1 - p, 3);
              var formatted = (targetNum * eased).toLocaleString("en-US", {
                minimumFractionDigits: dec,
                maximumFractionDigits: dec
              });
              textTarget.textContent = fullDisplay.replace(m[0], formatted);
              if (p < 1) cRaf = requestAnimationFrame(tickCount);
            };
            cRaf = requestAnimationFrame(tickCount);
            addCleanup(function () { cancelAnimationFrame(cRaf); textTarget.textContent = fullDisplay; });
          }
        } else if (textTarget && meta.typeSpeed && meta.typeSpeed > 0) {
          var cps = Math.max(4, Math.min(200, meta.typeSpeed));
          var tDur = (fullDisplay.length / cps) * 1000;
          var tStart = performance.now() + cueDelayMs;
          var tRaf = 0;
          textTarget.textContent = "";
          var tickType = function () {
            var p = Math.min(1, Math.max(0, (performance.now() - tStart) / tDur));
            textTarget.textContent = fullDisplay.slice(0, Math.ceil(fullDisplay.length * p));
            if (p < 1) tRaf = requestAnimationFrame(tickType);
          };
          tRaf = requestAnimationFrame(tickType);
          addCleanup(function () { cancelAnimationFrame(tRaf); textTarget.textContent = fullDisplay; });
        }
      }

      // 6. Interactive Hover Effect (glitch)
      if (meta.interaction && meta.interaction.hoverEffect === "glitch") {
        node.addEventListener("mouseenter", function () { node.classList.add("el-hover-glitch"); });
        node.addEventListener("mouseleave", function () { node.classList.remove("el-hover-glitch"); });
      }

      // 7. Click Interactions: moveToSlide, Button actions, External text links
      if (meta.interaction && meta.interaction.moveToSlide) {
        node.style.cursor = "pointer";
        node.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var targetIdx = Math.max(0, Math.min(SLIDES.length - 1, meta.interaction.moveToSlide - 1));
          goToSlide(targetIdx);
        });
      }
      if (meta.type === "button" && meta.buttonAction) {
        node.style.cursor = "pointer";
        node.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (meta.buttonAction === "next-slide" && currentIndex < SLIDES.length - 1) goToSlide(currentIndex + 1);
          else if (meta.buttonAction === "prev-slide" && currentIndex > 0) goToSlide(currentIndex - 1);
          else if (meta.buttonAction === "first-slide") goToSlide(0);
          else if (meta.buttonAction === "last-slide") goToSlide(SLIDES.length - 1);
          else if (meta.buttonAction === "link" && meta.href) window.open(meta.href, "_blank", "noopener,noreferrer");
        });
      } else if (meta.type === "text" && meta.href) {
        node.style.cursor = "pointer";
        node.addEventListener("click", function (ev) {
          ev.stopPropagation();
          window.open(meta.href, "_blank", "noopener,noreferrer");
        });
      }

      // 8. Interactive Quiz / Local Poll
      if (meta.type === "quiz" && meta.quiz) {
        var optNodes = node.querySelectorAll("[data-quiz-opt-id]");
        var quizData = meta.quiz;
        var answered = false;
        var localVotes = {};
        optNodes.forEach(function (optBtn) {
          optBtn.style.cursor = "pointer";
          optBtn.addEventListener("click", function (ev) {
            ev.stopPropagation();
            if (answered) return;
            answered = true;
            var pickedId = optBtn.getAttribute("data-quiz-opt-id");
            if (quizData.mode === "poll") {
              localVotes[pickedId] = (localVotes[pickedId] || 0) + 1;
              optBtn.style.background = quizData.accentColor;
              optBtn.style.color = "#ffffff";
              optBtn.style.borderColor = quizData.accentColor;
              var metaLabel = optBtn.lastElementChild;
              if (metaLabel) metaLabel.textContent = "100% · 1";
            } else {
              optNodes.forEach(function (cand) {
                var cid = cand.getAttribute("data-quiz-opt-id");
                var isCorrect = cid === quizData.correctId;
                var isPicked = cid === pickedId;
                if (isCorrect) {
                  cand.style.background = quizData.accentColor;
                  cand.style.color = "#ffffff";
                  cand.style.borderColor = quizData.accentColor;
                } else if (isPicked) {
                  cand.style.background = "#dc2626";
                  cand.style.color = "#ffffff";
                  cand.style.borderColor = "#dc2626";
                } else {
                  cand.style.opacity = "0.55";
                }
                cand.style.cursor = "default";
              });
            }
          });
        });
      }

      // 9. Video trim / rate / playback
      if (meta.type === "video") {
        var vid = node.querySelector("video");
        if (vid && meta.video) {
          var vcfg = meta.video;
          vid.controls = true;
          vid.playbackRate = vcfg.rate || 1;
          vid.loop = vcfg.loop !== false;
          vid.muted = vcfg.muted !== false;
          if (vcfg.start != null) vid.currentTime = vcfg.start;
          vid.addEventListener("timeupdate", function () {
            var s = vcfg.start || 0;
            if (vcfg.end != null && vcfg.end > s && vid.currentTime >= vcfg.end) {
              if (vid.loop) vid.currentTime = s;
              else vid.pause();
            }
          });
          vid.addEventListener("click", function (ev) { ev.stopPropagation(); });
          vid.play().catch(function () {});
          addCleanup(function () { try { vid.pause(); } catch (e) {} });
        }
      }

      // 10. Live SVG Glitch filter flicker
      if (meta.glitchAmount && meta.glitchAmount > 0) {
        var filterId = "s" + slide.index + "-img-fx-" + id + "-glitch";
        var g = meta.glitchAmount;
        var gTimer = setInterval(function () {
          var f = frame.querySelector('[id="' + filterId + '"]');
          if (!f) return;
          var turb = f.querySelector("feTurbulence");
          var disp = f.querySelector("feDisplacementMap");
          if (turb) turb.setAttribute("seed", String(1 + Math.floor(Math.random() * 998)));
          if (disp) disp.setAttribute("scale", (g * 0.25 + Math.random() * g * 0.3).toFixed(1));
        }, 90);
        addCleanup(function () { clearInterval(gTimer); });
      }
    });
  }

  function cloneSlideFrame(slideIdx) {
    var tpl = document.getElementById("dl-slide-tpl-" + slideIdx);
    var frame = tpl.cloneNode(true);
    frame.removeAttribute("id");
    frame.classList.remove("dl-slide-template");
    frame.classList.add("dl-slide-frame");
    return frame;
  }

  function resolveTransitionClass(name) {
    if (!name || name === "none" || name === "morph") return "";
    if (name === "tv" || name === "neon" || name === "prism" || name === "origami" || name === "cube" || name.indexOf("3d-") === 0) {
      return "dl-slide-transition-" + name;
    }
    return "slide-transition-" + name;
  }

  function resolveExitClass(name) {
    if (!name || name === "none" || name === "morph") return "";
    if (name.indexOf("3d-") === 0) return "dl-slide-exit-" + name;
    return "slide-exit-" + name;
  }

  function updateHud() {
    counter.textContent = (currentIndex + 1) + " / " + SLIDES.length;
    var pct = SLIDES.length > 1 ? ((currentIndex + 1) / SLIDES.length) * 100 : 100;
    progressFill.style.width = pct + "%";
    prevBtn.disabled = currentIndex <= 0;
    nextBtn.disabled = currentIndex >= SLIDES.length - 1;
    var curSlide = SLIDES[currentIndex];
    if (notesTitle) notesTitle.textContent = "Speaker notes · Slide " + (currentIndex + 1) + "/" + SLIDES.length;
    if (notesBody) {
      notesBody.textContent = curSlide.notes && curSlide.notes.trim()
        ? curSlide.notes
        : "No speaker notes for this slide.";
    }
    if (notesBtn) {
      var hasNotes = !!(curSlide.notes && curSlide.notes.trim());
      notesBtn.style.color = hasNotes ? "#fbbf24" : "";
    }
    var items = gridList.querySelectorAll(".dl-grid-item");
    items.forEach(function (it, i) {
      it.classList.toggle("is-active", i === currentIndex);
    });
  }

  function scheduleAutoPlay() {
    if (autoPlayTimer) clearTimeout(autoPlayTimer);
    if (!autoPlayOn) return;
    var slide = SLIDES[currentIndex];
    var sec = Math.max(1, Number(slide.durationSec) || 5);
    autoPlayTimer = setTimeout(function () {
      if (!autoPlayOn) return;
      var nextIdx = currentIndex + 1 < SLIDES.length ? currentIndex + 1 : 0;
      goToSlide(nextIdx);
    }, sec * 1000);
  }

  function goToSlide(nextIdx, options) {
    options = options || {};
    if (nextIdx < 0 || nextIdx >= SLIDES.length) return;
    if (nextIdx === currentIndex && !options.forceReplay && !options.initial) return;

    var prevIdx = currentIndex;
    var prevSlide = SLIDES[prevIdx];
    var slide = SLIDES[nextIdx];
    var dir = nextIdx < prevIdx ? -1 : 1;
    currentIndex = nextIdx;

    if (window.history && window.history.replaceState) {
      try { window.history.replaceState(null, "", "#slide=" + (currentIndex + 1)); } catch (e) {}
    }

    if (outgoingTimer) { clearTimeout(outgoingTimer); outgoingTimer = null; }
    if (outgoingFrame && outgoingFrame.parentNode) {
      outgoingFrame.parentNode.removeChild(outgoingFrame);
      outgoingFrame = null;
    }

    clearCleanups();

    var txName = options.initial ? "none" : (slide.transition || "none");
    var durMs = txName === "none" ? 0 : (slide.transitionDurationMs || 740);
    var morphMap = txName === "morph" && prevSlide && !options.forceReplay
      ? matchMorphElements(prevSlide.elements, slide.elements)
      : null;

    if (slide.threeScene && txName.indexOf("3d-") === 0) {
      app.style.background = "radial-gradient(circle at 50% 45%, " + slide.threeScene.bgColor + " 0%, #050811 85%)";
    } else {
      app.style.background = "radial-gradient(circle at 50% 40%, #131c31 0%, #090d16 78%)";
    }

    if (activeFrame && activeFrame.parentNode) {
      if (txName !== "none" && !options.forceReplay) {
        outgoingFrame = activeFrame;
        outgoingFrame.classList.remove("is-incoming");
        outgoingFrame.classList.add("is-outgoing");
        outgoingFrame.style.setProperty("--tx-dir", String(dir));
        outgoingFrame.style.setProperty("--tx-dur", durMs + "ms");
        if (txName === "morph") {
          outgoingFrame.style.transition = "opacity 560ms ease";
          outgoingFrame.style.opacity = "0";
        } else {
          var exitCls = resolveExitClass(txName);
          if (exitCls) outgoingFrame.classList.add(exitCls);
        }
        outgoingFrame.querySelectorAll("video, audio").forEach(function (m) {
          try { m.pause(); } catch (e) {}
        });
        var dying = outgoingFrame;
        outgoingTimer = setTimeout(function () {
          if (dying.parentNode) dying.parentNode.removeChild(dying);
          if (outgoingFrame === dying) outgoingFrame = null;
        }, Math.max(420, durMs + 100));
      } else {
        activeFrame.parentNode.removeChild(activeFrame);
      }
    }

    var incoming = cloneSlideFrame(currentIndex);
    incoming.classList.add("is-incoming");
    incoming.style.setProperty("--tx-dir", String(dir));
    incoming.style.setProperty("--tx-dur", durMs + "ms");
    incoming.style.setProperty("--zoom-start", String(slide.transitionZoom ?? 0.5));
    if (txName === "morph" && !options.forceReplay) {
      incoming.style.animation = "slide-fade-in 320ms ease both";
    } else {
      var txCls = resolveTransitionClass(txName);
      if (txCls) incoming.classList.add(txCls);
    }

    stage.appendChild(incoming);
    activeFrame = incoming;

    bindElementBehaviors(incoming, slide, morphMap);
    if (!options.initial) mountTransitionFx(incoming, txName, durMs);
    startBgMusic(slide);
    updateHud();
    scheduleAutoPlay();
  }

  // Populate overview grid once
  SLIDES.forEach(function (s, idx) {
    var item = document.createElement("button");
    item.type = "button";
    item.className = "dl-grid-item";
    item.setAttribute("aria-label", "Go to slide " + (idx + 1));
    var num = document.createElement("span");
    num.className = "dl-grid-num";
    num.textContent = String(idx + 1);
    var thumb = document.createElement("div");
    thumb.className = "dl-grid-thumb";
    var preview = cloneSlideFrame(idx);
    preview.style.pointerEvents = "none";
    preview.style.transformOrigin = "top left";
    thumb.appendChild(preview);
    item.appendChild(num);
    item.appendChild(thumb);
    item.addEventListener("click", function () {
      gridModal.classList.remove("is-open");
      goToSlide(idx);
    });
    gridList.appendChild(item);
  });

  function scaleGridThumbs() {
    gridList.querySelectorAll(".dl-grid-thumb").forEach(function (box) {
      var w = box.clientWidth;
      if (!w) return;
      var sc = w / W;
      var child = box.firstElementChild;
      if (child) child.style.transform = "scale(" + sc + ")";
    });
  }
  window.addEventListener("resize", scaleGridThumbs);

  function toggleGrid() {
    var next = !gridModal.classList.contains("is-open");
    gridModal.classList.toggle("is-open", next);
    if (next) {
      wakeHud();
      requestAnimationFrame(scaleGridThumbs);
    }
  }

  function toggleNotes() {
    notesPanel.classList.toggle("is-open");
    notesBtn.classList.toggle("is-active", notesPanel.classList.contains("is-open"));
    wakeHud();
  }

  function toggleAutoPlay() {
    autoPlayOn = !autoPlayOn;
    playBtn.classList.toggle("is-active", autoPlayOn);
    playBtn.title = autoPlayOn ? "Pause auto-play (A)" : "Auto-play slides (A)";
    if (autoPlayOn) {
      showToast("Auto-play on");
      scheduleAutoPlay();
    } else {
      if (autoPlayTimer) clearTimeout(autoPlayTimer);
      showToast("Auto-play paused");
    }
  }

  function toggleMute() {
    muted = !muted;
    muteBtn.classList.toggle("is-active", muted);
    if (bgAudio) bgAudio.volume = muted ? 0 : Math.max(0, Math.min(1, SLIDES[currentIndex].bgMusic?.volume ?? 0.6));
    showToast(muted ? "Audio muted" : "Audio unmuted");
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () {});
    } else {
      document.exitFullscreen && document.exitFullscreen().catch(function () {});
    }
  }

  prevBtn.addEventListener("click", function (e) { e.stopPropagation(); goToSlide(currentIndex - 1); });
  nextBtn.addEventListener("click", function (e) { e.stopPropagation(); goToSlide(currentIndex + 1); });
  playBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleAutoPlay(); });
  replayBtn.addEventListener("click", function (e) { e.stopPropagation(); goToSlide(currentIndex, { forceReplay: true }); });
  gridBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleGrid(); });
  notesBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleNotes(); });
  muteBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleMute(); });
  fsBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleFullscreen(); });
  notesClose.addEventListener("click", function (e) { e.stopPropagation(); notesPanel.classList.remove("is-open"); notesBtn.classList.remove("is-active"); });
  gridClose.addEventListener("click", function (e) { e.stopPropagation(); gridModal.classList.remove("is-open"); });
  gridModal.addEventListener("click", function (e) { if (e.target === gridModal) gridModal.classList.remove("is-open"); });

  stage.addEventListener("click", function (e) {
    if (e.target.closest("a, button, video, audio, input, [data-quiz-opt-id]")) return;
    if (currentIndex < SLIDES.length - 1) goToSlide(currentIndex + 1);
  });

  var touchStartX = null;
  viewport.addEventListener("touchstart", function (e) {
    if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  viewport.addEventListener("touchend", function (e) {
    if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goToSlide(currentIndex + 1);
      else goToSlide(currentIndex - 1);
    }
  }, { passive: true });

  window.addEventListener("keydown", function (e) {
    wakeHud();
    if (e.key === "Escape") {
      if (gridModal.classList.contains("is-open")) { gridModal.classList.remove("is-open"); return; }
      if (notesPanel.classList.contains("is-open")) { notesPanel.classList.remove("is-open"); notesBtn.classList.remove("is-active"); return; }
    }
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(SLIDES.length - 1);
    } else if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      goToSlide(currentIndex, { forceReplay: true });
    } else if (e.key === "g" || e.key === "G") {
      e.preventDefault();
      toggleGrid();
    } else if (e.key === "n" || e.key === "N") {
      e.preventDefault();
      toggleNotes();
    } else if (e.key === "a" || e.key === "A") {
      e.preventDefault();
      toggleAutoPlay();
    } else if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      toggleMute();
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      toggleFullscreen();
    } else if (/^[1-9]$/.test(e.key)) {
      var n = parseInt(e.key, 10) - 1;
      if (n < SLIDES.length) goToSlide(n);
    }
  });

  goToSlide(currentIndex, { initial: true });
})();`;
}

export async function exportHTML(name: string): Promise<void> {
  const { pages, currentIndex, setCurrentPage, canvasW, canvasH, designName, select } =
    useEditor.getState();
  if (pages.length === 0) return;

  const visibleEntries = pages
    .map((page, index) => ({ page, originalIndex: index }))
    .filter(({ page }) => !page.hiddenInPresent);
  const slidesToExport =
    visibleEntries.length > 0
      ? visibleEntries
      : pages.map((page, index) => ({ page, originalIndex: index }));

  select(null);
  await ensureFontsForPages(
    slidesToExport.map(({ page }) => ({
      elements: page.elements.filter(
        (element): element is Extract<typeof element, { fontFamily?: string }> =>
          "fontFamily" in element,
      ),
    })),
  );

  const originalIndex = currentIndex;
  const assetCache = new Map<string, string>();
  const slideTemplates: string[] = [];
  const slidesMeta: ExportSlideMeta[] = [];

  try {
    for (let sIdx = 0; sIdx < slidesToExport.length; sIdx++) {
      const { page, originalIndex: pageIdx } = slidesToExport[sIdx];
      setCurrentPage(pageIdx);
      await wait(110);
      await waitForDomAssets();

      const canvasNode = document.getElementById("canvas-export");
      if (!canvasNode) continue;

      const clone = canvasNode.cloneNode(true) as HTMLElement;
      clone.removeAttribute("id");
      clone.className = "dl-slide-template";
      clone.removeAttribute("data-exporting");

      const pageBg = typeof page.bgColor === "string" && page.bgColor ? page.bgColor : "#ffffff";
      clone.style.cssText = "";
      clone.style.position = "absolute";
      clone.style.left = "0";
      clone.style.top = "0";
      clone.style.width = `${canvasW}px`;
      clone.style.height = `${canvasH}px`;
      clone.style.overflow = "hidden";
      clone.style.transform = "none";

      if (page.bgImage) {
        const bgUrl = (await inlineAssetUrl(page.bgImage, assetCache)) ?? page.bgImage;
        if (!pageBg.includes("gradient(")) clone.style.backgroundColor = pageBg;
        clone.style.backgroundImage = `url("${bgUrl.replace(/"/g, "%22")}")`;
        clone.style.backgroundSize = page.bgFit ?? "cover";
        clone.style.backgroundPosition = "center";
        clone.style.backgroundRepeat = "no-repeat";
      } else if (pageBg.includes("gradient(")) {
        clone.style.background = pageBg;
      } else {
        clone.style.backgroundColor = pageBg;
      }

      // Remove editor-only overlays (dot grid, guides, badges, background wrapper divs).
      clone
        .querySelectorAll(".editor-slide-dots, .editor-only-badge, .z-50")
        .forEach((n) => n.remove());

      const visibleEls = page.elements.filter((el) => !el.hidden && !el.hideInPresent);
      const visibleMap = new Map(visibleEls.map((el) => [el.id, el]));

      // Extract element nodes directly onto the slide frame so nth-child parallax/swirl work identically to PresentationMode.
      const elementNodes = Array.from(
        clone.querySelectorAll<HTMLElement>('[data-canvas-element="true"]'),
      );
      Array.from(clone.children).forEach((child) => child.remove());

      for (const elNode of elementNodes) {
        const elId = elNode.dataset.elementId ?? "";
        const elData = visibleMap.get(elId);
        if (!elData) continue;

        // Clear any leftover edit-mode class animations / selection chrome
        elNode.style.animation = "";
        elNode.style.outline = "";
        elNode.style.outlineOffset = "";
        Array.from(elNode.classList).forEach((cls) => {
          if (cls.startsWith("el-anim-")) elNode.classList.remove(cls);
        });

        const safeHref =
          "href" in elData ? (isSafeBrowserUrl(elData.href) ?? undefined) : undefined;
        const clickable = Boolean(
          elData.interaction?.moveToSlide ||
          elData.type === "button" ||
          (elData.type === "text" && safeHref),
        );
        if (clickable) {
          elNode.style.cursor = "pointer";
        } else if (elNode.style.cursor === "move" || elNode.style.cursor === "text") {
          elNode.style.cursor = "default";
        }

        // Remove edit-mode drag shield over iframes
        if (elData.type === "embed") {
          const inner = elNode.firstElementChild;
          if (inner) {
            Array.from(inner.children).forEach((child) => {
              const htmlChild = child as HTMLElement;
              if (
                htmlChild.tagName === "DIV" &&
                htmlChild.style.position === "absolute" &&
                htmlChild.style.background === "transparent" &&
                htmlChild.style.cursor === "move"
              ) {
                htmlChild.remove();
              }
            });
          }
        }

        // Mark text container for typewriter / count-up and underline clickable links
        if (elData.type === "text") {
          const textDiv = elNode.querySelector<HTMLElement>("div[contenteditable], div");
          if (textDiv) {
            textDiv.removeAttribute("contenteditable");
            textDiv.setAttribute("data-text-content", "true");
            if (safeHref) textDiv.style.textDecoration = "underline";
          }
        }

        // Tag quiz / poll option elements so the HTML player can make them interactive
        if (elData.type === "quiz") {
          const rootBox = elNode.firstElementChild;
          const optsContainer = rootBox?.children[1];
          if (optsContainer) {
            elData.options.forEach((opt, optIdx) => {
              const optEl = optsContainer.children[optIdx] as HTMLElement | undefined;
              if (optEl) optEl.setAttribute("data-quiz-opt-id", opt.id);
            });
          }
        }

        // Inline media and style URLs inside this element
        const imgs = Array.from(elNode.querySelectorAll<HTMLImageElement>("img"));
        for (const img of imgs) {
          const src = img.getAttribute("src");
          const inlined = await inlineAssetUrl(src, assetCache);
          if (inlined) img.setAttribute("src", inlined);
        }
        const svgImgs = Array.from(elNode.querySelectorAll<SVGImageElement>("image"));
        for (const simg of svgImgs) {
          const href = simg.getAttribute("href") ?? simg.getAttribute("xlink:href");
          const inlined = await inlineAssetUrl(href, assetCache);
          if (inlined) {
            if (simg.hasAttribute("href")) simg.setAttribute("href", inlined);
            if (simg.hasAttribute("xlink:href")) simg.setAttribute("xlink:href", inlined);
          }
        }
        const videos = Array.from(elNode.querySelectorAll<HTMLVideoElement>("video"));
        for (const vid of videos) {
          const src = vid.getAttribute("src");
          const inlinedSrc = await inlineAssetUrl(src, assetCache, 16 * 1024 * 1024);
          if (inlinedSrc) vid.setAttribute("src", inlinedSrc);
          const poster = vid.getAttribute("poster");
          const inlinedPoster = await inlineAssetUrl(poster, assetCache);
          if (inlinedPoster) vid.setAttribute("poster", inlinedPoster);
        }
        const audios = Array.from(elNode.querySelectorAll<HTMLAudioElement>("audio"));
        for (const aud of audios) {
          const src = aud.getAttribute("src");
          const inlined = await inlineAssetUrl(src, assetCache, 16 * 1024 * 1024);
          if (inlined) aud.setAttribute("src", inlined);
        }
        const styledNodes = [
          elNode,
          ...Array.from(elNode.querySelectorAll<HTMLElement>("[style]")),
        ];
        for (const sNode of styledNodes) {
          for (const prop of ["backgroundImage", "maskImage", "webkitMaskImage"] as const) {
            const val = sNode.style[prop];
            if (val && val.includes("url(")) {
              sNode.style[prop] = await inlineCssUrls(val, assetCache);
            }
          }
        }

        clone.appendChild(elNode);
      }

      namespaceSlideSvgIds(clone, `s${sIdx}-`);
      clone.id = `dl-slide-tpl-${sIdx}`;
      slideTemplates.push(clone.outerHTML);

      const transition: SlideTransition = page.transition ?? "none";
      const transitionDurationMs = page.transitionDuration
        ? Math.round(page.transitionDuration * 1000)
        : getDefaultTransitionDurationMs(transition);

      let bgMusicMeta: ExportSlideMeta["bgMusic"];
      if (page.bgMusic?.src) {
        const musicUrl =
          (await inlineAssetUrl(page.bgMusic.src, assetCache, 16 * 1024 * 1024)) ??
          page.bgMusic.src;
        bgMusicMeta = {
          src: musicUrl,
          loop: page.bgMusic.loop ?? true,
          volume: page.bgMusic.volume ?? 0.6,
        };
      }

      slidesMeta.push({
        id: page.id,
        index: sIdx,
        transition,
        transitionDurationMs,
        transitionZoom: page.transitionZoom ?? 0.5,
        durationSec: page.duration ?? 5,
        bgColor: pageBg,
        threeScene: resolveThreeScene(page.threeScene),
        bgMusic: bgMusicMeta,
        notes: page.notes ?? "",
        elements: visibleEls.map((el) => {
          const safeHref = "href" in el ? (isSafeBrowserUrl(el.href) ?? undefined) : undefined;
          return {
            id: el.id,
            type: el.type,
            x: el.x,
            y: el.y,
            width: el.width,
            height: el.height,
            rotation: el.rotation,
            rotateX: el.rotateX,
            rotateY: el.rotateY,
            perspective: el.perspective,
            hoverTilt: el.hoverTilt,
            animation: el.animation ?? "none",
            animationDelay: el.animationDelay ?? 0,
            audioCue: el.audioCue ?? 0,
            keyframes: el.keyframes,
            keyframeDuration: el.keyframeDuration,
            motionPath: el.motionPath,
            interaction: el.interaction,
            text: el.type === "text" ? el.text : undefined,
            bullet: el.type === "text" ? el.bullet : undefined,
            href: safeHref,
            src: el.type === "image" ? el.src : undefined,
            typeSpeed: el.type === "text" ? el.typeSpeed : undefined,
            countUp: el.type === "text" ? el.countUp : undefined,
            buttonAction: el.type === "button" ? el.action : undefined,
            quiz:
              el.type === "quiz"
                ? {
                    mode: el.mode,
                    correctId: el.correctId,
                    accentColor: el.accentColor,
                    fgColor: el.fgColor,
                    uiStyle: el.uiStyle,
                    options: el.options.map((o) => ({ id: o.id, text: o.text })),
                  }
                : undefined,
            video:
              el.type === "video"
                ? {
                    rate: el.rate,
                    start: el.start,
                    end: el.end,
                    loop: el.loop,
                    muted: el.muted,
                  }
                : undefined,
            glitchAmount: "filters" in el ? el.filters?.glitch : undefined,
          };
        }),
      });
    }
  } finally {
    setCurrentPage(originalIndex);
  }

  if (slidesMeta.length === 0) return;

  const title = designName || name || "DiapoLab presentation";
  const fontLinks = collectGoogleFontUrls(slidesToExport.map((s) => s.page))
    .map((href) => {
      const safeHref = escapeHtmlAttr(href);
      return `<link rel="stylesheet" href="${safeHref}" media="print" onload="this.media='all'" /><noscript><link rel="stylesheet" href="${safeHref}" /></noscript>`;
    })
    .join("\n  ");
  const appCss = collectDocumentCss().replaceAll("</style", "<\\/style");
  const extraCss = PLAYER_EXTRA_CSS.replaceAll("</style", "<\\/style");
  const deckJson = safeJsonForHtmlScript({
    title,
    canvasW,
    canvasH,
    easings: KEYFRAME_EASINGS,
    slides: slidesMeta,
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtmlText(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  ${fontLinks}
  <style>
${appCss}
  </style>
  <style>
${extraCss}
  </style>
</head>
<body>
  <main id="dl-app" class="dl-app" aria-label="${escapeHtmlAttr(title)}">
    <div id="dl-viewport" class="dl-viewport">
      <div id="dl-stage" class="dl-stage"></div>
    </div>

    <div class="dl-progress-track" aria-hidden="true">
      <div id="dl-progress-fill" class="dl-progress-fill"></div>
    </div>

    <nav class="dl-hud" aria-label="Presentation controls">
      <button id="dl-prev" class="dl-hud-btn" type="button" title="Previous slide (Left arrow)" aria-label="Previous slide">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <span id="dl-counter" class="dl-hud-counter">1 / ${slidesMeta.length}</span>
      <button id="dl-next" class="dl-hud-btn" type="button" title="Next slide (Right arrow)" aria-label="Next slide">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>
      <span class="dl-hud-sep"></span>
      <button id="dl-play" class="dl-hud-btn" type="button" title="Auto-play slides (A)" aria-label="Toggle auto-play">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
      </button>
      <button id="dl-replay" class="dl-hud-btn" type="button" title="Replay animations (R)" aria-label="Replay slide animations">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
      </button>
      <button id="dl-grid-btn" class="dl-hud-btn" type="button" title="Slide overview (G)" aria-label="Slide overview">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
      </button>
      <button id="dl-notes-btn" class="dl-hud-btn" type="button" title="Speaker notes (N)" aria-label="Speaker notes">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/></svg>
      </button>
      <button id="dl-mute-btn" class="dl-hud-btn" type="button" title="Mute audio (M)" aria-label="Mute audio">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
      </button>
      <button id="dl-fs-btn" class="dl-hud-btn" type="button" title="Fullscreen (F)" aria-label="Toggle fullscreen">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
      </button>
    </nav>

    <aside id="dl-notes-panel" class="dl-notes-panel" aria-label="Speaker notes">
      <div class="dl-notes-head">
        <span id="dl-notes-title">Speaker notes</span>
        <button id="dl-notes-close" class="dl-hud-btn" type="button" aria-label="Close notes">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div id="dl-notes-body" class="dl-notes-body"></div>
    </aside>

    <section id="dl-grid-modal" class="dl-grid-modal" role="dialog" aria-modal="true" aria-label="Slide overview">
      <div class="dl-grid-card">
        <div class="dl-grid-head">
          <span>All slides (${slidesMeta.length})</span>
          <button id="dl-grid-close" class="dl-hud-btn" type="button" aria-label="Close slide overview">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div id="dl-grid-list" class="dl-grid-list"></div>
      </div>
    </section>

    <div id="dl-toast" class="dl-toast" role="status" aria-live="polite"></div>

    <div hidden aria-hidden="true">
${slideTemplates.join("\n")}
    </div>
  </main>

  <script id="dl-deck-data" type="application/json">${deckJson}</script>
  <script>
${buildViewerRuntimeScript()}
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name || "positron"}-${Date.now()}.html`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
