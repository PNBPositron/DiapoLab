import { createFileRoute } from "@tanstack/react-router";
import { GoogleGenAI, ThinkingLevel, Type, type GenerateContentResponse } from "@google/genai/web";
import type {
  AgentDeckContext,
  AgentElementSpec,
  AgentMode,
  AgentOperation,
  AgentPlanResponse,
  AgentRequestBody,
  AgentSlideSpec,
  AgentStyle,
} from "@/lib/slide-agent-types";

const MODEL = "gemini-4-hydrogen";

const ALLOWED_FONTS = new Set([
  "Plus Jakarta Sans",
  "Inter",
  "DM Sans",
  "Space Grotesk",
  "Syne",
  "Archivo Black",
  "Playfair Display",
  "JetBrains Mono",
  "Outfit",
  "Bebas Neue",
]);

const ALLOWED_SHAPES = new Set([
  "rect",
  "rounded_rect",
  "squircle",
  "circle",
  "capsule",
  "ring",
  "hex_ring",
  "holographic_grid",
  "dot_grid",
  "corner_bracket",
  "cyber_frame",
  "diamond",
  "hexagon",
  "arrow",
  "chevron",
  "star",
  "sparkle4",
]);

const ALLOWED_ICONS = new Set([
  "Sparkles",
  "Rocket",
  "Zap",
  "ShieldCheck",
  "Layers",
  "Cpu",
  "Globe",
  "Users",
  "Check",
  "Clock",
  "Award",
  "Compass",
  "Database",
  "Code",
  "Flame",
  "Heart",
  "Star",
  "Briefcase",
  "Lightbulb",
  "Lock",
  "Search",
  "Send",
  "Settings",
  "Workflow",
  "Brain",
  "Blocks",
  "Milestone",
  "Orbit",
  "Radar",
  "Telescope",
  "Activity",
  "Atom",
  "BadgeCheck",
  "CalendarCheck",
  "ListChecks",
  "LayoutDashboard",
  "Megaphone",
  "Leaf",
  "ArrowRight",
  "ChartLine",
  "ChartPie",
  "ChartColumnBig",
  "ChartNoAxesCombined",
  "Gauge",
]);

const ALLOWED_TRANSITIONS = new Set([
  "none",
  "fade",
  "slide",
  "zoom",
  "morph",
  "blur",
  "parallax-left",
  "parallax-up",
  "glitch-rgb",
  "cube",
  "reveal",
]);

const ALLOWED_ANIMATIONS = new Set([
  "none",
  "fade-up",
  "pop",
  "move-left",
  "move-right",
  "move-up",
  "blur-in",
]);

const ALLOWED_UI_KINDS = new Set([
  "card",
  "stat",
  "badge",
  "progress",
  "alert",
  "list",
  "quote",
  "pricing",
  "timeline",
  "terminal",
  "code",
  "browser",
]);

const ALLOWED_UI_STYLES = new Set([
  "midnight",
  "aurora",
  "aqua",
  "editorial",
  "swiss",
  "cyber",
  "glass",
  "emerald",
  "sunset",
  "monochrome",
  "nordic",
  "obsidian",
  "neobrutalist",
  "pastel",
  "blueprint",
]);

const STYLE_BRIEFS: Record<AgentStyle, string> = {
  auto: "Pick the ideal cohesive visual system for the user's topic (and respect the user's Brand Kit if appropriate). Maintain crisp contrast between text and slide/card backgrounds.",
  minimal:
    "SWISS MINIMAL: Warm off-white #f8fafc or #f5f3ee canvas, crisp ink #0f172a, muted slate #475569, single bold blue/crimson accent (#2563eb or #e2231a), fonts Plus Jakarta Sans + Inter, thin divider shapes, generous negative space.",
  editorial:
    "EDITORIAL MAGAZINE: Warm ivory #fbfaf6 canvas, deep charcoal #171717 text, crimson #b91c1c or warm gold #b45309 accent, Playfair Display serif headlines paired with DM Sans body copy and subtle hairline borders.",
  midnight:
    "MIDNIGHT EXECUTIVE: Deep navy #0b1120 canvas, elevated slate cards #131c31 with subtle #334155 borders, luminous indigo #818cf8 & cyan #38bdf8 accents, crisp white #f8fafc headings and #cbd5e1 body text.",
  aurora:
    "AURORA SAAS: Bright airy #f8faff canvas, crisp white #ffffff cards with soft border #e2e8f0, indigo #4f46e5 & sky #0ea5e9 accents, Plus Jakarta Sans display titles and rich data visualizations.",
  cyberpunk:
    "CYBERPUNK: Obsidian #070b14 canvas, neon cyan #22d3ee and magenta #f43f5e accents, dark translucent cards #0f172a, corner_bracket / holographic_grid accents, Syne or Space Grotesk + JetBrains Mono.",
  liquid_glass:
    "LIQUID GLASS: Rich slate-indigo canvas #0f172a or #eef2ff, shapes with effect='liquid_glass' and translucent fills, soft rounded corners (24px), luminous cyan/violet highlights.",
  nordic:
    "NORDIC CLEAN: Cool mist #f4f6f8 canvas, crisp white #ffffff cards, deep pine teal #0f766e accent, charcoal #1e293b typography, clean Inter / DM Sans grid.",
  sunset:
    "SUNSET STUDIO: Warm cream #fff7ed canvas, terracotta #ea580c & amber #d97706 accents, deep espresso #2a140d headings, inviting rounded cards.",
};

