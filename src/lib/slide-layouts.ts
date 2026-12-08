import {
  DEFAULT_PAGE_DURATION,
  newChart,
  newShape,
  newText,
  newUi,
  type AnyElement,
  type Page,
} from "@/store/editor";

export type SlideLayoutId =
  "blank" | "title" | "title-content" | "two-column" | "metrics" | "quote";

export interface SlideLayoutDef {
  id: SlideLayoutId;
  label: string;
  description: string;
}

export const SLIDE_LAYOUTS: SlideLayoutDef[] = [
  { id: "title", label: "Title Slide", description: "Hero headline, subtitle, and badge" },
  {
    id: "title-content",
    label: "Title & Content",
    description: "Section header with structured body card",
  },
  { id: "two-column", label: "Two Columns", description: "Header with balanced comparison cards" },
  { id: "metrics", label: "Metrics & Chart", description: "KPI highlight paired with bar chart" },
  { id: "quote", label: "Editorial Quote", description: "Large statement with author attribution" },
  { id: "blank", label: "Blank Slide", description: "Clean empty canvas" },
];

const layoutUid = () => Math.random().toString(36).slice(2, 10);

export function createLayoutElements(
  layoutId: SlideLayoutId,
  canvasW: number,
  canvasH: number,
): AnyElement[] {
  const sx = canvasW / 1920;
  const sy = canvasH / 1080;
  const s = Math.min(sx, sy);
  const px = (v: number) => Math.round(v * sx);
  const py = (v: number) => Math.round(v * sy);
  const fs = (v: number) => Math.max(12, Math.round(v * s));

  switch (layoutId) {
    case "blank":
      return [];

    case "title":
      return [
        newShape("rect", {
          x: px(160),
          y: py(240),
          width: px(96),
          height: py(10),
          fill: "#2563eb",
          stroke: "transparent",
          strokeWidth: 0,
          cornerRadius: 99,
        }),
        newText({
          x: px(160),
          y: py(290),
          width: px(1520),
          height: py(260),
          text: "Build presentations that stand out",
          fontSize: fs(96),
          fontWeight: 800,
          fontFamily: "Plus Jakarta Sans",
          color: "#0f172a",
          textRole: "title",
        }),
        newText({
          x: px(160),
          y: py(575),
          width: px(1240),
          height: py(140),
          text: "Double-click any text to edit, drag elements to arrange, or switch themes in the Design panel.",
          fontSize: fs(38),
          fontWeight: 500,
          fontFamily: "Plus Jakarta Sans",
          color: "#475569",
          textRole: "subtitle",
        }),
        newUi("badge", "aurora", {
          x: px(160),
          y: py(770),
          width: px(280),
          height: py(76),
          title: "Q4 KEYNOTE",
        }),
      ];

    case "title-content":
      return [
        newText({
          x: px(140),
          y: py(120),
          width: px(1560),
          height: py(120),
          text: "Key Takeaways",
          fontSize: fs(72),
          fontWeight: 800,
          fontFamily: "Plus Jakarta Sans",
          color: "#0f172a",
          textRole: "title",
        }),
        newShape("rect", {
          x: px(140),
          y: py(270),
          width: px(1640),
          height: py(660),
          fill: "#f8fafc",
          stroke: "#e2e8f0",
          strokeWidth: 2,
          cornerRadius: 24,
        }),
        newText({
          x: px(210),
          y: py(340),
          width: px(1480),
          height: py(520),
          text: "• Focus the narrative on one clear decision per slide.\n\n• Pair concise metrics with visual hierarchy instead of dense paragraphs.\n\n• Press Ctrl+K anytime to jump to commands, templates, or alignment tools.",
          fontSize: fs(38),
          fontWeight: 500,
          fontFamily: "Plus Jakarta Sans",
          color: "#1e293b",
          lineHeight: 1.45,
          textRole: "body",
        }),
      ];

    case "two-column":
      return [
        newText({
          x: px(140),
          y: py(110),
          width: px(1560),
          height: py(110),
          text: "Compare Options Side by Side",
          fontSize: fs(68),
          fontWeight: 800,
          fontFamily: "Plus Jakarta Sans",
          color: "#0f172a",
          textRole: "title",
        }),
        newUi("card", "aurora", {
          x: px(140),
          y: py(275),
          width: px(790),
          height: py(640),
          title: "Current Workflow",
          body: "Static slides with manual formatting, fragmented assets, and slow handoffs between teams.",
        }),
        newUi("card", "aurora", {
          x: px(990),
          y: py(275),
          width: px(790),
          height: py(640),
          title: "With DiapoLab",
          body: "Interactive components, live charts, multi-language translation, and clean standalone exports.",
          accentColor: "#2563eb",
        }),
      ];

    case "metrics":
      return [
        newText({
          x: px(140),
          y: py(100),
          width: px(1560),
          height: py(105),
          text: "Growth & Adoption Metrics",
          fontSize: fs(68),
          fontWeight: 800,
          fontFamily: "Plus Jakarta Sans",
          color: "#0f172a",
          textRole: "title",
        }),
        newUi("stat", "aurora", {
          x: px(140),
          y: py(260),
          width: px(540),
          height: py(300),
          title: "Weekly Active Decks",
          body: "+38.4% vs last quarter",
          value: 14820,
        }),
        newUi("progress", "aurora", {
          x: px(140),
          y: py(605),
          width: px(540),
          height: py(295),
          title: "Quarterly Target",
          body: "On track for Q4 milestone",
          value: 84,
        }),
        newChart("bar", {
          x: px(740),
          y: py(260),
          width: px(1040),
          height: py(640),
          uiStyle: "aurora",
          bgColor: "#f8fafc",
          fgColor: "#0f172a",
          colors: ["#2563eb", "#0ea5e9", "#6366f1", "#10b981"],
          title: "Quarterly Revenue ($k)",
          data: [
            { label: "Q1", value: 42 },
            { label: "Q2", value: 64 },
            { label: "Q3", value: 89 },
            { label: "Q4", value: 118 },
          ],
        }),
      ];

    case "quote":
      return [
        newShape("rect", {
          x: px(180),
          y: py(280),
          width: px(12),
          height: py(480),
          fill: "#2563eb",
          stroke: "transparent",
          strokeWidth: 0,
          cornerRadius: 6,
        }),
        newText({
          x: px(250),
          y: py(285),
          width: px(1460),
          height: py(360),
          text: "“Simplicity is about subtracting the obvious and adding the meaningful.”",
          fontSize: fs(72),
          fontWeight: 700,
          fontFamily: "Playfair Display",
          color: "#0f172a",
          lineHeight: 1.22,
          textRole: "title",
        }),
        newText({
          x: px(250),
          y: py(690),
          width: px(900),
          height: py(80),
          text: "— John Maeda, The Laws of Simplicity",
          fontSize: fs(34),
          fontWeight: 600,
          fontFamily: "Plus Jakarta Sans",
          color: "#64748b",
          textRole: "subtitle",
        }),
      ];
  }
}

export function createLayoutPage(
  layoutId: SlideLayoutId,
  canvasW: number,
  canvasH: number,
  bgColor = "#ffffff",
): Page {
  return {
    id: layoutUid(),
    elements: createLayoutElements(layoutId, canvasW, canvasH),
    bgColor,
    duration: DEFAULT_PAGE_DURATION,
  };
}
