// Dynamically ensures a Google Font family is loaded — robust to fontFamily
// values that include fallbacks or quotes ("VT323, monospace", "'Anton', sans-serif").
// NOTE: the Google Fonts css2 URL must NOT request specific weights —
// families with a single weight (VT323, Anton, Bebas Neue…) return HTTP 400
// for the whole stylesheet if you ask for weights they don't have.

const loadedLinks = new Set<string>();
const loadedFonts = new Set<string>();

// User-uploaded fonts (Brand Kit): name (lowercased) -> data URL.
const customFontUrls = new Map<string, string>();
const customFontFaces = new Map<string, FontFace>();

/** Register a user-uploaded font file (data URL) as a usable CSS family. */
export function registerCustomFont(name: string, dataUrl: string): Promise<void> {
  const key = name.toLowerCase();
  if (customFontUrls.has(key)) return Promise.resolve();
  customFontUrls.set(key, dataUrl);
  try {
    const face = new FontFace(name, `url(${dataUrl})`);
    return face
      .load()
      .then((loaded) => {
        customFontFaces.set(key, loaded);
        document.fonts.add(loaded);
      })
      .catch(() => {});
  } catch {
    return Promise.resolve();
  }
}

/** Remove a previously registered custom font (Brand Kit deletion). */
export function unregisterCustomFont(name: string) {
  const key = name.toLowerCase();
  customFontUrls.delete(key);
  const face = customFontFaces.get(key);
  if (face) {
    try {
      document.fonts.delete(face);
    } catch {
      /* ignore */
    }
    customFontFaces.delete(key);
  }
}

/** Extract the first, clean font family name from a CSS font-family value. */
export function parseFirstFamily(raw: string): string | null {
  const first = raw.split(",")[0] ?? "";
  const clean = first
    .replace(/["']/g, "")
    .replace(/!important/gi, "")
    .trim();
  if (!clean) return null;
  const generics = [
    "serif",
    "sans-serif",
    "monospace",
    "cursive",
    "fantasy",
    "system-ui",
    "ui-serif",
    "ui-monospace",
    "arial",
    "helvetica",
    "times",
    "georgia",
    "courier",
    "verdana",
    "tahoma",
    "impact",
    "comic sans ms",
  ];
  if (generics.includes(clean.toLowerCase())) return null;
  return clean;
}

/** Inject the Google Fonts stylesheet for a family (idempotent). */
function injectStylesheet(family: string): Promise<void> {
  const key = family.toLowerCase();
  if (loadedLinks.has(key)) return Promise.resolve();
  loadedLinks.add(key);

  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.crossOrigin = "anonymous";
    link.onload = () => resolve();
    link.onerror = () => resolve();
    // Request the family without weights so single-weight Google families remain valid.
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}&display=swap`;
    document.head.appendChild(link);
  });
}

/**
 * Ensure a font family is actually downloaded and available for rendering.
 * Accepts a full font-family CSS value ("VT323, monospace") or a plain name.
 */
export async function ensureFontFamily(family?: string | null) {
  if (!family) return;
  const clean = family.trim();
  if (!clean) return;

  const name = parseFirstFamily(clean);
  if (!name) return;

  // Custom fonts are registered locally — never hit Google Fonts for them.
  if (customFontUrls.has(name.toLowerCase())) return;

  await injectStylesheet(name);

  const key = name.toLowerCase();
  if (loadedFonts.has(key)) return;

  // Force the browser to actually download the font file(s). Try several
  // weights; families without them simply resolve — settled, never rejects.
  try {
    await Promise.allSettled([
      document.fonts.load(`400 16px "${name}"`),
      document.fonts.load(`500 16px "${name}"`),
      document.fonts.load(`600 16px "${name}"`),
      document.fonts.load(`700 16px "${name}"`),
      document.fonts.load(`800 16px "${name}"`),
      document.fonts.load(`900 16px "${name}"`),
    ]);
    loadedFonts.add(key);
  } catch {
    // font may not exist — ignore, browser will fall back
  }
}

/** Ensure every font family referenced by an array of slide pages is loaded. */
export async function ensureFontsForPages(
  pages: { elements?: Array<{ fontFamily?: string }> }[] | null | undefined,
) {
  if (!Array.isArray(pages)) return;
  const families = new Set<string>();
  for (const page of pages) {
    for (const el of page?.elements ?? []) {
      if (el?.fontFamily) {
        const name = parseFirstFamily(el.fontFamily);
        if (name) families.add(name);
      }
    }
  }
  await Promise.allSettled([...families].map((f) => ensureFontFamily(f)));
}

// ── Self-contained @font-face embedding for Firefox-safe SVG/PDF/GIF export ──

const embeddedFamilyCssCache = new Map<string, string>();
const fontBinaryDataUrlCache = new Map<string, Promise<string | null>>();

function encodeFamilyParam(family: string): string {
  return encodeURIComponent(family).replace(/%20/g, "+");
}

function arrayBufferToDataUrl(buffer: ArrayBuffer, mimeType: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => reject(reader.error ?? new Error("Failed to encode font binary"));
    reader.readAsDataURL(new Blob([buffer], { type: mimeType }));
  });
}

function fetchFontAsDataUrl(url: string): Promise<string | null> {
  const existing = fontBinaryDataUrlCache.get(url);
  if (existing) return existing;
  const promise = (async () => {
    try {
      const res = await fetch(url, { mode: "cors" });
      if (!res.ok) return null;
      const buf = await res.arrayBuffer();
      const contentType =
        res.headers.get("content-type")?.split(";")[0]?.trim() ||
        (url.endsWith(".woff2")
          ? "font/woff2"
          : url.endsWith(".woff")
            ? "font/woff"
            : url.endsWith(".ttf")
              ? "font/ttf"
              : "font/woff2");
      return await arrayBufferToDataUrl(buf, contentType);
    } catch {
      return null;
    }
  })();
  fontBinaryDataUrlCache.set(url, promise);
  return promise;
}

async function fetchGoogleFontCss(family: string): Promise<string | null> {
  const enc = encodeFamilyParam(family);
  const candidates = [
    `https://fonts.googleapis.com/css2?family=${enc}:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&display=swap`,
    `https://fonts.googleapis.com/css2?family=${enc}:wght@400;500;600;700;800&display=swap`,
    `https://fonts.googleapis.com/css2?family=${enc}&display=swap`,
  ];
  for (const url of candidates) {
    try {
      const res = await fetch(url, { mode: "cors" });
      if (res.ok) {
        const text = await res.text();
        if (text.includes("@font-face")) return text;
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

const CORE_SUBSETS = new Set([
  "latin",
  "latin-ext",
  "cyrillic",
  "cyrillic-ext",
  "greek",
  "vietnamese",
]);

function parseFontFaceBlocks(cssText: string): string[] {
  const blocks: string[] = [];
  // Capture optional preceding /* subset */ comment + @font-face { ... }
  const re = /(?:\/\*\s*([^*]+?)\s*\*\/\s*)?(@font-face\s*\{[^}]*\})/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(cssText)) !== null) {
    const subset = match[1]?.trim().toLowerCase();
    const block = match[2];
    if (!subset || CORE_SUBSETS.has(subset)) {
      blocks.push(block);
    }
  }
  // If filtering dropped everything (e.g. non-Latin-only font), keep all blocks.
  if (blocks.length === 0) {
    const all = cssText.match(/@font-face\s*\{[^}]*\}/gi);
    return all ?? [];
  }
  return blocks;
}

