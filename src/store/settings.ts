import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeTokens } from "@/lib/themes";
import { safePersistStorage } from "@/lib/safe-storage";

export type PanelId =
  | "home"
  | "text"
  | "components"
  | "elements"
  | "library"
  | "media"
  | "design"
  | "layers"
  | "my-designs";

export const PANEL_LABELS: Record<PanelId, string> = {
  home: "Home",
  text: "Text",
  components: "Components",
  elements: "Shapes",
  library: "Library",
  media: "Media",
  design: "Design",
  layers: "Layers",
  "my-designs": "Projects",
};

export type BrandKit = {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  text: string;
  headingFont: string;
  bodyFont: string;
  /** when true, the kit cannot be edited (protected against accidents) */
  locked?: boolean;
};

export type CustomFont = { id: string; name: string; dataUrl: string };

export const DEFAULT_BRAND_KIT: BrandKit = {
  primary: "#2b6bff",
  secondary: "#7df9ff",
  accent: "#ff0080",
  bg: "#0a0f1f",
  text: "#ffffff",
  headingFont: "Archivo Black",
  bodyFont: "Inter",
};

export type TextStyle = { fontFamily: string; fontSize: number; fontWeight: number; color: string };

export const DEFAULT_TEXT_STYLES: Record<"title" | "subtitle" | "body", TextStyle> = {
  title: { fontFamily: "Archivo Black", fontSize: 72, fontWeight: 900, color: "#0a0f1f" },
  subtitle: { fontFamily: "Inter", fontSize: 40, fontWeight: 600, color: "#1e293b" },
  body: { fontFamily: "Inter", fontSize: 24, fontWeight: 400, color: "#334155" },
};

export type TransitionSoundStyle = "whoosh" | "click";

export type WorkspaceBgId =
  "clean" | "aurora" | "warm-paper" | "sage-mist" | "custom-color" | "custom-image";

export const DEFAULT_WORKSPACE_BG: WorkspaceBgId = "clean";

type SettingsState = {
  autoHidePanel: boolean;
  editorTheme: string;
  panels: Record<PanelId, boolean>;
  panelDurationMs: number;
  panelStiffness: number;
  reduceMotion: boolean;
  transitionSound: boolean;
  transitionSoundStyle: TransitionSoundStyle;
  editorDark: boolean;
  workspaceBg: WorkspaceBgId;
  workspaceBgColor: string;
  workspaceBgImage: string | null;
  workspaceBgOpacity: number;
  barColor: string | null;
  barLiquidGlass: boolean;
  a11yCheck: boolean;
  canvasGrid: boolean;
  presentHideHud: boolean;
  presentHide3dButton: boolean;
  presentAutoHideHud: boolean;
  presentHideInk: boolean;
  presentHideSlideCounter: boolean;
  textStyles: Record<"title" | "subtitle" | "body", TextStyle>;
  brandKit: BrandKit;
  appAccent: string;
  customFonts: CustomFont[];
  customThemes: CustomTheme[];
  addCustomFont: (f: CustomFont) => void;
  removeCustomFont: (id: string) => void;
  addCustomTheme: (t: CustomTheme) => void;
  removeCustomTheme: (id: string) => void;
  setBrandKit: (patch: Partial<BrandKit>) => void;
  setAppAccent: (value: string) => void;
  resetBrandKit: () => void;
  setAutoHidePanel: (v: boolean) => void;
  setEditorTheme: (v: string) => void;
  setPanelDurationMs: (v: number) => void;
  setPanelStiffness: (v: number) => void;
  setReduceMotion: (v: number | boolean) => void;
  setTransitionSound: (v: boolean) => void;
  setTransitionSoundStyle: (v: TransitionSoundStyle) => void;
  setEditorDark: (v: boolean) => void;
  setWorkspaceBg: (id: WorkspaceBgId) => void;
  setWorkspaceBgColor: (color: string) => void;
  setWorkspaceBgImage: (dataUrl: string | null) => void;
  setWorkspaceBgOpacity: (opacity: number) => void;
  resetWorkspaceBg: () => void;
  setBarColor: (color: string | null) => void;
  setBarLiquidGlass: (v: boolean) => void;
  resetBarAppearance: () => void;
  setA11yCheck: (v: boolean) => void;
  setCanvasGrid: (v: boolean) => void;
  toggleCanvasGrid: () => void;
  setPresentHideHud: (v: boolean) => void;
  setPresentHide3dButton: (v: boolean) => void;
  setPresentAutoHideHud: (v: boolean) => void;
  setPresentHideInk: (v: boolean) => void;
  setPresentHideSlideCounter: (v: boolean) => void;
  setTextStyle: (role: "title" | "subtitle" | "body", patch: Partial<TextStyle>) => void;
  resetMotion: () => void;
  togglePanel: (id: PanelId) => void;
  resetPanels: () => void;
};

