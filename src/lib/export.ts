import JSZip from "jszip";
import { toSvg } from "html-to-image";
import { useEditor, UI_STYLE_THEMES, TABLE_STYLE_RECIPES, type Page } from "@/store/editor";
import { buildEmbeddedFontCSS, ensureFontsForPages } from "@/lib/fontLoader";
import { inlineDesignMediaForExport } from "@/lib/design-media";

export async function exportJSON(name: string) {
  const { pages, canvasW, canvasH, designName } = useEditor.getState();
  const portablePages = await inlineDesignMediaForExport(pages);
  const payload = {
    type: "positron.design",
    version: 1,
    name: designName,
    canvas_w: canvasW,
    canvas_h: canvasH,
    pages: portablePages,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name || "positron"}-${Date.now()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function importJSONFile(file: File): Promise<void> {
  const txt = await file.text();
  const data = JSON.parse(txt) as {
    type?: string;
    name?: string;
    canvas_w?: number;
    canvas_h?: number;
    pages?: Page[];
  };
  if (!data || !Array.isArray(data.pages) || data.pages.length === 0) {
    throw new Error("Invalid design file");
  }
  const s = useEditor.getState();
  if (data.canvas_w && data.canvas_h) s.setCanvasSize(data.canvas_w, data.canvas_h);
  s.loadPages(data.pages);
  if (data.name) s.setDesignName(data.name);
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Extract the first & last color of a CSS gradient string (null if not a gradient). */
function gradientColors(css: string): [string, string] | null {
  if (!css.includes("gradient(")) return null;
  const colors = css.match(/#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)/g);
  if (!colors || colors.length === 0) return null;
  return [colors[0], colors[colors.length - 1]];
}

/** Best solid color representing a page background (used as raster base). */
function solidFallback(bgColor: string | undefined): string {
  const bg = bgColor?.trim();
  if (!bg) return "#ffffff";
  return gradientColors(bg)?.[0] ?? bg;
}

/** Convert any CSS color to an RGB hex string (no leading #) for PPTX export. */
function cssColorToHex(color: string): string {
  const s = color.trim();
  if (/^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(s)) return s.slice(1, 7);
  if (/^#[0-9a-fA-F]{3}$/.test(s)) {
    return s
      .slice(1)
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  try {
    const probe = document.createElement("i");
    probe.style.display = "none";
    probe.style.color = s;
    document.body.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const m = computed.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
    if (m) {
      return [1, 2, 3].map((i) => Number(m[i]).toString(16).padStart(2, "0")).join("");
    }
  } catch {
    /* ignore */
  }
  const hex = s.match(/#[0-9a-fA-F]{6}/);
  return hex ? hex[0].slice(1) : "FFFFFF";
}

const JPEG_QUALITY = 0.94;
const TRANSPARENT_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

function isFirefoxBrowser(): boolean {
  return typeof navigator !== "undefined" && /firefox/i.test(navigator.userAgent);
}

/** Cap pixelRatio so large slides never exceed Firefox/Safari canvas limits. */
function computePixelRatio(width: number, height: number, desired: number, maxDim: number): number {
  const longest = Math.max(1, width, height);
  return Math.max(1, Math.min(desired, maxDim / longest));
}

function collectDeckFontFamilies(pages: Page[]): string[] {
  const list: string[] = [];
  for (const page of pages) {
    for (const el of page.elements) {
      if ("fontFamily" in el && typeof el.fontFamily === "string" && el.fontFamily.trim()) {
        list.push(el.fontFamily);
      }
      if (el.type === "table" && el.tableStyle) {
        const themeFont = UI_STYLE_THEMES[el.tableStyle]?.font;
        if (themeFont) list.push(themeFont);
      }
      if (el.type === "ui" && "uiStyle" in el && typeof el.uiStyle === "string") {
        const themeFont = UI_STYLE_THEMES[el.uiStyle as keyof typeof UI_STYLE_THEMES]?.font;
        if (themeFont) list.push(themeFont);
      }
    }
  }
  return list;
}

async function waitForExportReady() {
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

/**
 * Capture `#canvas-export` via `toSvg` with self-contained base64 `@font-face`
 * CSS, then rasterize onto a `<canvas>` sized to `width * pixelRatio`.
 *
 * Why this replaces `toPng`/`toJpeg`:
 * 1. Bypasses Firefox's cross-origin `sheet.cssRules` SecurityError (fonts
 *    render identically across Firefox/Zen/LibreWolf, Chrome, Safari, Electron).
 * 2. Preserves real DOM backgrounds (solid, multi-stop, radial, conic, image)
 *    instead of overwriting them with a 2-stop diagonal linear gradient.
 * 3. Runs a warm-up draw + paint tick on Firefox so embedded woff2 fonts finish
 *    decoding before the final pixels are read back.
 */
async function captureSlideNode(
  node: HTMLElement,
  opts: {
    width: number;
    height: number;
    pixelRatio: number;
    format: "png" | "jpeg";
    bgColor: string | undefined;
    fontEmbedCSS: string;
    quality?: number;
  },
): Promise<string> {
  const { width, height, pixelRatio, format, bgColor, fontEmbedCSS, quality = JPEG_QUALITY } = opts;
  const baseBg = solidFallback(bgColor);
  const svgDataUrl = await toSvg(node, {
    width,
    height,
    backgroundColor: baseBg,
    fontEmbedCSS,
    skipFonts: true,
    cacheBust: false,
    imagePlaceholder: TRANSPARENT_PIXEL,
    style: {
      transform: "none",
      transformOrigin: "top left",
      left: "0",
      top: "0",
      margin: "0",
      border: "0",
      borderRadius: "0",
      boxShadow: "none",
      outline: "none",
    },
  });

  const img = await loadImage(svgDataUrl);
  await img.decode?.().catch(() => undefined);

  const cw = Math.max(1, Math.round(width * pixelRatio));
  const ch = Math.max(1, Math.round(height * pixelRatio));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  const drawFrame = () => {
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = baseBg;
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, 0, 0, cw, ch);
  };

  drawFrame();

  // Firefox decodes embedded base64 @font-face rules inside SVG <foreignObject>
  // asynchronously after img.onload; give it a warm paint cycle before reading back.
  if (isFirefoxBrowser()) {
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => {
        setTimeout(resolve, 110);
      }),
    );
    await img.decode?.().catch(() => undefined);
    drawFrame();
  }

  return format === "jpeg"
    ? canvas.toDataURL("image/jpeg", quality)
    : canvas.toDataURL("image/png");
}

function sanitizeFilename(name: string, fallback = "presentation"): string {
  const cleaned = (name || "")
    .trim()
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\p{Cc}/gu, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return cleaned || fallback;
}

async function captureAllPages(
  format: "png" | "jpeg" = "png",
  onProgress?: (current: number, total: number) => void,
  opts?: { desiredPixelRatio?: number; maxDimension?: number },
): Promise<string[]> {
  const { pages, currentIndex, setCurrentPage, canvasW, canvasH, select } = useEditor.getState();
  select(null);
  const deckFonts = collectDeckFontFamilies(pages);
  await ensureFontsForPages([{ elements: deckFonts.map((f) => ({ fontFamily: f })) }]);
  const pixelRatio = computePixelRatio(
    canvasW,
    canvasH,
    opts?.desiredPixelRatio ?? 2,
    opts?.maxDimension ?? 3840,
  );
  const original = currentIndex;
  const shots: string[] = [];
  let fontEmbedCSS = "";
  try {
    for (let i = 0; i < pages.length; i++) {
      onProgress?.(i + 1, pages.length);
      setCurrentPage(i);
      // Wait for React paint, fonts, and remote image assets before capturing.
      await wait(120);
      await waitForExportReady();
      const node = document.getElementById("canvas-export");
      if (!node) continue;
      if (i === 0) {
        fontEmbedCSS = await buildEmbeddedFontCSS(pages, deckFonts);
      }
      node.dataset.exporting = "true";
      try {
        shots.push(
          await captureSlideNode(node, {
            width: canvasW,
            height: canvasH,
            pixelRatio,
            format,
            bgColor: pages[i].bgColor,
            fontEmbedCSS,
          }),
        );
      } finally {
        delete node.dataset.exporting;
      }
    }
  } finally {
    setCurrentPage(original);
  }
  return shots;
}

export async function exportJPG(name: string) {
  const { canvasW, canvasH, pages, currentIndex, designName } = useEditor.getState();
  useEditor.getState().select(null);
  const page = pages[currentIndex];
  const deckFonts = page ? collectDeckFontFamilies([page]) : [];
  await ensureFontsForPages(deckFonts.map((f) => ({ elements: [{ fontFamily: f }] })));
  await wait(120);
  await waitForExportReady();
  const node = document.getElementById("canvas-export");
  if (!node) return;
  const fontEmbedCSS = await buildEmbeddedFontCSS(page ? [page] : [], deckFonts);
  const pixelRatio = computePixelRatio(canvasW, canvasH, 2, 3840);
  node.dataset.exporting = "true";
  let dataUrl: string;
  try {
    dataUrl = await captureSlideNode(node, {
      width: canvasW,
      height: canvasH,
      pixelRatio,
      format: "jpeg",
      bgColor: page?.bgColor,
      fontEmbedCSS,
    });
  } finally {
    delete node.dataset.exporting;
  }
  const link = document.createElement("a");
  link.download = `${sanitizeFilename(name || designName)}-${Date.now()}.jpg`;
  link.href = dataUrl;
  link.click();
}

export async function exportPNG(name: string) {
  const { canvasW, canvasH, pages, currentIndex, designName } = useEditor.getState();
  useEditor.getState().select(null);
  const page = pages[currentIndex];
  const deckFonts = page ? collectDeckFontFamilies([page]) : [];
  await ensureFontsForPages(deckFonts.map((f) => ({ elements: [{ fontFamily: f }] })));
  await wait(80);
  await waitForExportReady();
  const node = document.getElementById("canvas-export");
  if (!node) return;
  const fontEmbedCSS = await buildEmbeddedFontCSS(page ? [page] : [], deckFonts);
  const pixelRatio = computePixelRatio(canvasW, canvasH, 2, 3840);
  node.dataset.exporting = "true";
  let dataUrl: string;
  try {
    dataUrl = await captureSlideNode(node, {
      width: canvasW,
      height: canvasH,
      pixelRatio,
      format: "png",
      bgColor: page?.bgColor,
      fontEmbedCSS,
    });
  } finally {
    delete node.dataset.exporting;
  }
  const link = document.createElement("a");
  link.download = `${sanitizeFilename(name || designName)}-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
}

export async function exportPDF(
  name: string,
  onProgress?: (current: number, total: number) => void,
) {
  const { canvasW, canvasH, designName, pages } = useEditor.getState();
  if (pages.length === 0) throw new Error("No slides to export");
  const shots = await captureAllPages("jpeg", onProgress);
  if (shots.length === 0) throw new Error("Could not capture slides for PDF export");
  const { jsPDF } = await import("jspdf");
  const orientation = canvasW >= canvasH ? "landscape" : "portrait";
  // compress further shrinks the embedded JPEGs; metadata makes the file
  // searchable and properly attributed in PDF readers.
  const pdf = new jsPDF({
    orientation,
    unit: "px",
    format: [canvasW, canvasH],
    compress: true,
    hotfixes: ["px_scaling"],
  });
  pdf.setProperties({
    title: designName || name || "DiapoLab presentation",
    creator: "DiapoLab",
  });
  shots.forEach((src, i) => {
    if (i > 0) pdf.addPage([canvasW, canvasH], orientation);
    pdf.addImage(src, "JPEG", 0, 0, canvasW, canvasH, undefined, "FAST");
    // Invisible text layer built from the page text elements: the PDF stays
    // pixel-perfect, but its text becomes selectable and searchable, and
    // copy/paste works in any PDF reader.
    const texts: string[] = [];
    for (const element of pages[i]?.elements ?? []) {
      if (element.type === "text") {
        const t = (element as unknown as { text?: string }).text?.trim();
        if (t) texts.push(t);
      }
    }
    if (texts.length > 0) {
      try {
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(0, 0, 0);
        pdf.setFontSize(8);
        pdf.text(
          texts
            .join("\n")
            .replace(/\p{Cc}/gu, " ")
            .slice(0, 4000),
          8,
          canvasH - 8,
          {
            renderingMode: "invisible",
            maxWidth: canvasW - 16,
          },
        );
      } catch {
        // Skip text-layer errors so special glyphs never abort the download.
      }
    }
  });
  pdf.save(`${sanitizeFilename(name || designName)}-${Date.now()}.pdf`);
}

/* ------------------------------------------------------------------ */
/* PPTX motion — slide transitions & entrance animations                */
/*                                                                     */
/* pptxgenjs can not write transitions or animations, so the generated  */
/* file is post-processed with JSZip: raw OOXML <p:transition> and      */
/* <p:timing> trees are injected into each slide XML.                   */
/* ------------------------------------------------------------------ */

/** DiapoLab transition → OOXML transition element. Styles without a real
 *  PowerPoint equivalent fall back to the closest classic transition. */
const TRANSITION_XML: Record<string, string> = {
  fade: "<p:fade/>",
  slide: '<p:push dir="l"/>',
  zoom: '<p:zoom dir="in"/>',
  flip: '<p:wipe dir="l"/>',
  glitch: "<p:newsflash/>",
  "glitch-rgb": "<p:dissolve/>",
  "glitch-slice": '<p:strips dir="ld"/>',
  "glitch-vhs": "<p:dissolve/>",
  tv: "<p:dissolve/>",
  neon: "<p:newsflash/>",
  cube: '<p:cover dir="l"/>',
  blur: "<p:dissolve/>",
  "parallax-left": '<p:cover dir="l"/>',
  "parallax-up": '<p:cover dir="u"/>',
  "parallax-depth": '<p:zoom dir="in"/>',
  reveal: "<p:circle/>",
  shutter: '<p:split orient="vert" dir="out"/>',
  swirl: "<p:wedge/>",
  warp: '<p:strips dir="ld"/>',
  prism: "<p:plus/>",
  origami: "<p:diamond/>",
  "3d-cube": '<p:cover dir="l"/>',
  "3d-carousel": '<p:push dir="l"/>',
  "3d-flip": '<p:wipe dir="l"/>',
  "3d-fold": "<p:diamond/>",
  "3d-helix": '<p:zoom dir="in"/>',
};

/** PowerPoint "Morph" lives behind a 2015 namespace — emit it through
 *  mc:AlternateContent so older readers gracefully fall back to a fade. */
function transitionXml(transition: string): string {
  if (transition === "morph") {
    return (
      '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">' +
      '<mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">' +
      '<p:transition spd="slow" p14:dur="1000" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main">' +
      '<p159:morph option="byObject"/>' +
      "</p:transition></mc:Choice>" +
      '<mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback>' +
      "</mc:AlternateContent>"
    );
  }
  const inner = TRANSITION_XML[transition];
  return inner ? `<p:transition spd="slow">${inner}</p:transition>` : "";
}

/** Entrance timing tree: a mainSeq with one fade entrance (presetID 10) per
 *  animated shape. Delays mirror each element's animationDelay, so the
 *  stagger authored in DiapoLab plays identically in PowerPoint; the motion
 *  style itself degrades to the universally-supported fade entrance. */
function entranceTimingXml(effects: Array<{ spid: string; delay: number }>): string {
  if (effects.length === 0) return "";
  let id = 5; // ids 1..4 are taken by the wrapper nodes
  const pars = effects
    .map((e, i) => {
      const nodeType = i === 0 ? "afterEffect" : "withEffect";
      const delay = Math.max(0, Math.round(e.delay));
      const a = id++;
      const b = id++;
      const c = id++;
      return (
        `<p:par><p:cTn id="${a}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="${nodeType}">` +
        `<p:stCondLst><p:cond delay="${delay}"/></p:stCondLst><p:childTnLst>` +
        `<p:set><p:cBhvr><p:cTn id="${b}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>` +
        `<p:tgtEl><p:spTgt spid="${e.spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>` +
        `<p:to><p:strVal val="visible"/></p:to></p:set>` +
        `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${c}" dur="500"/>` +
        `<p:tgtEl><p:spTgt spid="${e.spid}"/></p:tgtEl></p:cBhvr></p:animEffect>` +
        "</p:childTnLst></p:cTn></p:par>"
      );
    })
    .join("");
  return (
    "<p:timing><p:tnLst><p:par>" +
    '<p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>' +
    '<p:seq concurrent="1" nextAc="seek">' +
    '<p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' +
    '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' +
    '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' +
    pars +
    "</p:childTnLst></p:cTn></p:par>" +
    "</p:childTnLst></p:cTn></p:par>" +
    "</p:childTnLst></p:cTn>" +
    '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>' +
    '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>' +
    "</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>"
  );
}

/** DiapoLab shape kind -> PowerPoint preset geometry (prst). Kinds with
 *  no real OOXML equivalent fall back to a plain rect so nothing is lost. */
const PPTX_SHAPES: Record<string, string> = {
  rect: "rect",
  rounded_rect: "roundRect",
  circle: "ellipse",
  capsule: "roundRect",
  ring: "donut",
  triangle: "triangle",
  star: "star5",
  starburst: "star12",
  gear: "gear9",
  heart: "heart",
  diamond: "diamond",
  hexagon: "hexagon",
  pentagon: "pentagon",
  parallelogram: "parallelogram",
  trapezoid: "trapezoid",
  cross: "plus",
  lightning: "lightningBolt",
  cloud: "cloud",
  speech: "wedgeEllipseCallout",
  octagon: "octagon",
  semicircle: "chord",
  quarter_circle: "pie",
  chevron: "chevron",
  arrow: "rightArrow",
  moon: "moon",
  drop: "teardrop",
  wave: "wave",
};

/** DiapoLab shadow (CSS-like x/y/blur/color) → PPTX outer shadow.
 *  px → pt (×0.75); the PPTX angle is counter-clockwise from +x. */
function pptxShadow(sh: { x: number; y: number; blur: number; color: string }) {
  const angle = Math.round((Math.atan2(-sh.y, Math.max(1e-6, sh.x)) * 180) / Math.PI);
  const offset = Math.round(Math.hypot(sh.x, sh.y) * 0.75 * 100) / 100;
  const blur = Math.max(0, Math.round(sh.blur * 0.75));
  return {
    type: "outer" as const,
    angle,
    offset,
    blur,
    color: cssColorToHex(sh.color) || "000000",
  };
}

export async function exportPPTX(name: string) {
  const { pages, canvasW, canvasH } = useEditor.getState();
  if (pages.length === 0) return;
  const pptxModule = await import("pptxgenjs");
  const PptxGenJS = pptxModule.default;
  const pptx = new PptxGenJS();
  // The browser bundle exposes shape types on the presentation instance.
  // Falling back to the documented string keeps exports compatible across versions.
  const pptxShapeFor = (kind: string): string => PPTX_SHAPES[kind] ?? "rect";
  const wIn = canvasW / 96;
  const hIn = canvasH / 96;
  const px = (value: number) => value / 96;
  pptx.defineLayout({ name: "POS", width: wIn, height: hIn });
  pptx.layout = "POS";
  // Per-slide motion metadata, aligned with the order shapes are added:
  // the slide transition, plus one entry per animated element (delay in ms).
  const motion: Array<{ transition: string; anims: Array<{ delay: number }> }> = [];
  for (const page of pages) {
    const slide = pptx.addSlide();
    const bgBase = gradientColors(page.bgColor ?? "")?.[0] ?? page.bgColor ?? "";
    slide.background = { color: cssColorToHex(bgBase) || "FFFFFF" };
    const anims: Array<{ delay: number }> = [];
    for (const element of page.elements) {
      if (element.animation && element.animation !== "none" && element.type !== "ui") {
        anims.push({ delay: Math.max(0, Math.round(element.animationDelay ?? 0)) });
      }
      const box = {
        x: px(element.x),
        y: px(element.y),
        w: px(element.width),
        h: px(element.height),
      };
      if (element.type === "text") {
        slide.addText(element.text, {
          ...box,
          fontFace: element.fontFamily || "Arial",
          fontSize: Math.max(6, element.fontSize * 0.75),
          bold: element.fontWeight >= 600,
          italic: element.italic,
          color: element.color.replace("#", ""),
          align: element.align,
          breakLine: false,
          margin: 0,
          fit: "shrink",
          valign: "middle",
          rotate: element.rotation,
          underline: element.underline ? { style: "sng" } : undefined,
          charSpacing: element.letterSpacing
            ? Math.round(element.letterSpacing * element.fontSize * 0.75 * 100) / 100
            : 0,
          lineSpacingMultiple: element.lineHeight ?? undefined,
          transparency: element.opacity != null ? Math.round((1 - element.opacity) * 100) : 0,
          ...(element.shadow ? { shadow: pptxShadow(element.shadow) } : {}),
        });
      } else if (element.type === "shape") {
        const noFill = element.fill === "transparent";
        slide.addShape(pptxShapeFor(element.shape) as never, {
          ...box,
          fill: noFill
            ? { type: "none" }
            : {
                color: cssColorToHex(element.fill) || "E2E8F0",
                ...(element.opacity != null
                  ? { transparency: Math.round((1 - element.opacity) * 100) }
                  : {}),
              },
          line: {
            color: cssColorToHex(element.stroke) || "94A3B8",
            width: Math.max(0.5, element.strokeWidth / 2),
            ...(element.strokeStyle === "dashed" ? { dash: "dash" } : {}),
            ...(element.strokeStyle === "dotted" ? { dash: "sysDot" } : {}),
            ...(element.stroke === "transparent" ? { transparency: 100 } : {}),
          },
          rotate: element.rotation,
          ...((element.shape === "rect" || element.shape === "rounded_rect") && element.cornerRadius
            ? { rectRadius: element.cornerRadius / 96 }
            : {}),
          ...(element.shadow ? { shadow: pptxShadow(element.shadow) } : {}),
        });
      } else if ((element.type === "image" || element.type === "video") && element.src) {
        // PPTX supports still images natively; videos are retained as a poster/frame when possible.
        slide.addImage({
          data: element.src,
          ...box,
          transparency:
            "opacity" in element && element.opacity != null
              ? Math.round((1 - element.opacity) * 100)
              : 0,
          rotate: element.rotation,
        });
      } else if (element.type === "embed" && element.src) {
        // iframes can't live inside PPTX — keep a clickable placeholder card.
        slide.addText(element.title || "Web embed", {
          ...box,
          align: "center",
          valign: "middle",
          fontSize: 16,
          bold: true,
          color: "FFFFFF",
          fill: { color: "1D2939" },
          line: { color: "94A3B8", width: 1 },
          hyperlink: { url: element.src, tooltip: element.src },
          rotate: element.rotation,
        });
      } else if (element.type === "table") {
        // Tables export as REAL PowerPoint tables (editable text in PowerPoint).
        const headerFill = cssColorToHex(element.accentColor) || "2B6BFF";
        const bodyFill = cssColorToHex(element.bgColor) || "FFFFFF";
        const aHex = (element.accentColor || "#2b6bff").replace("#", "");
        const headColor =
          aHex.length >= 6 &&
          parseInt(aHex.slice(0, 2), 16) * 0.299 +
            parseInt(aHex.slice(2, 4), 16) * 0.587 +
            parseInt(aHex.slice(4, 6), 16) * 0.114 >
            150
            ? "1F2937"
            : "FFFFFF";
        const tableSt = element.tableStyle ? UI_STYLE_THEMES[element.tableStyle] : null;
        const tableRecipe = element.tableStyle ? TABLE_STYLE_RECIPES[element.tableStyle] : null;
        const tableFontFace = tableSt
          ? tableSt.font.split(",")[0].replace(/['"]/g, "").trim()
          : undefined;
        const tableRows = element.rows.map((row, ri) =>
          row.map((cell, ci) => ({
            text: cell,
            options: {
              bold: (element.headerRow && ri === 0) || (element.firstColBold && ci === 0),
              color:
                element.headerRow && ri === 0
                  ? tableRecipe && tableRecipe.headerMode === "plain"
                    ? headerFill
                    : tableRecipe && tableRecipe.headerMode === "underline"
                      ? cssColorToHex(element.fgColor) || "333333"
                      : headColor
                  : cssColorToHex(element.fgColor) || "333333",
              fill: {
                color:
                  element.headerRow && ri === 0
                    ? tableRecipe && tableRecipe.headerMode !== "fill"
                      ? bodyFill
                      : headerFill
                    : element.zebra && ri % 2 === 1
                      ? "F1F5F9"
                      : bodyFill,
              },
            },
          })),
        );
        slide.addTable(tableRows as never, {
          ...box,
          fontSize: Math.max(8, Math.round(element.fontSize * 0.75)),
          ...(tableFontFace ? { fontFace: tableFontFace } : {}),
          margin: Math.min(0.25, (element.cellPadding ?? 12) / 96),
          border: {
            type: tableRecipe?.dashGrid ? "dash" : "solid",
            pt: tableSt ? Math.max(0.5, tableSt.borderWidth) : 0.5,
            color: tableSt ? cssColorToHex(tableSt.border) || "CBD5E1" : "CBD5E1",
          },
          valign: "middle",
          autoPage: false,
        });
      }
    }
    if (page.notes) slide.addNotes(page.notes);
    motion.push({ transition: page.transition ?? "none", anims });
  }

  // ---- write the deck, then post-process the zip to inject motion ----
  const writer = pptx as unknown as { write: (o: unknown) => Promise<unknown> };
  let written: unknown;
  try {
    written = await writer.write({ outputType: "blob" });
  } catch {
    written = await writer.write("blob");
  }
  const raw = written instanceof Blob ? written : new Blob([written as BlobPart]);
  const zip = await JSZip.loadAsync(raw);
  for (let i = 0; i < pages.length; i++) {
    const m = motion[i];
    if (!m || (m.transition === "none" && m.anims.length === 0)) continue;
    const path = `ppt/slides/slide${i + 1}.xml`;
    const entry = zip.file(path);
    if (!entry) continue;
    const xml = await entry.async("string");
    // Shape ids in document order — the k-th id matches the k-th recorded
    // animation, because shapes are added to the slide in element order.
    let spids: string[] = [];
    try {
      const doc = new DOMParser().parseFromString(xml, "application/xml");
      spids = Array.from(doc.getElementsByTagName("*"))
        .filter((el) => ["sp", "pic", "graphicFrame", "cxnSp"].includes(el.localName ?? ""))
        .map((s) => {
          const cnv = Array.from(s.getElementsByTagName("*")).find((e) => e.localName === "cNvPr");
          return cnv?.getAttribute("id") ?? "";
        })
        .filter(Boolean);
    } catch {
      spids = [];
    }
    const anims = m.anims.slice(0, spids.length).map((a, k) => ({ ...a, spid: spids[k] }));
    const inject = transitionXml(m.transition) + entranceTimingXml(anims);
    if (!inject) continue;
    zip.file(path, xml.replace(/<\/p:sld>\s*$/, inject + "</p:sld>"));
  }
  const finalBlob = await zip.generateAsync({
    type: "blob",
    mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  });
  const url = URL.createObjectURL(finalBlob);
  const link = document.createElement("a");
  link.download = `${name || "positron"}-${Date.now()}.pptx`;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportMarkdown(name: string) {
  const { pages, designName } = useEditor.getState();
  const lines = [`# ${designName || name || "DiapoLab presentation"}`, ""];
  pages.forEach((page, index) => {
    lines.push(`## Slide ${index + 1}`, "");
    page.elements.forEach((element) => {
      if (element.type === "text") lines.push(element.text, "");
    });
  });
  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name || "positron"}-${Date.now()}.md`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function exportGIF(
  name: string,
  onProgress?: (current: number, total: number) => void,
): Promise<{ ext: "gif" }> {
  const { GIFEncoder, quantize, applyPalette } = await import("gifenc");
  const state = useEditor.getState();
  const { pages, canvasW, canvasH, designName } = state;
  if (pages.length === 0) throw new Error("No pages");

  // Capture at <= 1600px longest side since GIF frames are downscaled to <= 1280px.
  const shots = await captureAllPages("png", onProgress, {
    desiredPixelRatio: 1.5,
    maxDimension: 1600,
  });
  if (shots.length === 0) throw new Error("Capture failed");

  const images = await Promise.all(shots.map(loadImage));

  const MAX = 1280;
  const scale = Math.min(1, MAX / Math.max(canvasW, canvasH));
  const W = Math.round(canvasW * scale);
  const H = Math.round(canvasH * scale);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas 2D unavailable");

  const enc = GIFEncoder();
  for (let i = 0; i < images.length; i++) {
    onProgress?.(i + 1, images.length);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = solidFallback(pages[i].bgColor);
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(images[i], 0, 0, W, H);
    const { data } = ctx.getImageData(0, 0, W, H);
    const palette = quantize(data, 256, { format: "rgb565", oneBitAlpha: false });
    const index = applyPalette(data, palette, "rgb565");
    enc.writeFrame(index, W, H, {
      palette,
      delay: Math.max(200, Math.round((pages[i].duration || 3) * 1000)),
    });
    await new Promise((r) => setTimeout(r, 0));
  }
  enc.finish();

  const bytes = enc.bytes();
  const buf = new Uint8Array(bytes.length);
  buf.set(bytes);
  const blob = new Blob([buf.buffer as ArrayBuffer], { type: "image/gif" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${sanitizeFilename(name || designName)}-${Date.now()}.gif`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return { ext: "gif" };
}