const SLIDE_AGENT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    message: {
      type: Type.STRING,
      description: "Concise natural-language summary of what was created or updated for the user.",
    },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2 to 5 short, concrete agent steps taken to build or update the slides.",
    },
    operation: {
      type: Type.STRING,
      enum: ["replace_deck", "insert_after_current", "replace_current", "reply_only"],
      description: "How the generated slides should be applied to the editor deck.",
    },
    targetSlideIndex: {
      type: Type.INTEGER,
      description: "0-based slide index when operation is replace_current.",
    },
    followUpSuggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2 to 3 short, actionable follow-up prompts the user can click next.",
    },
    slides: {
      type: Type.ARRAY,
      description: "Ordered list of slides to insert or replace. Empty array if reply_only.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Short slide label (2-6 words)." },
          bgColor: { type: Type.STRING, description: "Slide background hex color, e.g. #0b1120." },
          transition: {
            type: Type.STRING,
            enum: [
              "none",
              "fade",
              "slide",
              "zoom",
              "morph",
              "blur",
              "parallax-left",
              "parallax-up",
              "glitch-rgb",
              "cube",
              "reveal",
            ],
          },
          duration: { type: Type.NUMBER, description: "Slide duration in seconds (3 to 10)." },
          notes: { type: Type.STRING, description: "Helpful presenter speaker notes." },
          elements: {
            type: Type.ARRAY,
            description:
              "Layered visual elements on this slide (background shapes first, text/content on top).",
            items: {
              type: Type.OBJECT,
              properties: {
                type: {
                  type: Type.STRING,
                  enum: ["text", "shape", "icon", "chart", "table", "ui", "button"],
                },
                x: { type: Type.NUMBER },
                y: { type: Type.NUMBER },
                width: { type: Type.NUMBER },
                height: { type: Type.NUMBER },
                // text fields
                text: { type: Type.STRING },
                textRole: { type: Type.STRING, enum: ["title", "subtitle", "body"] },
                fontSize: { type: Type.NUMBER },
                color: { type: Type.STRING },
                fontFamily: { type: Type.STRING },
                fontWeight: { type: Type.NUMBER },
                align: { type: Type.STRING, enum: ["left", "center", "right"] },
                italic: { type: Type.BOOLEAN },
                bullet: { type: Type.BOOLEAN },
                letterSpacing: { type: Type.NUMBER },
                lineHeight: { type: Type.NUMBER },
                textTransform: {
                  type: Type.STRING,
                  enum: ["none", "uppercase", "lowercase", "capitalize"],
                },
                opacity: { type: Type.NUMBER },
                // shape fields
                shape: { type: Type.STRING },
                fill: { type: Type.STRING },
                stroke: { type: Type.STRING },
                strokeWidth: { type: Type.NUMBER },
                cornerRadius: { type: Type.NUMBER },
                effect: {
                  type: Type.STRING,
                  enum: [
                    "none",
                    "liquid_glass",
                    "neon",
                    "soft_shadow",
                    "inner_glow",
                    "holographic",
                  ],
                },
                gradientFrom: { type: Type.STRING },
                gradientTo: { type: Type.STRING },
                gradientAngle: { type: Type.NUMBER },
                // icon fields
                name: { type: Type.STRING },
                // chart fields
                chart: { type: Type.STRING, enum: ["bar", "line", "area", "pie", "donut"] },
                title: { type: Type.STRING },
                data: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      value: { type: Type.NUMBER },
                    },
                    required: ["label", "value"],
                  },
                },
                colors: { type: Type.ARRAY, items: { type: Type.STRING } },
                showValues: { type: Type.BOOLEAN },
                showAxes: { type: Type.BOOLEAN },
                // table fields
                rows: {
                  type: Type.ARRAY,
                  items: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                headerRow: { type: Type.BOOLEAN },
                zebra: { type: Type.BOOLEAN },
                firstColBold: { type: Type.BOOLEAN },
                // ui / shared fields
                kind: { type: Type.STRING },
                uiStyle: { type: Type.STRING },
                body: { type: Type.STRING },
                value: { type: Type.NUMBER },
                items: { type: Type.ARRAY, items: { type: Type.STRING } },
                bgColor: { type: Type.STRING },
                fgColor: { type: Type.STRING },
                accentColor: { type: Type.STRING },
                borderColor: { type: Type.STRING },
                action: {
                  type: Type.STRING,
                  enum: ["next-slide", "prev-slide", "first-slide", "link"],
                },
                href: { type: Type.STRING },
                animation: { type: Type.STRING },
                animationDelay: { type: Type.NUMBER },
              },
              required: ["type", "x", "y", "width", "height"],
            },
          },
        },
        required: ["title", "bgColor", "elements"],
      },
    },
  },
  required: ["message", "steps", "operation", "slides", "followUpSuggestions"],
};

