import {
  newButton,
  newChart,
  newIcon,
  newShape,
  newTable,
  newText,
  newUi,
  useEditor,
  type AnyElement,
  type ElementAnimation,
  type Page,
  type ShapeKind,
  type SlideTransition,
  type UiKind,
  type UiStyle,
} from "@/store/editor";
import { useSettings } from "@/store/settings";
import { ensureFontsForPages } from "@/lib/fontLoader";
import type {
  AgentDeckContext,
  AgentElementSpec,
  AgentHistoryTurn,
  AgentMode,
  AgentPlanResponse,
  AgentSlideSpec,
  AgentStyle,
} from "./slide-agent-types";

const uid = () => Math.random().toString(36).slice(2, 10);

export function buildDeckContext(): AgentDeckContext {
  const { pages, currentIndex, canvasW, canvasH } = useEditor.getState();
  const { brandKit } = useSettings.getState();

  const slides = pages.map((page, index) => {
    const texts: string[] = [];
    const types = new Set<string>();
    for (const el of page.elements) {
      types.add(el.type);
      if (el.type === "text" && el.text.trim()) {
        texts.push(el.text.trim().slice(0, 100));
      } else if (el.type === "ui" && el.title.trim()) {
        texts.push(el.title.trim().slice(0, 80));
      } else if (el.type === "chart" && el.title?.trim()) {
        texts.push(el.title.trim().slice(0, 80));
      }
    }
    return {
      index,
      id: page.id,
      bgColor: page.bgColor,
      elementCount: page.elements.length,
      title: texts[0],
      texts: texts.slice(0, 6),
      elementTypes: [...types],
    };
  });

  const active = pages[currentIndex];
  return {
    canvasW,
    canvasH,
    currentIndex,
    totalSlides: pages.length,
    currentSlideEmpty: !active || active.elements.length === 0,
    slides,
    brandKit: {
      primary: brandKit.primary,
      secondary: brandKit.secondary,
      accent: brandKit.accent,
      bg: brandKit.bg,
      text: brandKit.text,
      headingFont: brandKit.headingFont,
      bodyFont: brandKit.bodyFont,
    },
  };
}

function materializeElement(spec: AgentElementSpec): AnyElement {
  const anim = (spec.animation as ElementAnimation | undefined) ?? "fade-up";
  const delay = spec.animationDelay;

  switch (spec.type) {
    case "text":
      return newText({
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        text: spec.text,
        textRole: spec.textRole,
        fontSize: spec.fontSize,
        color: spec.color,
        fontFamily: spec.fontFamily ?? "Inter",
        fontWeight: spec.fontWeight ?? (spec.fontSize >= 48 ? 800 : 400),
        align: spec.align ?? "left",
        italic: spec.italic,
        bullet: spec.bullet,
        letterSpacing: spec.letterSpacing,
        lineHeight: spec.lineHeight,
        textTransform: spec.textTransform,
        opacity: spec.opacity,
        animation: anim,
        animationDelay: delay,
      });

    case "shape":
      return newShape((spec.shape as ShapeKind) || "rounded_rect", {
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        fill: spec.fill,
        stroke: spec.stroke ?? "transparent",
        strokeWidth: spec.strokeWidth ?? 0,
        cornerRadius: spec.cornerRadius,
        opacity: spec.opacity,
        effect: spec.effect,
        gradient:
          spec.gradientFrom && spec.gradientTo
            ? {
                from: spec.gradientFrom,
                to: spec.gradientTo,
                angle: spec.gradientAngle ?? 135,
                type: "linear",
              }
            : undefined,
        animation: anim,
        animationDelay: delay,
      });

    case "icon":
      return newIcon(spec.name, {
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        color: spec.color,
        strokeWidth: spec.strokeWidth ?? 2,
        animation: anim,
        animationDelay: delay,
      });

    case "chart":
      return newChart(spec.chart, {
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        title: spec.title,
        data: spec.data,
        colors: spec.colors ?? ["#2563eb", "#38bdf8", "#818cf8", "#10b981", "#f59e0b"],
        bgColor: spec.bgColor ?? "#ffffff",
        fgColor: spec.fgColor ?? "#0f172a",
        uiStyle: (spec.uiStyle as UiStyle | undefined) ?? "aurora",
        showValues: spec.showValues ?? true,
        showAxes: spec.showAxes ?? true,
        animation: anim,
        animationDelay: delay,
      });

    case "table":
      return newTable({
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        rows: spec.rows,
        headerRow: spec.headerRow ?? true,
        zebra: spec.zebra ?? true,
        firstColBold: spec.firstColBold ?? true,
        bgColor: spec.bgColor ?? "#ffffff",
        fgColor: spec.fgColor ?? "#0f172a",
        accentColor: spec.accentColor ?? "#2563eb",
        fontSize: spec.fontSize ?? 16,
        tableStyle: (spec.tableStyle as UiStyle | undefined) ?? "aurora",
        animation: anim,
        animationDelay: delay,
      });

    case "ui":
      return newUi((spec.kind as UiKind) || "card", (spec.uiStyle as UiStyle) || "aurora", {
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        title: spec.title,
        body: spec.body ?? "",
        value: spec.value ?? 0,
        items: spec.items ?? [],
        accentColor: spec.accentColor ?? "#2563eb",
        ...(spec.bgColor ? { bgColor: spec.bgColor } : {}),
        ...(spec.fgColor ? { fgColor: spec.fgColor } : {}),
        animation: anim,
        animationDelay: delay,
      });

    case "button":
      return newButton({
        x: spec.x,
        y: spec.y,
        width: spec.width,
        height: spec.height,
        text: spec.text,
        bgColor: spec.bgColor,
        fgColor: spec.fgColor,
        borderColor: spec.borderColor ?? "transparent",
        borderWidth: spec.borderColor && spec.borderColor !== "transparent" ? 2 : 0,
        cornerRadius: spec.cornerRadius ?? 12,
        fontSize: spec.fontSize ?? 22,
        fontFamily: spec.fontFamily ?? "Plus Jakarta Sans",
        action: spec.action ?? "next-slide",
        href: spec.href,
        animation: anim,
        animationDelay: delay,
      });
  }
}