async function buildFamilyEmbeddedCss(family: string): Promise<string> {
  const key = family.toLowerCase();
  const cached = embeddedFamilyCssCache.get(key);
  if (cached !== undefined) return cached;

  // User-uploaded custom font from Brand Kit
  const customDataUrl = customFontUrls.get(key);
  if (customDataUrl) {
    const safeName = family.replace(/"/g, '\\"');
    const css = `@font-face{font-family:"${safeName}";src:url(${customDataUrl});font-display:block;}`;
    embeddedFamilyCssCache.set(key, css);
    return css;
  }

  const rawCss = await fetchGoogleFontCss(family);
  if (!rawCss) {
    embeddedFamilyCssCache.set(key, "");
    return "";
  }

  const blocks = parseFontFaceBlocks(rawCss);
  const inlinedBlocks = await Promise.all(
    blocks.map(async (block) => {
      const urlMatch = block.match(/url\(\s*["']?(https?:\/\/[^"')]+)["']?\s*\)/i);
      if (!urlMatch) return block;
      const remoteUrl = urlMatch[1];
      const dataUrl = await fetchFontAsDataUrl(remoteUrl);
      if (!dataUrl) return "";
      // Replace remote URL and drop font-display:swap so Firefox renders the real font immediately.
      return block
        .replace(urlMatch[0], `url("${dataUrl}")`)
        .replace(/font-display\s*:\s*[^;}\s]+;?/gi, "font-display:block;");
    }),
  );

  const result = inlinedBlocks.filter(Boolean).join("\n");
  embeddedFamilyCssCache.set(key, result);
  return result;
}

/**
 * Build a self-contained @font-face CSS string (with woff2 binaries inlined as
 * data URIs) for all font families used in the given slide pages / extra list.
 * Passing this as `{ fontEmbedCSS, skipFonts: true }` to html-to-image bypasses
 * Firefox's cross-origin stylesheet SecurityError and ensures every Google Font
 * renders accurately in PDF, PNG, JPG, and GIF exports.
 */
export async function buildEmbeddedFontCSS(
  pages: { elements?: Array<{ fontFamily?: string }> }[] | null | undefined,
  extraFamilies: string[] = [],
): Promise<string> {
  const families = new Set<string>();
  const add = (raw?: string | null) => {
    if (!raw) return;
    const name = parseFirstFamily(raw);
    if (name) families.add(name);
  };

  for (const page of pages ?? []) {
    for (const el of page?.elements ?? []) {
      add(el?.fontFamily);
    }
  }
  for (const raw of extraFamilies) add(raw);

  // Also pick up any fonts actually applied via CSS on the live canvas node.
  if (typeof document !== "undefined") {
    const node = document.getElementById("canvas-export");
    if (node) {
      node.querySelectorAll<HTMLElement>("*").forEach((el) => {
        const inline = el.style?.fontFamily;
        if (inline) {
          add(inline);
        } else if (el.textContent?.trim()) {
          add(getComputedStyle(el).fontFamily);
        }
      });
    }
  }

  if (families.size === 0) return "";
  const chunks = await Promise.all([...families].map((f) => buildFamilyEmbeddedCss(f)));
  return chunks.filter(Boolean).join("\n");
}
