import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/motion.mjs";
import { u as useEditor, d as useSettings, r as resolveThreeScene, O as THREE_SCENE_PRESETS, a8 as isLightColor } from "./router-Bt8mFCgD.mjs";
import { C as CanvasElement, d as backgroundStyle, S as SlideThumbnail, p as pathFor, c as STROKE_ONLY_SHAPES, E as EVENODD_SHAPES } from "./SlideThumbnail-CHG_3Hm8.mjs";
import { W as WebGLRenderer, S as SRGBColorSpace, A as ACESFilmicToneMapping, P as PCFSoftShadowMap, a as Scene, C as Color, F as FogExp2, b as PerspectiveCamera, c as PMREMGenerator, R as RoomEnvironment, H as HemisphereLight, D as DirectionalLight, d as PointLight, e as CanvasTexture, f as CircleGeometry, M as MeshStandardMaterial, g as Mesh, h as PlaneGeometry, i as MeshBasicMaterial, G as Group, O as OctahedronGeometry, I as InstancedMesh, L as LatheGeometry, V as Vector2, T as TorusGeometry, j as CylinderGeometry, k as Object3D, B as BoxGeometry, l as RingGeometry, m as CatmullRomCurve3, n as Vector3, o as TubeGeometry, p as LinearMipmapLinearFilter, q as LinearFilter, r as MathUtils, E as ExtrudeGeometry, s as Shape, t as Path } from "../_libs/three.mjs";
import { p as playTransitionSound, g as getBarChromeProps, a as ColorPickerPopover } from "./bar-appearance-C5iDJQFx.mjs";
import { c5 as Ban, c6 as Blend, aV as Sparkles, bY as Zap, c7 as MoveLeft, aH as ArrowRight, c8 as MoveUp, C as ChevronDown, c9 as Cloudy, ca as RotateCw, cb as CircleDot, ax as SquareCenterlineDashedHorizontal, c as Undo2, cc as Waves, cd as Rocket, ce as StretchHorizontal, ay as SquareCenterlineDashedVertical, bO as Rotate3d, cf as Orbit, m as Layers, B as BookOpen, cg as GalleryHorizontalEnd, ch as Cuboid, b6 as Pyramid, ci as Rainbow, cj as Tornado, ck as PanelTop, cl as Aperture, bN as Box, aD as MonitorPlay, cm as Tv, cn as ScanLine, co as SquareSplitHorizontal, j as Shapes, cp as ZoomIn, af as LayoutGrid, ao as X, ab as EyeOff, ae as Eye, ac as ChevronLeft, ad as ChevronRight, cq as Pointer, cr as PenTool, aI as Eraser, a6 as Trash2, aa as FileText, cs as Pause, P as Play, ct as Repeat, a5 as MonitorOff, n as Palette, an as RotateCcw } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence } from "../_libs/framer-motion.mjs";
function contentKey(element) {
  if (element.type === "text") return "text:" + element.text.trim();
  if (element.type === "image") return "image:" + element.src;
  return void 0;
}
function matchMorphElements(outgoing, incoming) {
  const remaining = new Set(outgoing);
  const matches = /* @__PURE__ */ new Map();
  const assign = (target, source) => {
    if (!source) return;
    remaining.delete(source);
    matches.set(target.id, {
      x: source.x,
      y: source.y,
      w: source.width,
      h: source.height,
      rotation: source.rotation
    });
  };
  for (const target of incoming)
    assign(
      target,
      [...remaining].find((source) => source.id === target.id)
    );
  for (const target of incoming) {
    if (matches.has(target.id)) continue;
    const key = contentKey(target);
    if (key)
      assign(
        target,
        [...remaining].find((source) => contentKey(source) === key)
      );
  }
  for (const target of incoming) {
    if (!matches.has(target.id))
      assign(
        target,
        [...remaining].find((source) => source.type === target.type)
      );
  }
  return matches;
}
const THREE_TRANSITIONS = [
  "3d-cube",
  "3d-carousel",
  "3d-flip",
  "3d-fold",
  "3d-helix"
];
const THREE_TRANSITION_SET = new Set(THREE_TRANSITIONS);
function isThreeTransition(transition) {
  return !!transition && THREE_TRANSITION_SET.has(transition);
}
const GLITCH_TRANSITIONS = [
  "glitch",
  "glitch-rgb",
  "glitch-slice",
  "glitch-vhs",
  "tv",
  "neon"
];
const GLITCH_TRANSITION_SET = new Set(GLITCH_TRANSITIONS);
function isGlitchTransition(transition) {
  return !!transition && GLITCH_TRANSITION_SET.has(transition);
}
const TRANSITION_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "classic", label: "Classic" },
  { id: "glitch", label: "Glitch" },
  { id: "cinema", label: "Cinema" },
  { id: "3d", label: "3D" }
];
function getTransitionCategory(transition) {
  if (isThreeTransition(transition)) return "3d";
  if (isGlitchTransition(transition)) return "glitch";
  if (transition === "parallax-left" || transition === "parallax-up" || transition === "parallax-depth" || transition === "reveal" || transition === "shutter" || transition === "swirl" || transition === "warp" || transition === "prism" || transition === "origami" || transition === "cube") {
    return "cinema";
  }
  return "classic";
}
function getDefaultTransitionDurationMs(transition) {
  switch (transition) {
    case "none":
      return 0;
    case "fade":
      return 560;
    case "glitch":
    case "glitch-rgb":
    case "glitch-slice":
      return 640;
    case "glitch-vhs":
      return 740;
    case "tv":
    case "neon":
      return 780;
    case "morph":
      return 640;
    case "parallax-left":
    case "parallax-up":
    case "parallax-depth":
    case "swirl":
      return 860;
    case "3d-cube":
    case "3d-carousel":
    case "3d-flip":
    case "3d-fold":
    case "3d-helix":
      return 1250;
    default:
      return 740;
  }
}
function formatTransitionLabel(transition) {
  if (transition.startsWith("3d-")) {
    return `3D ${transition.slice(3).replaceAll("-", " ")}`;
  }
  if (transition === "tv") return "TV";
  if (transition === "glitch-rgb") return "RGB glitch";
  if (transition === "glitch-vhs") return "VHS glitch";
  if (transition === "glitch-slice") return "Slice glitch";
  return transition.replaceAll("-", " ");
}
const TRANSITION_OPTIONS = [
  "none",
  "fade",
  "slide",
  "zoom",
  "flip",
  "morph",
  "glitch",
  "glitch-rgb",
  "glitch-slice",
  "glitch-vhs",
  "tv",
  "neon",
  "cube",
  "blur",
  "parallax-left",
  "parallax-up",
  "parallax-depth",
  "reveal",
  "shutter",
  "swirl",
  "warp",
  "prism",
  "origami",
  "3d-cube",
  "3d-carousel",
  "3d-flip",
  "3d-fold",
  "3d-helix"
];
const TRANSITION_ICONS = {
  none: Ban,
  fade: Blend,
  slide: ArrowRight,
  zoom: ZoomIn,
  flip: SquareCenterlineDashedHorizontal,
  morph: Shapes,
  glitch: Zap,
  "glitch-rgb": SquareSplitHorizontal,
  "glitch-slice": ScanLine,
  "glitch-vhs": Tv,
  tv: MonitorPlay,
  neon: Sparkles,
  cube: Box,
  blur: Cloudy,
  "parallax-left": MoveLeft,
  "parallax-up": MoveUp,
  "parallax-depth": Layers,
  reveal: Aperture,
  shutter: PanelTop,
  swirl: Tornado,
  warp: Waves,
  prism: Rainbow,
  origami: Pyramid,
  "3d-cube": Cuboid,
  "3d-carousel": GalleryHorizontalEnd,
  "3d-flip": Rotate3d,
  "3d-fold": BookOpen,
  "3d-helix": Orbit
};
const ELEMENT_ANIMATION_OPTIONS = [
  { value: "none", label: "None", short: "None", icon: Ban },
  { value: "fade-up", label: "Fade Up", short: "Fade", icon: Blend },
  { value: "pop", label: "Pop Spring", short: "Pop", icon: Sparkles },
  { value: "glitch", label: "Digital Glitch", short: "Glitch", icon: Zap },
  { value: "move-left", label: "Move Left", short: "Left", icon: MoveLeft },
  { value: "move-right", label: "Move Right", short: "Right", icon: ArrowRight },
  { value: "move-up", label: "Move Up", short: "Rise", icon: MoveUp },
  { value: "move-down", label: "Move Down", short: "Drop", icon: ChevronDown },
  { value: "blur-in", label: "Blur In", short: "Blur", icon: Cloudy },
  { value: "spin-in", label: "Spin In", short: "Spin", icon: RotateCw },
  { value: "bounce-in", label: "Bounce In", short: "Bounce", icon: CircleDot },
  { value: "flip-in", label: "Flip In", short: "Flip", icon: SquareCenterlineDashedHorizontal },
  { value: "swing-in", label: "Swing In", short: "Swing", icon: Undo2 },
  { value: "wobble-in", label: "Wobble In", short: "Wobble", icon: Waves },
  { value: "slingshot-in", label: "Slingshot In", short: "Slingshot", icon: Rocket },
  { value: "flicker-in", label: "Neon Flicker", short: "Flicker", icon: Zap },
  { value: "stretch-in", label: "Stretch In", short: "Stretch", icon: StretchHorizontal },
  { value: "3d-flip-x", label: "3D Flip X", short: "3D Flip X", icon: SquareCenterlineDashedVertical },
  { value: "3d-flip-y", label: "3D Flip Y", short: "3D Flip Y", icon: SquareCenterlineDashedHorizontal },
  { value: "3d-tumble", label: "3D Tumble", short: "3D Tumble", icon: Rotate3d },
  { value: "3d-orbit-in", label: "3D Orbit In", short: "3D Orbit", icon: Orbit },
  { value: "3d-pop-depth", label: "3D Depth Pop", short: "3D Depth", icon: Layers }
];
const ELEMENT_ANIMATION_LABELS = ELEMENT_ANIMATION_OPTIONS.map(({ value, label }) => ({
  value,
  label
}));
const imageCache = /* @__PURE__ */ new Map();
const pendingLoads = /* @__PURE__ */ new Map();
function isSafeImageSrc(src) {
  if (!src) return false;
  if (src.startsWith("data:") || src.startsWith("blob:") || src.startsWith("/")) return true;
  try {
    const parsed = new URL(src, window.location.origin);
    return parsed.origin === window.location.origin;
  } catch {
    return false;
  }
}
function getCachedImage(src, onLoad) {
  if (!isSafeImageSrc(src)) return null;
  const cached = imageCache.get(src);
  if (cached) return cached.complete && cached.naturalWidth > 0 ? cached : null;
  if (!pendingLoads.has(src)) {
    const promise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        imageCache.set(src, img);
        pendingLoads.delete(src);
        onLoad?.();
        resolve(img);
      };
      img.onerror = () => {
        pendingLoads.delete(src);
        resolve(null);
      };
      img.src = src;
    });
    pendingLoads.set(src, promise);
  }
  return null;
}
function extractColorStops(expr) {
  const matches = expr.match(/#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)/g);
  return matches && matches.length > 0 ? matches : ["#ffffff", "#e2e8f0"];
}
function paintBackground(ctx, w, h, bgColor, bgImage, bgFit, onAsyncAsset) {
  const bg = typeof bgColor === "string" && bgColor ? bgColor : "#ffffff";
  if (bg.includes("radial-gradient(")) {
    const stops = extractColorStops(bg);
    const grad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.5,
      w * 0.05,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.72
    );
    stops.forEach(
      (c, idx) => grad.addColorStop(stops.length === 1 ? 0 : idx / (stops.length - 1), c)
    );
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  } else if (bg.includes("gradient(")) {
    const angleMatch = bg.match(/(-?\d+(?:\.\d+)?)deg/);
    const deg = angleMatch ? parseFloat(angleMatch[1]) : 135;
    const rad = (deg - 90) * Math.PI / 180;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.hypot(w, h) / 2;
    const grad = ctx.createLinearGradient(
      cx - Math.cos(rad) * r,
      cy - Math.sin(rad) * r,
      cx + Math.cos(rad) * r,
      cy + Math.sin(rad) * r
    );
    const stops = extractColorStops(bg);
    stops.forEach(
      (c, idx) => grad.addColorStop(stops.length === 1 ? 0 : idx / (stops.length - 1), c)
    );
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }
  if (bgImage) {
    const img = getCachedImage(bgImage, onAsyncAsset);
    if (img) {
      const iw = img.naturalWidth || w;
      const ih = img.naturalHeight || h;
      const scale = bgFit === "contain" ? Math.min(w / iw, h / ih) : Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    }
  }
}
function drawRoundedRectPath(ctx, x, y, w, h, radius) {
  const r = Math.max(0, Math.min(radius, Math.min(w, h) / 2));
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}
function drawWrappedText(ctx, text, w, h, fontSize, lineHeight, align) {
  const paragraphs = (text || "").split("\n");
  const lines = [];
  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > w && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    lines.push(current);
  }
  const step = fontSize * lineHeight;
  let y = Math.max(fontSize * 0.9, (h - lines.length * step) * 0.5 + fontSize * 0.85);
  if (lines.length * step > h * 0.85) {
    y = fontSize * 0.9;
  }
  ctx.textAlign = align;
  const x = align === "center" ? w / 2 : align === "right" ? w : 0;
  for (const line of lines) {
    if (y > h + fontSize) break;
    ctx.fillText(line, x, y, w);
    y += step;
  }
}
function paintElement(ctx, el, onAsyncAsset, options) {
  if (el.hidden || options?.hidePresentElements && el.hideInPresent) return;
  ctx.save();
  const cx = el.x + el.width / 2;
  const cy = el.y + el.height / 2;
  ctx.translate(cx, cy);
  if (el.rotation) ctx.rotate(el.rotation * Math.PI / 180);
  ctx.translate(-el.width / 2, -el.height / 2);
  const opacity = "opacity" in el && typeof el.opacity === "number" ? el.opacity : 1;
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
  if (el.type === "shape") {
    const fillStyle = el.gradient ? (() => {
      const rad = (el.gradient.angle - 90) * Math.PI / 180;
      const r = Math.hypot(el.width, el.height) / 2;
      const g = ctx.createLinearGradient(
        el.width / 2 - Math.cos(rad) * r,
        el.height / 2 - Math.sin(rad) * r,
        el.width / 2 + Math.cos(rad) * r,
        el.height / 2 + Math.sin(rad) * r
      );
      g.addColorStop(0, el.gradient.from);
      g.addColorStop(1, el.gradient.to);
      return g;
    })() : el.fill || "#2563eb";
    const d = pathFor(el.shape);
    if (d && typeof Path2D !== "undefined") {
      const strokeOnly = STROKE_ONLY_SHAPES.includes(el.shape);
      const evenOdd = EVENODD_SHAPES.includes(el.shape);
      ctx.save();
      ctx.scale(el.width / 100, el.height / 100);
      const path = new Path2D(d);
      if (!strokeOnly && el.fill !== "transparent") {
        ctx.fillStyle = fillStyle;
        ctx.fill(path, evenOdd ? "evenodd" : "nonzero");
      }
      const effectiveStroke = strokeOnly && (!el.stroke || el.stroke === "transparent" || el.strokeWidth <= 0) ? fillStyle : el.stroke;
      const effectiveStrokeWidth = strokeOnly && (el.strokeWidth <= 0 || !el.stroke || el.stroke === "transparent") ? 8 : el.strokeWidth;
      if (effectiveStrokeWidth > 0 && effectiveStroke && effectiveStroke !== "transparent") {
        ctx.strokeStyle = effectiveStroke;
        ctx.lineCap = strokeOnly ? "round" : "butt";
        ctx.lineJoin = strokeOnly ? "round" : "miter";
        ctx.lineWidth = effectiveStrokeWidth / Math.max(0.01, Math.min(el.width, el.height) / 100);
        ctx.stroke(path);
      }
      ctx.restore();
    } else if (el.shape === "circle") {
      ctx.beginPath();
      ctx.ellipse(el.width / 2, el.height / 2, el.width / 2, el.height / 2, 0, 0, Math.PI * 2);
      if (el.fill !== "transparent") {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (el.strokeWidth > 0 && el.stroke) {
        ctx.strokeStyle = el.stroke;
        ctx.lineWidth = el.strokeWidth;
        ctx.stroke();
      }
    } else {
      drawRoundedRectPath(ctx, 0, 0, el.width, el.height, el.cornerRadius ?? 0);
      if (el.fill !== "transparent") {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (el.strokeWidth > 0 && el.stroke) {
        ctx.strokeStyle = el.stroke;
        ctx.lineWidth = el.strokeWidth;
        ctx.stroke();
      }
    }
  } else if (el.type === "text") {
    const fontWeight = el.fontWeight || 500;
    const fontFamily = el.fontFamily || "Manrope, sans-serif";
    const fontSize = el.fontSize || 42;
    ctx.font = `${el.italic ? "italic " : ""}${fontWeight} ${fontSize}px ${fontFamily}`;
    if (el.gradient) {
      const grad = ctx.createLinearGradient(0, 0, el.width, el.height);
      grad.addColorStop(0, el.gradient.from);
      grad.addColorStop(1, el.gradient.to);
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = el.color || "#0f172a";
    }
    const text = el.textTransform === "uppercase" ? el.text.toUpperCase() : el.textTransform === "lowercase" ? el.text.toLowerCase() : el.text;
    drawWrappedText(
      ctx,
      text,
      el.width,
      el.height,
      fontSize,
      el.lineHeight ?? 1.2,
      el.align ?? "left"
    );
  } else if (el.type === "image") {
    const img = getCachedImage(el.src, onAsyncAsset);
    drawRoundedRectPath(ctx, 0, 0, el.width, el.height, el.cornerRadius ?? 0);
    ctx.save();
    ctx.clip();
    if (img) {
      const iw = img.naturalWidth || el.width;
      const ih = img.naturalHeight || el.height;
      const fit = el.fit ?? "cover";
      if (fit === "fill") {
        ctx.drawImage(img, 0, 0, el.width, el.height);
      } else {
        const s = fit === "contain" ? Math.min(el.width / iw, el.height / ih) : Math.max(el.width / iw, el.height / ih);
        const dw = iw * s;
        const dh = ih * s;
        ctx.drawImage(img, (el.width - dw) / 2, (el.height - dh) / 2, dw, dh);
      }
    } else {
      ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
      ctx.fillRect(0, 0, el.width, el.height);
    }
    ctx.restore();
  } else if (el.type === "button") {
    drawRoundedRectPath(ctx, 0, 0, el.width, el.height, el.cornerRadius ?? 14);
    ctx.fillStyle = el.bgColor || "#2563eb";
    ctx.fill();
    if (el.borderWidth > 0 && el.borderColor) {
      ctx.strokeStyle = el.borderColor;
      ctx.lineWidth = el.borderWidth;
      ctx.stroke();
    }
    ctx.fillStyle = el.fgColor || "#ffffff";
    ctx.font = `${el.fontWeight || 600} ${el.fontSize || 24}px ${el.fontFamily || "Manrope, sans-serif"}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(el.text || "Action", el.width / 2, el.height / 2, Math.max(20, el.width - 24));
  } else {
    drawRoundedRectPath(ctx, 0, 0, el.width, el.height, 18);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.fill();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#334155";
    ctx.font = `600 ${Math.max(18, Math.round(Math.min(el.width, el.height) * 0.14))}px Manrope, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(el.type.toUpperCase(), el.width / 2, el.height / 2);
  }
  ctx.restore();
}
function renderSlideToCanvas(page, canvasW, canvasH, targetW = 1024, targetH = Math.max(256, Math.round(targetW * canvasH / Math.max(1, canvasW))), onAsyncAsset, existingCanvas, options) {
  const canvas = existingCanvas ?? document.createElement("canvas");
  if (canvas.width !== targetW) canvas.width = targetW;
  if (canvas.height !== targetH) canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.save();
  ctx.clearRect(0, 0, targetW, targetH);
  const sx = targetW / Math.max(1, canvasW);
  const sy = targetH / Math.max(1, canvasH);
  ctx.scale(sx, sy);
  paintBackground(ctx, canvasW, canvasH, page?.bgColor, page?.bgImage, page?.bgFit, onAsyncAsset);
  if (page?.elements?.length) {
    for (const el of page.elements) {
      paintElement(ctx, el, onAsyncAsset, options);
    }
  }
  ctx.restore();
  return canvas;
}
function renderMiniPreviewSlide(variant, targetW = 512, targetH = 288) {
  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  if (variant === "outgoing") {
    const g = ctx.createLinearGradient(0, 0, targetW, targetH);
    g.addColorStop(0, "#f8fafc");
    g.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, targetW, targetH);
    drawRoundedRectPath(ctx, 38, 42, 74, 74, 18);
    ctx.fillStyle = "#94a3b8";
    ctx.fill();
    drawRoundedRectPath(ctx, 38, 138, 280, 22, 11);
    ctx.fillStyle = "#64748b";
    ctx.fill();
    drawRoundedRectPath(ctx, 38, 178, 195, 16, 8);
    ctx.fillStyle = "#cbd5e1";
    ctx.fill();
  } else {
    const g = ctx.createLinearGradient(0, 0, targetW, targetH);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#eff6ff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, targetW, targetH);
    drawRoundedRectPath(ctx, 38, 42, 76, 76, 18);
    ctx.fillStyle = "#2563eb";
    ctx.fill();
    drawRoundedRectPath(ctx, 38, 138, 310, 24, 12);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    drawRoundedRectPath(ctx, 38, 180, 210, 16, 8);
    ctx.fillStyle = "#93c5fd";
    ctx.fill();
  }
  return canvas;
}
const _vec3A = new Vector3();
const _dummy = new Object3D();
const _colorTmp = new Color();
function detectSoftwareWebGL() {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl = probeCanvas.getContext("webgl2") ?? probeCanvas.getContext("webgl");
    if (!gl) return true;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rawRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : "";
    const isSoftware = /SwiftShader|llvmpipe|Software Rasterizer|WARP/i.test(rawRenderer);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return isSoftware;
  } catch {
    return true;
  }
}
function cinemaEase(t) {
  const x = Math.max(0, Math.min(1, t));
  const quintic = x * x * x * (x * (x * 6 - 15) + 10);
  const sine = 0.5 - 0.5 * Math.cos(Math.PI * x);
  return quintic * 0.72 + sine * 0.28;
}
function paintStudioFloorCanvas(canvas, preset, floorHex, accentHex, isLightBg) {
  const size = canvas.width;
  const half = size / 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const base = new Color(floorHex);
  const center = base.clone().offsetHSL(0, 0, isLightBg ? 0.05 : 0.08);
  const mid = base.clone();
  const edge = base.clone().offsetHSL(0, 0, isLightBg ? -0.05 : -0.08);
  const grad = ctx.createRadialGradient(half, half, 16, half, half, size * 0.5);
  grad.addColorStop(0, `#${center.getHexString()}`);
  grad.addColorStop(0.55, `#${mid.getHexString()}`);
  grad.addColorStop(1, `#${edge.getHexString()}`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const accent = new Color(accentHex);
  const ar = Math.round(accent.r * 255);
  const ag = Math.round(accent.g * 255);
  const ab = Math.round(accent.b * 255);
  if (preset === "grid") {
    const step = 32;
    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${isLightBg ? 0.24 : 0.28})`;
    ctx.lineWidth = 1.25;
    for (let p = step; p < size; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.45)`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(half, half, 128, 0, Math.PI * 2);
    ctx.stroke();
  } else if (preset === "orbit") {
    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${isLightBg ? 0.25 : 0.28})`;
    ctx.lineWidth = 1.5;
    for (const r of [84, 134, 186, 228]) {
      ctx.beginPath();
      ctx.arc(half, half, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 36; i++) {
      const a = i / 36 * Math.PI * 2;
      const r0 = i % 3 === 0 ? 174 : 180;
      const r1 = 192;
      ctx.beginPath();
      ctx.moveTo(half + Math.cos(a) * r0, half + Math.sin(a) * r0);
      ctx.lineTo(half + Math.cos(a) * r1, half + Math.sin(a) * r1);
      ctx.stroke();
    }
  } else if (preset === "nebula" || preset === "aurora") {
    const glow = ctx.createRadialGradient(half, half, 8, half, half, 195);
    glow.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.28)`);
    glow.addColorStop(0.55, `rgba(${ar}, ${ag}, ${ab}, 0.08)`);
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.22)`;
    ctx.lineWidth = 1.4;
    for (const r of [90, 152, 212]) {
      ctx.beginPath();
      ctx.arc(half, half, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (preset === "monolith") {
    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${isLightBg ? 0.14 : 0.2})`;
    ctx.lineWidth = 1.5;
    for (let i = -3; i <= 3; i++) {
      const x = half + i * 64;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(half, half, 148, 0, Math.PI * 2);
    ctx.stroke();
  } else if (preset === "prism") {
    const glow = ctx.createRadialGradient(half, half, 10, half, half, 210);
    glow.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.16)`);
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.18)`;
    ctx.lineWidth = 1.25;
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(half + Math.cos(a) * 60, half + Math.sin(a) * 60);
      ctx.lineTo(half + Math.cos(a) * 240, half + Math.sin(a) * 240);
      ctx.stroke();
    }
  } else {
    ctx.strokeStyle = isLightBg ? `rgba(${ar}, ${ag}, ${ab}, 0.16)` : `rgba(${ar}, ${ag}, ${ab}, 0.2)`;
    ctx.lineWidth = 1.5;
    for (const r of [96, 158, 218]) {
      ctx.beginPath();
      ctx.arc(half, half, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}
function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size * 0.48);
    grad.addColorStop(0, "rgba(2, 6, 23, 0.62)");
    grad.addColorStop(0.45, "rgba(2, 6, 23, 0.28)");
    grad.addColorStop(1, "rgba(2, 6, 23, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
function createRoundedFrameShape(w, h, radius, holeInset) {
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw * 0.4, hh * 0.4);
  const outer = new Shape();
  outer.moveTo(-hw + r, -hh);
  outer.lineTo(hw - r, -hh);
  outer.quadraticCurveTo(hw, -hh, hw, -hh + r);
  outer.lineTo(hw, hh - r);
  outer.quadraticCurveTo(hw, hh, hw - r, hh);
  outer.lineTo(-hw + r, hh);
  outer.quadraticCurveTo(-hw, hh, -hw, hh - r);
  outer.lineTo(-hw, -hh + r);
  outer.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  const iw = Math.max(0.2, hw - holeInset);
  const ih = Math.max(0.2, hh - holeInset);
  const ir = Math.max(0.02, r - holeInset * 0.5);
  const hole = new Path();
  hole.moveTo(-iw + ir, -ih);
  hole.lineTo(iw - ir, -ih);
  hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
  hole.lineTo(iw, ih - ir);
  hole.quadraticCurveTo(iw, ih, iw - ir, ih);
  hole.lineTo(-iw + ir, ih);
  hole.quadraticCurveTo(-iw, ih, -iw, ih - ir);
  hole.lineTo(-iw, -ih + ir);
  hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
  outer.holes.push(hole);
  return outer;
}
function createCornerBracketShape(arm, thickness) {
  const s = new Shape();
  s.moveTo(0, 0);
  s.lineTo(arm, 0);
  s.lineTo(arm, thickness);
  s.lineTo(thickness, thickness);
  s.lineTo(thickness, arm);
  s.lineTo(0, arm);
  s.closePath();
  return s;
}
function createSlideAssembly(slideW, slideH, texture, config) {
  const group = new Group();
  const disposables = [];
  const isDark = !isLightColor(config.bgColor);
  const frameBorder = 0.085;
  const outerW = slideW + frameBorder * 2;
  const outerH = slideH + frameBorder * 2;
  const outerShape = createRoundedFrameShape(outerW, outerH, 0.09, frameBorder * 0.62);
  const chassisGeo = new ExtrudeGeometry(outerShape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 3,
    curveSegments: 8
  });
  chassisGeo.translate(0, 0, -0.0375);
  const chassisMat = new MeshStandardMaterial({
    color: new Color(config.frameColor),
    metalness: 0.84,
    roughness: 0.24
  });
  const chassisMesh = new Mesh(chassisGeo, chassisMat);
  chassisMesh.castShadow = true;
  chassisMesh.receiveShadow = true;
  group.add(chassisMesh);
  disposables.push(chassisGeo, chassisMat);
  const bezelShape = createRoundedFrameShape(
    outerW - frameBorder * 0.9,
    outerH - frameBorder * 0.9,
    0.055,
    frameBorder * 0.52
  );
  const bezelGeo = new ExtrudeGeometry(bezelShape, {
    depth: 0.04,
    bevelEnabled: false,
    curveSegments: 6
  });
  bezelGeo.translate(0, 0, -0.012);
  const bezelColor = new Color(config.frameColor).multiplyScalar(0.38);
  const bezelMat = new MeshStandardMaterial({
    color: bezelColor,
    metalness: 0.12,
    roughness: 0.76
  });
  const bezelMesh = new Mesh(bezelGeo, bezelMat);
  group.add(bezelMesh);
  disposables.push(bezelGeo, bezelMat);
  const faceGeo = new PlaneGeometry(slideW, slideH);
  const faceMat = new MeshStandardMaterial({
    map: texture,
    emissive: 16777215,
    emissiveMap: texture,
    emissiveIntensity: isDark ? 0.38 : 0.26,
    roughness: 0.42,
    metalness: 0.03
  });
  const faceMesh = new Mesh(faceGeo, faceMat);
  faceMesh.position.z = 0.022;
  faceMesh.receiveShadow = true;
  group.add(faceMesh);
  disposables.push(faceGeo, faceMat);
  const backGeo = new BoxGeometry(slideW + 0.05, slideH + 0.05, 0.03);
  const backColor = new Color(config.frameColor).multiplyScalar(0.68);
  const backMat = new MeshStandardMaterial({
    color: backColor,
    metalness: 0.48,
    roughness: 0.56
  });
  const backMesh = new Mesh(backGeo, backMat);
  backMesh.position.z = -0.022;
  backMesh.castShadow = true;
  group.add(backMesh);
  disposables.push(backGeo, backMat);
  const bracketGeo = new ExtrudeGeometry(createCornerBracketShape(0.24, 0.042), {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 8e-3,
    bevelSize: 6e-3,
    bevelSegments: 2
  });
  const bracketMat = new MeshStandardMaterial({
    color: new Color(config.accentColor),
    metalness: 0.86,
    roughness: 0.2
  });
  disposables.push(bracketGeo, bracketMat);
  const bx = outerW / 2 + 0.012;
  const by = outerH / 2 + 0.012;
  const corners = [
    { x: -bx, y: -by, rz: 0 },
    { x: bx, y: -by, rz: Math.PI / 2 },
    { x: bx, y: by, rz: Math.PI },
    { x: -bx, y: by, rz: -Math.PI / 2 }
  ];
  for (const c of corners) {
    const m = new Mesh(bracketGeo, bracketMat);
    m.position.set(c.x, c.y, 0.036);
    m.rotation.z = c.rz;
    group.add(m);
  }
  return {
    group,
    faceMaterial: faceMat,
    chassisMaterial: chassisMat,
    bezelMaterial: bezelMat,
    backMaterial: backMat,
    bracketMaterial: bracketMat,
    dispose: () => {
      for (const d of disposables) d.dispose();
    }
  };
}
class ThreeSlideStage {
  isSoftwareGl;
  container;
  sceneConfig;
  renderer;
  scene;
  camera;
  envRenderTarget;
  outgoingTex;
  incomingTex;
  floorCanvas;
  floorTex;
  shadowTex;
  hemiLight;
  keyLight;
  rimLight;
  backAccentLight;
  floorMesh;
  shadowMesh;
  shadowMat;
  pedestalGroup;
  plinthMat;
  ringMat;
  // Dedicated procedural environment motifs toggled smoothly by preset
  gyroGroup;
  gyroRings = [];
  gyroMat;
  pylonGroup;
  pylonMesh;
  pylonCapMesh;
  pylonBodyMat;
  pylonCapMat;
  monolithGroup;
  monolithBodyMat;
  monolithStripMat;
  dunesGroup;
  dunesMat;
  horizonHaloMat;
  auroraGroup;
  auroraMeshes = [];
  auroraMat;
  crystalsGroup;
  crystalShards = [];
  crystalMat;
  stageRig;
  outgoingPanel;
  incomingPanel;
  motes;
  moteMat;
  moteCount = 32;
  moteAngles;
  moteRadii;
  moteHeights;
  moteSpeeds;
  disposables = [];
  resizeObserver;
  transitionKind = "3d-cube";
  transitionDir = 1;
  slideAspect = 16 / 9;
  slideW = 3.55;
  slideH = 2;
  animDuration = 1.25;
  animElapsed = 0;
  playing = false;
  loopContinuously = false;
  completedNotified = false;
  callbacks;
  // Interactive camera orbit state (damped towards target)
  orbitYaw = 0;
  orbitPitch = 0;
  targetYaw = 0;
  targetPitch = 0;
  orbitZoom = 1;
  targetZoom = 1;
  dragging = false;
  lastPointerX = 0;
  lastPointerY = 0;
  interactive = false;
  // Smooth damped camera dolly & micro-motion
  cameraDolly = 0;
  targetCameraDolly = 0;
  // Frame pacing & coalesced demand rendering
  disposed = false;
  rafId = 0;
  timerId = 0;
  lastFrameMs = 0;
  skipNextDt = true;
  renderQueued = false;
  idleSpinTime = 0;
  constructor(container, outgoingCanvas, incomingCanvas, aspectRatio, theme = "studio-dark", callbacks = {}, initialSceneConfig) {
    this.container = container;
    this.sceneConfig = resolveThreeScene(initialSceneConfig, theme === "studio-light");
    this.callbacks = callbacks;
    this.slideAspect = Math.max(0.45, Math.min(2.6, aspectRatio || 16 / 9));
    this.slideH = 2.05;
    this.slideW = this.slideH * this.slideAspect;
    if (this.slideW > 3.85) {
      this.slideW = 3.85;
      this.slideH = this.slideW / this.slideAspect;
    }
    this.isSoftwareGl = detectSoftwareWebGL();
    const isLight = isLightColor(this.sceneConfig.bgColor);
    const width = Math.max(2, container.clientWidth);
    const height = Math.max(2, container.clientHeight);
    this.renderer = new WebGLRenderer({
      antialias: !this.isSoftwareGl,
      alpha: false,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = PCFSoftShadowMap;
    const dom = this.renderer.domElement;
    dom.style.width = "100%";
    dom.style.height = "100%";
    dom.style.display = "block";
    dom.style.touchAction = "none";
    container.appendChild(dom);
    this.scene = new Scene();
    this.scene.background = new Color(this.sceneConfig.bgColor);
    this.scene.fog = new FogExp2(this.sceneConfig.bgColor, isLight ? 0.042 : 0.054);
    this.camera = new PerspectiveCamera(40, width / height, 0.1, 60);
    this.camera.position.set(0, 0.18, 4.45);
    this.camera.lookAt(0, 0, 0);
    const pmremGenerator = new PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();
    this.hemiLight = new HemisphereLight(
      isLight ? 16777215 : 13097471,
      isLight ? 13358561 : 1976635,
      0.92
    );
    this.scene.add(this.hemiLight);
    this.keyLight = new DirectionalLight(16774374, 2.2);
    this.keyLight.position.set(3.6, 5.4, 4.8);
    if (!this.isSoftwareGl) {
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(1024, 1024);
      this.keyLight.shadow.bias = -5e-4;
      this.keyLight.shadow.normalBias = 0.02;
      this.keyLight.shadow.camera.near = 1;
      this.keyLight.shadow.camera.far = 16;
      this.keyLight.shadow.camera.left = -4;
      this.keyLight.shadow.camera.right = 4;
      this.keyLight.shadow.camera.top = 3;
      this.keyLight.shadow.camera.bottom = -3;
    }
    this.scene.add(this.keyLight);
    this.rimLight = new DirectionalLight(new Color(this.sceneConfig.accentColor), 1.25);
    this.rimLight.position.set(-4.2, 2.4, -3.5);
    this.scene.add(this.rimLight);
    this.backAccentLight = new PointLight(
      new Color(this.sceneConfig.accentColor),
      1.8,
      14,
      1.4
    );
    this.backAccentLight.position.set(0, 1.4, -3.4);
    this.scene.add(this.backAccentLight);
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const floorY = -this.slideH * 0.64 - 0.16;
    this.floorCanvas = document.createElement("canvas");
    this.floorCanvas.width = 512;
    this.floorCanvas.height = 512;
    paintStudioFloorCanvas(
      this.floorCanvas,
      this.sceneConfig.scenePreset,
      this.sceneConfig.floorColor,
      this.sceneConfig.accentColor,
      isLight
    );
    this.floorTex = new CanvasTexture(this.floorCanvas);
    this.floorTex.colorSpace = SRGBColorSpace;
    this.floorTex.anisotropy = maxAniso;
    this.floorTex.needsUpdate = true;
    const floorGeo = new CircleGeometry(10.5, 56);
    const floorMat = new MeshStandardMaterial({
      map: this.floorTex,
      roughness: 0.78,
      metalness: 0.08
    });
    this.floorMesh = new Mesh(floorGeo, floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.position.y = floorY;
    this.floorMesh.receiveShadow = true;
    this.scene.add(this.floorMesh);
    this.disposables.push(floorGeo, floorMat, this.floorTex);
    this.shadowTex = createContactShadowTexture();
    const shadowGeo = new PlaneGeometry(this.slideW * 1.45, 2.1);
    this.shadowMat = new MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isLight ? 0.34 : 0.78
    });
    this.shadowMesh = new Mesh(shadowGeo, this.shadowMat);
    this.shadowMesh.rotation.x = -Math.PI / 2;
    this.shadowMesh.position.y = floorY + 5e-3;
    this.scene.add(this.shadowMesh);
    this.disposables.push(shadowGeo, this.shadowMat, this.shadowTex);
    this.pedestalGroup = this.buildPedestal(floorY + 0.01, this.sceneConfig);
    this.scene.add(this.pedestalGroup);
    this.buildGyroGroup(this.sceneConfig);
    this.buildCyberPylons(floorY, this.sceneConfig);
    this.buildMonoliths(floorY, this.sceneConfig);
    this.buildSunsetDunes(floorY, this.sceneConfig);
    this.buildAuroraRibbons(this.sceneConfig);
    this.buildPrismCrystals(this.sceneConfig);
    this.outgoingTex = this.makeSlideTexture(outgoingCanvas, maxAniso);
    this.incomingTex = this.makeSlideTexture(incomingCanvas, maxAniso);
    this.stageRig = new Group();
    this.scene.add(this.stageRig);
    this.outgoingPanel = createSlideAssembly(
      this.slideW,
      this.slideH,
      this.outgoingTex,
      this.sceneConfig
    );
    this.incomingPanel = createSlideAssembly(
      this.slideW,
      this.slideH,
      this.incomingTex,
      this.sceneConfig
    );
    this.stageRig.add(this.outgoingPanel.group, this.incomingPanel.group);
    const moteGeo = new OctahedronGeometry(0.038, 0);
    this.moteMat = new MeshStandardMaterial({
      color: new Color(this.sceneConfig.accentColor),
      metalness: 0.85,
      roughness: 0.22,
      emissive: new Color(this.sceneConfig.accentColor),
      emissiveIntensity: 0.35
    });
    this.motes = new InstancedMesh(moteGeo, this.moteMat, this.moteCount);
    this.motes.frustumCulled = false;
    this.moteAngles = new Float32Array(this.moteCount);
    this.moteRadii = new Float32Array(this.moteCount);
    this.moteHeights = new Float32Array(this.moteCount);
    this.moteSpeeds = new Float32Array(this.moteCount);
    for (let i = 0; i < this.moteCount; i++) {
      this.moteAngles[i] = i / this.moteCount * Math.PI * 2;
      this.moteRadii[i] = 2.55 + i % 5 * 0.38;
      this.moteHeights[i] = (i % 7 - 3) * 0.36;
      this.moteSpeeds[i] = 0.22 + i % 4 * 0.09;
    }
    this.updateMotes(0);
    this.motes.computeBoundingSphere();
    this.scene.add(this.motes);
    this.disposables.push(moteGeo, this.moteMat);
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
    dom.addEventListener("pointerdown", this.onPointerDown);
    dom.addEventListener("dblclick", this.onDoubleClick);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("pointerup", this.onPointerUp);
    dom.addEventListener("wheel", this.onWheel, { passive: false });
    this.applySceneVisibilityAndLighting();
    this.applyTransitionPose(0);
    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }
    this.requestRender();
  }
  buildPedestal(yBase, config) {
    const group = new Group();
    const isLight = isLightColor(config.bgColor);
    const pts = [
      new Vector2(0.01, 0),
      new Vector2(1.42, 0),
      new Vector2(1.36, 0.045),
      new Vector2(1.12, 0.06),
      new Vector2(1.06, 0.09),
      new Vector2(0.01, 0.09)
    ];
    const plinthGeo = new LatheGeometry(pts, 48);
    this.plinthMat = new MeshStandardMaterial({
      color: new Color(config.floorColor).offsetHSL(0, 0, isLight ? -0.05 : 0.06),
      metalness: 0.42,
      roughness: 0.62
    });
    const plinth = new Mesh(plinthGeo, this.plinthMat);
    plinth.position.y = yBase;
    plinth.receiveShadow = true;
    group.add(plinth);
    const ringGeo = new TorusGeometry(1.18, 0.012, 12, 64);
    this.ringMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      metalness: 0.88,
      roughness: 0.2,
      emissive: new Color(config.accentColor),
      emissiveIntensity: isLight ? 0.28 : 0.55
    });
    const ring = new Mesh(ringGeo, this.ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = yBase + 0.075;
    group.add(ring);
    this.disposables.push(plinthGeo, this.plinthMat, ringGeo, this.ringMat);
    return group;
  }
  buildGyroGroup(config) {
    this.gyroGroup = new Group();
    this.gyroGroup.position.set(0, 0.05, -0.6);
    this.gyroMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      metalness: 0.88,
      roughness: 0.18,
      emissive: new Color(config.accentColor),
      emissiveIntensity: 0.32
    });
    this.disposables.push(this.gyroMat);
    const specs = [
      { r: 2.85, tube: 0.015, rx: Math.PI * 0.38, ry: 0.2 },
      { r: 3.35, tube: 0.018, rx: -Math.PI * 0.28, ry: -0.35 },
      { r: 3.9, tube: 0.014, rx: Math.PI * 0.48, ry: 0.55 }
    ];
    for (const s of specs) {
      const geo = new TorusGeometry(s.r, s.tube, 14, 96);
      const mesh = new Mesh(geo, this.gyroMat);
      mesh.rotation.set(s.rx, s.ry, 0);
      this.gyroRings.push(mesh);
      this.gyroGroup.add(mesh);
      this.disposables.push(geo);
    }
    this.scene.add(this.gyroGroup);
  }
  buildCyberPylons(floorY, config) {
    this.pylonGroup = new Group();
    const count = 10;
    const bodyGeo = new CylinderGeometry(0.11, 0.15, 1.5, 6);
    const capGeo = new CylinderGeometry(0.125, 0.125, 0.07, 6);
    this.pylonBodyMat = new MeshStandardMaterial({
      color: new Color(config.frameColor).multiplyScalar(0.65),
      metalness: 0.68,
      roughness: 0.36
    });
    this.pylonCapMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      metalness: 0.85,
      roughness: 0.18,
      emissive: new Color(config.accentColor),
      emissiveIntensity: 0.72
    });
    this.pylonMesh = new InstancedMesh(bodyGeo, this.pylonBodyMat, count);
    this.pylonCapMesh = new InstancedMesh(capGeo, this.pylonCapMat, count);
    this.pylonMesh.frustumCulled = false;
    this.pylonCapMesh.frustumCulled = false;
    for (let i = 0; i < count; i++) {
      const angle = Math.PI + (i / (count - 1) - 0.5) * Math.PI * 1.15;
      const radius = 4.35 + i % 2 * 0.65;
      const scaleH = 0.65 + i % 3 * 0.38;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius - 0.5;
      const h = 1.5 * scaleH;
      _dummy.position.set(x, floorY + h / 2, z);
      _dummy.rotation.set(0, angle, 0);
      _dummy.scale.set(1, scaleH, 1);
      _dummy.updateMatrix();
      this.pylonMesh.setMatrixAt(i, _dummy.matrix);
      _dummy.position.set(x, floorY + h + 0.04, z);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      this.pylonCapMesh.setMatrixAt(i, _dummy.matrix);
    }
    this.pylonMesh.instanceMatrix.needsUpdate = true;
    this.pylonCapMesh.instanceMatrix.needsUpdate = true;
    this.pylonGroup.add(this.pylonMesh, this.pylonCapMesh);
    this.scene.add(this.pylonGroup);
    this.disposables.push(bodyGeo, capGeo, this.pylonBodyMat, this.pylonCapMat);
  }
  buildMonoliths(floorY, config) {
    this.monolithGroup = new Group();
    const pillarGeo = new BoxGeometry(0.36, 3.1, 0.44);
    const stripGeo = new BoxGeometry(0.032, 2.75, 0.04);
    this.monolithBodyMat = new MeshStandardMaterial({
      color: new Color(config.frameColor).multiplyScalar(0.5),
      metalness: 0.25,
      roughness: 0.72
    });
    this.monolithStripMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      metalness: 0.85,
      roughness: 0.16,
      emissive: new Color(config.accentColor),
      emissiveIntensity: 0.78
    });
    const placements = [
      { x: -3.15, z: -2.15, ry: 0.28, sy: 0.92 },
      { x: -4.15, z: -3.35, ry: 0.42, sy: 1.12 },
      { x: -5.1, z: -4.6, ry: 0.52, sy: 0.85 },
      { x: 3.15, z: -2.15, ry: -0.28, sy: 0.92 },
      { x: 4.15, z: -3.35, ry: -0.42, sy: 1.12 },
      { x: 5.1, z: -4.6, ry: -0.52, sy: 0.85 }
    ];
    for (const p of placements) {
      const col = new Group();
      const body = new Mesh(pillarGeo, this.monolithBodyMat);
      body.castShadow = true;
      body.receiveShadow = true;
      col.add(body);
      const strip = new Mesh(stripGeo, this.monolithStripMat);
      strip.position.set(p.x < 0 ? 0.175 : -0.175, 0, 0.21);
      col.add(strip);
      const totalH = 3.1 * p.sy;
      col.scale.set(1, p.sy, 1);
      col.position.set(p.x, floorY + totalH / 2, p.z);
      col.rotation.y = p.ry;
      this.monolithGroup.add(col);
    }
    this.scene.add(this.monolithGroup);
    this.disposables.push(pillarGeo, stripGeo, this.monolithBodyMat, this.monolithStripMat);
  }
  buildSunsetDunes(floorY, config) {
    this.dunesGroup = new Group();
    const ridgeGeo = new RingGeometry(3.4, 9.6, 72, 12);
    ridgeGeo.rotateX(-Math.PI / 2);
    const pos = ridgeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.hypot(x, z);
      const t = Math.max(0, (dist - 3.4) / 6.2);
      const ridge = (Math.sin(x * 0.85 + z * 0.45) * 0.55 + Math.cos(z * 0.95 - x * 0.35) * 0.45 + 0.7) * t * 1.15;
      const frontFade = z > 1 ? Math.max(0.1, 1 - (z - 1) * 0.3) : 1;
      pos.setY(i, ridge * frontFade);
    }
    ridgeGeo.computeVertexNormals();
    this.dunesMat = new MeshStandardMaterial({
      color: new Color(config.floorColor),
      metalness: 0.12,
      roughness: 0.86,
      flatShading: true
    });
    const ridgeMesh = new Mesh(ridgeGeo, this.dunesMat);
    ridgeMesh.position.y = floorY + 0.01;
    ridgeMesh.receiveShadow = true;
    this.dunesGroup.add(ridgeMesh);
    const haloGeo = new TorusGeometry(2.85, 0.032, 14, 72, Math.PI * 1.15);
    this.horizonHaloMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      metalness: 0.7,
      roughness: 0.25,
      emissive: new Color(config.accentColor),
      emissiveIntensity: 0.85
    });
    const haloMesh = new Mesh(haloGeo, this.horizonHaloMat);
    haloMesh.position.set(0, floorY + 0.15, -3.5);
    haloMesh.rotation.z = -Math.PI * 0.075;
    this.dunesGroup.add(haloMesh);
    this.scene.add(this.dunesGroup);
    this.disposables.push(ridgeGeo, haloGeo, this.dunesMat, this.horizonHaloMat);
  }
  buildAuroraRibbons(config) {
    this.auroraGroup = new Group();
    this.auroraMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      emissive: new Color(config.accentColor),
      emissiveIntensity: 0.82,
      roughness: 0.35,
      metalness: 0.1,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    this.disposables.push(this.auroraMat);
    const curves = [
      new CatmullRomCurve3([
        new Vector3(-5.2, 1.4, -4.6),
        new Vector3(-2.1, 2.3, -4.1),
        new Vector3(1.5, 1.85, -3.8),
        new Vector3(5, 2.55, -4.7)
      ]),
      new CatmullRomCurve3([
        new Vector3(-4.6, 2.2, -5.2),
        new Vector3(-1, 1.55, -4.7),
        new Vector3(2.2, 2.35, -4.4),
        new Vector3(5.3, 1.7, -5.3)
      ]),
      new CatmullRomCurve3([
        new Vector3(-3.8, 0.85, -4.3),
        new Vector3(0, 1.45, -4.8),
        new Vector3(3.8, 1, -4.3)
      ])
    ];
    for (const c of curves) {
      const geo = new TubeGeometry(c, 56, 0.11, 10, false);
      const mesh = new Mesh(geo, this.auroraMat);
      mesh.scale.set(1, 2.1, 0.35);
      this.auroraMeshes.push(mesh);
      this.auroraGroup.add(mesh);
      this.disposables.push(geo);
    }
    this.scene.add(this.auroraGroup);
  }
  buildPrismCrystals(config) {
    this.crystalsGroup = new Group();
    const crystalGeo = new OctahedronGeometry(0.28, 0);
    this.crystalMat = new MeshStandardMaterial({
      color: new Color(config.accentColor),
      metalness: 0.84,
      roughness: 0.14,
      emissive: new Color(config.accentColor),
      emissiveIntensity: 0.22
    });
    this.disposables.push(crystalGeo, this.crystalMat);
    const count = 10;
    for (let i = 0; i < count; i++) {
      const angle = Math.PI + (i / (count - 1) - 0.5) * Math.PI * 1.1;
      const r = 3.55 + i % 3 * 0.55;
      const shard = new Mesh(crystalGeo, this.crystalMat);
      shard.position.set(Math.sin(angle) * r, (i % 4 - 1.5) * 0.42, Math.cos(angle) * r - 0.7);
      const s = 0.65 + i % 3 * 0.25;
      shard.scale.set(s * 0.65, s * 1.85, s * 0.65);
      shard.rotation.set(i % 3 * 0.25, angle, (i % 2 - 0.5) * 0.35);
      this.crystalShards.push(shard);
      this.crystalsGroup.add(shard);
    }
    this.scene.add(this.crystalsGroup);
  }
  applySceneVisibilityAndLighting() {
    const cfg = this.sceneConfig;
    const preset = cfg.scenePreset;
    const isLight = isLightColor(cfg.bgColor);
    this.floorMesh.visible = cfg.showFloor;
    this.shadowMesh.visible = cfg.showFloor;
    this.pedestalGroup.visible = cfg.showFloor && preset !== "void" && preset !== "nebula" && preset !== "aurora" && preset !== "horizon";
    const propsEnabled = preset !== "void" && preset !== "minimal" && preset !== "studio";
    this.gyroGroup.visible = propsEnabled && (preset === "orbit" || preset === "nebula");
    this.pylonGroup.visible = propsEnabled && preset === "grid";
    this.monolithGroup.visible = propsEnabled && preset === "monolith";
    this.dunesGroup.visible = propsEnabled && preset === "horizon";
    this.auroraGroup.visible = propsEnabled && preset === "aurora";
    this.crystalsGroup.visible = propsEnabled && preset === "prism";
    this.motes.visible = cfg.showParticles;
    if (preset === "horizon") {
      this.keyLight.color.set(16769469);
    } else if (preset === "aurora" || preset === "grid") {
      this.keyLight.color.set(14874367);
    } else if (preset === "minimal" || preset === "prism") {
      this.keyLight.color.set(16777215);
    } else {
      this.keyLight.color.set(16774374);
    }
    this.hemiLight.color.set(isLight ? 16777215 : 13097471);
    this.hemiLight.groundColor.set(isLight ? 13358561 : 1976635);
    this.rimLight.color.set(cfg.accentColor);
    this.backAccentLight.color.set(cfg.accentColor);
    this.backAccentLight.intensity = isLight ? 1.1 : 1.9;
  }
  makeSlideTexture(canvas, maxAniso) {
    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.minFilter = LinearMipmapLinearFilter;
    tex.magFilter = LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }
  setSceneConfig(patch, fallbackLight = false) {
    if (this.disposed) return;
    const next = resolveThreeScene(patch, fallbackLight);
    this.sceneConfig = next;
    const isLight = isLightColor(next.bgColor);
    _colorTmp.set(next.bgColor);
    if (this.scene.background instanceof Color) {
      this.scene.background.copy(_colorTmp);
    } else {
      this.scene.background = _colorTmp.clone();
    }
    if (this.scene.fog instanceof FogExp2) {
      this.scene.fog.color.copy(_colorTmp);
      this.scene.fog.density = isLight ? 0.042 : 0.054;
    }
    paintStudioFloorCanvas(
      this.floorCanvas,
      next.scenePreset,
      next.floorColor,
      next.accentColor,
      isLight
    );
    this.floorTex.needsUpdate = true;
    this.shadowMat.opacity = isLight ? 0.34 : 0.78;
    this.plinthMat.color.set(next.floorColor).offsetHSL(0, 0, isLight ? -0.05 : 0.06);
    this.ringMat.color.set(next.accentColor);
    this.ringMat.emissive.set(next.accentColor);
    this.ringMat.emissiveIntensity = isLight ? 0.28 : 0.55;
    this.gyroMat.color.set(next.accentColor);
    this.gyroMat.emissive.set(next.accentColor);
    this.pylonBodyMat.color.set(next.frameColor).multiplyScalar(0.65);
    this.pylonCapMat.color.set(next.accentColor);
    this.pylonCapMat.emissive.set(next.accentColor);
    this.monolithBodyMat.color.set(next.frameColor).multiplyScalar(0.5);
    this.monolithStripMat.color.set(next.accentColor);
    this.monolithStripMat.emissive.set(next.accentColor);
    this.dunesMat.color.set(next.floorColor);
    this.horizonHaloMat.color.set(next.accentColor);
    this.horizonHaloMat.emissive.set(next.accentColor);
    this.auroraMat.color.set(next.accentColor);
    this.auroraMat.emissive.set(next.accentColor);
    this.crystalMat.color.set(next.accentColor);
    this.crystalMat.emissive.set(next.accentColor);
    this.moteMat.color.set(next.accentColor);
    this.moteMat.emissive.set(next.accentColor);
    for (const panel of [this.outgoingPanel, this.incomingPanel]) {
      panel.chassisMaterial.color.set(next.frameColor);
      panel.bezelMaterial.color.set(next.frameColor).multiplyScalar(0.38);
      panel.backMaterial.color.set(next.frameColor).multiplyScalar(0.68);
      panel.bracketMaterial.color.set(next.accentColor);
      panel.faceMaterial.emissiveIntensity = isLight ? 0.26 : 0.38;
    }
    this.applySceneVisibilityAndLighting();
    this.requestRender();
  }
  updateTextures(outgoingCanvas, incomingCanvas) {
    if (this.disposed) return;
    if (outgoingCanvas) {
      this.outgoingTex.image = outgoingCanvas;
      this.outgoingTex.needsUpdate = true;
    }
    if (incomingCanvas) {
      this.incomingTex.image = incomingCanvas;
      this.incomingTex.needsUpdate = true;
    }
    this.requestRender();
  }
  setInteractive(enabled) {
    this.interactive = enabled;
    if (enabled) {
      this.startLoop();
    } else {
      this.targetYaw = 0;
      this.targetPitch = 0;
      this.targetZoom = 1;
      this.requestRender();
    }
  }
  setCameraPreset(preset) {
    if (preset === "front") {
      this.targetYaw = 0;
      this.targetPitch = 0;
      this.targetZoom = 1;
    } else if (preset === "hero") {
      this.targetYaw = -0.34;
      this.targetPitch = 0.14;
      this.targetZoom = 1.08;
    } else {
      this.targetYaw = 0.28;
      this.targetPitch = -0.14;
      this.targetZoom = 1.12;
    }
    this.startLoop();
  }
  resetCamera() {
    this.setCameraPreset("front");
  }
  playTransition(kind, options = {}) {
    this.transitionKind = kind;
    this.transitionDir = options.direction === -1 ? -1 : 1;
    this.animDuration = Math.max(0.5, options.duration ?? this.sceneConfig.duration ?? 1.25);
    this.loopContinuously = !!options.loop;
    this.animElapsed = 0;
    this.completedNotified = false;
    this.skipNextDt = true;
    this.lastFrameMs = performance.now();
    this.playing = true;
    this.applyTransitionPose(0);
    this.cameraDolly = this.targetCameraDolly;
    this.startLoop();
  }
  updateEnvironmentProps(timeSec) {
    if (this.gyroGroup.visible) {
      this.gyroRings.forEach((ring, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        ring.rotation.z = timeSec * (0.14 + idx * 0.06) * dir;
        ring.rotation.y += 0;
      });
    }
    if (this.auroraGroup.visible) {
      this.auroraMeshes.forEach((mesh, idx) => {
        mesh.position.y = Math.sin(timeSec * 0.65 + idx * 1.4) * 0.14;
        mesh.rotation.z = Math.sin(timeSec * 0.4 + idx) * 0.03;
      });
    }
    if (this.crystalsGroup.visible) {
      this.crystalShards.forEach((shard, idx) => {
        shard.rotation.y = timeSec * (0.28 + idx % 3 * 0.08) * (idx % 2 === 0 ? 1 : -1);
        shard.position.y = (idx % 4 - 1.5) * 0.42 + Math.sin(timeSec * 1.1 + idx * 0.9) * 0.09;
      });
    }
  }
  updateMotes(timeSec) {
    if (!this.motes.visible) return;
    for (let i = 0; i < this.moteCount; i++) {
      const angle = this.moteAngles[i] + timeSec * this.moteSpeeds[i];
      const r = this.moteRadii[i];
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r * 0.72 - 0.8;
      const y = this.moteHeights[i] + Math.sin(timeSec * 1.4 + i) * 0.08;
      _dummy.position.set(x, y, z);
      _dummy.rotation.set(timeSec * 0.7 + i, timeSec * 0.5 + i * 0.3, 0);
      const s = 0.75 + 0.35 * Math.sin(timeSec * 1.8 + i * 1.1);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      this.motes.setMatrixAt(i, _dummy.matrix);
    }
    this.motes.instanceMatrix.needsUpdate = true;
  }
  applyTransitionPose(rawProgress) {
    const t = Math.max(0, Math.min(1, rawProgress));
    const e = cinemaEase(t);
    const bell = Math.sin(e * Math.PI);
    this.targetCameraDolly = bell * 0.44;
    this.stageRig.position.set(0, 0, 0);
    this.stageRig.rotation.set(0, 0, 0);
    this.stageRig.scale.set(1, 1, 1);
    this.outgoingPanel.group.visible = true;
    this.incomingPanel.group.visible = true;
    this.outgoingPanel.group.position.set(0, 0, 0);
    this.outgoingPanel.group.rotation.set(0, 0, 0);
    this.outgoingPanel.group.scale.set(1, 1, 1);
    this.incomingPanel.group.position.set(0, 0, 0);
    this.incomingPanel.group.rotation.set(0, 0, 0);
    this.incomingPanel.group.scale.set(1, 1, 1);
    const w = this.slideW;
    const halfW = w / 2;
    const dir = this.transitionDir;
    if (this.transitionKind === "3d-cube") {
      this.outgoingPanel.group.position.set(0, 0, halfW);
      this.outgoingPanel.group.rotation.set(0, 0, 0);
      this.incomingPanel.group.position.set(dir * halfW, 0, 0);
      this.incomingPanel.group.rotation.set(0, dir * Math.PI / 2, 0);
      this.stageRig.position.set(0, bell * 0.04, -halfW - bell * 0.52);
      this.stageRig.rotation.y = -dir * e * (Math.PI / 2);
      this.stageRig.rotation.x = bell * 0.055;
    } else if (this.transitionKind === "3d-carousel") {
      const radius = w * 1.16;
      const span = Math.PI * 0.58;
      const outAngle = -dir * e * span;
      const inAngle = dir * (1 - e) * span;
      this.outgoingPanel.group.position.set(
        Math.sin(outAngle) * radius,
        bell * 0.05,
        Math.cos(outAngle) * radius - radius - bell * 0.14
      );
      this.outgoingPanel.group.rotation.y = outAngle * 0.88;
      this.outgoingPanel.group.scale.setScalar(1 - e * 0.16);
      this.incomingPanel.group.position.set(
        Math.sin(inAngle) * radius,
        0,
        Math.cos(inAngle) * radius - radius
      );
      this.incomingPanel.group.rotation.y = inAngle * 0.88;
      this.incomingPanel.group.scale.setScalar(0.84 + e * 0.16);
    } else if (this.transitionKind === "3d-flip") {
      const angle = dir * e * Math.PI;
      this.stageRig.position.set(0, bell * 0.05, -bell * 0.44);
      this.stageRig.rotation.y = angle;
      this.stageRig.rotation.x = bell * 0.085;
      this.outgoingPanel.group.position.set(0, 0, 0.048);
      this.outgoingPanel.group.rotation.y = 0;
      this.incomingPanel.group.position.set(0, 0, -0.048);
      this.incomingPanel.group.rotation.y = Math.PI;
    } else if (this.transitionKind === "3d-fold") {
      const outAngle = -dir * e * (Math.PI * 0.76);
      const outPivotX = -dir * (halfW + e * 0.78);
      this.outgoingPanel.group.position.set(
        outPivotX + dir * Math.cos(outAngle) * halfW,
        0,
        Math.sin(Math.abs(outAngle)) * -halfW * 0.35 - e * 1.25
      );
      this.outgoingPanel.group.rotation.y = outAngle;
      this.outgoingPanel.group.scale.setScalar(1 - e * 0.16);
      const inv = 1 - e;
      const inAngle = inv * 1.05;
      this.incomingPanel.group.position.set(
        dir * (halfW - Math.cos(inAngle) * halfW + inv * 0.24),
        0,
        -Math.sin(inAngle) * halfW - inv * 0.45
      );
      this.incomingPanel.group.rotation.y = -dir * inAngle;
      this.incomingPanel.group.scale.setScalar(0.92 + e * 0.08);
    } else if (this.transitionKind === "3d-helix") {
      const inv = 1 - e;
      this.outgoingPanel.group.position.set(
        -dir * Math.sin(e * Math.PI * 0.68) * 2.85,
        e * 0.62,
        -e * 2.75
      );
      this.outgoingPanel.group.rotation.set(e * 0.18, -dir * e * 1.32, dir * e * 0.1);
      this.outgoingPanel.group.scale.setScalar(Math.max(0.46, 1 - e * 0.48));
      this.incomingPanel.group.position.set(
        dir * Math.sin(inv * Math.PI * 0.68) * 2.85,
        -inv * 0.62,
        -inv * 2.75
      );
      this.incomingPanel.group.rotation.set(-inv * 0.2, dir * inv * 1.32, -dir * inv * 0.12);
      this.incomingPanel.group.scale.setScalar(0.52 + e * 0.48);
    }
  }
  handleResize() {
    if (this.disposed) return;
    const width = Math.max(2, this.container.clientWidth);
    const height = Math.max(2, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.requestRender();
  }
  onPointerDown = (e) => {
    if (!this.interactive && !this.loopContinuously) return;
    this.dragging = true;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.startLoop();
  };
  onDoubleClick = () => {
    if (!this.interactive) return;
    this.resetCamera();
  };
  onPointerMove = (e) => {
    if (!this.dragging) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.targetYaw = Math.max(-1.15, Math.min(1.15, this.targetYaw + dx * 6e-3));
    this.targetPitch = Math.max(-0.55, Math.min(0.65, this.targetPitch + dy * 5e-3));
    this.requestRender();
  };
  onPointerUp = () => {
    this.dragging = false;
  };
  onWheel = (e) => {
    if (!this.interactive) return;
    e.preventDefault();
    this.targetZoom = Math.max(0.68, Math.min(1.65, this.targetZoom * Math.exp(e.deltaY * 1e-3)));
    this.startLoop();
  };
  scheduleNextStep() {
    if (this.disposed) return;
    const gl = this.renderer.getContext();
    if (this.isSoftwareGl && typeof gl.fenceSync === "function") {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        this.timerId = window.setTimeout(this.tick, 16);
        return;
      }
      gl.flush();
      const poll = () => {
        if (this.disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
          gl.deleteSync(sync);
          this.timerId = window.setTimeout(this.tick, 0);
        } else {
          this.timerId = window.setTimeout(poll, 4);
        }
      };
      this.timerId = window.setTimeout(poll, 0);
    } else {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  }
  startLoop() {
    if (this.disposed) return;
    if (this.rafId || this.timerId) return;
    this.lastFrameMs = performance.now();
    this.scheduleNextStep();
  }
  requestRender() {
    if (this.disposed || this.renderQueued) return;
    if (this.rafId || this.timerId) return;
    this.renderQueued = true;
    window.requestAnimationFrame(() => {
      this.renderQueued = false;
      if (this.disposed) return;
      this.renderOnce(0.016);
    });
  }
  renderOnce(dt) {
    const orbitDamp = 1 - Math.exp(-10 * dt);
    const dollyDamp = 1 - Math.exp(-16 * dt);
    this.orbitYaw += (this.targetYaw - this.orbitYaw) * orbitDamp;
    this.orbitPitch += (this.targetPitch - this.orbitPitch) * orbitDamp;
    this.orbitZoom += (this.targetZoom - this.orbitZoom) * orbitDamp;
    this.cameraDolly += (this.targetCameraDolly - this.cameraDolly) * dollyDamp;
    const aspect = Math.max(0.4, this.camera.aspect);
    const vFovRad = MathUtils.degToRad(this.camera.fov);
    const halfV = this.slideH * 0.56;
    const halfH = this.slideW * 0.56 / aspect;
    const baseDist = Math.max(halfV / Math.tan(vFovRad / 2), halfH / Math.tan(vFovRad / 2)) * 1.12;
    const dist = baseDist * this.orbitZoom + this.cameraDolly;
    const pitchOffset = 0.06 + this.orbitPitch;
    _vec3A.set(
      Math.sin(this.orbitYaw) * Math.cos(pitchOffset) * dist,
      Math.sin(pitchOffset) * dist,
      Math.cos(this.orbitYaw) * Math.cos(pitchOffset) * dist
    );
    this.camera.position.copy(_vec3A);
    this.camera.lookAt(0, 0, 0);
    this.idleSpinTime += dt;
    this.updateMotes(this.idleSpinTime);
    this.updateEnvironmentProps(this.idleSpinTime);
    this.renderer.render(this.scene, this.camera);
  }
  tick = () => {
    this.rafId = 0;
    this.timerId = 0;
    if (this.disposed) return;
    const now = performance.now();
    let dt = Math.min(0.04, Math.max(1e-3, (now - this.lastFrameMs) / 1e3));
    this.lastFrameMs = now;
    if (this.skipNextDt) {
      this.skipNextDt = false;
      dt = 6e-3;
    }
    if (this.playing) {
      this.animElapsed += dt;
      let progress = this.animElapsed / this.animDuration;
      if (this.loopContinuously) {
        const cycle = this.animDuration + 0.85;
        const mod = this.animElapsed % cycle;
        progress = Math.min(1, mod / this.animDuration);
      } else if (progress >= 1) {
        progress = 1;
        this.playing = false;
        this.applyTransitionPose(1);
        this.callbacks.onProgress?.(1);
        if (!this.completedNotified) {
          this.completedNotified = true;
          this.callbacks.onTransitionComplete?.();
        }
      }
      if (this.playing) {
        this.applyTransitionPose(progress);
        this.callbacks.onProgress?.(progress);
      }
    }
    this.renderOnce(dt);
    const orbitSettled = !this.dragging && Math.abs(this.targetYaw - this.orbitYaw) < 1e-3 && Math.abs(this.targetPitch - this.orbitPitch) < 1e-3 && Math.abs(this.targetZoom - this.orbitZoom) < 1e-3 && Math.abs(this.targetCameraDolly - this.cameraDolly) < 1e-3;
    if (this.playing || this.interactive || !orbitSettled) {
      this.scheduleNextStep();
    }
  };
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.timerId) clearTimeout(this.timerId);
    this.resizeObserver.disconnect();
    const dom = this.renderer.domElement;
    dom.removeEventListener("pointerdown", this.onPointerDown);
    dom.removeEventListener("dblclick", this.onDoubleClick);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    dom.removeEventListener("wheel", this.onWheel);
    this.outgoingPanel.dispose();
    this.incomingPanel.dispose();
    this.outgoingTex.dispose();
    this.incomingTex.dispose();
    this.envRenderTarget.dispose();
    for (const d of this.disposables) d.dispose();
    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