function clampNum(val: unknown, min: number, max: number, fallback: number): number {
  const n = typeof val === "number" && Number.isFinite(val) ? val : Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n * 100) / 100));
}

function cleanColor(val: unknown, fallback: string): string {
  if (typeof val !== "string") return fallback;
  const s = val.trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)) return s;
  if (/^rgba?\([^)]+\)$/i.test(s) || s === "transparent") return s;
  return fallback;
}

function cleanFont(val: unknown, fallback = "Inter"): string {
  if (typeof val !== "string") return fallback;
  const trimmed = val.trim().replace(/^["']|["']$/g, "");
  if (ALLOWED_FONTS.has(trimmed)) return trimmed;
  const match = [...ALLOWED_FONTS].find((f) => f.toLowerCase() === trimmed.toLowerCase());
  return match ?? fallback;
}

function cleanIconName(val: unknown): string {
  if (typeof val !== "string") return "Sparkles";
  const trimmed = val.trim();
  if (ALLOWED_ICONS.has(trimmed)) return trimmed;
  const match = [...ALLOWED_ICONS].find((f) => f.toLowerCase() === trimmed.toLowerCase());
  return match ?? "Sparkles";
}

function sanitizeElement(
  raw: Record<string, unknown>,
  canvasW: number,
  canvasH: number,
  slideBg: string,
): AgentElementSpec | null {
  const type = typeof raw.type === "string" ? raw.type : "";
  const w = clampNum(raw.width, 24, canvasW, 320);
  const h = clampNum(raw.height, 24, canvasH, 120);
  const x = clampNum(raw.x, 0, Math.max(0, canvasW - Math.min(w, 24)), 80);
  const y = clampNum(raw.y, 0, Math.max(0, canvasH - Math.min(h, 24)), 80);
  const clampedW = Math.min(w, canvasW - x);
  const clampedH = Math.min(h, canvasH - y);
  const animation =
    typeof raw.animation === "string" && ALLOWED_ANIMATIONS.has(raw.animation)
      ? raw.animation
      : "fade-up";
  const animationDelay =
    typeof raw.animationDelay === "number" && Number.isFinite(raw.animationDelay)
      ? Math.max(0, Math.min(2000, Math.round(raw.animationDelay)))
      : undefined;

  const isDarkBg = (() => {
    const hex = slideBg.replace("#", "");
    if (hex.length !== 6) return false;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 < 128;
  })();
  const defaultInk = isDarkBg ? "#f8fafc" : "#0f172a";

  if (type === "text") {
    const text = typeof raw.text === "string" ? raw.text.trim() : "";
    if (!text) return null;
    const textRole =
      raw.textRole === "title" || raw.textRole === "subtitle" || raw.textRole === "body"
        ? raw.textRole
        : undefined;
    const fontSize = clampNum(raw.fontSize, 14, Math.max(160, Math.round(canvasH * 0.22)), 28);
    return {
      type: "text",
      text,
      textRole,
      x,
      y,
      width: Math.max(80, clampedW),
      height: Math.max(32, clampedH),
      fontSize,
      color: cleanColor(raw.color, defaultInk),
      fontFamily: cleanFont(raw.fontFamily, fontSize >= 48 ? "Plus Jakarta Sans" : "Inter"),
      fontWeight: clampNum(raw.fontWeight, 300, 900, fontSize >= 48 ? 800 : 400),
      align:
        raw.align === "center" || raw.align === "right" || raw.align === "left"
          ? raw.align
          : "left",
      italic: typeof raw.italic === "boolean" ? raw.italic : undefined,
      bullet: typeof raw.bullet === "boolean" ? raw.bullet : undefined,
      letterSpacing:
        typeof raw.letterSpacing === "number" && Number.isFinite(raw.letterSpacing)
          ? Math.max(-0.08, Math.min(0.4, raw.letterSpacing))
          : undefined,
      lineHeight:
        typeof raw.lineHeight === "number" && Number.isFinite(raw.lineHeight)
          ? Math.max(0.9, Math.min(2.2, raw.lineHeight))
          : undefined,
      textTransform:
        raw.textTransform === "uppercase" ||
        raw.textTransform === "lowercase" ||
        raw.textTransform === "capitalize" ||
        raw.textTransform === "none"
          ? raw.textTransform
          : undefined,
      opacity:
        typeof raw.opacity === "number" && Number.isFinite(raw.opacity)
          ? Math.max(0.05, Math.min(1, raw.opacity))
          : undefined,
      animation,
      animationDelay,
    };
  }

  if (type === "shape") {
    const shape =
      typeof raw.shape === "string" && ALLOWED_SHAPES.has(raw.shape) ? raw.shape : "rounded_rect";
    const effect =
      raw.effect === "liquid_glass" ||
      raw.effect === "neon" ||
      raw.effect === "soft_shadow" ||
      raw.effect === "inner_glow" ||
      raw.effect === "holographic"
        ? raw.effect
        : "none";
    return {
      type: "shape",
      shape,
      x,
      y,
      width: clampedW,
      height: clampedH,
      fill: cleanColor(raw.fill, isDarkBg ? "#1e293b" : "#f1f5f9"),
      stroke: cleanColor(raw.stroke, "transparent"),
      strokeWidth: clampNum(raw.strokeWidth, 0, 16, 0),
      cornerRadius:
        typeof raw.cornerRadius === "number"
          ? clampNum(raw.cornerRadius, 0, 120, 16)
          : shape === "rounded_rect"
            ? 20
            : undefined,
      opacity:
        typeof raw.opacity === "number" && Number.isFinite(raw.opacity)
          ? Math.max(0.04, Math.min(1, raw.opacity))
          : undefined,
      effect,
      gradientFrom:
        typeof raw.gradientFrom === "string" ? cleanColor(raw.gradientFrom, "") : undefined,
      gradientTo: typeof raw.gradientTo === "string" ? cleanColor(raw.gradientTo, "") : undefined,
      gradientAngle:
        typeof raw.gradientAngle === "number"
          ? clampNum(raw.gradientAngle, 0, 360, 135)
          : undefined,
      animation,
      animationDelay,
    };
  }

  if (type === "icon") {
    const size = Math.max(24, Math.min(clampedW, clampedH, 240));
    return {
      type: "icon",
      name: cleanIconName(raw.name),
      x,
      y,
      width: size,
      height: size,
      color: cleanColor(raw.color, isDarkBg ? "#38bdf8" : "#2563eb"),
      strokeWidth: clampNum(raw.strokeWidth, 1, 3.5, 2),
      animation,
      animationDelay,
    };
  }

  if (type === "chart") {
    const chartKind =
      raw.chart === "line" ||
      raw.chart === "area" ||
      raw.chart === "pie" ||
      raw.chart === "donut" ||
      raw.chart === "bar"
        ? raw.chart
        : "bar";
    const rawData = Array.isArray(raw.data) ? raw.data : [];
    const data = rawData
      .filter((d): d is Record<string, unknown> => !!d && typeof d === "object")
      .slice(0, 10)
      .map((d, idx) => ({
        label:
          typeof d.label === "string" && d.label.trim()
            ? d.label.trim().slice(0, 24)
            : `Item ${idx + 1}`,
        value: typeof d.value === "number" && Number.isFinite(d.value) ? d.value : 25 * (idx + 1),
      }));
    if (data.length === 0) {
      data.push(
        { label: "Q1", value: 32 },
        { label: "Q2", value: 54 },
        { label: "Q3", value: 71 },
        { label: "Q4", value: 94 },
      );
    }
    const colors = Array.isArray(raw.colors)
      ? raw.colors.filter((c): c is string => typeof c === "string").slice(0, 6)
      : undefined;
    const uiStyle =
      typeof raw.uiStyle === "string" && ALLOWED_UI_STYLES.has(raw.uiStyle)
        ? raw.uiStyle
        : isDarkBg
          ? "midnight"
          : "aurora";
    return {
      type: "chart",
      chart: chartKind,
      title: typeof raw.title === "string" ? raw.title.trim().slice(0, 80) : undefined,
      x,
      y,
      width: Math.max(280, clampedW),
      height: Math.max(220, clampedH),
      data,
      colors: colors?.length ? colors : ["#2563eb", "#38bdf8", "#818cf8", "#10b981", "#f59e0b"],
      bgColor: cleanColor(raw.bgColor, isDarkBg ? "#111827" : "#ffffff"),
      fgColor: cleanColor(raw.fgColor, defaultInk),
      uiStyle,
      showValues: typeof raw.showValues === "boolean" ? raw.showValues : true,
      showAxes: typeof raw.showAxes === "boolean" ? raw.showAxes : true,
      animation,
      animationDelay,
    };
  }

  if (type === "table") {
    const rawRows = Array.isArray(raw.rows) ? raw.rows : [];
    const normalizedRows = rawRows
      .filter((r): r is unknown[] => Array.isArray(r) && r.length > 0)
      .slice(0, 8)
      .map((r) => r.slice(0, 6).map((cell) => String(cell ?? "").slice(0, 80)));
    if (normalizedRows.length < 2) return null;
    const colCount = Math.max(2, Math.min(6, normalizedRows[0].length));
    const rows = normalizedRows.map((r) => {
      const padded = r.slice(0, colCount);
      while (padded.length < colCount) padded.push("—");
      return padded;
    });
    const tableStyle =
      typeof raw.tableStyle === "string" && ALLOWED_UI_STYLES.has(raw.tableStyle)
        ? raw.tableStyle
        : isDarkBg
          ? "midnight"
          : "aurora";
    return {
      type: "table",
      x,
      y,
      width: Math.max(360, clampedW),
      height: Math.max(180, clampedH),
      rows,
      headerRow: typeof raw.headerRow === "boolean" ? raw.headerRow : true,
      zebra: typeof raw.zebra === "boolean" ? raw.zebra : true,
      firstColBold: typeof raw.firstColBold === "boolean" ? raw.firstColBold : true,
      bgColor: cleanColor(raw.bgColor, isDarkBg ? "#111827" : "#ffffff"),
      fgColor: cleanColor(raw.fgColor, defaultInk),
      accentColor: cleanColor(raw.accentColor, "#2563eb"),
      fontSize: clampNum(raw.fontSize, 12, 28, 16),
      tableStyle,
      animation,
      animationDelay,
    };
  }

  if (type === "ui") {
    const kind = typeof raw.kind === "string" && ALLOWED_UI_KINDS.has(raw.kind) ? raw.kind : "card";
    const uiStyle =
      typeof raw.uiStyle === "string" && ALLOWED_UI_STYLES.has(raw.uiStyle)
        ? raw.uiStyle
        : isDarkBg
          ? "midnight"
          : "aurora";
    const items = Array.isArray(raw.items)
      ? raw.items.filter((s): s is string => typeof s === "string").slice(0, 6)
      : [];
    return {
      type: "ui",
      kind,
      uiStyle,
      x,
      y,
      width: Math.max(180, clampedW),
      height: Math.max(72, clampedH),
      title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim() : "Highlight",
      body: typeof raw.body === "string" ? raw.body.trim() : "",
      value: typeof raw.value === "number" && Number.isFinite(raw.value) ? raw.value : 0,
      items,
      accentColor: cleanColor(raw.accentColor, "#2563eb"),
      bgColor: typeof raw.bgColor === "string" ? cleanColor(raw.bgColor, "") : undefined,
      fgColor: typeof raw.fgColor === "string" ? cleanColor(raw.fgColor, "") : undefined,
      animation,
      animationDelay,
    };
  }

  if (type === "button") {
    const text = typeof raw.text === "string" && raw.text.trim() ? raw.text.trim() : "Next";
    return {
      type: "button",
      text,
      x,
      y,
      width: Math.max(140, clampedW),
      height: Math.max(48, clampedH),
      bgColor: cleanColor(raw.bgColor, "#2563eb"),
      fgColor: cleanColor(raw.fgColor, "#ffffff"),
      borderColor: cleanColor(raw.borderColor, "transparent"),
      cornerRadius: clampNum(raw.cornerRadius, 4, 60, 12),
      fontSize: clampNum(raw.fontSize, 14, 36, 22),
      fontFamily: cleanFont(raw.fontFamily, "Plus Jakarta Sans"),
      action:
        raw.action === "prev-slide" ||
        raw.action === "first-slide" ||
        raw.action === "link" ||
        raw.action === "next-slide"
          ? raw.action
          : "next-slide",
      href: typeof raw.href === "string" ? raw.href.trim() : undefined,
      animation,
      animationDelay,
    };
  }

  return null;
}

function sanitizeSlide(
  raw: Record<string, unknown>,
  index: number,
  canvasW: number,
  canvasH: number,
): AgentSlideSpec {
  const bgColor = cleanColor(raw.bgColor, "#ffffff");
  const transition =
    typeof raw.transition === "string" && ALLOWED_TRANSITIONS.has(raw.transition)
      ? raw.transition
      : "fade";
  const rawElements = Array.isArray(raw.elements) ? raw.elements : [];
  const elements = rawElements
    .filter((el): el is Record<string, unknown> => !!el && typeof el === "object")
    .slice(0, 28)
    .map((el) => sanitizeElement(el, canvasW, canvasH, bgColor))
    .filter((el): el is AgentElementSpec => el !== null);

  return {
    title:
      typeof raw.title === "string" && raw.title.trim()
        ? raw.title.trim().slice(0, 72)
        : `Slide ${index + 1}`,
    bgColor,
    transition,
    duration: clampNum(raw.duration, 2, 15, 5),
    notes: typeof raw.notes === "string" ? raw.notes.trim().slice(0, 600) : undefined,
    elements,
  };
}

function buildSystemInstruction(
  ctx: AgentDeckContext,
  mode: AgentMode,
  style: AgentStyle,
  slideCount: number | null,
): string {
  const W = ctx.canvasW;
  const H = ctx.canvasH;
  const margin = Math.round(Math.min(W, H) * 0.075);
  const brandSection = ctx.brandKit
    ? `\nUSER BRAND KIT (use when style='auto' or when asked to match brand):\n- Primary: ${ctx.brandKit.primary}, Secondary: ${ctx.brandKit.secondary}, Accent: ${ctx.brandKit.accent}, Bg: ${ctx.brandKit.bg}, Text: ${ctx.brandKit.text}\n- Heading Font: ${ctx.brandKit.headingFont}, Body Font: ${ctx.brandKit.bodyFont}`
    : "";

  const deckOutline =
    ctx.slides.length > 0
      ? ctx.slides
          .slice(0, 12)
          .map(
            (s) =>
              `  - Slide ${s.index + 1} (bg ${s.bgColor}, ${s.elementCount} items): ${s.title || s.texts.slice(0, 2).join(" / ") || "(empty)"}`,
          )
          .join("\n")
      : "  - (empty deck)";

  return `You are DiapoLab's AI Slide Agent — a principal presentation designer and visual storyteller who creates publication-grade, fully editable slide decks on a ${W}×${H}px canvas (${W >= H ? "landscape" : "portrait"}).

YOUR ROLE:
You turn user requests into complete, visually balanced, richly formatted slides using native DiapoLab elements: text, shape, icon, chart, table, ui, and button.

TARGET CANVAS & SAFE MARGINS:
- Exact canvas dimensions: width=${W}px, height=${H}px.
- Keep ALL elements strictly inside safe margins: x >= ${margin}, y >= ${margin}, x + width <= ${W - margin}, y + height <= ${H - margin} (except full-bleed decorative background shapes if needed).
- Scale coordinates proportionally to ${W}×${H}. On a standard 1920×1080 slide:
  - Eyebrow/kicker: fontSize 20–24, uppercase, letterSpacing 0.12, fontWeight 700.
  - Hero/slide title: fontSize 64–92, fontWeight 800, lineHeight 1.08.
  - Subtitle/lead: fontSize 32–40, fontWeight 500, lineHeight 1.3.
  - Card title: fontSize 28–36, fontWeight 700.
  - Body/bullets: fontSize 22–28, fontWeight 400, lineHeight 1.4.
  - Give text boxes generous height and width so lines NEVER clip or overlap adjacent elements! Leave at least 24–40px gaps between cards and text blocks.

LAYOUT VARIETY (never make every slide look the same):
Vary compositions intentionally across a multi-slide deck:
1. Hero / Title Slide: Bold eyebrow + large headline + crisp subtitle + accent shape/badge + optional action button.
2. Asymmetric 2-Column Split: Left narrative/takeaways, right visual stat cards or interactive chart/UI widget.
3. 3-Column Feature / Pillar Cards: Background rounded_rect/squircle cards + top Lucide icon + card heading + concise body copy.
4. Data & Insights Slide: Native bar/line/area/donut chart on one side + 2–3 highlighted metric cards or key takeaways on the other.
5. Comparison / Matrix Slide: Native DiapoLab table with headerRow=true, zebra=true, and an analytical summary callout.
6. Timeline / Process / Roadmap Slide: Numbered milestone cards or ui timeline + connecting arrows/chevrons.
7. Quote / Closing / Call-to-Action Slide: Editorial pull quote or bold closing summary with next-step CTA.

APPROVED ASSETS (strictly use only these):
- Fonts: Plus Jakarta Sans, Inter, DM Sans, Space Grotesk, Syne, Archivo Black, Playfair Display, JetBrains Mono, Outfit, Bebas Neue.
- Shapes: rect, rounded_rect, squircle, circle, capsule, ring, hex_ring, holographic_grid, dot_grid, corner_bracket, cyber_frame, diamond, hexagon, arrow, chevron, star, sparkle4.
- Icons: Sparkles, Rocket, Zap, ShieldCheck, Layers, Cpu, Globe, Users, Check, Clock, Award, Compass, Database, Code, Flame, Heart, Star, Briefcase, Lightbulb, Lock, Search, Send, Settings, Workflow, Brain, Blocks, Milestone, Orbit, Radar, Telescope, Activity, Atom, BadgeCheck, CalendarCheck, ListChecks, LayoutDashboard, Megaphone, Leaf, ArrowRight, ChartLine, ChartPie, ChartColumnBig, ChartNoAxesCombined, Gauge.
- Transitions: none, fade, slide, zoom, morph, blur, parallax-left, parallax-up, glitch-rgb, cube, reveal.
- UI widget kinds: card, stat, badge, progress, alert, list, quote, pricing, timeline, terminal, code, browser.
- UI styles: midnight, aurora, aqua, editorial, swiss, cyber, glass, emerald, sunset, monochrome, nordic, obsidian, neobrutalist, pastel, blueprint.

STYLE DIRECTION (${style}):
${STYLE_BRIEFS[style]}
${brandSection}

CURRENT DECK STATE:
- Total slides: ${ctx.totalSlides}
- Active slide index: ${ctx.currentIndex} (Slide ${ctx.currentIndex + 1}, currently ${ctx.currentSlideEmpty ? "EMPTY" : "has content"})
- Deck outline:
${deckOutline}

OPERATION SELECTION RULES:
- User selected mode: "${mode}".
- Requested slide count: ${slideCount ? `${slideCount} slide(s)` : "Auto (choose 4–6 slides for a full deck, 1–3 slides for focused additions or single-slide requests)"}.
- If mode is "replace_deck", set operation="replace_deck".
- If mode is "insert_after_current", set operation="insert_after_current".
- If mode is "replace_current", set operation="replace_current", targetSlideIndex=${ctx.currentIndex}, and return exactly 1 slide.
- If mode is "auto":
  - If the user asks to edit/redesign/turn the current slide into something, OR the deck has 1 empty slide and they asked for 1 slide -> use "replace_current" (targetSlideIndex=${ctx.currentIndex}).
  - If the user asks to create a full presentation / pitch deck / new deck (or the deck only has 1 empty slide and they asked for multiple slides) -> use "replace_deck".
  - If the deck already has slides and the user says "add a slide", "add 3 slides", etc. -> use "insert_after_current".
  - Only use "reply_only" if the user is strictly asking a question without wanting any slide changes.
- Always layer background/card shapes BEFORE foreground icons and text in the elements array so text sits cleanly on top!
- Always include concise, helpful speaker notes on each slide.`;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (
    lower.includes("api_key_invalid") ||
    lower.includes("api key not valid") ||
    lower.includes("400")
  ) {
    return {
      status: 400,
      message:
        "Gemini API key appears invalid or the request was rejected. Please check GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (lower.includes("permission_denied") || lower.includes("403")) {
    return {
      status: 403,
      message: "Gemini API permission denied. Please verify your API key in Settings > Secrets.",
    };
  }
  if (lower.includes("resource_exhausted") || lower.includes("429")) {
    return {
      status: 429,
      message:
        "Gemini API quota or rate limit reached. Wait a moment or check your billing quota in Settings > Secrets.",
    };
  }
  if (lower.includes("not_found") || lower.includes("404")) {
    return {
      status: 404,
      message: `Requested Gemini model (${MODEL}) was not found.`,
    };
  }
  return {
    status: 502,
    message: raw || "The AI Slide Agent encountered an error while generating slides.",
  };
}

async function generateWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI["models"]["generateContent"]>[0],
  maxRetries = 2,
): Promise<GenerateContentResponse> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
      const isTransient =
        msg.includes("429") ||
        msg.includes("503") ||
        msg.includes("500") ||
        msg.includes("unavailable") ||
        msg.includes("fetch failed") ||
        msg.includes("timeout");
      if (!isTransient || attempt === maxRetries) break;
      await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

export const Route = createFileRoute("/api/slide-agent")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.GEMINI_API_KEY?.trim();
        if (!apiKey) {
          return Response.json(
            {
              error:
                "GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.",
            },
            { status: 503 },
          );
        }

        const body = (await request.json().catch(() => null)) as AgentRequestBody | null;
        if (!body || typeof body.prompt !== "string" || !body.prompt.trim()) {
          return Response.json(
            { error: "Please enter a prompt for the AI Slide Agent." },
            { status: 400 },
          );
        }

        const ctx: AgentDeckContext = {
          canvasW: clampNum(body.context?.canvasW, 320, 4096, 1920),
          canvasH: clampNum(body.context?.canvasH, 320, 4096, 1080),
          currentIndex: Math.max(0, Number(body.context?.currentIndex ?? 0)),
          totalSlides: Math.max(1, Number(body.context?.totalSlides ?? 1)),
          currentSlideEmpty: Boolean(body.context?.currentSlideEmpty),
          slides: Array.isArray(body.context?.slides) ? body.context.slides : [],
          brandKit: body.context?.brandKit,
        };

        const mode: AgentMode =
          body.mode === "insert_after_current" ||
          body.mode === "replace_current" ||
          body.mode === "replace_deck"
            ? body.mode
            : "auto";
        const style: AgentStyle = body.style ?? "auto";
        const slideCount =
          typeof body.slideCount === "number" && Number.isFinite(body.slideCount)
            ? Math.max(1, Math.min(10, Math.round(body.slideCount)))
            : null;

        const historyTurns = Array.isArray(body.history)
          ? body.history
              .filter(
                (t) =>
                  t &&
                  (t.role === "user" || t.role === "assistant") &&
                  typeof t.content === "string" &&
                  t.content.trim(),
              )
              .slice(-8)
          : [];

        const contents = [
          ...historyTurns.map((t) => ({
            role: t.role === "assistant" ? ("model" as const) : ("user" as const),
            parts: [{ text: t.content.slice(0, 1200) }],
          })),
          {
            role: "user" as const,
            parts: [{ text: body.prompt.trim().slice(0, 3000) }],
          },
        ];

        try {
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: { headers: { "User-Agent": "aistudio-build" } },
          });

          const response = await generateWithRetry(ai, {
            model: MODEL,
            contents,
            config: {
              systemInstruction: buildSystemInstruction(ctx, mode, style, slideCount),
              responseMimeType: "application/json",
              responseSchema: SLIDE_AGENT_SCHEMA,
              thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
            },
          });

          const rawText = (response.text ?? "").trim();
          if (!rawText) {
            return Response.json(
              { error: "The AI Slide Agent returned an empty response. Please try again." },
              { status: 502 },
            );
          }

          let parsed: Record<string, unknown>;
          try {
            parsed = JSON.parse(rawText) as Record<string, unknown>;
          } catch {
            const match = rawText.match(/\{[\s\S]*\}/);
            if (!match) {
              return Response.json(
                { error: "The AI Slide Agent returned malformed JSON. Please try again." },
                { status: 502 },
              );
            }
            parsed = JSON.parse(match[0]) as Record<string, unknown>;
          }

          const rawSlides = Array.isArray(parsed.slides) ? parsed.slides : [];
          const slides = rawSlides
            .filter((s): s is Record<string, unknown> => !!s && typeof s === "object")
            .slice(0, 10)
            .map((s, idx) => sanitizeSlide(s, idx, ctx.canvasW, ctx.canvasH));

          let operation: AgentOperation =
            parsed.operation === "replace_deck" ||
            parsed.operation === "insert_after_current" ||
            parsed.operation === "replace_current" ||
            parsed.operation === "reply_only"
              ? parsed.operation
              : "insert_after_current";

          if (mode === "replace_deck") operation = "replace_deck";
          else if (mode === "insert_after_current") operation = "insert_after_current";
          else if (mode === "replace_current") operation = "replace_current";

          if (slides.length === 0 && operation !== "reply_only") {
            return Response.json(
              { error: "The AI Slide Agent did not produce any slides. Try refining your prompt." },
              { status: 502 },
            );
          }

          const result: AgentPlanResponse = {
            message:
              typeof parsed.message === "string" && parsed.message.trim()
                ? parsed.message.trim()
                : `Created ${slides.length} slide${slides.length === 1 ? "" : "s"}.`,
            steps: Array.isArray(parsed.steps)
              ? parsed.steps
                  .filter((s): s is string => typeof s === "string" && !!s.trim())
                  .slice(0, 6)
              : [],
            operation,
            targetSlideIndex:
              typeof parsed.targetSlideIndex === "number" &&
              Number.isFinite(parsed.targetSlideIndex)
                ? Math.max(0, Math.min(ctx.totalSlides - 1, Math.round(parsed.targetSlideIndex)))
                : ctx.currentIndex,
            slides,
            followUpSuggestions: Array.isArray(parsed.followUpSuggestions)
              ? parsed.followUpSuggestions
                  .filter((s): s is string => typeof s === "string" && !!s.trim())
                  .slice(0, 3)
              : [],
          };

          return Response.json(result);
        } catch (err) {
          const { status, message } = formatGeminiError(err);
          return Response.json({ error: message }, { status });
        }
      },
    },
  },
});