export const DEFAULT_PANEL_DURATION = 460;
export const DEFAULT_PANEL_STIFFNESS = 45;

export const springEasing = (stiffness: number) => {
  const k = Math.max(0, Math.min(100, stiffness)) / 100;
  return `cubic-bezier(0.16, ${(1 + k * 0.85).toFixed(3)}, ${(0.4 - k * 0.15).toFixed(3)}, 1)`;
};

export type CustomTheme = { id: string; name: string; tokens: ThemeTokens };

export const EDITOR_THEMES: Array<{ id: string; label: string; hint: string }> = [
  { id: "everest", label: "Light", hint: "bright editor chrome" },
];

// Everest is a fixed light palette. It deliberately does not depend on slide colors.
export const DEFAULT_EDITOR_THEME = "everest";

const ALL_ON: Record<PanelId, boolean> = {
  home: true,
  text: true,
  components: true,
  elements: true,
  library: true,
  media: true,
  design: true,
  layers: true,
  "my-designs": true,
};

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizePersistedSettings(raw: unknown): Partial<SettingsState> {
  const previous = (isPlainRecord(raw) ? raw : {}) as Partial<SettingsState> & {
    panels?: Record<string, boolean | undefined> | null;
  };
  // Unsplash + Illustrations merged into the Library panel — carry the
  // old visibility flags over so the rail button stays visible.
  const prevPanels: Record<string, unknown> = isPlainRecord(previous.panels) ? previous.panels : {};
  const panels = { ...ALL_ON } as Record<PanelId, boolean>;
  for (const key of Object.keys(ALL_ON) as PanelId[]) {
    if (typeof prevPanels[key] === "boolean") panels[key] = prevPanels[key];
  }
  if (typeof prevPanels.library !== "boolean") {
    panels.library =
      typeof prevPanels.unsplash === "boolean"
        ? prevPanels.unsplash
        : typeof prevPanels.illustrations === "boolean"
          ? prevPanels.illustrations
          : true;
  }

  const prevBg = previous.workspaceBg as string | undefined;
  const validBgs: WorkspaceBgId[] = [
    "clean",
    "aurora",
    "warm-paper",
    "sage-mist",
    "custom-color",
    "custom-image",
  ];
  const workspaceBg: WorkspaceBgId =
    prevBg && validBgs.includes(prevBg as WorkspaceBgId)
      ? (prevBg as WorkspaceBgId)
      : DEFAULT_WORKSPACE_BG;

  const cleanTextStyle = (rawStyle: unknown, fallback: TextStyle): TextStyle => {
    const rec = isPlainRecord(rawStyle) ? rawStyle : {};
    return {
      fontFamily: typeof rec.fontFamily === "string" ? rec.fontFamily : fallback.fontFamily,
      fontSize:
        typeof rec.fontSize === "number" && Number.isFinite(rec.fontSize)
          ? rec.fontSize
          : fallback.fontSize,
      fontWeight:
        typeof rec.fontWeight === "number" && Number.isFinite(rec.fontWeight)
          ? rec.fontWeight
          : fallback.fontWeight,
      color: typeof rec.color === "string" ? rec.color : fallback.color,
    };
  };

  const prevTextStyles: Record<string, unknown> = isPlainRecord(previous.textStyles)
    ? previous.textStyles
    : {};
  const textStyles: Record<"title" | "subtitle" | "body", TextStyle> = {
    title: cleanTextStyle(prevTextStyles.title, DEFAULT_TEXT_STYLES.title),
    subtitle: cleanTextStyle(prevTextStyles.subtitle, DEFAULT_TEXT_STYLES.subtitle),
    body: cleanTextStyle(prevTextStyles.body, DEFAULT_TEXT_STYLES.body),
  };

  const prevBrand: Record<string, unknown> = isPlainRecord(previous.brandKit)
    ? previous.brandKit
    : {};
  const brandKit: BrandKit = {
    primary: typeof prevBrand.primary === "string" ? prevBrand.primary : DEFAULT_BRAND_KIT.primary,
    secondary:
      typeof prevBrand.secondary === "string" ? prevBrand.secondary : DEFAULT_BRAND_KIT.secondary,
    accent: typeof prevBrand.accent === "string" ? prevBrand.accent : DEFAULT_BRAND_KIT.accent,
    bg: typeof prevBrand.bg === "string" ? prevBrand.bg : DEFAULT_BRAND_KIT.bg,
    text: typeof prevBrand.text === "string" ? prevBrand.text : DEFAULT_BRAND_KIT.text,
    headingFont:
      typeof prevBrand.headingFont === "string"
        ? prevBrand.headingFont
        : DEFAULT_BRAND_KIT.headingFont,
    bodyFont:
      typeof prevBrand.bodyFont === "string" ? prevBrand.bodyFont : DEFAULT_BRAND_KIT.bodyFont,
    ...(typeof prevBrand.locked === "boolean" ? { locked: prevBrand.locked } : {}),
  };

  const customFonts = Array.isArray(previous.customFonts)
    ? previous.customFonts.filter(
        (f): f is CustomFont =>
          isPlainRecord(f) &&
          typeof f.id === "string" &&
          typeof f.name === "string" &&
          typeof f.dataUrl === "string",
      )
    : [];

  const customThemes = Array.isArray(previous.customThemes)
    ? previous.customThemes.filter(
        (t): t is CustomTheme =>
          isPlainRecord(t) &&
          typeof t.id === "string" &&
          typeof t.name === "string" &&
          isPlainRecord(t.tokens),
      )
    : [];

  return {
    autoHidePanel: typeof previous.autoHidePanel === "boolean" ? previous.autoHidePanel : false,
    customFonts,
    panels,
    customThemes,
    panelDurationMs:
      typeof previous.panelDurationMs === "number" && Number.isFinite(previous.panelDurationMs)
        ? previous.panelDurationMs
        : DEFAULT_PANEL_DURATION,
    panelStiffness:
      typeof previous.panelStiffness === "number" && Number.isFinite(previous.panelStiffness)
        ? previous.panelStiffness
        : DEFAULT_PANEL_STIFFNESS,
    // Editor chrome is intentionally light; reset removed dark and legacy values.
    editorTheme: DEFAULT_EDITOR_THEME,
    reduceMotion: typeof previous.reduceMotion === "boolean" ? previous.reduceMotion : true,
    transitionSound:
      typeof previous.transitionSound === "boolean" ? previous.transitionSound : true,
    transitionSoundStyle: previous.transitionSoundStyle === "click" ? "click" : "whoosh",
    editorDark: typeof previous.editorDark === "boolean" ? previous.editorDark : false,
    workspaceBg,
    workspaceBgColor:
      typeof previous.workspaceBgColor === "string" ? previous.workspaceBgColor : "#e8eef7",
    workspaceBgImage:
      typeof previous.workspaceBgImage === "string" ? previous.workspaceBgImage : null,
    workspaceBgOpacity:
      typeof previous.workspaceBgOpacity === "number" &&
      Number.isFinite(previous.workspaceBgOpacity)
        ? previous.workspaceBgOpacity
        : 100,
    barColor: typeof previous.barColor === "string" ? previous.barColor : null,
    barLiquidGlass: typeof previous.barLiquidGlass === "boolean" ? previous.barLiquidGlass : false,
    a11yCheck: typeof previous.a11yCheck === "boolean" ? previous.a11yCheck : false,
    canvasGrid: typeof previous.canvasGrid === "boolean" ? previous.canvasGrid : false,
    presentHideHud: typeof previous.presentHideHud === "boolean" ? previous.presentHideHud : false,
    presentHide3dButton:
      typeof previous.presentHide3dButton === "boolean" ? previous.presentHide3dButton : false,
    presentAutoHideHud:
      typeof previous.presentAutoHideHud === "boolean" ? previous.presentAutoHideHud : false,
    presentHideInk: typeof previous.presentHideInk === "boolean" ? previous.presentHideInk : false,
    presentHideSlideCounter:
      typeof previous.presentHideSlideCounter === "boolean"
        ? previous.presentHideSlideCounter
        : false,
    appAccent: typeof previous.appAccent === "string" ? previous.appAccent : "#4f46e5",
    textStyles,
    brandKit,
  };
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      autoHidePanel: false,
      editorTheme: DEFAULT_EDITOR_THEME,
      panels: { ...ALL_ON },
      panelDurationMs: DEFAULT_PANEL_DURATION,
      panelStiffness: DEFAULT_PANEL_STIFFNESS,
      reduceMotion: true,
      transitionSound: true,
      transitionSoundStyle: "whoosh",
      editorDark: false,
      workspaceBg: DEFAULT_WORKSPACE_BG,
      workspaceBgColor: "#e8eef7",
      workspaceBgImage: null,
      workspaceBgOpacity: 100,
      barColor: null,
      barLiquidGlass: false,
      a11yCheck: false,
      canvasGrid: false,
      presentHideHud: false,
      presentHide3dButton: false,
      presentAutoHideHud: false,
      presentHideInk: false,
      presentHideSlideCounter: false,
      textStyles: { ...DEFAULT_TEXT_STYLES },
      brandKit: { ...DEFAULT_BRAND_KIT },
      appAccent: "#4f46e5",
      customThemes: [],
      customFonts: [],
      addCustomFont: (f) =>
        set((s) => ({ customFonts: [...s.customFonts.filter((x) => x.id !== f.id), f] })),
      removeCustomFont: (id) =>
        set((s) => ({ customFonts: s.customFonts.filter((x) => x.id !== id) })),
      addCustomTheme: (t) =>
        set((s) => ({ customThemes: [...s.customThemes.filter((x) => x.id !== t.id), t] })),
      removeCustomTheme: (id) =>
        set((s) => ({
          customThemes: s.customThemes.filter((x) => x.id !== id),
          editorTheme: s.editorTheme === `custom:${id}` ? DEFAULT_EDITOR_THEME : s.editorTheme,
        })),
      setBrandKit: (patch) => set((s) => ({ brandKit: { ...s.brandKit, ...patch } })),
      setAppAccent: (appAccent) => set({ appAccent }),
      resetBrandKit: () => set({ brandKit: { ...DEFAULT_BRAND_KIT } }),
      setAutoHidePanel: (autoHidePanel) => set({ autoHidePanel }),
      setEditorTheme: (editorTheme) => set({ editorTheme }),
      setPanelDurationMs: (panelDurationMs) => set({ panelDurationMs }),
      setPanelStiffness: (panelStiffness) => set({ panelStiffness }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion: Boolean(reduceMotion) }),
      setTransitionSound: (transitionSound) => set({ transitionSound }),
      setTransitionSoundStyle: (transitionSoundStyle) => set({ transitionSoundStyle }),
      setEditorDark: (editorDark) => set({ editorDark }),
      setWorkspaceBg: (workspaceBg) => set({ workspaceBg }),
      setWorkspaceBgColor: (workspaceBgColor) =>
        set({ workspaceBgColor, workspaceBg: "custom-color" }),
      setWorkspaceBgImage: (workspaceBgImage) =>
        set((s) => ({
          workspaceBgImage,
          workspaceBg: workspaceBgImage
            ? "custom-image"
            : s.workspaceBg === "custom-image"
              ? DEFAULT_WORKSPACE_BG
              : s.workspaceBg,
        })),
      setWorkspaceBgOpacity: (workspaceBgOpacity) =>
        set({ workspaceBgOpacity: Math.max(0, Math.min(100, Math.round(workspaceBgOpacity))) }),
      resetWorkspaceBg: () => set({ workspaceBg: DEFAULT_WORKSPACE_BG, workspaceBgOpacity: 100 }),
      setBarColor: (barColor) => set({ barColor }),
      setBarLiquidGlass: (barLiquidGlass) => set({ barLiquidGlass }),
      resetBarAppearance: () => set({ barColor: null, barLiquidGlass: false }),
      setA11yCheck: (a11yCheck) => set({ a11yCheck }),
      setCanvasGrid: (canvasGrid) => set({ canvasGrid }),
      toggleCanvasGrid: () => set((s) => ({ canvasGrid: !s.canvasGrid })),
      setPresentHideHud: (presentHideHud) => set({ presentHideHud }),
      setPresentHide3dButton: (presentHide3dButton) => set({ presentHide3dButton }),
      setPresentAutoHideHud: (presentAutoHideHud) => set({ presentAutoHideHud }),
      setPresentHideInk: (presentHideInk) => set({ presentHideInk }),
      setPresentHideSlideCounter: (presentHideSlideCounter) => set({ presentHideSlideCounter }),
      setTextStyle: (role, patch) =>
        set((s) => ({
          textStyles: { ...s.textStyles, [role]: { ...s.textStyles[role], ...patch } },
        })),
      resetMotion: () =>
        set({
          panelDurationMs: DEFAULT_PANEL_DURATION,
          panelStiffness: DEFAULT_PANEL_STIFFNESS,
          reduceMotion: true,
        }),
      togglePanel: (id) =>
        set((s) => {
          const next = { ...s.panels, [id]: !s.panels[id] };
          if (!Object.values(next).some(Boolean)) return s;
          return { panels: next };
        }),
      resetPanels: () => set({ panels: { ...ALL_ON } }),
    }),
    {
      name: "positron.settings",
      version: 15,
      skipHydration: true,
      storage: safePersistStorage,
      migrate: (state) => sanitizePersistedSettings(state),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...sanitizePersistedSettings(persistedState),
      }),
    },
  ),
);