function ThreeTransitionStage({
  mode,
  transition,
  outgoingPage,
  incomingPage,
  canvasW,
  canvasH,
  playTrigger,
  interactive = false,
  resetSignal = 0,
  cameraPreset,
  cameraPresetSignal = 0,
  sceneConfig,
  direction = 1,
  onTransitionComplete,
  className = ""
}) {
  const hostRef = reactExports.useRef(null);
  const stageRef = reactExports.useRef(null);
  const mountedRef = reactExports.useRef(false);
  const onCompleteRef = reactExports.useRef(onTransitionComplete);
  onCompleteRef.current = onTransitionComplete;
  const initialPropsRef = reactExports.useRef({
    mode,
    transition,
    outgoingPage,
    incomingPage,
    canvasW,
    canvasH,
    interactive,
    sceneConfig,
    direction
  });
  reactExports.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const init = initialPropsRef.current;
    const theme = init.mode === "mini" ? "studio-light" : "studio-dark";
    const aspect = Math.max(0.5, init.canvasW / Math.max(1, init.canvasH));
    const texW = init.mode === "mini" ? 512 : 1280;
    const texH = Math.max(256, Math.round(texW / aspect));
    let disposed = false;
    const buildCanvases = (onAsset) => {
      const useMiniDemo = init.mode === "mini" && !init.incomingPage;
      const texOpts = { hidePresentElements: init.mode === "present" };
      const outCanvas2 = useMiniDemo ? renderMiniPreviewSlide("outgoing", texW, texH) : renderSlideToCanvas(
        init.outgoingPage ?? init.incomingPage,
        init.canvasW,
        init.canvasH,
        texW,
        texH,
        onAsset,
        void 0,
        texOpts
      );
      const inCanvas2 = useMiniDemo ? renderMiniPreviewSlide("incoming", texW, texH) : renderSlideToCanvas(
        init.incomingPage,
        init.canvasW,
        init.canvasH,
        texW,
        texH,
        onAsset,
        void 0,
        texOpts
      );
      return { outCanvas: outCanvas2, inCanvas: inCanvas2 };
    };
    const refreshOnAsset = () => {
      if (disposed || !stageRef.current) return;
      const { outCanvas: outCanvas2, inCanvas: inCanvas2 } = buildCanvases();
      stageRef.current.updateTextures(outCanvas2, inCanvas2);
    };
    const { outCanvas, inCanvas } = buildCanvases(refreshOnAsset);
    const stage = new ThreeSlideStage(
      host,
      outCanvas,
      inCanvas,
      aspect,
      theme,
      {
        onTransitionComplete: () => onCompleteRef.current?.()
      },
      init.sceneConfig
    );
    stageRef.current = stage;
    mountedRef.current = true;
    stage.setInteractive(init.interactive || init.mode === "mini");
    stage.playTransition(init.transition, {
      duration: init.sceneConfig?.duration ?? (init.mode === "mini" ? 1.4 : 1.25),
      loop: init.mode === "mini",
      direction: init.direction
    });
    return () => {
      disposed = true;
      mountedRef.current = false;
      stageRef.current = null;
      stage.dispose();
    };
  }, []);
  reactExports.useEffect(() => {
    if (!mountedRef.current) return;
    const stage = stageRef.current;
    if (!stage) return;
    const aspect = Math.max(0.5, canvasW / Math.max(1, canvasH));
    const texW = mode === "mini" ? 512 : stage.isSoftwareGl ? 960 : 1280;
    const texH = Math.max(256, Math.round(texW / aspect));
    let cancelled = false;
    const refreshTextures = () => {
      if (cancelled || !stageRef.current) return;
      const useMiniDemo = mode === "mini" && !incomingPage;
      const texOpts = { hidePresentElements: mode === "present" };
      const outCanvas = useMiniDemo ? renderMiniPreviewSlide("outgoing", texW, texH) : renderSlideToCanvas(
        outgoingPage ?? incomingPage,
        canvasW,
        canvasH,
        texW,
        texH,
        refreshTextures,
        void 0,
        texOpts
      );
      const inCanvas = useMiniDemo ? renderMiniPreviewSlide("incoming", texW, texH) : renderSlideToCanvas(
        incomingPage,
        canvasW,
        canvasH,
        texW,
        texH,
        refreshTextures,
        void 0,
        texOpts
      );
      stageRef.current.updateTextures(outCanvas, inCanvas);
    };
    refreshTextures();
    return () => {
      cancelled = true;
    };
  }, [mode, outgoingPage, incomingPage, canvasW, canvasH]);
  const duration = sceneConfig?.duration;
  reactExports.useEffect(() => {
    if (!mountedRef.current) return;
    stageRef.current?.playTransition(transition, {
      duration: duration ?? (mode === "mini" ? 1.4 : 1.25),
      loop: mode === "mini",
      direction
    });
  }, [mode, transition, playTrigger, duration, direction]);
  reactExports.useEffect(() => {
    if (!mountedRef.current) return;
    stageRef.current?.setSceneConfig(sceneConfig, mode === "mini" && !sceneConfig);
  }, [sceneConfig, mode]);
  reactExports.useEffect(() => {
    stageRef.current?.setInteractive(interactive || mode === "mini");
  }, [interactive, mode]);
  reactExports.useEffect(() => {
    if (resetSignal > 0) {
      stageRef.current?.resetCamera();
    }
  }, [resetSignal]);
  reactExports.useEffect(() => {
    if (cameraPresetSignal > 0 && cameraPreset) {
      stageRef.current?.setCameraPreset(cameraPreset);
    }
  }, [cameraPreset, cameraPresetSignal]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      ref: hostRef,
      className,
      "aria-label": `Three.js ${transition.replace("3d-", "3D ")} stage`
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/ThreeTransitionStage.tsx",
      lineNumber: 215,
      columnNumber: 5
    },
    this
  );
}
function nextVisibleSlideIndex(pages, from, wrap = false) {
  for (let i = from + 1; i < pages.length; i++) {
    if (!pages[i]?.hiddenInPresent) return i;
  }
  if (wrap) {
    for (let i = 0; i < from; i++) {
      if (!pages[i]?.hiddenInPresent) return i;
    }
  }
  const hasAnyVisible = pages.some((p) => !p.hiddenInPresent);
  if (!hasAnyVisible) {
    if (from < pages.length - 1) return from + 1;
    if (wrap && pages.length > 1) return 0;
  }
  return null;
}
function prevVisibleSlideIndex(pages, from) {
  for (let i = from - 1; i >= 0; i--) {
    if (!pages[i]?.hiddenInPresent) return i;
  }
  const hasAnyVisible = pages.some((p) => !p.hiddenInPresent);
  if (!hasAnyVisible && from > 0) return from - 1;
  return null;
}
function firstVisibleSlideIndex(pages) {
  const idx = pages.findIndex((p) => !p.hiddenInPresent);
  return idx >= 0 ? idx : 0;
}
async function requestPresentationFullscreen(target = document.documentElement) {
  if (document.fullscreenElement) return true;
  if (!target.requestFullscreen) return false;
  try {
    await target.requestFullscreen({ navigationUI: "hide" });
    return true;
  } catch {
    return false;
  }
}
function PresentationMode() {
  const { presenting, setPresenting, pages, currentIndex, setCurrentPage, canvasW, canvasH } = useEditor();
  const wrapRef = reactExports.useRef(null);
  const [scale, setScale] = reactExports.useState(1);
  const [presenterOpen, setPresenterOpen] = reactExports.useState(false);
  const [stage3dOpen, setStage3dOpen] = reactExports.useState(false);
  const [stage3dKind, setStage3dKind] = reactExports.useState("3d-cube");
  const [stage3dPlayTrigger, setStage3dPlayTrigger] = reactExports.useState(0);
  const [stage3dResetSignal, setStage3dResetSignal] = reactExports.useState(0);
  const [stage3dSceneOverride, setStage3dSceneOverride] = reactExports.useState(null);
  const [threeTransition, setThreeTransition] = reactExports.useState(null);
  const [threeFadingOut, setThreeFadingOut] = reactExports.useState(false);
  const [elapsed, setElapsed] = reactExports.useState(0);
  const [replayEpoch, setReplayEpoch] = reactExports.useState(0);
  const [laserOn, setLaserOn] = reactExports.useState(false);
  const [laserTrail, setLaserTrail] = reactExports.useState([]);
  const [drawOn, setDrawOn] = reactExports.useState(false);
  const [inkColor, setInkColor] = reactExports.useState("#ef4444");
  const [inkStrokes, setInkStrokes] = reactExports.useState({});
  const [activeStroke, setActiveStroke] = reactExports.useState(null);
  const drawingInkRef = reactExports.useRef(false);
  const [curtain, setCurtain] = reactExports.useState("none");
  const [gridOverviewOpen, setGridOverviewOpen] = reactExports.useState(false);
  const [autoPlay, setAutoPlay] = reactExports.useState(false);
  const [autoPlaySec, setAutoPlaySec] = reactExports.useState(5);
  const [autoPlayLoop, setAutoPlayLoop] = reactExports.useState(true);
  const [zenMode, setZenMode] = reactExports.useState(false);
  const [displayMenuOpen, setDisplayMenuOpen] = reactExports.useState(false);
  const [idleHidden, setIdleHidden] = reactExports.useState(false);
  const idleTimerRef = reactExports.useRef(null);
  const {
    editorDark,
    barColor,
    barLiquidGlass,
    presentHideHud,
    setPresentHideHud,
    presentHide3dButton,
    setPresentHide3dButton,
    presentAutoHideHud,
    setPresentAutoHideHud,
    presentHideInk,
    setPresentHideInk,
    presentHideSlideCounter,
    setPresentHideSlideCounter
  } = useSettings();
  const prevGeomRef = reactExports.useRef(/* @__PURE__ */ new Map());
  const uiStateRef = reactExports.useRef({ curtain, displayMenuOpen, gridOverviewOpen, zenMode });
  uiStateRef.current = { curtain, displayMenuOpen, gridOverviewOpen, zenMode };
  const page = pages[currentIndex];
  reactExports.useEffect(
    () => useEditor.subscribe((next, previous) => {
      if (!next.presenting || !previous.presenting) {
        prevGeomRef.current = /* @__PURE__ */ new Map();
        return;
      }
      if (next.currentIndex === previous.currentIndex) return;
      const outgoing = previous.pages[previous.currentIndex];
      const incoming = next.pages[next.currentIndex];
      prevGeomRef.current = outgoing && incoming?.transition === "morph" ? matchMorphElements(outgoing.elements, incoming.elements) : /* @__PURE__ */ new Map();
    }),
    []
  );
  reactExports.useEffect(() => {
    if (!presenting) return;
    const fit = () => {
      const el = wrapRef.current;
      if (!el) return;
      setScale(Math.min(el.clientWidth / canvasW, el.clientHeight / canvasH));
    };
    fit();
    const obs = new ResizeObserver(fit);
    if (wrapRef.current) obs.observe(wrapRef.current);
    const onFsChange = () => {
      if (!document.fullscreenElement && useEditor.getState().presenting) {
        setPresenting(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      obs.disconnect();
      document.removeEventListener("fullscreenchange", onFsChange);
      document.body.style.overflow = prev;
      if (!useEditor.getState().presenting && document.fullscreenElement) {
        void document.exitFullscreen().catch(() => void 0);
      }
    };
  }, [presenting, canvasW, canvasH, setPresenting]);
  reactExports.useEffect(() => {
    if (!presenting) return;
    const onKey = (e) => {
      setIdleHidden(false);
      const ui = uiStateRef.current;
      if (e.key === "Escape") {
        if (ui.curtain !== "none") {
          setCurtain("none");
          return;
        }
        if (ui.displayMenuOpen) {
          setDisplayMenuOpen(false);
          return;
        }
        if (ui.gridOverviewOpen) {
          setGridOverviewOpen(false);
          return;
        }
        if (ui.zenMode) {
          setZenMode(false);
          return;
        }
        setPresenting(false);
      }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        const { currentIndex: i, pages: ps } = useEditor.getState();
        const nextIdx = nextVisibleSlideIndex(ps, i, false);
        if (nextIdx !== null) setCurrentPage(nextIdx);
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        const { currentIndex: i, pages: ps } = useEditor.getState();
        const prevIdx = prevVisibleSlideIndex(ps, i);
        if (prevIdx !== null) setCurrentPage(prevIdx);
      }
      if (e.key === "h" || e.key === "H") {
        e.preventDefault();
        setDisplayMenuOpen(false);
        setZenMode((z) => !z);
      }
      if (e.key === "p" || e.key === "P") {
        e.preventDefault();
        setPresenterOpen((o) => !o);
      }
      if (e.key === "l" || e.key === "L") {
        e.preventDefault();
        setLaserOn((v) => {
          if (!v) setDrawOn(false);
          return !v;
        });
      }
      if (e.key === "d" || e.key === "D") {
        e.preventDefault();
        setDrawOn((v) => {
          if (!v) setLaserOn(false);
          return !v;
        });
      }
      if (e.key === "c" || e.key === "C") {
        const st = useEditor.getState();
        const p = st.pages[st.currentIndex];
        if (p) {
          setInkStrokes((prev) => {
            const next = { ...prev };
            delete next[p.id];
            return next;
          });
        }
      }
      if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        setCurtain((c) => c === "black" ? "none" : "black");
      }
      if (e.key === "w" || e.key === "W") {
        e.preventDefault();
        setCurtain((c) => c === "white" ? "none" : "white");
      }
      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setGridOverviewOpen((v) => !v);
      }
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setReplayEpoch((n) => n + 1);
        setStage3dPlayTrigger((n) => n + 1);
        const cur = useEditor.getState().pages[useEditor.getState().currentIndex];
        if (cur?.transition && cur.transition !== "none") {
          playTransitionSound({
            isThreeD: isThreeTransition(cur.transition),
            isGlitch: isGlitchTransition(cur.transition)
          });
        }
      }
      if (e.key === "3") {
        e.preventDefault();
        setStage3dOpen((o) => !o);
      }
      if (/^[1-9]$/.test(e.key)) {
        const n = parseInt(e.key, 10) - 1;
        if (n < useEditor.getState().pages.length) setCurrentPage(n);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presenting, setCurrentPage, setPresenting]);
  reactExports.useEffect(() => {
    if (presenting) {
      setElapsed(0);
      setPresenterOpen(false);
      setStage3dOpen(false);
      setStage3dSceneOverride(null);
      setThreeTransition(null);
      setThreeFadingOut(false);
      setLaserOn(false);
      setLaserTrail([]);
      setDrawOn(false);
      setInkStrokes({});
      setActiveStroke(null);
      setCurtain("none");
      setGridOverviewOpen(false);
      setAutoPlay(false);
      setZenMode(false);
      setDisplayMenuOpen(false);
      setIdleHidden(false);
      const st = useEditor.getState();
      if (st.pages[st.currentIndex]?.hiddenInPresent) {
        const firstVis = firstVisibleSlideIndex(st.pages);
        if (firstVis !== st.currentIndex) st.setCurrentPage(firstVis);
      }
    }
  }, [presenting]);
  reactExports.useEffect(() => {
    if (!presenterOpen) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1e3);
    return () => clearInterval(t);
  }, [presenterOpen]);
  reactExports.useEffect(() => {
    if (!presenting || !presentAutoHideHud || presenterOpen || gridOverviewOpen || displayMenuOpen || drawOn || stage3dOpen || curtain !== "none") {
      setIdleHidden(false);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      return;
    }
    const arm = () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => setIdleHidden(true), 2400);
    };
    arm();
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };
  }, [
    presenting,
    presentAutoHideHud,
    presenterOpen,
    gridOverviewOpen,
    displayMenuOpen,
    drawOn,
    stage3dOpen,
    curtain
  ]);
  reactExports.useEffect(() => {
    if (!laserOn) {
      setLaserTrail([]);
      return;
    }
    const id = window.setInterval(() => {
      const cutoff = Date.now() - 340;
      setLaserTrail((prev) => prev.filter((pt) => pt.t >= cutoff));
    }, 32);
    return () => window.clearInterval(id);
  }, [laserOn]);
  reactExports.useEffect(() => {
    if (!presenting || !autoPlay || curtain !== "none" || gridOverviewOpen) return;
    const id = window.setInterval(() => {
      const { currentIndex: idx, pages: ps } = useEditor.getState();
      const nextIdx = nextVisibleSlideIndex(ps, idx, autoPlayLoop);
      if (nextIdx !== null) setCurrentPage(nextIdx);
      else setAutoPlay(false);
    }, autoPlaySec * 1e3);
    return () => window.clearInterval(id);
  }, [presenting, autoPlay, autoPlaySec, autoPlayLoop, curtain, gridOverviewOpen, setCurrentPage]);
  const [backdropIndex, setBackdropIndex] = reactExports.useState(null);
  const [navDir, setNavDir] = reactExports.useState(1);
  const prevIndexRef = reactExports.useRef(currentIndex);
  reactExports.useEffect(() => {
    if (prevIndexRef.current === currentIndex) return;
    const prevIndex = prevIndexRef.current;
    prevIndexRef.current = currentIndex;
    const dir = currentIndex < prevIndex ? -1 : 1;
    setNavDir(dir);
    const prev = pages[prevIndex];
    const incoming = pages[currentIndex];
    if (!incoming) {
      setBackdropIndex(null);
      setThreeTransition(null);
      return;
    }
    if (isThreeTransition(incoming.transition)) {
      setBackdropIndex(null);
      setStage3dKind(incoming.transition);
      setThreeFadingOut(false);
      playTransitionSound({ isThreeD: true });
      setThreeTransition({
        transition: incoming.transition,
        outgoingPage: prev,
        incomingPage: incoming,
        playTrigger: Date.now()
      });
      return;
    }
    if (stage3dOpen) {
      setBackdropIndex(null);
      setThreeFadingOut(false);
      playTransitionSound({ isThreeD: true });
      setThreeTransition({
        transition: stage3dKind,
        outgoingPage: prev,
        incomingPage: incoming,
        playTrigger: Date.now()
      });
      return;
    }
    setThreeTransition(null);
    if (!prev || !incoming.transition || incoming.transition === "morph" || incoming.transition === "none") {
      if (incoming.transition === "morph") {
        playTransitionSound({ isThreeD: false });
      }
      setBackdropIndex(null);
      return;
    }
    playTransitionSound({
      isThreeD: incoming.transition === "cube" || incoming.transition === "flip" || incoming.transition === "origami",
      isGlitch: isGlitchTransition(incoming.transition)
    });
    setBackdropIndex(prevIndex);
    const durMs = incoming.transitionDuration ? Math.round(incoming.transitionDuration * 1e3) : getDefaultTransitionDurationMs(incoming.transition);
    const t = setTimeout(() => setBackdropIndex(null), Math.max(360, durMs + 80));
    return () => clearTimeout(t);
  }, [currentIndex, pages, stage3dOpen, stage3dKind]);
  reactExports.useEffect(() => {
    if (!threeFadingOut) return;
    const t = setTimeout(() => {
      setThreeTransition(null);
      setThreeFadingOut(false);
    }, 440);
    return () => clearTimeout(t);
  }, [threeFadingOut]);
  const backdropPage = backdropIndex !== null ? pages[backdropIndex] : void 0;
  if (!presenting || !page) return null;
  const pageBgColor = typeof page.bgColor === "string" ? page.bgColor : "#ffffff";
  const backdropBgColor = backdropPage && typeof backdropPage.bgColor === "string" ? backdropPage.bgColor : "#ffffff";
  const morphing = page.transition === "morph";
  const isThree = isThreeTransition(page.transition);
  const transitionDurMs = page.transitionDuration ? Math.round(page.transitionDuration * 1e3) : getDefaultTransitionDurationMs(page.transition);
  const motionTransitionNames = /* @__PURE__ */ new Set(["fade", "tv", "neon", "prism", "origami", "cube"]);
  const transition = page.transition && page.transition !== "none" && !morphing && !isThree && !motionTransitionNames.has(page.transition) ? `slide-transition-${page.transition}` : "";
  const backdropExitClass = page.transition && page.transition !== "none" && !morphing && !isThree ? `slide-exit-${page.transition}` : "";
  const preset = transitionPreset(page.transition, navDir, transitionDurMs / 1e3);
  const showThreeCanvas = !!threeTransition || stage3dOpen;
  const activeThreeKind = stage3dOpen ? stage3dKind : threeTransition?.transition ?? (isThreeTransition(page.transition) ? page.transition : "3d-cube");
  const activeOutgoing = threeTransition?.outgoingPage ?? (currentIndex > 0 ? pages[currentIndex - 1] : pages[currentIndex + 1]);
  const activeIncoming = threeTransition?.incomingPage ?? page;
  const activeTrigger = stage3dOpen ? stage3dPlayTrigger : threeTransition?.playTrigger ?? 0;
  const prevSlideIdx = prevVisibleSlideIndex(pages, currentIndex);
  const nextSlideIdx = nextVisibleSlideIndex(pages, currentIndex, false);
  const hudHidden = presenterOpen || zenMode || presentHideHud || idleHidden;
  const stage3dHidden = !stage3dOpen && (zenMode || presentHide3dButton || idleHidden);
  const hiddenSlidesCount = pages.filter((p) => p.hiddenInPresent).length;
  const hiddenElsOnSlide = page.elements.filter((el) => el.hideInPresent).length;
  const anyHideOptionOn = zenMode || presentHideHud || presentHide3dButton || presentAutoHideHud || presentHideInk || presentHideSlideCounter;
  const wakeHud = () => {
    if (!presentAutoHideHud) return;
    if (idleHidden) setIdleHidden(false);
    if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
    if (!presenterOpen && !gridOverviewOpen && !displayMenuOpen && !drawOn && !stage3dOpen && curtain === "none") {
      idleTimerRef.current = window.setTimeout(() => setIdleHidden(true), 2400);
    }
  };
  const barChrome = getBarChromeProps(barColor, editorDark, barLiquidGlass && !showThreeCanvas);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      onPointerMove: wakeHud,
      onPointerDown: wakeHud,
      style: barChrome.style,
      className: `fixed inset-0 z-50 flex items-center justify-center overflow-hidden font-sans ${editorDark ? "editor-dark bg-[#090d16]" : "bg-[#e2e8f0]"} ${barChrome.className} ${idleHidden && !laserOn && !drawOn ? "cursor-none" : ""}`,
      children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { ref: wrapRef, className: "relative flex h-full w-full items-center justify-center", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: "relative shrink-0 shadow-2xl",
            style: {
              width: canvasW * scale,
              height: canvasH * scale,
              "--zoom-start": page.transitionZoom ?? 0.5
            },
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  className: "absolute left-0 top-0 overflow-hidden ring-1 ring-black/10",
                  style: {
                    width: canvasW,
                    height: canvasH,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left"
                  },
                  children: [
                    backdropPage && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        "aria-hidden": "true",
                        className: `pointer-events-none absolute left-0 top-0 h-full w-full overflow-hidden ${backdropExitClass}`,
                        style: {
                          width: canvasW,
                          height: canvasH,
                          "--tx-dir": navDir,
                          "--tx-dur": `${transitionDurMs}ms`,
                          ...backgroundStyle(backdropBgColor, backdropPage.bgImage, backdropPage.bgFit)
                        },
                        children: backdropPage.elements.filter((el) => !el.hidden && !el.hideInPresent).map((el) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CanvasElement, { element: el, scale, preview: true }, el.id, false, {
                          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                          lineNumber: 611,
                          columnNumber: 21
                        }, this))
                      },
                      `backdrop-${backdropIndex}-${currentIndex}`,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                        lineNumber: 594,
                        columnNumber: 15
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(AnimatePresence, { initial: true, mode: "sync", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      motion.div,
                      {
                        initial: preset.initial,
                        animate: preset.animate,
                        exit: { opacity: 1, transition: { duration: 0 } },
                        transition: preset.transition,
                        onClick: () => {
                          if (drawOn || laserOn) return;
                          if (displayMenuOpen) {
                            setDisplayMenuOpen(false);
                            return;
                          }
                          if (nextSlideIdx !== null) setCurrentPage(nextSlideIdx);
                        },
                        className: `absolute left-0 top-0 h-full w-full overflow-hidden ${drawOn ? "cursor-crosshair" : laserOn || idleHidden && !drawOn ? "cursor-none" : "cursor-pointer"} ${transition}`,
                        style: {
                          width: canvasW,
                          height: canvasH,
                          ...backgroundStyle(pageBgColor, page.bgImage, page.bgFit),
                          "--fit": scale,
                          "--tx-dir": navDir,
                          "--tx-dur": `${transitionDurMs}ms`,
                          transformStyle: "preserve-3d",
                          perspective: page.transition === "cube" ? 1200 : void 0,
                          transition: morphing ? "background-color 620ms ease" : void 0
                        },
                        children: [
                          page.elements.filter((el) => !el.hidden && !el.hideInPresent).map((el) => {
                            const geom = morphing ? prevGeomRef.current.get(el.id) : void 0;
                            return geom ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MorphItem, { element: el, prevGeom: geom, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CanvasElement, { element: el, scale, morph: true }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 657,
                              columnNumber: 25
                            }, this) }, el.id, false, {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 656,
                              columnNumber: 23
                            }, this) : (
                              // Elements with no morph match (new on this slide) keep
                              // their entrance animation even during a morph transition.
                              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                                CanvasElement,
                                {
                                  element: el,
                                  scale,
                                  replayEpoch
                                },
                                el.id,
                                false,
                                {
                                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                                  lineNumber: 662,
                                  columnNumber: 23
                                },
                                this
                              )
                            );
                          }),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(TransitionFx, { name: page.transition, durationSec: transitionDurMs / 1e3 }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                            lineNumber: 670,
                            columnNumber: 17
                          }, this)
                        ]
                      },
                      `slide-${currentIndex}-${page.transition ?? "none"}-${replayEpoch}`,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                        lineNumber: 616,
                        columnNumber: 15
                      },
                      this
                    ) }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 615,
                      columnNumber: 13
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 584,
                  columnNumber: 11
                },
                this
              ),
              (!presentHideInk || drawOn) && ((inkStrokes[page.id]?.length ?? 0) > 0 || activeStroke || drawOn) && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "svg",
                {
                  viewBox: `0 0 ${canvasW} ${canvasH}`,
                  onPointerDown: (e) => {
                    if (!drawOn) return;
                    e.stopPropagation();
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width * canvasW;
                    const y = (e.clientY - rect.top) / rect.height * canvasH;
                    drawingInkRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setActiveStroke({ color: inkColor, points: [{ x, y }] });
                  },
                  onPointerMove: (e) => {
                    if (!drawOn || !drawingInkRef.current) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width * canvasW;
                    const y = (e.clientY - rect.top) / rect.height * canvasH;
                    setActiveStroke(
                      (prev) => prev ? { ...prev, points: [...prev.points, { x, y }] } : null
                    );
                  },
                  onPointerUp: () => {
                    if (!drawingInkRef.current) return;
                    drawingInkRef.current = false;
                    if (activeStroke && activeStroke.points.length > 0) {
                      setInkStrokes((prev) => ({
                        ...prev,
                        [page.id]: [...prev[page.id] ?? [], activeStroke]
                      }));
                    }
                    setActiveStroke(null);
                  },
                  className: `absolute left-0 top-0 z-20 size-full ${drawOn ? "pointer-events-auto cursor-crosshair touch-none" : "pointer-events-none"}`,
                  children: [...inkStrokes[page.id] ?? [], ...activeStroke ? [activeStroke] : []].map(
                    (stroke, sIdx) => {
                      const d = stroke.points.map(
                        (pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
                      ).join(" ");
                      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "path",
                        {
                          d,
                          fill: "none",
                          stroke: stroke.color,
                          strokeWidth: Math.max(4, Math.round(canvasW * 4e-3)),
                          strokeLinecap: "round",
                          strokeLinejoin: "round"
                        },
                        sIdx,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                          lineNumber: 722,
                          columnNumber: 23
                        },
                        this
                      );
                    }
                  )
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 678,
                  columnNumber: 15
                },
                this
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 574,
            columnNumber: 9
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
          lineNumber: 573,
          columnNumber: 7
        }, this),
        laserOn && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            onPointerMove: (e) => {
              setLaserTrail((prev) => [
                ...prev.slice(-18),
                { x: e.clientX, y: e.clientY, t: Date.now() }
              ]);
            },
            className: "fixed inset-0 z-[45] cursor-none",
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { className: "pointer-events-none size-full", children: [
              laserTrail.length > 1 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "path",
                {
                  d: laserTrail.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" "),
                  fill: "none",
                  stroke: "rgba(239,68,68,0.45)",
                  strokeWidth: "5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 752,
                  columnNumber: 15
                },
                this
              ),
              laserTrail.length > 0 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "circle",
                  {
                    cx: laserTrail[laserTrail.length - 1].x,
                    cy: laserTrail[laserTrail.length - 1].y,
                    r: "14",
                    fill: "rgba(239,68,68,0.22)"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 763,
                    columnNumber: 17
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "circle",
                  {
                    cx: laserTrail[laserTrail.length - 1].x,
                    cy: laserTrail[laserTrail.length - 1].y,
                    r: "6",
                    fill: "#ef4444"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 769,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 762,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 750,
              columnNumber: 11
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 741,
            columnNumber: 9
          },
          this
        ),
        showThreeCanvas && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: `fixed inset-0 z-30 transition-opacity duration-[440ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${threeFadingOut && !stage3dOpen ? "pointer-events-none opacity-0" : "opacity-100"}`,
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              ThreeTransitionStage,
              {
                mode: "present",
                transition: activeThreeKind,
                outgoingPage: activeOutgoing,
                incomingPage: activeIncoming,
                canvasW,
                canvasH,
                playTrigger: activeTrigger,
                interactive: stage3dOpen,
                resetSignal: stage3dResetSignal,
                direction: navDir,
                sceneConfig: stage3dOpen && stage3dSceneOverride ? stage3dSceneOverride : activeIncoming.transitionDuration ? {
                  ...resolveThreeScene(activeIncoming.threeScene),
                  duration: activeIncoming.transitionDuration
                } : activeIncoming.threeScene,
                onTransitionComplete: () => {
                  if (!stage3dOpen) setThreeFadingOut(true);
                },
                className: "h-full w-full"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 787,
                columnNumber: 11
              },
              this
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 782,
            columnNumber: 9
          },
          this
        ),
        curtain !== "none" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => setCurtain("none"),
            className: `fixed inset-0 z-[70] flex flex-col items-center justify-center gap-2 transition ${curtain === "black" ? "bg-black text-white/40" : "bg-white text-slate-400"}`,
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium tracking-wide", children: [
              "Click anywhere or press ",
              curtain === "black" ? "B" : "W",
              " / Esc to resume"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 825,
              columnNumber: 11
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 818,
            columnNumber: 9
          },
          this
        ),
        gridOverviewOpen && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            onClick: () => setGridOverviewOpen(false),
            className: `fixed inset-0 z-[65] flex flex-col p-6 ${editorDark ? "bg-slate-950/85 text-slate-100" : "bg-slate-900/45 text-slate-900"}`,
            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                onClick: (e) => e.stopPropagation(),
                className: `mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-hidden rounded-xl border shadow-2xl ${editorDark ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900"}`,
                children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "div",
                    {
                      className: `flex items-center justify-between border-b px-5 py-3.5 ${editorDark ? "border-slate-800" : "border-slate-200"}`,
                      children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex items-center gap-2 text-sm font-semibold", children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-4 text-blue-600" }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                            lineNumber: 853,
                            columnNumber: 17
                          }, this),
                          "Jump to slide",
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "span",
                            {
                              className: `font-mono text-xs font-normal tabular-nums ${editorDark ? "text-slate-400" : "text-slate-500"}`,
                              children: [
                                "(",
                                pages.length,
                                " slides)"
                              ]
                            },
                            void 0,
                            true,
                            {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 855,
                              columnNumber: 17
                            },
                            this
                          )
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                          lineNumber: 852,
                          columnNumber: 15
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                          "button",
                          {
                            type: "button",
                            onClick: () => setGridOverviewOpen(false),
                            "aria-label": "Close overview",
                            className: `grid size-8 place-items-center rounded-md transition ${editorDark ? "text-slate-400 hover:bg-slate-800 hover:text-slate-100" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`,
                            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(X, { className: "size-4" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 873,
                              columnNumber: 17
                            }, this)
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                            lineNumber: 863,
                            columnNumber: 15
                          },
                          this
                        )
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 847,
                      columnNumber: 13
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid flex-1 grid-cols-2 gap-4 overflow-y-auto p-5 sm:grid-cols-3 md:grid-cols-4", children: pages.map((p, idx) => {
                    const active = idx === currentIndex;
                    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        role: "button",
                        tabIndex: 0,
                        onClick: () => {
                          setCurrentPage(idx);
                          setGridOverviewOpen(false);
                        },
                        onKeyDown: (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setCurrentPage(idx);
                            setGridOverviewOpen(false);
                          }
                        },
                        className: `group relative cursor-pointer overflow-hidden rounded-lg border p-1.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${active ? "border-blue-600 bg-blue-500/10 ring-1 ring-blue-600/30" : editorDark ? "border-slate-700/80 bg-slate-800/50 hover:border-slate-600" : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white"}`,
                        children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "relative aspect-video w-full overflow-hidden rounded-md bg-white", children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            SlideThumbnail,
                            {
                              page: p,
                              canvasW,
                              canvasH,
                              className: "h-full w-full"
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 904,
                              columnNumber: 23
                            },
                            this
                          ),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "span",
                            {
                              className: `absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${active ? "bg-blue-600 text-white" : "bg-slate-900/80 text-white"}`,
                              children: idx + 1
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 910,
                              columnNumber: 23
                            },
                            this
                          ),
                          p.hiddenInPresent && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "absolute right-1.5 top-1.5 flex items-center gap-1 rounded bg-amber-600 px-1.5 py-0.5 text-[10px] font-medium text-white", children: [
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(EyeOff, { className: "size-2.5" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 919,
                              columnNumber: 27
                            }, this),
                            "Hidden"
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                            lineNumber: 918,
                            columnNumber: 25
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                          lineNumber: 903,
                          columnNumber: 21
                        }, this)
                      },
                      p.id,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                        lineNumber: 880,
                        columnNumber: 19
                      },
                      this
                    );
                  }) }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 876,
                    columnNumber: 13
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 839,
                columnNumber: 11
              },
              this
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 833,
            columnNumber: 9
          },
          this
        ),
        !presenterOpen && hudHidden && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => {
              setZenMode(false);
              if (presentHideHud) setPresentHideHud(false);
              setIdleHidden(false);
            },
            title: "Show presenter controls (H)",
            "aria-label": "Show presenter controls",
            className: "studio-dock fixed bottom-4 left-4 z-[55] flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium opacity-0 transition hover:opacity-100 focus-visible:opacity-100",
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Eye, { className: "size-3.5 text-blue-600" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 945,
                columnNumber: 11
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Show controls" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 946,
                columnNumber: 11
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 934,
            columnNumber: 9
          },
          this
        ),
        !hudHidden && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "studio-dock fixed bottom-4 left-4 z-[55] flex flex-wrap items-center gap-0.5 px-2 py-1", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              disabled: prevSlideIdx === null,
              onClick: () => prevSlideIdx !== null && setCurrentPage(prevSlideIdx),
              title: "Previous slide",
              className: "grid size-7 place-items-center rounded-md disabled:opacity-35",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronLeft, { className: "size-4" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 960,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 953,
              columnNumber: 11
            },
            this
          ),
          !presentHideSlideCounter && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              className: `px-1.5 font-mono text-[11px] font-medium tabular-nums ${editorDark ? "text-slate-300" : "text-slate-600"}`,
              children: [
                currentIndex + 1,
                "/",
                pages.length
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 963,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              disabled: nextSlideIdx === null,
              onClick: () => nextSlideIdx !== null && setCurrentPage(nextSlideIdx),
              title: "Next slide",
              className: "grid size-7 place-items-center rounded-md disabled:opacity-35",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronRight, { className: "size-4" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 978,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 971,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `mx-1 h-4 w-px ${editorDark ? "bg-slate-700" : "bg-slate-200"}` }, void 0, false, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 980,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => {
                setLaserOn((v) => !v);
                setDrawOn(false);
              },
              title: "Laser pointer (L)",
              className: `grid size-7 place-items-center rounded-md ${laserOn ? "!bg-rose-600 !text-white" : ""}`,
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Pointer, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 992,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 981,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => {
                setDrawOn((v) => !v);
                setLaserOn(false);
              },
              title: "Draw ink on slide (D)",
              className: `grid size-7 place-items-center rounded-md ${drawOn ? "!bg-blue-600 !text-white" : ""}`,
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PenTool, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1005,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 994,
              columnNumber: 11
            },
            this
          ),
          drawOn && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              ColorPickerPopover,
              {
                value: inkColor,
                onChange: setInkColor,
                swatches: [
                  "#ef4444",
                  "#3b82f6",
                  "#10b981",
                  "#f59e0b",
                  "#a855f7",
                  "#ffffff",
                  "#0f172a"
                ],
                dark: editorDark,
                side: "top",
                align: "center",
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "button",
                  {
                    type: "button",
                    title: "Pen color",
                    className: `mx-0.5 size-5 rounded-md border ${editorDark ? "border-slate-500" : "border-slate-300"}`,
                    style: { backgroundColor: inkColor }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 1025,
                    columnNumber: 17
                  },
                  this
                )
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1009,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                type: "button",
                onClick: () => setInkStrokes((prev) => ({
                  ...prev,
                  [page.id]: (prev[page.id] ?? []).slice(0, -1)
                })),
                title: "Undo last stroke",
                className: "grid size-7 place-items-center rounded-md",
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Eraser, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1045,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1034,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                type: "button",
                onClick: () => setInkStrokes((prev) => {
                  const next = { ...prev };
                  delete next[page.id];
                  return next;
                }),
                title: "Clear slide ink (C)",
                className: "grid size-7 place-items-center rounded-md hover:!text-rose-600",
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Trash2, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1059,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1047,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1008,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `mx-1 h-4 w-px ${editorDark ? "bg-slate-700" : "bg-slate-200"}` }, void 0, false, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1063,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setGridOverviewOpen(true),
              title: "Slide overview grid (G)",
              className: "grid size-7 place-items-center rounded-md",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1070,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1064,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setPresenterOpen(true),
              title: "Presenter notes & timer (P)",
              className: "grid size-7 place-items-center rounded-md",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(FileText, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1078,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1072,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setAutoPlay((v) => !v),
              title: autoPlay ? "Pause auto-play" : "Start auto-play slideshow",
              className: `flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium ${autoPlay ? "!bg-emerald-600 !text-white" : ""}`,
              children: [
                autoPlay ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Pause, { className: "size-3" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1088,
                  columnNumber: 25
                }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Play, { className: "size-3 fill-current" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1088,
                  columnNumber: 56
                }, this),
                autoPlay && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-[10px] tabular-nums", children: [
                  autoPlaySec,
                  "s"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1089,
                  columnNumber: 26
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1080,
              columnNumber: 11
            },
            this
          ),
          autoPlay && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                type: "button",
                onClick: () => {
                  const steps = [3, 5, 8, 12];
                  setAutoPlaySec(steps[(steps.indexOf(autoPlaySec) + 1) % steps.length]);
                },
                title: "Cycle auto-play interval",
                className: "rounded-md px-1.5 py-0.5 font-mono text-[11px]",
                children: "Pace"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1093,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                type: "button",
                onClick: () => setAutoPlayLoop((v) => !v),
                title: autoPlayLoop ? "Loop slideshow on" : "Loop slideshow off",
                className: `grid size-7 place-items-center rounded-md ${autoPlayLoop ? editorDark ? "!text-emerald-400" : "!text-emerald-600" : "opacity-50"}`,
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Repeat, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1116,
                  columnNumber: 17
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1104,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1092,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setCurtain((c) => c === "black" ? "none" : "black"),
              title: "Blackout screen (B)",
              className: "grid size-7 place-items-center rounded-md",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MonitorOff, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1126,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1120,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "relative", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                type: "button",
                onClick: () => setDisplayMenuOpen((o) => !o),
                title: "Display & hide options (H for clean screen)",
                "aria-label": "Display & hide options",
                "aria-expanded": displayMenuOpen,
                className: `relative grid size-7 place-items-center rounded-md ${displayMenuOpen ? "!bg-blue-600 !text-white" : anyHideOptionOn ? editorDark ? "!bg-blue-500/20 !text-blue-300" : "!bg-blue-50 !text-blue-700" : ""}`,
                children: anyHideOptionOn ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(EyeOff, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1145,
                  columnNumber: 34
                }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Eye, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1145,
                  columnNumber: 68
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1129,
                columnNumber: 13
              },
              this
            ),
            displayMenuOpen && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                className: `absolute bottom-full left-0 z-[65] mb-2.5 w-72 rounded-xl border p-1.5 text-xs shadow-xl ${editorDark ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-800"}`,
                children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between px-2.5 py-1.5", children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-semibold", children: "Hide in present mode" }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1156,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "span",
                      {
                        className: `font-mono text-[10px] ${editorDark ? "text-slate-400" : "text-slate-500"}`,
                        children: "H = Clean UI"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                        lineNumber: 1157,
                        columnNumber: 19
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 1155,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: `my-1 h-px ${editorDark ? "bg-slate-800" : "bg-slate-100"}` }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 1165,
                    columnNumber: 17
                  }, this),
                  [
                    {
                      label: "Clean screen (hide all UI)",
                      hint: "H",
                      checked: zenMode,
                      toggle: () => {
                        setDisplayMenuOpen(false);
                        setZenMode((z) => !z);
                      }
                    },
                    {
                      label: "Auto-hide controls when idle",
                      checked: presentAutoHideHud,
                      toggle: () => setPresentAutoHideHud(!presentAutoHideHud)
                    },
                    {
                      label: "Hide presenter toolbar",
                      checked: presentHideHud,
                      toggle: () => {
                        if (!presentHideHud) setDisplayMenuOpen(false);
                        setPresentHideHud(!presentHideHud);
                      }
                    },
                    {
                      label: "Hide 3D Stage button",
                      checked: presentHide3dButton,
                      toggle: () => setPresentHide3dButton(!presentHide3dButton)
                    },
                    {
                      label: "Hide slide number",
                      checked: presentHideSlideCounter,
                      toggle: () => setPresentHideSlideCounter(!presentHideSlideCounter)
                    },
                    {
                      label: "Hide ink annotations",
                      checked: presentHideInk,
                      toggle: () => setPresentHideInk(!presentHideInk)
                    }
                  ].map((opt) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      role: "switch",
                      "aria-checked": opt.checked,
                      onClick: opt.toggle,
                      className: `flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left transition ${editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: opt.label }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                            lineNumber: 1216,
                            columnNumber: 23
                          }, this),
                          opt.hint && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "span",
                            {
                              className: `rounded px-1.5 py-0.5 font-mono text-[10px] ${editorDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"}`,
                              children: opt.hint
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                              lineNumber: 1218,
                              columnNumber: 25
                            },
                            this
                          )
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                          lineNumber: 1215,
                          columnNumber: 21
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                          "span",
                          {
                            className: `relative h-4 w-7 shrink-0 rounded transition-colors ${opt.checked ? "bg-blue-600" : editorDark ? "bg-slate-700" : "bg-slate-300"}`,
                            children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                              "span",
                              {
                                className: `absolute left-0.5 top-0.5 size-3 rounded-[3px] bg-white transition-transform ${opt.checked ? "translate-x-3" : ""}`
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                                lineNumber: 1234,
                                columnNumber: 23
                              },
                              this
                            )
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                            lineNumber: 1229,
                            columnNumber: 21
                          },
                          this
                        )
                      ]
                    },
                    opt.label,
                    true,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1205,
                      columnNumber: 19
                    },
                    this
                  )),
                  (hiddenSlidesCount > 0 || hiddenElsOnSlide > 0) && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: `my-1 h-px ${editorDark ? "bg-slate-800" : "bg-slate-100"}` }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1244,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        className: `px-2.5 py-1.5 text-[11px] ${editorDark ? "text-amber-300" : "text-amber-700"}`,
                        children: [
                          "Hidden from deck:",
                          " ",
                          [
                            hiddenSlidesCount > 0 ? `${hiddenSlidesCount} slide${hiddenSlidesCount > 1 ? "s" : ""}` : null,
                            hiddenElsOnSlide > 0 ? `${hiddenElsOnSlide} object${hiddenElsOnSlide > 1 ? "s" : ""} on slide` : null
                          ].filter(Boolean).join(" · ")
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                        lineNumber: 1245,
                        columnNumber: 21
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 1243,
                    columnNumber: 19
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1148,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1128,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `mx-1 h-4 w-px ${editorDark ? "bg-slate-700" : "bg-slate-200"}` }, void 0, false, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1267,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setPresenting(false),
              title: "Exit presentation (Esc)",
              className: "grid size-7 place-items-center rounded-md hover:!bg-rose-500/15 hover:!text-rose-600",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(X, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1274,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1268,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
          lineNumber: 952,
          columnNumber: 9
        }, this),
        !stage3dHidden && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "fixed bottom-4 right-4 z-[55] flex items-center gap-1.5", children: stage3dOpen ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "studio-dock flex flex-wrap items-center gap-1 px-2 py-1", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => prevSlideIdx !== null && setCurrentPage(prevSlideIdx),
              disabled: prevSlideIdx === null,
              "aria-label": "Previous slide",
              className: "grid size-7 place-items-center rounded-md disabled:opacity-35",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronLeft, { className: "size-4" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1291,
                columnNumber: 17
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1284,
              columnNumber: 15
            },
            this
          ),
          !presentHideSlideCounter && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "span",
            {
              className: `px-1.5 font-mono text-[11px] font-medium tabular-nums ${editorDark ? "text-slate-300" : "text-slate-600"}`,
              children: [
                currentIndex + 1,
                "/",
                pages.length
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1294,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => nextSlideIdx !== null && setCurrentPage(nextSlideIdx),
              disabled: nextSlideIdx === null,
              "aria-label": "Next slide",
              className: "grid size-7 place-items-center rounded-md disabled:opacity-35",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronRight, { className: "size-4" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1309,
                columnNumber: 17
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1302,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `mx-1 h-4 w-px ${editorDark ? "bg-slate-700" : "bg-slate-200"}` }, void 0, false, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1311,
            columnNumber: 15
          }, this),
          THREE_TRANSITIONS.map((kind) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => {
                setStage3dKind(kind);
                setStage3dPlayTrigger((n) => n + 1);
                playTransitionSound({ isThreeD: true });
              },
              className: `rounded-md px-2.5 py-1 text-xs font-medium ${stage3dKind === kind ? "!bg-blue-600 !text-white" : ""}`,
              children: formatTransitionLabel(kind)
            },
            kind,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1313,
              columnNumber: 17
            },
            this
          )),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `mx-1 h-4 w-px ${editorDark ? "bg-slate-700" : "bg-slate-200"}` }, void 0, false, {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1328,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => {
                const current = resolveThreeScene(
                  stage3dSceneOverride ?? activeIncoming.threeScene
                );
                const idx = THREE_SCENE_PRESETS.findIndex((p) => p.id === current.scenePreset);
                const nextPreset = THREE_SCENE_PRESETS[(idx + 1) % THREE_SCENE_PRESETS.length];
                setStage3dSceneOverride(nextPreset.config);
              },
              title: "Cycle 3D scene environment",
              className: "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Palette, { className: "size-3.5 text-blue-600" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1342,
                  columnNumber: 17
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: THREE_SCENE_PRESETS.find(
                  (p) => p.id === resolveThreeScene(stage3dSceneOverride ?? activeIncoming.threeScene).scenePreset
                )?.label ?? "Scene" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1343,
                  columnNumber: 17
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1329,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => {
                setStage3dPlayTrigger((n) => n + 1);
                playTransitionSound({ isThreeD: true });
              },
              title: "Replay 3D transition (R)",
              className: "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium",
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Rotate3d, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1361,
                  columnNumber: 17
                }, this),
                "Replay"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1352,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setStage3dResetSignal((n) => n + 1),
              title: "Reset 3D camera",
              className: "grid size-7 place-items-center rounded-md",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(RotateCcw, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1370,
                columnNumber: 17
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1364,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setStage3dOpen(false),
              title: "Exit 3D stage (3)",
              className: "grid size-7 place-items-center rounded-md",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(X, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1378,
                columnNumber: 17
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1372,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
          lineNumber: 1283,
          columnNumber: 13
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => {
              if (isThreeTransition(page.transition)) {
                setStage3dKind(page.transition);
              }
              setStage3dOpen(true);
              setStage3dPlayTrigger((n) => n + 1);
            },
            title: "Inspect & orbit slide in Three.js 3D Stage (Press 3)",
            className: "studio-dock flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium",
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Box, { className: "size-3.5 text-blue-600" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1394,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "3D Stage" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1395,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1382,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
          lineNumber: 1281,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(BgMusic, { page }, void 0, false, {
          fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
          lineNumber: 1401,
          columnNumber: 7
        }, this),
        presenterOpen && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: `fixed bottom-4 left-4 z-[60] flex w-[380px] max-w-[92vw] flex-col gap-3 rounded-xl border p-4 shadow-2xl ${editorDark ? "border-slate-700 bg-slate-900/95 text-slate-100" : "border-slate-200 bg-white/95 text-slate-900"} ${showThreeCanvas ? "" : "backdrop-blur-md"}`,
            children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    className: `text-xs font-semibold ${editorDark ? "text-blue-400" : "text-blue-600"}`,
                    children: [
                      "Presenter · Slide ",
                      currentIndex + 1,
                      "/",
                      pages.length
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                    lineNumber: 1411,
                    columnNumber: 13
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-sm font-semibold tabular-nums", children: [
                  Math.floor(elapsed / 60),
                  ":",
                  String(elapsed % 60).padStart(2, "0")
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1416,
                  columnNumber: 13
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      onClick: () => setReplayEpoch((n) => n + 1),
                      title: "Replay object animations (R)",
                      className: `rounded-md border px-2 py-1 text-xs font-medium transition ${editorDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`,
                      children: "Replay"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1420,
                      columnNumber: 15
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      onClick: () => setElapsed(0),
                      className: `rounded-md border px-2 py-1 text-xs font-medium transition ${editorDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`,
                      children: "Reset"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1432,
                      columnNumber: 15
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPresenterOpen(false),
                      className: `rounded-md border px-2 py-1 text-xs font-medium transition ${editorDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`,
                      children: "Close"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1443,
                      columnNumber: 15
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1419,
                  columnNumber: 13
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1410,
                columnNumber: 11
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      className: `text-xs font-medium ${editorDark ? "text-slate-400" : "text-slate-500"}`,
                      children: "Notes"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1458,
                      columnNumber: 15
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "div",
                    {
                      className: `mt-1 max-h-44 overflow-auto whitespace-pre-wrap text-[13px] leading-relaxed ${editorDark ? "text-slate-200" : "text-slate-700"}`,
                      children: page.notes?.trim() ? page.notes : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `italic ${editorDark ? "text-slate-500" : "text-slate-400"}`, children: "No notes for this slide." }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                        lineNumber: 1471,
                        columnNumber: 19
                      }, this)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1463,
                      columnNumber: 15
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1457,
                  columnNumber: 13
                }, this),
                nextSlideIdx !== null && pages[nextSlideIdx] && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "w-40 shrink-0", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      className: `text-xs font-medium ${editorDark ? "text-slate-400" : "text-slate-500"}`,
                      children: "Next"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1479,
                      columnNumber: 17
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    SlideThumbnail,
                    {
                      page: pages[nextSlideIdx],
                      canvasW,
                      canvasH,
                      className: `mt-1 rounded-lg border ${editorDark ? "border-slate-700" : "border-slate-200"}`
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                      lineNumber: 1484,
                      columnNumber: 17
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                  lineNumber: 1478,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1456,
                columnNumber: 11
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: `text-[11px] ${editorDark ? "text-slate-400" : "text-slate-500"}`, children: "P notes · H hide UI · L laser · D draw · G grid · B blackout · 3 3D stage" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
                lineNumber: 1495,
                columnNumber: 11
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1403,
            columnNumber: 9
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
      lineNumber: 565,
      columnNumber: 5
    },
    this
  );
}
function transitionPreset(name, dir = 1, durationSec = 0.74) {
  const ease = [0.22, 1, 0.36, 1];
  if (name === "fade")
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: durationSec, ease }
    };
  if (name === "tv") {
    return {
      // A CRT powers on from a bright horizontal line without enlarging the slide.
      initial: {
        opacity: 0,
        clipPath: "inset(49.5% 0 49.5% 0)",
        filter: "brightness(3) saturate(1.8) contrast(1.25)"
      },
      animate: {
        opacity: [0, 1, 1, 1],
        clipPath: [
          "inset(49.5% 0 49.5% 0)",
          "inset(10% 0 10% 0)",
          "inset(0 0 0 0)",
          "inset(0 0 0 0)"
        ],
        filter: [
          "brightness(3) saturate(1.8) contrast(1.25)",
          "brightness(1.6) saturate(1.35) contrast(1.1)",
          "brightness(1) saturate(1) contrast(1)",
          "brightness(1) saturate(1) contrast(1)"
        ]
      },
      transition: { duration: durationSec, times: [0, 0.34, 0.72, 1], ease }
    };
  }
  if (name === "neon") {
    return {
      // Digital signal lock: RGB-like horizontal jitter and scanline flashes, no zoom.
      initial: {
        opacity: 0,
        x: 0,
        clipPath: "inset(0 0 100% 0)",
        filter: "brightness(2.4) saturate(2.8) contrast(1.5)"
      },
      animate: {
        opacity: [0, 1, 1, 1, 1],
        x: [0, -14 * dir, 11 * dir, -6 * dir, 0],
        clipPath: [
          "inset(0 0 100% 0)",
          "inset(0 0 58% 0)",
          "inset(18% 0 28% 0)",
          "inset(0 0 0 0)",
          "inset(0 0 0 0)"
        ],
        filter: [
          "brightness(2.4) saturate(2.8) contrast(1.5)",
          "brightness(1.7) saturate(2.2) contrast(1.4)",
          "brightness(1.35) saturate(1.6) contrast(1.15)",
          "brightness(1) saturate(1) contrast(1)",
          "brightness(1) saturate(1) contrast(1)"
        ]
      },
      transition: { duration: durationSec, times: [0, 0.2, 0.46, 0.75, 1], ease: "linear" }
    };
  }
  if (name === "prism") {
    return {
      // Refraction lock: the slide snaps into focus like light through a prism.
      initial: { opacity: 0, filter: "blur(14px) hue-rotate(80deg) saturate(2) brightness(1.25)" },
      animate: {
        opacity: [0, 1],
        filter: [
          "blur(14px) hue-rotate(80deg) saturate(2) brightness(1.25)",
          "blur(0px) hue-rotate(0deg) saturate(1) brightness(1)"
        ]
      },
      transition: { duration: durationSec, ease }
    };
  }
  if (name === "origami") {
    return {
      // Paper fold: the sheet unfolds from its top edge.
      initial: { opacity: 0, rotateX: -48, originY: 0, transformPerspective: 1400 },
      animate: { opacity: [0, 1, 1], rotateX: [-48, 3, 0] },
      transition: { duration: durationSec, times: [0, 0.65, 1], ease }
    };
  }
  if (name === "cube") {
    return {
      initial: { opacity: 0, rotateY: -22 * dir, x: `${3 * dir}%`, transformPerspective: 1400 },
      animate: {
        opacity: [0, 1, 1],
        rotateY: [-22 * dir, 1.5 * dir, 0],
        x: [`${3 * dir}%`, `${-0.25 * dir}%`, "0%"],
        transformPerspective: 1400,
        originX: 0.5,
        originY: 0.5
      },
      transition: { duration: durationSec, times: [0, 0.68, 1], ease }
    };
  }
  return { initial: false, animate: { opacity: 1 }, transition: { duration: 0 } };
}
function TransitionFx({ name, durationSec = 0.7 }) {
  if (name === "glitch") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
        initial: { opacity: 1 },
        animate: { opacity: 0 },
        transition: { duration: durationSec, ease: "easeOut" },
        children: [
          [
            { top: "14%", h: "8%", bg: "rgba(34,211,238,0.45)", x0: "-10%", x1: "8%" },
            { top: "38%", h: "5%", bg: "rgba(244,63,94,0.42)", x0: "12%", x1: "-9%" },
            { top: "63%", h: "11%", bg: "rgba(168,85,247,0.38)", x0: "-14%", x1: "6%" },
            { top: "84%", h: "4%", bg: "rgba(56,189,248,0.5)", x0: "9%", x1: "-5%" }
          ].map((band, idx) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute left-0 w-full",
              style: {
                top: band.top,
                height: band.h,
                background: band.bg,
                mixBlendMode: "screen"
              },
              initial: { x: band.x0, opacity: 0.9 },
              animate: { x: [band.x0, band.x1, "0%"], opacity: [0.95, 0.55, 0] },
              transition: { duration: durationSec * 0.85, delay: idx * 0.03, ease: "linear" }
            },
            band.top,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1623,
              columnNumber: 11
            },
            this
          )),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute inset-0",
              style: {
                background: "repeating-linear-gradient(0deg, transparent 0 3px, rgba(255,255,255,0.12) 3px 4px)",
                mixBlendMode: "overlay"
              },
              animate: { opacity: [0.9, 0.3, 0.7, 0] },
              transition: { duration: durationSec * 0.9, ease: "linear" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1637,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1610,
        columnNumber: 7
      },
      this
    );
  }
  if (name === "glitch-rgb") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
        initial: { opacity: 1 },
        animate: { opacity: 0 },
        transition: { duration: durationSec, ease: "easeOut" },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute inset-0",
              style: {
                background: "linear-gradient(90deg, rgba(239,68,68,0.34), transparent 28%, transparent 72%, rgba(34,211,238,0.34))",
                mixBlendMode: "screen"
              },
              initial: { x: "-4%", scaleX: 1.08 },
              animate: {
                x: ["-4%", "3%", "-1.5%", "0%"],
                scaleX: [1.08, 1.03, 1.01, 1],
                opacity: [1, 0.75, 0.35, 0]
              },
              transition: { duration: durationSec * 0.95, ease: "easeOut" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1659,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute inset-0",
              style: {
                background: "repeating-linear-gradient(90deg, rgba(244,63,94,0.16) 0 4px, rgba(34,211,238,0.16) 4px 8px, transparent 8px 24px)",
                mixBlendMode: "screen"
              },
              animate: { opacity: [0.85, 0.25, 0.55, 0], x: [12, -10, 4, 0] },
              transition: { duration: durationSec * 0.8, ease: "linear" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1674,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1652,
        columnNumber: 7
      },
      this
    );
  }
  if (name === "glitch-slice") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
        initial: { opacity: 1 },
        animate: { opacity: 0 },
        transition: { duration: durationSec, ease: "easeOut" },
        children: [0, 1, 2, 3, 4].map((idx) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          motion.div,
          {
            className: "absolute left-[-5%] w-[110%]",
            style: {
              top: `${idx * 20}%`,
              height: "20%",
              borderTop: "2px solid rgba(56,189,248,0.55)",
              borderBottom: "1px solid rgba(244,114,182,0.45)",
              background: idx % 2 === 0 ? "linear-gradient(90deg, rgba(56,189,248,0.2), transparent 60%)" : "linear-gradient(270deg, rgba(244,114,182,0.2), transparent 60%)",
              mixBlendMode: "screen"
            },
            initial: { x: idx % 2 === 0 ? "-14%" : "14%", opacity: 0.95 },
            animate: { x: "0%", opacity: 0 },
            transition: {
              duration: durationSec * 0.75,
              delay: idx * 0.028,
              ease: [0.22, 1, 0.36, 1]
            }
          },
          idx,
          false,
          {
            fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
            lineNumber: 1697,
            columnNumber: 11
          },
          this
        ))
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1689,
        columnNumber: 7
      },
      this
    );
  }
  if (name === "glitch-vhs") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
        initial: { opacity: 1 },
        animate: { opacity: 0 },
        transition: { duration: durationSec, ease: "easeOut" },
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute left-0 h-[14%] w-full",
              style: {
                background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.45) 28%, rgba(56,189,248,0.3) 50%, rgba(244,63,94,0.25) 72%, transparent)",
                mixBlendMode: "screen"
              },
              initial: { top: "-15%" },
              animate: { top: ["-15%", "68%", "105%"] },
              transition: { duration: durationSec * 0.92, ease: "linear" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1733,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute inset-0",
              style: {
                background: "repeating-linear-gradient(to bottom, rgba(255,255,255,0.22) 0 2px, rgba(15,23,42,0.22) 2px 5px)",
                mixBlendMode: "overlay"
              },
              animate: { opacity: [0.95, 0.4, 0.7, 0] },
              transition: { duration: durationSec * 0.9, ease: "linear" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1745,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1725,
        columnNumber: 7
      },
      this
    );
  }
  if (name === "tv") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20",
        initial: { opacity: 1, scaleY: 0.02, filter: "brightness(3)" },
        animate: {
          opacity: [1, 0.95, 0.7, 0],
          scaleY: [0.02, 0.18, 1, 1],
          filter: ["brightness(3)", "brightness(2)", "brightness(1.2)", "brightness(1)"]
        },
        transition: { duration: durationSec, times: [0, 0.24, 0.68, 1], ease: "easeOut" },
        style: {
          background: "repeating-linear-gradient(to bottom, rgba(255,255,255,.55) 0 2px, rgba(15,23,42,.18) 2px 6px)",
          mixBlendMode: "screen",
          transformOrigin: "center"
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1760,
        columnNumber: 7
      },
      this
    );
  }
  if (name === "neon") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
        initial: { opacity: 1 },
        animate: { opacity: 0 },
        transition: { duration: durationSec, ease: "linear" },
        children: [
          ["18%", "43%", "67%", "82%"].map((top, index) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute left-[-8%] h-[3px] w-[116%]",
              style: {
                top,
                background: index % 2 ? "#22d3ee" : "#f0abfc",
                boxShadow: `0 0 18px ${index % 2 ? "#22d3ee" : "#f0abfc"}`,
                mixBlendMode: "screen"
              },
              initial: { x: "-8%", scaleX: 0.3 },
              animate: { x: ["-8%", "6%", "-3%", "0%"], scaleX: [0.3, 1.15, 0.65, 1] },
              transition: { duration: durationSec * 0.8, delay: index * 0.035, ease: "linear" }
            },
            top,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1789,
              columnNumber: 11
            },
            this
          )),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            motion.div,
            {
              className: "absolute inset-0",
              style: {
                background: "repeating-linear-gradient(0deg, transparent 0 5px, rgba(34,211,238,.14) 6px 7px)"
              },
              animate: { opacity: [1, 0.2, 1, 0] },
              transition: { duration: durationSec * 0.9, ease: "linear" }
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
              lineNumber: 1803,
              columnNumber: 9
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1781,
        columnNumber: 7
      },
      this
    );
  }
  if (name === "cube") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      motion.div,
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 z-20 border-[10px] border-amber-300/70",
        initial: { opacity: 1, rotateY: -14, scale: 0.96 },
        animate: { opacity: 0, rotateY: 0, scale: 1 },
        transition: { duration: durationSec, ease: "easeOut" },
        style: {
          transformOrigin: "center",
          transformStyle: "preserve-3d",
          boxShadow: "inset 0 0 0 999px rgba(15,23,42,.08), 0 0 40px rgba(251,191,36,.38)"
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
        lineNumber: 1817,
        columnNumber: 7
      },
      this
    );
  }
  return null;
}
function MorphItem({
  element: el,
  prevGeom,
  children
}) {
  const ref = reactExports.useRef(null);
  reactExports.useLayoutEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = prevGeom ? `translate(${prevGeom.x - el.x}px, ${prevGeom.y - el.y}px) scale(${prevGeom.w / (el.width || 1)}, ${prevGeom.h / (el.height || 1)}) rotate(${prevGeom.rotation - el.rotation}deg)` : "scale(0.92)";
    const animation = node.animate(
      [
        { transform: from, opacity: prevGeom ? 1 : 0 },
        { transform: "none", opacity: 1 }
      ],
      { duration: 620, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "both" }
    );
    return () => animation.cancel();
  }, [el.id, el.x, el.y, el.width, el.height, el.rotation, prevGeom]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      ref,
      "data-morph-id": el.id,
      style: {
        position: "absolute",
        left: el.x,
        top: el.y,
        width: el.width,
        height: el.height,
        transformOrigin: "top left",
        willChange: "transform, opacity"
      },
      children
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/PresentationMode.tsx",
      lineNumber: 1867,
      columnNumber: 5
    },
    this
  );
}
function BgMusic({ page }) {
  reactExports.useEffect(() => {
    const music = page.bgMusic;
    if (!music?.src) return;
    const audio = new Audio(music.src);
    audio.loop = music.loop ?? true;
    audio.volume = Math.max(0, Math.min(1, music.volume ?? 0.6));
    void audio.play().catch(() => void 0);
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [page.id, page.bgMusic?.src]);
  return null;
}
export {
  ELEMENT_ANIMATION_OPTIONS as E,
  PresentationMode as P,
  ThreeTransitionStage as T,
  isGlitchTransition as a,
  TRANSITION_CATEGORIES as b,
  TRANSITION_OPTIONS as c,
  getTransitionCategory as d,
  TRANSITION_ICONS as e,
  formatTransitionLabel as f,
  getDefaultTransitionDurationMs as g,
  ELEMENT_ANIMATION_LABELS as h,
  isThreeTransition as i,
  THREE_TRANSITIONS as j,
  requestPresentationFullscreen as r
};