export function materializeAgentSlides(slides: AgentSlideSpec[]): Page[] {
  return slides.map((slide) => ({
    id: uid(),
    bgColor: slide.bgColor || "#ffffff",
    duration: slide.duration ?? 5,
    transition: (slide.transition as SlideTransition | undefined) ?? "fade",
    notes: slide.notes,
    elements: slide.elements.map(materializeElement),
  }));
}

export async function runSlideAgent(params: {
  prompt: string;
  mode: AgentMode;
  style: AgentStyle;
  slideCount: number | null;
  history: AgentHistoryTurn[];
}): Promise<AgentPlanResponse> {
  const context = buildDeckContext();
  const response = await fetch("/api/slide-agent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: params.prompt,
      mode: params.mode,
      style: params.style,
      slideCount: params.slideCount,
      history: params.history,
      context,
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    (AgentPlanResponse & { error?: string }) | null;

  if (!response.ok) {
    throw new Error(payload?.error || `AI Slide Agent error (${response.status})`);
  }
  if (!payload || typeof payload.message !== "string") {
    throw new Error("The AI Slide Agent returned an unexpected response.");
  }
  return payload;
}

export async function applyAgentPlan(plan: AgentPlanResponse): Promise<{
  appliedIndices: number[];
  titles: string[];
}> {
  if (plan.operation === "reply_only" || plan.slides.length === 0) {
    return { appliedIndices: [], titles: [] };
  }

  const pages = materializeAgentSlides(plan.slides);
  await ensureFontsForPages(
    pages.map((p) => ({
      elements: p.elements.map((e) => ("fontFamily" in e ? { fontFamily: e.fontFamily } : {})),
    })),
  );

  const editor = useEditor.getState();
  const titles = plan.slides.map((s, i) => s.title || `Slide ${i + 1}`);

  if (plan.operation === "replace_deck") {
    editor.loadPages(pages);
    return {
      appliedIndices: pages.map((_, idx) => idx),
      titles,
    };
  }

  if (plan.operation === "replace_current") {
    const idx =
      typeof plan.targetSlideIndex === "number"
        ? Math.max(0, Math.min(editor.pages.length - 1, plan.targetSlideIndex))
        : editor.currentIndex;
    editor.replacePageAt(idx, pages[0]);
    return {
      appliedIndices: [idx],
      titles: [titles[0]],
    };
  }

  // insert_after_current
  const startIndex = editor.currentIndex + 1;
  editor.insertPagesAfter(pages);
  return {
    appliedIndices: pages.map((_, idx) => startIndex + idx),
    titles,
  };
}
