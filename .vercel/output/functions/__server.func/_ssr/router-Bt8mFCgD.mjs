import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { c as createRouter, a as createRootRouteWithContext, b as createFileRoute, l as lazyRouteComponent, L as Link, H as HeadContent, S as Scripts, O as Outlet, u as useRouter } from "../_libs/tanstack__react-router.mjs";
import { V as redirect } from "../_libs/tanstack__router-core.mjs";
import { e as jsxDevRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { n as neutralTheme } from "../_libs/astryxdesign__theme-neutral.mjs";
import { s as supabase } from "./client-D5gVHxz6.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import { c as createTanStackInvokeToolHandler, a as createTanStackOAuthProtectedResourceMetadataHandler, b as createTanStackListToolsHandler, d as createTanStackMcpHandler, e as defineTool, f as defineMcp, g as auth } from "../_libs/lovable.dev__mcp-js.mjs";
import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
import { B as BookOpen, A as ArrowLeft, S as ShieldCheck } from "../_libs/lucide-react.mjs";
import { T as Theme } from "../_libs/astryxdesign__core.mjs";
import { n as number, d as string, e as array, r as record, g as unknown } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv.mjs";
import "../_libs/fast-deep-equal.mjs";
import "../_libs/json-schema-traverse.mjs";
import "../_libs/fast-uri.mjs";
import "../_libs/ajv-formats.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/stylexjs__stylex.mjs";
const appCss = "/assets/styles-DiORL3Mt.css";
const useAuthStore = create((set) => ({
  user: null,
  session: null,
  loading: true,
  set: (user, session) => set({ user, session, loading: false }),
  setLoading: (loading) => set({ loading })
}));
let initialized = false;
function useAuthInit() {
  reactExports.useEffect(() => {
    if (initialized) return;
    initialized = true;
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      useAuthStore.getState().set(session?.user ?? null, session);
    });
    supabase.auth.getSession().then(({ data }) => {
      useAuthStore.getState().set(data.session?.user ?? null, data.session);
    });
    return () => sub.subscription.unsubscribe();
  }, []);
}
function useAuth() {
  return useAuthStore();
}
async function signOut() {
  await supabase.auth.signOut();
}
const PANEL_LABELS = {
  home: "Home",
  text: "Text",
  components: "Components",
  elements: "Shapes",
  library: "Library",
  media: "Media",
  design: "Design",
  layers: "Layers",
  "my-designs": "Projects"
};
const DEFAULT_BRAND_KIT = {
  primary: "#2b6bff",
  secondary: "#7df9ff",
  accent: "#ff0080",
  bg: "#0a0f1f",
  text: "#ffffff",
  headingFont: "Archivo Black",
  bodyFont: "Inter"
};
const DEFAULT_TEXT_STYLES = {
  title: { fontFamily: "Archivo Black", fontSize: 72, fontWeight: 900, color: "#0a0f1f" },
  subtitle: { fontFamily: "Inter", fontSize: 40, fontWeight: 600, color: "#1e293b" },
  body: { fontFamily: "Inter", fontSize: 24, fontWeight: 400, color: "#334155" }
};
const DEFAULT_WORKSPACE_BG = "clean";
const DEFAULT_PANEL_DURATION = 460;
const DEFAULT_PANEL_STIFFNESS = 45;
const springEasing = (stiffness) => {
  const k = Math.max(0, Math.min(100, stiffness)) / 100;
  return `cubic-bezier(0.16, ${(1 + k * 0.85).toFixed(3)}, ${(0.4 - k * 0.15).toFixed(3)}, 1)`;
};
const EDITOR_THEMES = [
  { id: "everest", label: "Light", hint: "bright editor chrome" }
];
const DEFAULT_EDITOR_THEME = "everest";
const ALL_ON = {
  home: true,
  text: true,
  components: true,
  elements: true,
  library: true,
  media: true,
  design: true,
  layers: true,
  "my-designs": true
};
const useSettings = create()(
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
      addCustomFont: (f) => set((s) => ({ customFonts: [...s.customFonts.filter((x) => x.id !== f.id), f] })),
      removeCustomFont: (id) => set((s) => ({ customFonts: s.customFonts.filter((x) => x.id !== id) })),
      addCustomTheme: (t) => set((s) => ({ customThemes: [...s.customThemes.filter((x) => x.id !== t.id), t] })),
      removeCustomTheme: (id) => set((s) => ({
        customThemes: s.customThemes.filter((x) => x.id !== id),
        editorTheme: s.editorTheme === `custom:${id}` ? DEFAULT_EDITOR_THEME : s.editorTheme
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
      setWorkspaceBgColor: (workspaceBgColor) => set({ workspaceBgColor, workspaceBg: "custom-color" }),
      setWorkspaceBgImage: (workspaceBgImage) => set((s) => ({
        workspaceBgImage,
        workspaceBg: workspaceBgImage ? "custom-image" : s.workspaceBg === "custom-image" ? DEFAULT_WORKSPACE_BG : s.workspaceBg
      })),
      setWorkspaceBgOpacity: (workspaceBgOpacity) => set({ workspaceBgOpacity: Math.max(0, Math.min(100, Math.round(workspaceBgOpacity))) }),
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
      setTextStyle: (role, patch) => set((s) => ({
        textStyles: { ...s.textStyles, [role]: { ...s.textStyles[role], ...patch } }
      })),
      resetMotion: () => set({
        panelDurationMs: DEFAULT_PANEL_DURATION,
        panelStiffness: DEFAULT_PANEL_STIFFNESS,
        reduceMotion: true
      }),
      togglePanel: (id) => set((s) => {
        const next = { ...s.panels, [id]: !s.panels[id] };
        if (!Object.values(next).some(Boolean)) return s;
        return { panels: next };
      }),
      resetPanels: () => set({ panels: { ...ALL_ON } })
    }),
    {
      name: "positron.settings",
      version: 15,
      skipHydration: true,
      migrate: (state) => {
        const previous = state;
        const prevPanels = previous?.panels ?? {};
        const panels = { ...prevPanels };
        delete panels.unsplash;
        delete panels.illustrations;
        delete panels.plugins;
        delete panels.agent;
        if (panels.library === void 0)
          panels.library = prevPanels.unsplash ?? prevPanels.illustrations ?? true;
        if (panels.media === void 0) panels.media = true;
        if (panels.layers === void 0) panels.layers = true;
        const prevBg = previous?.workspaceBg;
        const validBgs = [
          "clean",
          "aurora",
          "warm-paper",
          "sage-mist",
          "custom-color",
          "custom-image"
        ];
        const workspaceBg = prevBg && validBgs.includes(prevBg) ? prevBg : DEFAULT_WORKSPACE_BG;
        return {
          ...previous,
          customFonts: previous?.customFonts ?? [],
          panels,
          customThemes: previous?.customThemes ?? [],
          // Editor chrome is intentionally light; reset removed dark and legacy values.
          editorTheme: DEFAULT_EDITOR_THEME,
          reduceMotion: true,
          transitionSound: previous?.transitionSound ?? true,
          transitionSoundStyle: previous?.transitionSoundStyle ?? "whoosh",
          editorDark: previous?.editorDark ?? false,
          workspaceBg,
          workspaceBgColor: previous?.workspaceBgColor ?? "#e8eef7",
          workspaceBgImage: previous?.workspaceBgImage ?? null,
          workspaceBgOpacity: typeof previous?.workspaceBgOpacity === "number" ? previous.workspaceBgOpacity : 100,
          barColor: previous?.barColor ?? null,
          barLiquidGlass: previous?.barLiquidGlass ?? false,
          a11yCheck: previous?.a11yCheck ?? false,
          canvasGrid: previous?.canvasGrid ?? false,
          presentHideHud: previous?.presentHideHud ?? false,
          presentHide3dButton: previous?.presentHide3dButton ?? false,
          presentAutoHideHud: previous?.presentAutoHideHud ?? false,
          presentHideInk: previous?.presentHideInk ?? false,
          presentHideSlideCounter: previous?.presentHideSlideCounter ?? false,
          textStyles: previous?.textStyles ?? { ...DEFAULT_TEXT_STYLES },
          brandKit: { ...DEFAULT_BRAND_KIT, ...previous?.brandKit ?? {} }
        };
      }
    }
  )
);
const MAX_WIDGETS = 50;
const MAX_ELEMENTS = 200;
function normalizeWidgets(raw) {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error("A plugin needs a non-empty “widgets” array.");
  }
  const widgets = [];
  for (const w of raw.slice(0, MAX_WIDGETS)) {
    if (!w || typeof w !== "object") continue;
    const widget = w;
    const name = typeof widget.name === "string" && widget.name.trim() ? widget.name.trim() : null;
    const elements = widget.elements;
    const isValid = Array.isArray(elements) ? elements.every(
      (e) => e && typeof e === "object" && typeof e.type === "string"
    ) : typeof elements === "function";
    if (!name || !isValid) continue;
    widgets.push({
      name,
      description: typeof widget.description === "string" ? widget.description : void 0,
      elements
    });
  }
  if (widgets.length === 0) {
    throw new Error(
      "No valid widgets found. Each widget needs a “name” and an “elements” array."
    );
  }
  return widgets;
}
const MAX_APPS = 10;
function normalizeApps(raw) {
  if (!Array.isArray(raw)) return [];
  const apps = [];
  for (const a of raw.slice(0, MAX_APPS)) {
    if (!a || typeof a !== "object") continue;
    const app = a;
    const name = typeof app.name === "string" && app.name.trim() ? app.name.trim() : null;
    const type = app.type === "paint" || app.type === "video" || app.type === "search" || app.type === "runtime" ? app.type : null;
    if (!name || !type) continue;
    const cfg = app.config ?? {};
    apps.push({
      id: typeof app.id === "string" ? app.id : void 0,
      name,
      description: typeof app.description === "string" ? app.description : void 0,
      type,
      config: {
        colors: Array.isArray(cfg.colors) ? cfg.colors.filter((x) => typeof x === "string").slice(0, 12) : void 0,
        defaultColor: typeof cfg.defaultColor === "string" ? cfg.defaultColor : void 0,
        brushSizes: Array.isArray(cfg.brushSizes) ? cfg.brushSizes.filter((x) => typeof x === "number").slice(0, 6) : void 0,
        bg: typeof cfg.bg === "string" ? cfg.bg : void 0,
        width: typeof cfg.width === "number" ? Math.min(3840, Math.max(64, Math.round(cfg.width))) : void 0,
        height: typeof cfg.height === "number" ? Math.min(2160, Math.max(64, Math.round(cfg.height))) : void 0,
        html: typeof cfg.html === "string" ? cfg.html.slice(0, 2e5) : void 0
      }
    });
  }
  return apps;
}
function evaluatePluginCode(code) {
  const trimmed = code.trim();
  if (!trimmed) throw new Error("Paste some plugin code first.");
  let captured;
  let returned;
  try {
    const fn = new Function("diapolabPlugin", `"use strict";
${trimmed}`);
    returned = fn((p) => {
      captured = p;
    });
  } catch {
    captured = void 0;
    returned = void 0;
  }
  let obj = captured ?? returned;
  if (!obj || typeof obj !== "object") {
    try {
      obj = new Function(`"use strict"; return (${trimmed})`)();
    } catch {
      obj = null;
    }
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error(
      "Could not read the plugin. Call diapolabPlugin({ name, widgets: [...] }) or return that object."
    );
  }
  const raw = obj;
  const name = typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : null;
  if (!name) throw new Error('The plugin object needs a "name" string.');
  return {
    name,
    author: typeof raw.author === "string" ? raw.author : void 0,
    version: typeof raw.version === "string" ? raw.version : void 0,
    description: typeof raw.description === "string" ? raw.description : void 0,
    widgets: normalizeWidgets(raw.widgets),
    apps: normalizeApps(raw.apps)
  };
}
function evalObject(code, callbackName) {
  const trimmed = code.trim();
  if (!trimmed) throw new Error("Paste some code first.");
  let captured;
  try {
    const fn = new Function(callbackName, `"use strict";
${trimmed}`);
    fn((p) => {
      captured = p;
    });
  } catch {
  }
  let obj = captured;
  if (!obj || typeof obj !== "object") {
    try {
      obj = new Function(`"use strict"; return (${trimmed})`)();
    } catch {
      obj = null;
    }
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error(
      `Could not read the code. Call ${callbackName}({ ... }) or return that object.`
    );
  }
  return obj;
}
function readMeta(raw) {
  const name = typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : null;
  if (!name) throw new Error('The object needs a "name" string.');
  return {
    name,
    author: typeof raw.author === "string" ? raw.author : void 0,
    version: typeof raw.version === "string" ? raw.version : void 0,
    description: typeof raw.description === "string" ? raw.description : void 0
  };
}
function evaluateAppCode(code) {
  const raw = evalObject(code, "diapolabApp");
  const apps = normalizeApps(raw.apps);
  if (apps.length === 0) {
    throw new Error(
      'App code needs a non-empty "apps" array (type "paint", "video", "search" or "runtime").'
    );
  }
  return { ...readMeta(raw), widgets: [], apps };
}
function evaluatePackCode(code) {
  const raw = evalObject(code, "diapolabPack");
  return { ...readMeta(raw), widgets: normalizeWidgets(raw.widgets), apps: [] };
}
const SAMPLE_PLUGIN_CODE = `diapolabPlugin({
  name: "Starter Kit",
  author: "DiapoLab",
  version: "1.0.0",
  description: "Two ready-to-drop widget presets.",
  apps: [
    {
      name: "Quick paint",
      description: "Doodle on a pad, insert it as an image",
      type: "paint",
      config: {
        colors: ["#2563eb", "#ff0080", "#ffd84a", "#059669", "#111827"],
        defaultColor: "#2563eb",
        bg: "#f8fafc",
      },
    },
  ],
  widgets: [
    {
      name: "Section header",
      description: "Accent bar + big title",
      elements: [
        { type: "shape", x: 120, y: 160, width: 160, height: 16, rotation: 0, shape: "rect", fill: "#2563eb", stroke: "transparent", strokeWidth: 0 },
        { type: "text", x: 120, y: 196, width: 900, height: 120, rotation: 0, text: "Section title", fontSize: 64, color: "#0f172a", fontWeight: 900, fontFamily: "Archivo Black", align: "left" }
      ]
    },
    {
      name: "Quote block",
      description: "Italic pull-quote",
      elements: [
        { type: "text", x: 160, y: 420, width: 800, height: 140, rotation: 0, text: "“Design is intelligence made visible.”", fontSize: 40, color: "#1e293b", fontWeight: 600, fontFamily: "Georgia", align: "left", italic: true }
      ]
    }
  ]
});`;
const PAINT_APP = {
  id: "paint",
  name: "Paint",
  description: "Drawing studio — brush, shapes, arrows & more",
  type: "paint",
  config: {
    colors: [
      "#0a0f1f",
      "#2563eb",
      "#ff0080",
      "#ffd84a",
      "#059669",
      "#7c3aed",
      "#f97316",
      "#7df9ff"
    ],
    defaultColor: "#2563eb",
    brushSizes: [4, 8, 16, 28, 48],
    bg: "#ffffff"
  }
};
const VIDEO_APP = {
  id: "video",
  name: "Video",
  description: "Upload, trim & insert video clips",
  type: "video"
};
const SEARCH_APP = {
  id: "context-search",
  name: "AI Search",
  description: "Search the web with Context.dev",
  type: "search"
};
const WIDGET_PACK_ELEMENTS = [
  // ---- GLITCH ----------------------------------------------------------
  {
    name: "Glitch · Title",
    description: "RGB-split heading with scan slices",
    elements: [
      {
        id: "w",
        type: "text",
        x: 120,
        y: 200,
        width: 1100,
        height: 150,
        rotation: 0,
        text: "SYSTEM FAILURE",
        fontSize: 104,
        color: "#00ffff",
        fontWeight: 900,
        fontFamily: "Archivo Black",
        align: "left",
        letterSpacing: 0.06,
        opacity: 0.9
      },
      {
        id: "w",
        type: "text",
        x: 112,
        y: 208,
        width: 1100,
        height: 150,
        rotation: 0,
        text: "SYSTEM FAILURE",
        fontSize: 104,
        color: "#ff0080",
        fontWeight: 900,
        fontFamily: "Archivo Black",
        align: "left",
        letterSpacing: 0.06,
        opacity: 0.9
      },
      {
        id: "w",
        type: "text",
        x: 116,
        y: 204,
        width: 1100,
        height: 150,
        rotation: 0,
        text: "SYSTEM FAILURE",
        fontSize: 104,
        color: "#ffffff",
        fontWeight: 900,
        fontFamily: "Archivo Black",
        align: "left",
        letterSpacing: 0.06
      },
      {
        id: "w",
        type: "shape",
        x: 118,
        y: 248,
        width: 420,
        height: 10,
        rotation: 0,
        shape: "rect",
        fill: "#7df9ff",
        stroke: "transparent",
        strokeWidth: 0,
        opacity: 0.9
      },
      {
        id: "w",
        type: "shape",
        x: 240,
        y: 306,
        width: 300,
        height: 6,
        rotation: 0,
        shape: "rect",
        fill: "#ff0080",
        stroke: "transparent",
        strokeWidth: 0,
        opacity: 0.8
      }
    ]
  },
  {
    name: "Glitch · Badge",
    description: "Dark plate + glitched monospace label",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 140,
        width: 460,
        height: 140,
        rotation: 0,
        shape: "rect",
        fill: "#0a0f1f",
        stroke: "#ff0080",
        strokeWidth: 3,
        effect: "glitch"
      },
      {
        id: "w",
        type: "text",
        x: 176,
        y: 176,
        width: 400,
        height: 70,
        rotation: 0,
        text: "ERROR_404",
        fontSize: 44,
        color: "#7df9ff",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left",
        letterSpacing: 0.08
      },
      {
        id: "w",
        type: "text",
        x: 180,
        y: 180,
        width: 400,
        height: 70,
        rotation: 0,
        text: "ERROR_404",
        fontSize: 44,
        color: "#ff0080",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left",
        letterSpacing: 0.08,
        opacity: 0.7
      }
    ]
  },
  // ---- TERMINAL --------------------------------------------------------
  {
    name: "Terminal · Window",
    description: "macOS-style terminal with prompt lines",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 140,
        width: 720,
        height: 420,
        rotation: 0,
        shape: "rect",
        fill: "#0a0f1f",
        stroke: "#1e293b",
        strokeWidth: 3,
        cornerRadius: 18
      },
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 140,
        width: 720,
        height: 56,
        rotation: 0,
        shape: "rect",
        fill: "#1e293b",
        stroke: "transparent",
        strokeWidth: 0
      },
      {
        id: "w",
        type: "shape",
        x: 164,
        y: 162,
        width: 16,
        height: 16,
        rotation: 0,
        shape: "circle",
        fill: "#ff5f57",
        stroke: "transparent",
        strokeWidth: 0
      },
      {
        id: "w",
        type: "shape",
        x: 190,
        y: 162,
        width: 16,
        height: 16,
        rotation: 0,
        shape: "circle",
        fill: "#febc2e",
        stroke: "transparent",
        strokeWidth: 0
      },
      {
        id: "w",
        type: "shape",
        x: 216,
        y: 162,
        width: 16,
        height: 16,
        rotation: 0,
        shape: "circle",
        fill: "#28c840",
        stroke: "transparent",
        strokeWidth: 0
      },
      {
        id: "w",
        type: "text",
        x: 260,
        y: 156,
        width: 400,
        height: 30,
        rotation: 0,
        text: "bash — 80×24",
        fontSize: 18,
        color: "#94a3b8",
        fontWeight: 500,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 168,
        y: 220,
        width: 660,
        height: 36,
        rotation: 0,
        text: "$ npm run dev",
        fontSize: 22,
        color: "#4ade80",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 168,
        y: 258,
        width: 660,
        height: 36,
        rotation: 0,
        text: "ready in 412ms",
        fontSize: 22,
        color: "#e2e8f0",
        fontWeight: 400,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 168,
        y: 296,
        width: 660,
        height: 36,
        rotation: 0,
        text: "$ _",
        fontSize: 22,
        color: "#4ade80",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left"
      }
    ]
  },
  {
    name: "Terminal · Prompt",
    description: "Inline command line with cursor",
    elements: [
      {
        id: "w",
        type: "text",
        x: 140,
        y: 150,
        width: 700,
        height: 60,
        rotation: 0,
        text: "> type your command_",
        fontSize: 40,
        color: "#4ade80",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left",
        letterSpacing: 0.04
      },
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 216,
        width: 620,
        height: 4,
        rotation: 0,
        shape: "rect",
        fill: "#1e293b",
        stroke: "transparent",
        strokeWidth: 0
      }
    ]
  },
  // ---- DIGITAL ---------------------------------------------------------
  {
    name: "Digital · Stat card",
    description: "Neon stat panel, Orbitron numerals",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 140,
        width: 560,
        height: 340,
        rotation: 0,
        shape: "rect",
        fill: "#0a0f1f",
        stroke: "#7df9ff",
        strokeWidth: 2,
        effect: "neon"
      },
      {
        id: "w",
        type: "text",
        x: 180,
        y: 190,
        width: 480,
        height: 130,
        rotation: 0,
        text: "98.6%",
        fontSize: 110,
        color: "#7df9ff",
        fontWeight: 900,
        fontFamily: "'Orbitron', sans-serif",
        align: "left",
        letterSpacing: 0.04
      },
      {
        id: "w",
        type: "shape",
        x: 182,
        y: 340,
        width: 300,
        height: 5,
        rotation: 0,
        shape: "rect",
        fill: "#7df9ff",
        stroke: "transparent",
        strokeWidth: 0,
        opacity: 0.7
      },
      {
        id: "w",
        type: "text",
        x: 180,
        y: 370,
        width: 480,
        height: 60,
        rotation: 0,
        text: "UPTIME — ALL SYSTEMS",
        fontSize: 26,
        color: "#7df9ff",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "left",
        letterSpacing: 0.24
      }
    ]
  },
  {
    name: "Digital · Badge",
    description: "Neon hexagon chip with status",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 160,
        y: 140,
        width: 220,
        height: 220,
        rotation: 0,
        shape: "hexagon",
        fill: "#052e2b",
        stroke: "#7df9ff",
        strokeWidth: 4,
        effect: "neon"
      },
      {
        id: "w",
        type: "text",
        x: 140,
        y: 380,
        width: 260,
        height: 40,
        rotation: 0,
        text: "SYS ONLINE",
        fontSize: 24,
        color: "#7df9ff",
        fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        align: "center",
        letterSpacing: 0.18
      }
    ]
  },
  // ---- GLASS -----------------------------------------------------------
  {
    name: "Glass · Card",
    description: "Frosted translucent card + copy",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 140,
        width: 640,
        height: 380,
        rotation: 0,
        shape: "rect",
        fill: "rgba(255,255,255,0.18)",
        stroke: "rgba(255,255,255,0.6)",
        strokeWidth: 2,
        cornerRadius: 32,
        effect: "liquid_glass"
      },
      {
        id: "w",
        type: "text",
        x: 184,
        y: 190,
        width: 560,
        height: 70,
        rotation: 0,
        text: "Frosted headline",
        fontSize: 46,
        color: "#ffffff",
        fontWeight: 800,
        fontFamily: "Inter",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 184,
        y: 270,
        width: 560,
        height: 130,
        rotation: 0,
        text: "A translucent glass panel that floats over any background — the blur is applied by the liquid-glass effect.",
        fontSize: 22,
        color: "rgba(255,255,255,0.85)",
        fontWeight: 400,
        fontFamily: "Inter",
        align: "left",
        lineHeight: 1.5
      }
    ]
  },
  {
    name: "Glass · Pill badge",
    description: "Capsule chip with centered label",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 150,
        width: 360,
        height: 110,
        rotation: 0,
        shape: "capsule",
        fill: "rgba(255,255,255,0.22)",
        stroke: "rgba(255,255,255,0.65)",
        strokeWidth: 2,
        effect: "liquid_glass"
      },
      {
        id: "w",
        type: "text",
        x: 140,
        y: 175,
        width: 360,
        height: 60,
        rotation: 0,
        text: "DROPLETS",
        fontSize: 32,
        color: "#ffffff",
        fontWeight: 800,
        fontFamily: "Inter",
        align: "center",
        letterSpacing: 0.12
      }
    ]
  },
  // ---- MODERN ----------------------------------------------------------
  {
    name: "Modern · Section header",
    description: "Accent bar + title + subtitle",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 160,
        width: 160,
        height: 16,
        rotation: 0,
        shape: "rect",
        fill: "#2563eb",
        stroke: "transparent",
        strokeWidth: 0,
        cornerRadius: 8
      },
      {
        id: "w",
        type: "text",
        x: 140,
        y: 196,
        width: 900,
        height: 120,
        rotation: 0,
        text: "Section title",
        fontSize: 72,
        color: "#0f172a",
        fontWeight: 900,
        fontFamily: "Archivo Black",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 144,
        y: 322,
        width: 760,
        height: 50,
        rotation: 0,
        text: "A short supporting sentence goes here.",
        fontSize: 26,
        color: "#64748b",
        fontWeight: 500,
        fontFamily: "Inter",
        align: "left"
      }
    ]
  },
  {
    name: "Modern · Stat",
    description: "White stat tile, big number + trend",
    elements: [
      {
        id: "w",
        type: "shape",
        x: 140,
        y: 140,
        width: 460,
        height: 300,
        rotation: 0,
        shape: "rect",
        fill: "#ffffff",
        stroke: "#e2e8f0",
        strokeWidth: 2,
        cornerRadius: 28,
        shadow: { x: 0, y: 18, blur: 40, color: "rgba(15,23,42,0.14)" }
      },
      {
        id: "w",
        type: "text",
        x: 184,
        y: 184,
        width: 380,
        height: 120,
        rotation: 0,
        text: "12.4k",
        fontSize: 88,
        color: "#0f172a",
        fontWeight: 900,
        fontFamily: "Archivo Black",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 188,
        y: 320,
        width: 380,
        height: 50,
        rotation: 0,
        text: "+18% this month",
        fontSize: 24,
        color: "#059669",
        fontWeight: 700,
        fontFamily: "Inter",
        align: "left"
      },
      {
        id: "w",
        type: "text",
        x: 188,
        y: 368,
        width: 380,
        height: 40,
        rotation: 0,
        text: "ACTIVE USERS",
        fontSize: 18,
        color: "#94a3b8",
        fontWeight: 700,
        fontFamily: "Inter",
        align: "left",
        letterSpacing: 0.14
      }
    ]
  }
];
const PREINSTALLED_PLUGINS = [
  {
    id: "builtin-widget-packs",
    name: "Widget packs",
    author: "DiapoLab",
    version: "1.0.0",
    description: "Preinstalled packs — glitch, terminal, digital, glass & modern text/shape groups.",
    enabled: true,
    widgets: WIDGET_PACK_ELEMENTS,
    apps: [],
    importedAt: 0
  },
  {
    id: "builtin-paint",
    name: "Paint",
    author: "DiapoLab",
    version: "1.0.0",
    description: "Built-in paint studio — draw on a pad, insert on the slide.",
    enabled: true,
    widgets: [],
    apps: [PAINT_APP],
    importedAt: 0
  },
  {
    id: "builtin-video",
    name: "Video",
    author: "DiapoLab",
    version: "1.0.0",
    description: "Built-in video editor — upload a clip, trim it, insert it.",
    enabled: true,
    widgets: [],
    apps: [VIDEO_APP],
    importedAt: 0
  },
  {
    id: "builtin-context-search",
    name: "AI Search",
    author: "DiapoLab",
    version: "1.0.0",
    description: "Search the web with Context.dev and open sourced results.",
    enabled: true,
    widgets: [],
    apps: [SEARCH_APP],
    importedAt: 0
  }
];
function allPlugins(userPlugins) {
  return [...PREINSTALLED_PLUGINS, ...userPlugins];
}
const usePlugins = create()(
  persist(
    (set) => ({
      plugins: [],
      importPlugin: (code) => {
        const meta = evaluatePluginCode(code);
        const plugin = {
          ...meta,
          id: crypto.randomUUID(),
          enabled: true,
          importedAt: Date.now()
        };
        set((s) => ({
          // Re-importing the same plugin name replaces it.
          plugins: [...s.plugins.filter((p) => p.name !== plugin.name), plugin]
        }));
        return plugin;
      },
      importAppPlugin: (code) => {
        const meta = evaluateAppCode(code);
        const plugin = {
          ...meta,
          id: crypto.randomUUID(),
          enabled: true,
          importedAt: Date.now()
        };
        set((s) => ({ plugins: [...s.plugins.filter((p) => p.name !== plugin.name), plugin] }));
        return plugin;
      },
      importPackPlugin: (code) => {
        const meta = evaluatePackCode(code);
        const plugin = {
          ...meta,
          id: crypto.randomUUID(),
          enabled: true,
          importedAt: Date.now()
        };
        set((s) => ({ plugins: [...s.plugins.filter((p) => p.name !== plugin.name), plugin] }));
        return plugin;
      },
      removePlugin: (id) => set((s) => ({ plugins: s.plugins.filter((p) => p.id !== id) })),
      togglePlugin: (id) => set((s) => ({
        plugins: s.plugins.map((p) => p.id === id ? { ...p, enabled: !p.enabled } : p)
      }))
    }),
    { name: "diapolab.plugins.v1", skipHydration: true }
  )
);
function instantiateWidget(widget, baseX = 140, baseY = 140) {
  const raw = typeof widget.elements === "function" ? widget.elements() : widget.elements;
  const elements = Array.isArray(raw) ? raw.slice(0, MAX_ELEMENTS) : [];
  let minX = Infinity;
  let minY = Infinity;
  for (const el of elements) {
    minX = Math.min(minX, typeof el.x === "number" ? el.x : 0);
    minY = Math.min(minY, typeof el.y === "number" ? el.y : 0);
  }
  const dx = baseX - (minX === Infinity ? 0 : minX);
  const dy = baseY - (minY === Infinity ? 0 : minY);
  const groupId = crypto.randomUUID();
  return elements.map(
    (el) => ({
      ...el,
      id: crypto.randomUUID(),
      groupId,
      x: (typeof el.x === "number" ? el.x : 0) + dx,
      y: (typeof el.y === "number" ? el.y : 0) + dy
    })
  );
}
const DEFAULT_PAGES = [
  {
    id: "dd_slide_01",
    elements: [],
    bgColor: "#ffffff",
    duration: 3
  }
];
const THREE_SCENE_PRESETS = [
  {
    id: "studio",
    label: "Studio",
    description: "Dark architectural stage & pedestal",
    config: {
      scenePreset: "studio",
      bgColor: "#090d16",
      accentColor: "#3b82f6",
      frameColor: "#3b475d",
      floorColor: "#131c2e",
      showFloor: true,
      showParticles: true,
      duration: 1.25
    }
  },
  {
    id: "minimal",
    label: "Gallery",
    description: "Bright museum light & silver bezel",
    config: {
      scenePreset: "minimal",
      bgColor: "#edf2f8",
      accentColor: "#2563eb",
      frameColor: "#d5dce6",
      floorColor: "#e2e8f0",
      showFloor: true,
      showParticles: false,
      duration: 1.15
    }
  },
  {
    id: "aurora",
    label: "Aurora",
    description: "Polar night sky with glowing ribbons",
    config: {
      scenePreset: "aurora",
      bgColor: "#04131c",
      accentColor: "#14b8a6",
      frameColor: "#1e3a4c",
      floorColor: "#08202e",
      showFloor: true,
      showParticles: true,
      duration: 1.35
    }
  },
  {
    id: "monolith",
    label: "Monolith",
    description: "Flanking obsidian pillars & edge light",
    config: {
      scenePreset: "monolith",
      bgColor: "#0b0d12",
      accentColor: "#6366f1",
      frameColor: "#272c38",
      floorColor: "#141822",
      showFloor: true,
      showParticles: true,
      duration: 1.3
    }
  },
  {
    id: "orbit",
    label: "Astrolabe",
    description: "Counter-rotating precision gyro rings",
    config: {
      scenePreset: "orbit",
      bgColor: "#07101f",
      accentColor: "#38bdf8",
      frameColor: "#334155",
      floorColor: "#0d1b33",
      showFloor: true,
      showParticles: true,
      duration: 1.25
    }
  },
  {
    id: "grid",
    label: "Cyber Grid",
    description: "Wireframe horizon & hex data pylons",
    config: {
      scenePreset: "grid",
      bgColor: "#050c14",
      accentColor: "#06b6d4",
      frameColor: "#172b3f",
      floorColor: "#081726",
      showFloor: true,
      showParticles: true,
      duration: 1.2
    }
  },
  {
    id: "horizon",
    label: "Sunset Dunes",
    description: "Sculpted ridge silhouette & amber halo",
    config: {
      scenePreset: "horizon",
      bgColor: "#1a111a",
      accentColor: "#f59e0b",
      frameColor: "#4f373f",
      floorColor: "#291923",
      showFloor: true,
      showParticles: true,
      duration: 1.35
    }
  },
  {
    id: "prism",
    label: "Prism Atrium",
    description: "Crystal shards in luminous daylight",
    config: {
      scenePreset: "prism",
      bgColor: "#eef2ff",
      accentColor: "#ec4899",
      frameColor: "#cbd5e1",
      floorColor: "#e0e7ff",
      showFloor: true,
      showParticles: true,
      duration: 1.2
    }
  },
  {
    id: "nebula",
    label: "Nebula",
    description: "Cosmic halo rings & drifting stardust",
    config: {
      scenePreset: "nebula",
      bgColor: "#0c071c",
      accentColor: "#a855f7",
      frameColor: "#352659",
      floorColor: "#170e33",
      showFloor: true,
      showParticles: true,
      duration: 1.35
    }
  },
  {
    id: "void",
    label: "Pure Void",
    description: "Zero-clutter floating stage",
    config: {
      scenePreset: "void",
      bgColor: "#090d16",
      accentColor: "#60a5fa",
      frameColor: "#1e293b",
      floorColor: "#090d16",
      showFloor: false,
      showParticles: false,
      duration: 1.1
    }
  }
];
const DEFAULT_THREE_SCENE = THREE_SCENE_PRESETS[0].config;
const THREE_COLOR_SWATCHES = {
  bg: ["#090d16", "#04131c", "#0c071c", "#1a111a", "#0b0d12", "#edf2f8", "#eef2ff", "#fef3c7"],
  accent: ["#3b82f6", "#06b6d4", "#14b8a6", "#a855f7", "#ec4899", "#f59e0b", "#6366f1", "#ffffff"],
  frame: ["#3b475d", "#1e293b", "#272c38", "#352659", "#4f373f", "#94a3b8", "#d5dce6", "#f8fafc"],
  floor: ["#131c2e", "#08202e", "#170e33", "#291923", "#141822", "#cbd5e1", "#e0e7ff", "#f1f5f9"]
};
const CURATED_COLOR_HARMONIES = [
  { bgColor: "#06131c", accentColor: "#2dd4bf", frameColor: "#1e3a4c", floorColor: "#0a2230" },
  { bgColor: "#180b1f", accentColor: "#f43f5e", frameColor: "#422040", floorColor: "#29122e" },
  { bgColor: "#0c1424", accentColor: "#fbbf24", frameColor: "#2a354d", floorColor: "#152138" },
  { bgColor: "#f1f5f9", accentColor: "#4f46e5", frameColor: "#cbd5e1", floorColor: "#e2e8f0" },
  { bgColor: "#091710", accentColor: "#34d399", frameColor: "#1d3b2b", floorColor: "#10291c" },
  { bgColor: "#fdf2f8", accentColor: "#db2777", frameColor: "#fbcfe8", floorColor: "#fce7f3" },
  { bgColor: "#0b0f19", accentColor: "#38bdf8", frameColor: "#253147", floorColor: "#121a2b" }
];
function getPresetSceneConfig(preset) {
  return (THREE_SCENE_PRESETS.find((p) => p.id === preset) ?? THREE_SCENE_PRESETS[0]).config;
}
function resolveThreeScene(patch, fallbackLight = false) {
  const base = fallbackLight ? getPresetSceneConfig("minimal") : DEFAULT_THREE_SCENE;
  if (!patch) return { ...base };
  const presetBase = patch.scenePreset ? getPresetSceneConfig(patch.scenePreset) : base;
  return {
    scenePreset: patch.scenePreset ?? presetBase.scenePreset,
    bgColor: patch.bgColor ?? presetBase.bgColor,
    accentColor: patch.accentColor ?? presetBase.accentColor,
    frameColor: patch.frameColor ?? presetBase.frameColor,
    floorColor: patch.floorColor ?? presetBase.floorColor,
    showFloor: patch.showFloor ?? presetBase.showFloor,
    showParticles: patch.showParticles ?? presetBase.showParticles,
    duration: typeof patch.duration === "number" && Number.isFinite(patch.duration) ? Math.max(0.55, Math.min(2.4, patch.duration)) : presetBase.duration
  };
}
function isLightColor(hex) {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length !== 3 && clean.length !== 6) return false;
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return false;
  const r = num >> 16 & 255;
  const g = num >> 8 & 255;
  const b = num & 255;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.58;
}
const DEFAULT_ARRANGE_OPTIONS = {
  mode: "smart",
  gap: 32,
  margin: 80,
  align: "center",
  anchor: "canvas",
  keepInBounds: true,
  allowResize: true
};
function getElementAabb(el) {
  const rad = (el.rotation ?? 0) * Math.PI / 180;
  const c = Math.abs(Math.cos(rad));
  const s = Math.abs(Math.sin(rad));
  const aabbW = Math.max(8, el.width * c + el.height * s);
  const aabbH = Math.max(8, el.width * s + el.height * c);
  const cx = el.x + el.width / 2;
  const cy = el.y + el.height / 2;
  return {
    left: cx - aabbW / 2,
    top: cy - aabbH / 2,
    aabbW,
    aabbH
  };
}
function getAabbSize(width, height, rotation = 0) {
  const rad = rotation * Math.PI / 180;
  const c = Math.abs(Math.cos(rad));
  const s = Math.abs(Math.sin(rad));
  return {
    aabbW: Math.max(8, width * c + height * s),
    aabbH: Math.max(8, width * s + height * c)
  };
}
function toItemBoxes(elements) {
  return elements.map((el, origIndex) => {
    const aabb = getElementAabb(el);
    return {
      id: el.id,
      el,
      origIndex,
      width: Math.max(8, el.width),
      height: Math.max(8, el.height),
      aabbW: aabb.aabbW,
      aabbH: aabb.aabbH,
      left: aabb.left,
      top: aabb.top,
      scale: 1
    };
  });
}
function scaleBox(box, factor) {
  if (factor >= 0.999 || factor <= 0) return;
  const clamped = Math.max(0.15, factor);
  box.scale *= clamped;
  box.width = Math.max(8, box.width * clamped);
  box.height = Math.max(8, box.height * clamped);
  const next = getAabbSize(box.width, box.height, box.el.rotation);
  box.aabbW = next.aabbW;
  box.aabbH = next.aabbH;
}
function boxesOverlap(a, b, minGap = 0) {
  return a.left < b.left + b.aabbW + minGap - 0.01 && a.left + a.aabbW + minGap - 0.01 > b.left && a.top < b.top + b.aabbH + minGap - 0.01 && a.top + a.aabbH + minGap - 0.01 > b.top;
}
function countElementOverlaps(elements) {
  const aabbs = elements.map((e) => getElementAabb(e));
  let overlaps = 0;
  for (let i = 0; i < aabbs.length; i++) {
    for (let j = i + 1; j < aabbs.length; j++) {
      if (boxesOverlap(aabbs[i], aabbs[j], 0)) overlaps++;
    }
  }
  return overlaps;
}
function sortReadingOrder(boxes) {
  const byY = [...boxes].sort(
    (a, b) => a.top + a.aabbH / 2 - (b.top + b.aabbH / 2) || a.left - b.left
  );
  const rows = [];
  for (const b of byY) {
    const cy = b.top + b.aabbH / 2;
    const lastRow = rows[rows.length - 1];
    if (!lastRow) {
      rows.push([b]);
      continue;
    }
    const avgRowCy = lastRow.reduce((sum, item) => sum + item.top + item.aabbH / 2, 0) / lastRow.length;
    const avgRowH = lastRow.reduce((sum, item) => sum + item.aabbH, 0) / lastRow.length;
    const threshold = Math.max(24, Math.min(avgRowH, b.aabbH) * 0.5);
    if (Math.abs(cy - avgRowCy) <= threshold) {
      lastRow.push(b);
    } else {
      rows.push([b]);
    }
  }
  return rows.flatMap(
    (row) => row.sort((a, b) => a.left + a.aabbW / 2 - (b.left + b.aabbW / 2) || a.top - b.top)
  );
}
function computeTargetRegion(boxes, canvasW, canvasH, options) {
  const safeMargin = Math.max(
    0,
    Math.min(options.margin, Math.floor(Math.min(canvasW, canvasH) * 0.35))
  );
  const canvasRegion = {
    x: safeMargin,
    y: safeMargin,
    w: Math.max(120, canvasW - safeMargin * 2),
    h: Math.max(120, canvasH - safeMargin * 2)
  };
  if (options.anchor === "canvas") return canvasRegion;
  const minX = Math.min(...boxes.map((b) => b.left));
  const minY = Math.min(...boxes.map((b) => b.top));
  const maxX = Math.max(...boxes.map((b) => b.left + b.aabbW));
  const maxY = Math.max(...boxes.map((b) => b.top + b.aabbH));
  const selW = Math.max(160, maxX - minX);
  const selH = Math.max(120, maxY - minY);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const w = options.keepInBounds ? Math.min(canvasRegion.w, Math.max(selW, Math.min(canvasRegion.w, selW * 1.15))) : selW;
  const h = options.keepInBounds ? Math.min(canvasRegion.h, Math.max(selH, Math.min(canvasRegion.h, selH * 1.15))) : selH;
  let x = cx - w / 2;
  let y = cy - h / 2;
  if (options.keepInBounds) {
    x = Math.max(canvasRegion.x, Math.min(canvasRegion.x + canvasRegion.w - w, x));
    y = Math.max(canvasRegion.y, Math.min(canvasRegion.y + canvasRegion.h - h, y));
  }
  return { x, y, w, h };
}
function clampRegionOffset(totalW, totalH, region, align, canvasW, canvasH, margin, keepInBounds) {
  let ox = align === "start" ? region.x : align === "end" ? region.x + region.w - totalW : region.x + (region.w - totalW) / 2;
  let oy = align === "start" ? region.y : align === "end" ? region.y + region.h - totalH : region.y + (region.h - totalH) / 2;
  if (keepInBounds) {
    const safeM = Math.max(0, Math.min(margin, Math.floor(Math.min(canvasW, canvasH) * 0.35)));
    if (totalW <= canvasW - safeM * 2) {
      ox = Math.max(safeM, Math.min(canvasW - safeM - totalW, ox));
    } else {
      ox = (canvasW - totalW) / 2;
    }
    if (totalH <= canvasH - safeM * 2) {
      oy = Math.max(safeM, Math.min(canvasH - safeM - totalH, oy));
    } else {
      oy = (canvasH - totalH) / 2;
    }
  }
  return { ox, oy };
}
function layoutGrid(boxes, region, canvasW, canvasH, options) {
  const ordered = sortReadingOrder(boxes);
  const n = ordered.length;
  const gap = Math.max(0, options.gap);
  const avgAspect = ordered.reduce((sum, b) => sum + b.aabbW / Math.max(1, b.aabbH), 0) / Math.max(1, n);
  const regionAspect = region.w / Math.max(1, region.h);
  let bestCols = 1;
  let bestScore = -Infinity;
  for (let cols2 = 1; cols2 <= n; cols2++) {
    const rows2 = Math.ceil(n / cols2);
    const cellW2 = Math.max(16, (region.w - gap * (cols2 - 1)) / cols2);
    const cellH2 = Math.max(16, (region.h - gap * (rows2 - 1)) / rows2);
    let scaleSum = 0;
    let minScale = 1;
    for (const b of ordered) {
      const s = Math.min(1, cellW2 / b.aabbW, cellH2 / b.aabbH);
      scaleSum += s;
      minScale = Math.min(minScale, s);
    }
    const avgScale = scaleSum / n;
    const emptyCells = cols2 * rows2 - n;
    const emptyPenalty = emptyCells / (cols2 * rows2) * 0.22;
    const gridAspect = cols2 * avgAspect / rows2;
    const aspectPenalty = Math.abs(Math.log(Math.max(0.1, gridAspect / regionAspect))) * 0.14;
    const singleTrackPenalty = n >= 3 && (cols2 === 1 || rows2 === 1) && n > 4 ? 0.15 : 0;
    const score = avgScale * 2.2 + minScale * 0.8 - emptyPenalty - aspectPenalty - singleTrackPenalty;
    if (score > bestScore) {
      bestScore = score;
      bestCols = cols2;
    }
  }
  const cols = bestCols;
  const rows = Math.ceil(n / cols);
  const cellW = Math.max(16, (region.w - gap * (cols - 1)) / cols);
  const cellH = Math.max(16, (region.h - gap * (rows - 1)) / rows);
  if (options.allowResize) {
    for (const b of ordered) {
      if (b.aabbW > cellW || b.aabbH > cellH) {
        scaleBox(b, Math.min(cellW / b.aabbW, cellH / b.aabbH));
      }
    }
  }
  const colWidths = Array.from({ length: cols }, () => 0);
  const rowHeights = Array.from({ length: rows }, () => 0);
  ordered.forEach((b, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    colWidths[c] = Math.max(colWidths[c], b.aabbW);
    rowHeights[r] = Math.max(rowHeights[r], b.aabbH);
  });
  const totalW = colWidths.reduce((s, v) => s + v, 0) + gap * (cols - 1);
  const totalH = rowHeights.reduce((s, v) => s + v, 0) + gap * (rows - 1);
  const { ox, oy } = clampRegionOffset(
    totalW,
    totalH,
    region,
    options.align,
    canvasW,
    canvasH,
    options.margin,
    options.keepInBounds
  );
  const colOffsets = [];
  let cx = ox;
  for (let c = 0; c < cols; c++) {
    colOffsets.push(cx);
    cx += colWidths[c] + gap;
  }
  const rowOffsets = [];
  let cy = oy;
  for (let r = 0; r < rows; r++) {
    rowOffsets.push(cy);
    cy += rowHeights[r] + gap;
  }
  ordered.forEach((b, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const cw = colWidths[c];
    const ch = rowHeights[r];
    const rx = colOffsets[c];
    const ry = rowOffsets[r];
    b.left = options.align === "start" ? rx : options.align === "end" ? rx + cw - b.aabbW : rx + (cw - b.aabbW) / 2;
    b.top = options.align === "start" ? ry : options.align === "end" ? ry + ch - b.aabbH : ry + (ch - b.aabbH) / 2;
  });
}
function packIntoShelves(ordered, maxWidth, gap) {
  const shelves = [];
  let current = [];
  let currentW = 0;
  for (const b of ordered) {
    const needed = current.length === 0 ? b.aabbW : currentW + gap + b.aabbW;
    if (current.length > 0 && needed > maxWidth) {
      shelves.push(current);
      current = [b];
      currentW = b.aabbW;
    } else {
      current.push(b);
      currentW = needed;
    }
  }
  if (current.length > 0) shelves.push(current);
  return shelves;
}
function layoutShelves(ordered, region, canvasW, canvasH, options, forceSingleTrackIfClose = false) {
  const gap = Math.max(0, options.gap);
  const n = ordered.length;
  if (options.allowResize) {
    for (const b of ordered) {
      if (b.aabbW > region.w || b.aabbH > region.h) {
        scaleBox(b, Math.min(region.w / b.aabbW, region.h / b.aabbH));
      }
    }
  }
  const singleW = ordered.reduce((s, b) => s + b.aabbW, 0) + gap * (n - 1);
  let shelves;
  if (singleW <= region.w) {
    shelves = [ordered];
  } else if (forceSingleTrackIfClose && options.allowResize && n <= 5 && region.w / singleW >= 0.55) {
    const scale = (region.w - gap * (n - 1)) / ordered.reduce((s, b) => s + b.aabbW, 0);
    for (const b of ordered) scaleBox(b, scale);
    shelves = [ordered];
  } else {
    shelves = packIntoShelves(ordered, region.w, gap);
    if (shelves.length > 1) {
      const targetW = Math.min(region.w, Math.ceil(singleW / shelves.length) + 12);
      const balanced = packIntoShelves(ordered, targetW, gap);
      if (balanced.length <= shelves.length) {
        shelves = balanced;
      }
    }
  }
  const measureShelves = () => {
    const rowH = shelves.map((row) => Math.max(...row.map((b) => b.aabbH)));
    const rowW = shelves.map(
      (row) => row.reduce((s, b) => s + b.aabbW, 0) + gap * (row.length - 1)
    );
    const totalH = rowH.reduce((s, v) => s + v, 0) + gap * Math.max(0, shelves.length - 1);
    const totalW = Math.max(...rowW, 0);
    return { rowH, rowW, totalW, totalH };
  };
  let stats = measureShelves();
  if (options.allowResize && stats.totalH > region.h) {
    const availH = Math.max(24, region.h - gap * Math.max(0, shelves.length - 1));
    const curSumH = stats.rowH.reduce((s, v) => s + v, 0);
    const sy = availH / Math.max(1, curSumH);
    for (const b of ordered) scaleBox(b, sy);
    stats = measureShelves();
  }
  const { ox, oy } = clampRegionOffset(
    stats.totalW,
    stats.totalH,
    region,
    options.align,
    canvasW,
    canvasH,
    options.margin,
    options.keepInBounds
  );
  let curY = oy;
  shelves.forEach((row, rIdx) => {
    const rh = stats.rowH[rIdx];
    const rw = stats.rowW[rIdx];
    let curX = options.align === "start" ? ox : options.align === "end" ? ox + stats.totalW - rw : ox + (stats.totalW - rw) / 2;
    for (const b of row) {
      b.left = curX;
      b.top = options.align === "start" ? curY : options.align === "end" ? curY + rh - b.aabbH : curY + (rh - b.aabbH) / 2;
      curX += b.aabbW + gap;
    }
    curY += rh + gap;
  });
}
function layoutRow(boxes, region, canvasW, canvasH, options) {
  const ordered = [...boxes].sort(
    (a, b) => a.left + a.aabbW / 2 - (b.left + b.aabbW / 2) || a.top - b.top
  );
  layoutShelves(ordered, region, canvasW, canvasH, options, true);
}
function layoutColumn(boxes, region, canvasW, canvasH, options) {
  const ordered = [...boxes].sort(
    (a, b) => a.top + a.aabbH / 2 - (b.top + b.aabbH / 2) || a.left - b.left
  );
  const gap = Math.max(0, options.gap);
  const n = ordered.length;
  if (options.allowResize) {
    for (const b of ordered) {
      if (b.aabbW > region.w || b.aabbH > region.h) {
        scaleBox(b, Math.min(region.w / b.aabbW, region.h / b.aabbH));
      }
    }
  }
  const singleH = ordered.reduce((s, b) => s + b.aabbH, 0) + gap * (n - 1);
  let cols = [];
  const packCols = (maxColH) => {
    const result = [];
    let current = [];
    let curH = 0;
    for (const b of ordered) {
      const needed = current.length === 0 ? b.aabbH : curH + gap + b.aabbH;
      if (current.length > 0 && needed > maxColH) {
        result.push(current);
        current = [b];
        curH = b.aabbH;
      } else {
        current.push(b);
        curH = needed;
      }
    }
    if (current.length > 0) result.push(current);
    return result;
  };
  if (singleH <= region.h) {
    cols = [ordered];
  } else if (options.allowResize && n <= 5 && region.h / singleH >= 0.55) {
    const scale = (region.h - gap * (n - 1)) / ordered.reduce((s, b) => s + b.aabbH, 0);
    for (const b of ordered) scaleBox(b, scale);
    cols = [ordered];
  } else {
    cols = packCols(region.h);
    if (cols.length > 1) {
      const targetH = Math.min(region.h, Math.ceil(singleH / cols.length) + 12);
      const balanced = packCols(targetH);
      if (balanced.length <= cols.length) cols = balanced;
    }
  }
  const measureCols = () => {
    const colW = cols.map((col) => Math.max(...col.map((b) => b.aabbW)));
    const colH = cols.map((col) => col.reduce((s, b) => s + b.aabbH, 0) + gap * (col.length - 1));
    const totalW = colW.reduce((s, v) => s + v, 0) + gap * Math.max(0, cols.length - 1);
    const totalH = Math.max(...colH, 0);
    return { colW, colH, totalW, totalH };
  };
  let stats = measureCols();
  if (options.allowResize && stats.totalW > region.w) {
    const availW = Math.max(24, region.w - gap * Math.max(0, cols.length - 1));
    const curSumW = stats.colW.reduce((s, v) => s + v, 0);
    const sx = availW / Math.max(1, curSumW);
    for (const b of ordered) scaleBox(b, sx);
    stats = measureCols();
  }
  const { ox, oy } = clampRegionOffset(
    stats.totalW,
    stats.totalH,
    region,
    options.align,
    canvasW,
    canvasH,
    options.margin,
    options.keepInBounds
  );
  let curX = ox;
  cols.forEach((col, cIdx) => {
    const cw = stats.colW[cIdx];
    const ch = stats.colH[cIdx];
    let curY = options.align === "start" ? oy : options.align === "end" ? oy + stats.totalH - ch : oy + (stats.totalH - ch) / 2;
    for (const b of col) {
      b.top = curY;
      b.left = options.align === "start" ? curX : options.align === "end" ? curX + cw - b.aabbW : curX + (cw - b.aabbW) / 2;
      curY += b.aabbH + gap;
    }
    curX += cw + gap;
  });
}
function snapAxis(values, threshold) {
  const indexed = values.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
  const out = [...values];
  let cluster = [];
  const flush = () => {
    if (cluster.length < 2) return;
    const avg = cluster.reduce((s, p) => s + p.v, 0) / cluster.length;
    for (const p of cluster) out[p.i] = avg;
  };
  for (const item of indexed) {
    if (cluster.length === 0 || Math.abs(item.v - cluster[cluster.length - 1].v) <= threshold) {
      cluster.push(item);
    } else {
      flush();
      cluster = [item];
    }
  }
  flush();
  return out;
}
function resolveCollisions(boxes, minGap, bounds, keepInBounds, maxPasses = 90) {
  const clampBox = (b) => {
    if (!keepInBounds) return;
    if (b.aabbW <= bounds.w) {
      b.left = Math.max(bounds.x, Math.min(bounds.x + bounds.w - b.aabbW, b.left));
    } else {
      b.left = bounds.x + (bounds.w - b.aabbW) / 2;
    }
    if (b.aabbH <= bounds.h) {
      b.top = Math.max(bounds.y, Math.min(bounds.y + bounds.h - b.aabbH, b.top));
    } else {
      b.top = bounds.y + (bounds.h - b.aabbH) / 2;
    }
  };
  for (const b of boxes) clampBox(b);
  for (let pass = 0; pass < maxPasses; pass++) {
    let moved = false;
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const acx = a.left + a.aabbW / 2;
        const acy = a.top + a.aabbH / 2;
        const bcx = b.left + b.aabbW / 2;
        const bcy = b.top + b.aabbH / 2;
        const dx = bcx - acx;
        const dy = bcy - acy;
        const reqX = (a.aabbW + b.aabbW) / 2 + minGap;
        const reqY = (a.aabbH + b.aabbH) / 2 + minGap;
        const overlapX = reqX - Math.abs(dx);
        const overlapY = reqY - Math.abs(dy);
        if (overlapX > 0.05 && overlapY > 0.05) {
          moved = true;
          if (overlapX <= overlapY) {
            const dir = dx === 0 ? i < j ? -1 : 1 : Math.sign(dx);
            const push = overlapX / 2 + 0.5;
            a.left -= dir * push;
            b.left += dir * push;
          } else {
            const dir = dy === 0 ? i < j ? -1 : 1 : Math.sign(dy);
            const push = overlapY / 2 + 0.5;
            a.top -= dir * push;
            b.top += dir * push;
          }
          clampBox(a);
          clampBox(b);
        }
      }
    }
    if (!moved) return true;
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      if (boxesOverlap(boxes[i], boxes[j], 0)) return false;
    }
  }
  return true;
}
function layoutAlignTidy(boxes, region, canvasW, canvasH, options) {
  const safeMargin = Math.max(
    0,
    Math.min(options.margin, Math.floor(Math.min(canvasW, canvasH) * 0.35))
  );
  const bounds = options.anchor === "canvas" ? {
    x: safeMargin,
    y: safeMargin,
    w: Math.max(120, canvasW - safeMargin * 2),
    h: Math.max(120, canvasH - safeMargin * 2)
  } : region;
  const snapThresh = Math.max(24, options.gap);
  const xKeys = boxes.map(
    (b) => options.align === "start" ? b.left : options.align === "end" ? b.left + b.aabbW : b.left + b.aabbW / 2
  );
  const yKeys = boxes.map(
    (b) => options.align === "start" ? b.top : options.align === "end" ? b.top + b.aabbH : b.top + b.aabbH / 2
  );
  const snappedX = snapAxis(xKeys, snapThresh);
  const snappedY = snapAxis(yKeys, snapThresh);
  boxes.forEach((b, idx) => {
    b.left = options.align === "start" ? snappedX[idx] : options.align === "end" ? snappedX[idx] - b.aabbW : snappedX[idx] - b.aabbW / 2;
    b.top = options.align === "start" ? snappedY[idx] : options.align === "end" ? snappedY[idx] - b.aabbH : snappedY[idx] - b.aabbH / 2;
  });
  const gap = Math.max(0, options.gap);
  let clean = resolveCollisions(boxes, gap, bounds, options.keepInBounds);
  if (!clean && options.allowResize) {
    for (let shrinkRound = 0; shrinkRound < 6 && !clean; shrinkRound++) {
      for (const b of boxes) scaleBox(b, 0.86);
      clean = resolveCollisions(boxes, gap, bounds, options.keepInBounds);
    }
  }
  if (!clean) {
    resolveCollisions(boxes, Math.max(8, Math.min(gap, 24)), bounds, false, 120);
  }
}
function layoutSmart(boxes, region, canvasW, canvasH, options) {
  const n = boxes.length;
  const gap = Math.max(0, options.gap);
  const cxs = boxes.map((b) => b.left + b.aabbW / 2);
  const cys = boxes.map((b) => b.top + b.aabbH / 2);
  const spreadX = Math.max(...cxs) - Math.min(...cxs);
  const spreadY = Math.max(...cys) - Math.min(...cys);
  const widths = boxes.map((b) => b.aabbW);
  const heights = boxes.map((b) => b.aabbH);
  const minW = Math.min(...widths);
  const maxW = Math.max(...widths);
  const minH = Math.min(...heights);
  const maxH = Math.max(...heights);
  const sumW = widths.reduce((s, v) => s + v, 0) + gap * (n - 1);
  const sumH = heights.reduce((s, v) => s + v, 0) + gap * (n - 1);
  if (n <= 5 && sumW <= region.w && (spreadX > spreadY * 1.35 || n <= 3 && maxH >= maxW * 0.8)) {
    layoutRow(boxes, region, canvasW, canvasH, options);
    return;
  }
  if (n <= 5 && sumH <= region.h && spreadY > spreadX * 1.35) {
    layoutColumn(boxes, region, canvasW, canvasH, options);
    return;
  }
  if (n >= 3 && (maxW / Math.max(1, minW) > 2 || maxH / Math.max(1, minH) > 2)) {
    layoutShelves(sortReadingOrder(boxes), region, canvasW, canvasH, options, false);
    return;
  }
  layoutGrid(boxes, region, canvasW, canvasH, options);
}
function computeAutoArrange(elements, canvasW, canvasH, partialOptions) {
  const patches = /* @__PURE__ */ new Map();
  if (elements.length < 2) return patches;
  const options = { ...DEFAULT_ARRANGE_OPTIONS, ...partialOptions };
  const boxes = toItemBoxes(elements);
  const region = computeTargetRegion(boxes, canvasW, canvasH, options);
  switch (options.mode) {
    case "row":
      layoutRow(boxes, region, canvasW, canvasH, options);
      break;
    case "column":
      layoutColumn(boxes, region, canvasW, canvasH, options);
      break;
    case "grid":
      layoutGrid(boxes, region, canvasW, canvasH, options);
      break;
    case "align-tidy":
      layoutAlignTidy(boxes, region, canvasW, canvasH, options);
      break;
    case "smart":
    default:
      layoutSmart(boxes, region, canvasW, canvasH, options);
      break;
  }
  const rounded = boxes.map((b) => {
    const rw = Math.max(8, Math.round(b.width));
    const rh = Math.max(8, Math.round(b.height));
    const rx = Math.round(b.left + (b.aabbW - rw) / 2);
    const ry = Math.round(b.top + (b.aabbH - rh) / 2);
    const aabb = getElementAabb({ x: rx, y: ry, width: rw, height: rh, rotation: b.el.rotation });
    return {
      box: b,
      x: rx,
      y: ry,
      width: rw,
      height: rh,
      left: aabb.left,
      top: aabb.top,
      aabbW: aabb.aabbW,
      aabbH: aabb.aabbH
    };
  });
  for (let pass = 0; pass < 12; pass++) {
    let anyFix = false;
    for (let i = 0; i < rounded.length; i++) {
      for (let j = i + 1; j < rounded.length; j++) {
        const a = rounded[i];
        const b = rounded[j];
        const acx = a.left + a.aabbW / 2;
        const acy = a.top + a.aabbH / 2;
        const bcx = b.left + b.aabbW / 2;
        const bcy = b.top + b.aabbH / 2;
        const ox = (a.aabbW + b.aabbW) / 2 - Math.abs(bcx - acx);
        const oy = (a.aabbH + b.aabbH) / 2 - Math.abs(bcy - acy);
        if (ox > 0.01 && oy > 0.01) {
          anyFix = true;
          if (ox <= oy) {
            const step = Math.ceil(ox);
            const dir = bcx >= acx ? 1 : -1;
            b.x += dir * step;
            b.left += dir * step;
          } else {
            const step = Math.ceil(oy);
            const dir = bcy >= acy ? 1 : -1;
            b.y += dir * step;
            b.top += dir * step;
          }
        }
      }
    }
    if (!anyFix) break;
  }
  for (const r of rounded) {
    const patch = {
      x: r.x,
      y: r.y
    };
    if (r.box.scale < 0.999) {
      patch.width = r.width;
      patch.height = r.height;
      const fs = r.box.el.fontSize;
      if (typeof fs === "number") {
        patch.fontSize = Math.max(8, Math.round(fs * r.box.scale));
      }
    }
    patches.set(r.box.id, patch);
  }
  return patches;
}
const KEYFRAME_EASINGS = [
  { value: "linear", label: "Normal (linear)", css: "linear" },
  { value: "ease", label: "Ease", css: "ease" },
  { value: "ease-in", label: "Ease in", css: "ease-in" },
  { value: "ease-out", label: "Ease out", css: "ease-out" },
  { value: "ease-in-out", label: "Ease in-out", css: "ease-in-out" },
  { value: "cubic-in", label: "Cubic in", css: "cubic-bezier(0.32,0,0.67,0)" },
  { value: "cubic-out", label: "Cubic out", css: "cubic-bezier(0.33,1,0.68,1)" },
  { value: "cubic-in-out", label: "Cubic in-out", css: "cubic-bezier(0.65,0,0.35,1)" },
  { value: "expo-out", label: "Expo out", css: "cubic-bezier(0.16,1,0.3,1)" },
  { value: "back-out", label: "Back out (overshoot)", css: "cubic-bezier(0.34,1.56,0.64,1)" }
];
const DEFAULT_FILTERS = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  blur: 0,
  grayscale: 0,
  sepia: 0,
  hueRotate: 0,
  invert: 0,
  temperature: 0,
  glitch: 0,
  pixelate: 0,
  posterize: 0,
  noise: 0
};
const UI_STYLE_THEMES = {
  cyber: {
    label: "Cyber",
    bg: "linear-gradient(150deg,#0b1120 0%,#121c36 100%)",
    fg: "#d9f5ff",
    muted: "rgba(217,245,255,0.55)",
    accent: "#22d3ee",
    border: "rgba(34,211,238,0.45)",
    borderWidth: 1,
    radius: 14,
    shadow: "0 24px 48px -16px rgba(34,211,238,0.35), inset 0 0 24px rgba(34,211,238,0.07), inset 0 1px 0 rgba(255,255,255,0.06)",
    font: "'JetBrains Mono', 'Inter', monospace",
    letterSpacing: "0.05em",
    uppercase: true,
    onAccent: "#052530",
    dark: true
  },
  glass: {
    label: "Glass",
    bg: "linear-gradient(135deg,rgba(255,255,255,0.5) 0%,rgba(255,255,255,0.22) 55%,rgba(255,255,255,0.36) 100%)",
    fg: "#0f172a",
    muted: "rgba(15,23,42,0.6)",
    accent: "#2563eb",
    border: "rgba(255,255,255,0.85)",
    borderWidth: 1,
    radius: 20,
    shadow: "0 20px 44px -18px rgba(15,23,42,0.35), inset 0 1px 1px rgba(255,255,255,0.8), inset 0 -1px 1px rgba(255,255,255,0.3)",
    font: "'Inter', system-ui, sans-serif",
    letterSpacing: "-0.01em",
    uppercase: false,
    backdrop: "blur(18px) saturate(180%)",
    onAccent: "#ffffff",
    dark: true
  },
  neobrutalist: {
    label: "Neobrutal",
    bg: "#fff3d0",
    fg: "#0f0f0f",
    muted: "rgba(15,15,15,0.62)",
    accent: "#2b6bff",
    border: "#0f0f0f",
    borderWidth: 3,
    radius: 6,
    shadow: "8px 8px 0 0 #0f0f0f",
    font: "'Archivo Black', 'Inter', sans-serif",
    letterSpacing: "0.01em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  sketch: {
    label: "Sketch",
    bg: "#fffcf3",
    fg: "#232323",
    muted: "rgba(35,35,35,0.58)",
    accent: "#2563eb",
    border: "#2b2b2b",
    borderWidth: 2,
    radius: 16,
    shadow: "4px 5px 0 rgba(43,43,43,0.18), 10px 12px 0 rgba(43,43,43,0.07)",
    font: "'Caveat', 'Inter', cursive",
    letterSpacing: "0.01em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  xp: {
    label: "XP",
    bg: "#eef1f7",
    fg: "#16233f",
    muted: "#4c5670",
    accent: "#2f6df6",
    border: "#a9bcd8",
    borderWidth: 2,
    radius: 8,
    shadow: "inset -1px -1px 0 rgba(70,84,110,0.45), inset 1px 1px 0 #ffffff, 0 10px 24px -12px rgba(22,35,63,0.4)",
    font: "'Tahoma', 'Verdana', sans-serif",
    letterSpacing: "0em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  aqua: {
    label: "Aqua",
    bg: "#ffffff",
    fg: "#0b1220",
    muted: "rgba(11,18,32,0.55)",
    accent: "#0a84ff",
    border: "rgba(11,18,32,0.08)",
    borderWidth: 1,
    radius: 18,
    shadow: "0 1px 2px rgba(11,18,32,0.04), 0 12px 32px -12px rgba(11,18,32,0.16)",
    font: "'Inter', -apple-system, system-ui, sans-serif",
    letterSpacing: "-0.015em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  midnight: {
    label: "Midnight",
    bg: "linear-gradient(170deg,#151b2e 0%,#0c101c 60%,#121830 100%)",
    fg: "#eef2fb",
    muted: "rgba(238,242,251,0.5)",
    accent: "#818cf8",
    border: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    radius: 16,
    shadow: "0 24px 48px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)",
    font: "'Inter', system-ui, sans-serif",
    letterSpacing: "-0.01em",
    uppercase: false,
    onAccent: "#14102e",
    dark: true
  },
  pastel: {
    label: "Pastel",
    bg: "#fdf7fa",
    fg: "#453843",
    muted: "rgba(69,56,67,0.58)",
    accent: "#ef7bab",
    border: "#f4d7e0",
    borderWidth: 2,
    radius: 24,
    shadow: "0 18px 36px -14px rgba(232,121,166,0.3), 0 2px 6px rgba(213,180,195,0.12)",
    font: "'Quicksand', 'Nunito', sans-serif",
    letterSpacing: "0em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  vapor: {
    label: "Vapor",
    bg: "linear-gradient(155deg,#241a4d 0%,#4c3a9e 55%,#a259d9 100%)",
    fg: "#f4ecff",
    muted: "rgba(244,236,255,0.68)",
    accent: "#ff6ac2",
    border: "rgba(255,106,194,0.4)",
    borderWidth: 1,
    radius: 14,
    shadow: "0 0 32px rgba(255,106,194,0.35), 0 24px 48px -16px rgba(36,26,77,0.8)",
    font: "'Orbitron', 'Inter', sans-serif",
    letterSpacing: "0.1em",
    uppercase: true,
    onAccent: "#241a4d",
    dark: true
  },
  material: {
    label: "Material",
    bg: "#fef7ff",
    fg: "#1d1b20",
    muted: "rgba(29,27,32,0.6)",
    accent: "#6750a4",
    border: "rgba(29,27,32,0.08)",
    borderWidth: 1,
    radius: 24,
    shadow: "0 1px 3px rgba(0,0,0,0.08), 0 8px 20px -6px rgba(29,27,32,0.15)",
    font: "'Roboto', 'Inter', sans-serif",
    letterSpacing: "0em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  matrix: {
    label: "Matrix",
    bg: "linear-gradient(170deg,#04140b 0%,#020a05 100%)",
    fg: "#4ade80",
    muted: "rgba(74,222,128,0.5)",
    accent: "#a3e635",
    border: "rgba(74,222,128,0.35)",
    borderWidth: 1,
    radius: 10,
    shadow: "0 0 24px rgba(74,222,128,0.25), 0 24px 48px -20px rgba(2,10,5,0.9), inset 0 0 32px rgba(74,222,128,0.06)",
    font: "'JetBrains Mono', monospace",
    letterSpacing: "0.05em",
    uppercase: false,
    onAccent: "#04140b",
    dark: true
  },
  swiss: {
    label: "Swiss",
    bg: "#faf9f6",
    fg: "#141414",
    muted: "rgba(20,20,20,0.55)",
    accent: "#e2231a",
    border: "#141414",
    borderWidth: 1,
    radius: 0,
    shadow: "none",
    font: "'Helvetica Neue', 'Inter', Arial, sans-serif",
    letterSpacing: "-0.04em",
    uppercase: true,
    onAccent: "#ffffff"
  },
  editorial: {
    label: "Editorial",
    bg: "#fbfaf6",
    fg: "#171717",
    muted: "rgba(23,23,23,0.62)",
    accent: "#b91c1c",
    border: "rgba(23,23,23,0.18)",
    borderWidth: 1,
    radius: 4,
    shadow: "0 12px 30px -16px rgba(23,23,23,0.22)",
    font: "'Playfair Display', Georgia, serif",
    letterSpacing: "-0.015em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  aurora: {
    label: "Aurora",
    bg: "linear-gradient(135deg,#eef4ff 0%,#f5f3ff 55%,#ecfeff 100%)",
    fg: "#0f172a",
    muted: "rgba(15,23,42,0.62)",
    accent: "#6366f1",
    border: "rgba(99,102,241,0.24)",
    borderWidth: 1,
    radius: 20,
    shadow: "0 20px 44px -18px rgba(99,102,241,0.28), inset 0 1px 0 rgba(255,255,255,0.9)",
    font: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: "-0.015em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  emerald: {
    label: "Emerald",
    bg: "linear-gradient(155deg,#06221b 0%,#0b3529 100%)",
    fg: "#ecfdf5",
    muted: "rgba(236,253,245,0.64)",
    accent: "#34d399",
    border: "rgba(52,211,153,0.32)",
    borderWidth: 1,
    radius: 16,
    shadow: "0 22px 44px -18px rgba(6,34,27,0.75), inset 0 1px 0 rgba(167,243,208,0.12)",
    font: "'Inter', system-ui, sans-serif",
    letterSpacing: "-0.01em",
    uppercase: false,
    onAccent: "#052e23",
    dark: true
  },
  sunset: {
    label: "Sunset",
    bg: "linear-gradient(145deg,#fff5ed 0%,#ffe7d6 100%)",
    fg: "#2a140d",
    muted: "rgba(42,20,13,0.62)",
    accent: "#ea580c",
    border: "rgba(234,88,12,0.25)",
    borderWidth: 1,
    radius: 18,
    shadow: "0 18px 36px -14px rgba(234,88,12,0.24)",
    font: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: "-0.01em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  monochrome: {
    label: "Mono",
    bg: "#18181b",
    fg: "#fafafa",
    muted: "rgba(250,250,250,0.6)",
    accent: "#e4e4e7",
    border: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    radius: 10,
    shadow: "0 18px 38px -16px rgba(0,0,0,0.6)",
    font: "'Inter', system-ui, sans-serif",
    letterSpacing: "-0.02em",
    uppercase: false,
    onAccent: "#18181b",
    dark: true
  },
  blueprint: {
    label: "Blueprint",
    bg: "linear-gradient(160deg,#0b2550 0%,#0f346e 100%)",
    fg: "#e0f2fe",
    muted: "rgba(186,230,253,0.68)",
    accent: "#38bdf8",
    border: "rgba(125,211,252,0.45)",
    borderWidth: 1,
    radius: 6,
    shadow: "0 18px 38px -16px rgba(2,18,46,0.75)",
    font: "'JetBrains Mono', monospace",
    letterSpacing: "0.02em",
    uppercase: false,
    onAccent: "#082f49",
    dark: true
  },
  obsidian: {
    label: "Obsidian",
    bg: "linear-gradient(165deg,#111113 0%,#070709 100%)",
    fg: "#fafaf9",
    muted: "rgba(250,250,249,0.58)",
    accent: "#f59e0b",
    border: "rgba(245,158,11,0.34)",
    borderWidth: 1,
    radius: 14,
    shadow: "0 24px 48px -18px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08)",
    font: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: "-0.01em",
    uppercase: false,
    onAccent: "#1c1202",
    dark: true
  },
  nordic: {
    label: "Nordic",
    bg: "#f4f6f8",
    fg: "#1e293b",
    muted: "rgba(30,41,59,0.58)",
    accent: "#0f766e",
    border: "rgba(148,163,184,0.34)",
    borderWidth: 1,
    radius: 14,
    shadow: "0 10px 26px -14px rgba(15,23,42,0.16)",
    font: "'Inter', system-ui, sans-serif",
    letterSpacing: "-0.015em",
    uppercase: false,
    onAccent: "#ffffff"
  },
  custom: {
    label: "Custom",
    bg: "rgba(125,211,252,0.3)",
    fg: "#0b1220",
    muted: "rgba(11,18,32,0.65)",
    accent: "#2563eb",
    border: "#ffffff",
    borderWidth: 1,
    radius: 20,
    shadow: "0 12px 34px rgba(15,23,42,0.18)",
    font: "'Inter', system-ui, sans-serif",
    letterSpacing: "0.01em",
    uppercase: false,
    backdrop: "blur(12px) saturate(160%)",
    onAccent: "#ffffff"
  }
};
const CUSTOM_THEME_KEY = "diapolab.custom-ui-theme";
function saveCustomUiTheme(theme) {
  UI_STYLE_THEMES.custom = { ...theme, label: "Custom" };
  try {
    localStorage.setItem(CUSTOM_THEME_KEY, JSON.stringify(theme));
  } catch {
  }
}
function loadCustomUiTheme() {
  if (typeof localStorage === "undefined") return;
  try {
    const raw = localStorage.getItem(CUSTOM_THEME_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    UI_STYLE_THEMES.custom = { ...UI_STYLE_THEMES.custom, ...parsed, label: "Custom" };
  } catch {
  }
}
const DEFAULT_W = 1920;
const DEFAULT_H = 1080;
const DEFAULT_BG = "#ffffff";
const DEFAULT_PAGE_DURATION = 3;
const CANVAS_PRESETS = [
  { name: "Square", w: 1080, h: 1080 },
  { name: "Story", w: 1080, h: 1920 },
  { name: "Post 4:5", w: 1080, h: 1350 },
  { name: "Landscape", w: 1920, h: 1080 },
  { name: "A4", w: 1240, h: 1754 },
  { name: "Slide 16:9", w: 1920, h: 1080 }
];
const CANVAS_FORMATS = [
  {
    name: "Slide 16:9",
    w: 1920,
    h: 1080,
    category: "slides",
    subtitle: "Widescreen presentation",
    ratio: "16:9"
  },
  {
    name: "Slide 16:10",
    w: 1920,
    h: 1200,
    category: "slides",
    subtitle: "Editorial deck",
    ratio: "16:10"
  },
  {
    name: "Slide 4:3",
    w: 1440,
    h: 1080,
    category: "slides",
    subtitle: "Classic presentation",
    ratio: "4:3"
  },
  {
    name: "Ultrawide 21:9",
    w: 2560,
    h: 1080,
    category: "slides",
    subtitle: "Cinematic display",
    ratio: "21:9"
  },
  {
    name: "Square",
    w: 1080,
    h: 1080,
    category: "social",
    subtitle: "Square social post",
    ratio: "1:1"
  },
  {
    name: "Story",
    w: 1080,
    h: 1920,
    category: "social",
    subtitle: "Vertical 9:16",
    ratio: "9:16"
  },
  {
    name: "Post 4:5",
    w: 1080,
    h: 1350,
    category: "social",
    subtitle: "Portrait feed post",
    ratio: "4:5"
  },
  {
    name: "Social Banner",
    w: 1600,
    h: 900,
    category: "social",
    subtitle: "Cover & link preview",
    ratio: "16:9"
  },
  {
    name: "A4 Portrait",
    w: 1240,
    h: 1754,
    category: "print",
    subtitle: "Standard A4 sheet",
    ratio: "A4"
  },
  {
    name: "A4 Landscape",
    w: 1754,
    h: 1240,
    category: "print",
    subtitle: "Horizontal handout",
    ratio: "A4"
  },
  {
    name: "US Letter",
    w: 1275,
    h: 1650,
    category: "print",
    subtitle: "8.5 × 11 in",
    ratio: "17:22"
  },
  {
    name: "Poster 3:4",
    w: 1200,
    h: 1600,
    category: "print",
    subtitle: "Flyer or poster",
    ratio: "3:4"
  }
];
function formatAspectRatio(w, h) {
  if (!w || !h) return "16:9";
  const r = w / h;
  if (Math.abs(r - 16 / 9) < 0.04) return "16:9";
  if (Math.abs(r - 9 / 16) < 0.04) return "9:16";
  if (Math.abs(r - 16 / 10) < 0.04) return "16:10";
  if (Math.abs(r - 21 / 9) < 0.04) return "21:9";
  if (Math.abs(r - 4 / 3) < 0.04) return "4:3";
  if (Math.abs(r - 3 / 4) < 0.04) return "3:4";
  if (Math.abs(r - 4 / 5) < 0.04) return "4:5";
  if (Math.abs(r - 1) < 0.04) return "1:1";
  if (Math.abs(r - 1240 / 1754) < 0.04 || Math.abs(r - 1754 / 1240) < 0.04) return "A4";
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const d = gcd(Math.round(w), Math.round(h));
  return `${Math.round(w / d)}:${Math.round(h / d)}`;
}
function getOrientationLabel(w, h) {
  if (w === h) return "Square";
  return w > h ? "Landscape" : "Portrait";
}
const uid = () => Math.random().toString(36).slice(2, 10);
const newText = (overrides = {}) => ({
  id: uid(),
  type: "text",
  x: 120,
  y: 120,
  width: 520,
  height: 120,
  rotation: 0,
  text: "Edit me",
  fontSize: 72,
  color: "#0a0f1f",
  fontWeight: 900,
  fontFamily: "Archivo Black",
  align: "left",
  ...overrides
});
const newShape = (shape, overrides = {}) => ({
  id: uid(),
  type: "shape",
  x: 200,
  y: 200,
  width: 320,
  height: 320,
  rotation: 0,
  shape,
  fill: "#ffd84a",
  stroke: "#0a0f1f",
  strokeWidth: 6,
  ...overrides
});
const newImage = (src, overrides = {}) => ({
  id: uid(),
  type: "image",
  x: 200,
  y: 200,
  width: 480,
  height: 480,
  rotation: 0,
  src,
  ...overrides
});
const newVideo = (src, overrides = {}) => ({
  id: uid(),
  type: "video",
  x: 200,
  y: 200,
  width: 640,
  height: 360,
  rotation: 0,
  src,
  muted: true,
  loop: true,
  ...overrides
});
const newAudio = (src, overrides = {}) => ({
  id: uid(),
  type: "audio",
  x: 240,
  y: 420,
  width: 480,
  height: 120,
  rotation: 0,
  src,
  loop: true,
  ...overrides
});
const newIcon = (name, overrides = {}) => ({
  id: uid(),
  type: "icon",
  x: 240,
  y: 240,
  width: 240,
  height: 240,
  rotation: 0,
  name,
  color: "#0a0f1f",
  strokeWidth: 2,
  ...overrides
});
const newQuiz = (overrides = {}) => {
  const a = uid(), b = uid(), c = uid(), d = uid();
  return {
    id: uid(),
    type: "quiz",
    x: 160,
    y: 160,
    width: 720,
    height: 520,
    rotation: 0,
    question: "What's your question?",
    options: [
      { id: a, text: "Option A" },
      { id: b, text: "Option B" },
      { id: c, text: "Option C" },
      { id: d, text: "Option D" }
    ],
    correctId: a,
    bgColor: "#0a0f1f",
    fgColor: "#ffffff",
    accentColor: "#7df9ff",
    ...overrides
  };
};
const newPoll = (overrides = {}) => {
  const a = uid(), b = uid(), c = uid();
  return {
    ...newQuiz({
      question: "Which one do you prefer?",
      options: [
        { id: a, text: "Option A" },
        { id: b, text: "Option B" },
        { id: c, text: "Option C" }
      ],
      correctId: a,
      ...overrides
    }),
    mode: "poll",
    liveKey: uid()
  };
};
const newChart = (chart = "bar", overrides = {}) => ({
  id: uid(),
  type: "chart",
  x: 160,
  y: 160,
  width: 720,
  height: 520,
  rotation: 0,
  chart,
  data: [
    { label: "Q1", value: 32 },
    { label: "Q2", value: 58 },
    { label: "Q3", value: 45 },
    { label: "Q4", value: 78 }
  ],
  colors: ["#7df9ff", "#ff0080", "#ffd84a", "#4d7cff", "#00ff88", "#b16bff"],
  bgColor: "#0a0f1f",
  fgColor: "#ffffff",
  title: "Quarterly results",
  showValues: true,
  showAxes: true,
  ...overrides
});
const newTable = (overrides = {}) => ({
  id: uid(),
  type: "table",
  x: 160,
  y: 160,
  width: 760,
  height: 320,
  rotation: 0,
  rows: [
    ["Feature", "Basic", "Pro", "Enterprise"],
    ["Slides", "10", "Unlimited", "Unlimited"],
    ["Collaborators", "1", "5", "50"],
    ["Support", "Community", "Email", "24/7"]
  ],
  headerRow: true,
  zebra: true,
  firstColBold: true,
  bgColor: "#ffffff",
  fgColor: "#0f172a",
  accentColor: "#2b6bff",
  fontSize: 15,
  ...overrides
});
const newQr = (overrides = {}) => ({
  id: uid(),
  type: "qr",
  x: 200,
  y: 200,
  width: 320,
  height: 320,
  rotation: 0,
  value: "https://diapolab.vercel.app",
  fgColor: "#0a0f1f",
  bgColor: "#ffffff",
  ...overrides
});
const solidThemeBg = (uiStyle) => {
  const t = UI_STYLE_THEMES[uiStyle];
  if (t.bg.startsWith("#")) return t.bg;
  return t.dark ? "#1b2233" : "#ffffff";
};
const EDITOR_COLOR_PALETTE = [
  "#2b6bff",
  "#7df9ff",
  "#ff0080",
  "#ffd84a",
  "#00c853",
  "#b16bff",
  "#0a0f1f",
  "#ffffff",
  "#1b2233",
  "#e2231a",
  "#f5f3ee",
  "#0d0d0d"
];
const chartStylePatch = (uiStyle) => {
  const t = UI_STYLE_THEMES[uiStyle];
  const palettes = {
    cyber: ["#7df9ff", "#ff0080", "#ffd84a", "#4d7cff", "#00ff88", "#b16bff"],
    glass: ["#7df9ff", "#ffffff", "#a5b4fc", "#fca5a5", "#86efac", "#fcd34d"],
    neobrutalist: ["#ff0080", "#0a0a0a", "#2b6bff", "#00c853", "#ff6d00", "#8e24aa"],
    sketch: ["#2b6cff", "#1b1b1b", "#e8534f", "#3aa76d", "#f2a33c", "#7b5ea7"],
    xp: ["#245edb", "#3ec53e", "#e8a33d", "#c0392b", "#7f9db9", "#8e44ad"],
    aqua: ["#0a84ff", "#30d158", "#ff9f0a", "#ff375f", "#5e5ce6", "#64d2ff"],
    midnight: ["#6366f1", "#22d3ee", "#f472b6", "#facc15", "#34d399", "#a78bfa"],
    pastel: ["#f48fb1", "#a5d8f3", "#c5e1a5", "#ffd59e", "#c8b6e2", "#f6a5a5"],
    vapor: ["#ff71ce", "#01cdfe", "#05ffa1", "#b967ff", "#fffb96", "#7597de"],
    material: ["#6750a4", "#00897b", "#ef6c00", "#c62828", "#1565c0", "#2e7d32"],
    matrix: ["#37ff7f", "#a6ff00", "#1c8c3f", "#7dffb0", "#00c853", "#d4ff4d"],
    swiss: ["#e2231a", "#111111", "#0057b7", "#f2b705", "#767676", "#3d8361"],
    editorial: ["#b91c1c", "#1c1917", "#d97706", "#0f766e", "#57534e", "#2563eb"],
    aurora: ["#6366f1", "#06b6d4", "#ec4899", "#8b5cf6", "#10b981", "#3b82f6"],
    emerald: ["#34d399", "#a7f3d0", "#fbbf24", "#38bdf8", "#10b981", "#f472b6"],
    sunset: ["#ea580c", "#f97316", "#f59e0b", "#e11d48", "#8b5cf6", "#0d9488"],
    monochrome: ["#fafafa", "#a1a1aa", "#71717a", "#52525b", "#d4d4d8", "#27272a"],
    blueprint: ["#38bdf8", "#e0f2fe", "#7dd3fc", "#facc15", "#34d399", "#f472b6"],
    obsidian: ["#f59e0b", "#fbbf24", "#e4e4e7", "#38bdf8", "#f43f5e", "#10b981"],
    nordic: ["#0f766e", "#334155", "#0284c7", "#d97706", "#64748b", "#059669"],
    custom: ["#2563eb", "#7dd3fc", "#f472b6", "#facc15", "#34d399", "#a78bfa"]
  };
  return { uiStyle, bgColor: solidThemeBg(uiStyle), fgColor: t.fg, colors: palettes[uiStyle] };
};
const quizStylePatch = (uiStyle) => {
  const t = UI_STYLE_THEMES[uiStyle];
  return {
    uiStyle,
    bgColor: solidThemeBg(uiStyle),
    fgColor: t.dark ? "#ffffff" : t.fg,
    accentColor: t.accent
  };
};
const tableStylePatch = (uiStyle) => {
  const t = UI_STYLE_THEMES[uiStyle];
  return {
    tableStyle: uiStyle,
    bgColor: solidThemeBg(uiStyle),
    fgColor: t.dark ? "#ffffff" : t.fg,
    accentColor: t.accent
  };
};
const TABLE_STYLE_RECIPES = {
  cyber: { headerMode: "fill", zebraAlpha: 0.05, glow: true },
  glass: { headerMode: "underline", zebraAlpha: 0.06 },
  neobrutalist: { headerMode: "fill", zebraAlpha: 0.06, gridColor: "#0f0f0f" },
  sketch: { headerMode: "underline", zebraAlpha: 0.05, dashGrid: true },
  xp: { headerMode: "fill", zebraAlpha: 0.08, radius: 0, gridColor: "rgba(15,23,42,0.3)" },
  aqua: { headerMode: "fill", zebraAlpha: 0.05, radius: 10 },
  midnight: { headerMode: "fill", zebraAlpha: 0.06 },
  pastel: { headerMode: "fill", zebraAlpha: 0.05 },
  vapor: { headerMode: "fill", zebraAlpha: 0.06, glow: true },
  material: { headerMode: "fill", zebraAlpha: 0.04, rowLinesOnly: true, radius: 4 },
  matrix: { headerMode: "plain", zebraAlpha: 0.07, glow: true },
  swiss: {
    headerMode: "underline",
    zebraAlpha: 0.04,
    rowLinesOnly: true,
    radius: 0,
    flat: true,
    headerUppercase: true
  },
  editorial: { headerMode: "underline", zebraAlpha: 0.03, rowLinesOnly: true, radius: 2 },
  aurora: { headerMode: "fill", zebraAlpha: 0.05, radius: 12 },
  emerald: { headerMode: "fill", zebraAlpha: 0.06, radius: 10 },
  sunset: { headerMode: "fill", zebraAlpha: 0.05, radius: 12 },
  monochrome: { headerMode: "underline", zebraAlpha: 0.05, rowLinesOnly: true, radius: 4 },
  blueprint: { headerMode: "plain", zebraAlpha: 0.06, dashGrid: true, radius: 2 },
  obsidian: { headerMode: "fill", zebraAlpha: 0.06, radius: 10 },
  nordic: { headerMode: "underline", zebraAlpha: 0.04, rowLinesOnly: true, radius: 8 },
  custom: { headerMode: "fill", zebraAlpha: 0.05 }
};
const newButton = (overrides = {}) => ({
  id: uid(),
  type: "button",
  x: 240,
  y: 240,
  width: 320,
  height: 96,
  rotation: 0,
  text: "Click me",
  bgColor: "#7df9ff",
  fgColor: "#0a0f1f",
  borderColor: "#0a0f1f",
  borderWidth: 4,
  cornerRadius: 12,
  fontSize: 36,
  fontFamily: "Archivo Black",
  fontWeight: 900,
  action: "next-slide",
  ...overrides
});
function toEmbedSrc(raw) {
  let s = (raw || "").trim();
  if (!s) return "";
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s)) s = "https://" + s.replace(/^\/+/, "");
  try {
    const u = new URL(s);
    if (!u.hostname.includes(".")) return "";
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith("/embed/")) return s;
      if (u.pathname.startsWith("/shorts/"))
        return `https://www.youtube.com/embed/${u.pathname.split("/")[2]}`;
    }
    if (host === "youtu.be") {
      const id = u.pathname.slice(1);
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (host === "vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
    if (host === "open.spotify.com" || host === "play.spotify.com") {
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts.length >= 2) {
        const kind = parts[0] === "embed" ? parts[1] : parts[0];
        const id = parts[0] === "embed" ? parts[2] : parts[1];
        if (kind && id) return `https://open.spotify.com/embed/${kind}/${id}`;
      }
    }
    if (host === "soundcloud.com") {
      return `https://w.soundcloud.com/player/?url=${encodeURIComponent(s)}&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=true&visual=true`;
    }
    if (host === "maps.google.com" || (host === "google.com" || host === "google.fr") && u.pathname.startsWith("/maps")) {
      const q = u.searchParams.get("q") || u.searchParams.get("query") || decodeURIComponent(u.pathname.split("/maps/search/")[1] || "") || "";
      if (q) return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed`;
      if (u.pathname.startsWith("/maps/place/")) {
        const place = decodeURIComponent(u.pathname.split("/maps/place/")[1].split("/")[0] || "");
        if (place)
          return `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=14&output=embed`;
      }
    }
    if (host === "figma.com" || host === "www.figma.com") {
      if (u.pathname.startsWith("/embed")) return s;
      return `https://www.figma.com/embed?embed_host=diapolab&url=${encodeURIComponent(s)}`;
    }
    return s;
  } catch {
    return s;
  }
}
function embedProvider(src) {
  const s = (src || "").toLowerCase();
  if (s.includes("youtube.com") || s.includes("youtu.be")) return { label: "YouTube", emoji: "▶" };
  if (s.includes("spotify.com")) return { label: "Spotify", emoji: "" };
  if (s.includes("soundcloud.com")) return { label: "SoundCloud", emoji: "" };
  if (s.includes("vimeo.com")) return { label: "Vimeo", emoji: " Vimeo" };
  if (s.includes("maps.google")) return { label: "Google Maps", emoji: "" };
  if (s.includes("figma.com")) return { label: "Figma", emoji: "" };
  return { label: "Web embed", emoji: "" };
}
const newEmbed = (src, overrides = {}) => ({
  id: uid(),
  type: "embed",
  x: 200,
  y: 200,
  width: 720,
  height: 405,
  rotation: 0,
  src: toEmbedSrc(src),
  allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
  ...overrides
});
const UI_DEFAULTS = {
  card: {
    w: 560,
    h: 360,
    title: "Card title",
    body: "Supporting copy goes here. Double-click to edit in the properties panel.",
    value: 0,
    items: []
  },
  stat: {
    w: 420,
    h: 260,
    title: "Active users",
    body: "+12.4% this month",
    value: 8420,
    items: []
  },
  badge: { w: 280, h: 96, title: "NEW", body: "", value: 0, items: [] },
  progress: { w: 560, h: 160, title: "Progress", body: "Loading assets", value: 68, items: [] },
  timeline: {
    w: 640,
    h: 220,
    title: "Product launch",
    body: "Discovery → Build → Launch",
    value: 68,
    items: ["Discovery", "Prototype", "Launch"]
  },
  alert: {
    w: 620,
    h: 200,
    title: "Heads up",
    body: "This is an important message for your audience.",
    value: 0,
    items: []
  },
  list: {
    w: 520,
    h: 380,
    title: "Checklist",
    body: "",
    value: 0,
    items: ["First item", "Second item", "Third item"]
  },
  quote: {
    w: 640,
    h: 300,
    title: "The best way to predict the future is to invent it.",
    body: "Alan Kay",
    value: 0,
    items: []
  },
  profile: { w: 520, h: 200, title: "Ada Lovelace", body: "Lead engineer", value: 0, items: [] },
  pricing: {
    w: 460,
    h: 480,
    title: "Pro",
    body: "$29 / month",
    value: 0,
    items: ["Unlimited decks", "AI redesign", "Priority support"]
  },
  kbd: { w: 360, h: 120, title: "⌘ + K", body: "Command palette", value: 0, items: [] },
  window: {
    w: 720,
    h: 460,
    title: "My Document",
    body: "Window content area",
    value: 0,
    items: ["File", "Edit", "View", "Help"]
  },
  browser: {
    w: 800,
    h: 500,
    title: "DiapoLab",
    body: "https://diapolab.lovable.app",
    value: 0,
    items: ["Home", "Docs", "Pricing"]
  },
  search: { w: 640, h: 120, title: "Search anything…", body: "⌘K", value: 0, items: [] },
  terminal: {
    w: 720,
    h: 400,
    title: "bash — 80×24",
    body: "npm run build",
    value: 0,
    items: ["$ npm install", "added 214 packages", "$ npm run build", "built in 1.24s"]
  },
  code: {
    w: 720,
    h: 460,
    title: "main.ts",
    body: 'const greet = (name) => {\n  // say hello\n  const msg = "Hello, " + name + "!";\n  return msg;\n};\n\ngreet("World");',
    value: 0,
    items: []
  },
  phone: {
    w: 340,
    h: 640,
    title: "Positron",
    body: "Mobile preview",
    value: 0,
    items: ["Inbox", "Today", "Settings"]
  },
  modal: {
    w: 620,
    h: 340,
    title: "Delete this slide?",
    body: "This action can't be undone.",
    value: 0,
    items: ["Cancel", "Delete"]
  },
  tabs: {
    w: 680,
    h: 300,
    title: "Overview",
    body: "Tab panel content goes here.",
    value: 0,
    items: ["Overview", "Activity", "Settings"]
  },
  toggle: {
    w: 560,
    h: 300,
    title: "Preferences",
    body: "",
    value: 0,
    items: ["Notifications", "Dark mode", "Auto-save"]
  },
  login: {
    w: 480,
    h: 480,
    title: "Sign in",
    body: "Continue to your workspace",
    value: 0,
    items: ["Email", "Password"]
  },
  notification: {
    w: 560,
    h: 160,
    title: "Deck published",
    body: "Your presentation is now live.",
    value: 0,
    items: []
  },
  taskbar: {
    w: 900,
    h: 88,
    title: "Windows",
    body: "9:41 AM",
    value: 0,
    items: ["Explorer", "Edge", "Mail", "Store", "Photos"]
  },
  vtabs: {
    w: 860,
    h: 520,
    title: "DiapoLab",
    body: "https://diapolab.lovable.app",
    value: 0,
    items: ["Dashboard", "Editor", "Templates", "Settings"]
  },
  clock: {
    w: 460,
    h: 240,
    title: "Local Time",
    body: "Live clock",
    value: 0,
    items: [],
    files: ["digital", "24h", "on", "Local"]
  },
  timer: {
    w: 460,
    h: 260,
    title: "Break Timer",
    body: "Session resumes soon",
    value: 300,
    items: [],
    files: ["Countdown"]
  },
  stopwatch: {
    w: 460,
    h: 260,
    title: "Stopwatch",
    body: "Elapsed time",
    value: 0,
    items: []
  },
  counter: {
    w: 420,
    h: 240,
    title: "Live Score",
    body: "Click − / + while presenting",
    value: 0,
    items: [],
    files: ["1"]
  },
  rating: {
    w: 480,
    h: 220,
    title: "Rate this session",
    body: "Click a star to vote",
    value: 4,
    items: ["Poor", "Fair", "Good", "Great", "Loved it"]
  }
};
const newUi = (kind = "card", uiStyle = "cyber", overrides = {}) => {
  const d = UI_DEFAULTS[kind] ?? UI_DEFAULTS.card;
  return {
    id: uid(),
    type: "ui",
    x: 200,
    y: 200,
    width: d.w,
    height: d.h,
    rotation: 0,
    kind,
    uiStyle,
    title: d.title,
    body: d.body,
    value: d.value,
    items: d.items,
    files: d.files,
    accentColor: UI_STYLE_THEMES[uiStyle].accent,
    ...overrides
  };
};
const newPage = (overrides = {}) => ({
  id: uid(),
  elements: [],
  bgColor: DEFAULT_BG,
  duration: DEFAULT_PAGE_DURATION,
  ...overrides
});
const cloneDefaultPages = () => DEFAULT_PAGES.map((p) => ({ ...p, elements: p.elements.map((e) => ({ ...e })) }));
const initialPages = cloneDefaultPages();
const useEditor = create((set, get) => {
  const snap = () => ({
    pages: JSON.parse(JSON.stringify(get().pages)),
    currentIndex: get().currentIndex
  });
  const pushHistory = () => {
    set({ history: [...get().history, snap()].slice(-50), future: [] });
  };
  const syncCurrent = (pages, currentIndex) => {
    const p = pages[currentIndex];
    return { pages, currentIndex, elements: p.elements, bgColor: p.bgColor };
  };
  const updateCurrentPage = (mut) => {
    const { pages, currentIndex } = get();
    const next = pages.map((p, i) => i === currentIndex ? mut(p) : p);
    set(syncCurrent(next, currentIndex));
  };
  let lastNudgeAt = 0;
  return {
    pages: initialPages,
    currentIndex: 0,
    elements: initialPages[0].elements,
    bgColor: initialPages[0].bgColor,
    selectedId: null,
    selectedIds: [],
    tool: "home",
    designSection: "canvas",
    canvasW: DEFAULT_W,
    canvasH: DEFAULT_H,
    history: [],
    future: [],
    versions: [],
    presenting: false,
    designId: null,
    designName: "untitled.design",
    guides: { v: [], h: [] },
    snapping: true,
    croppingId: null,
    clipboard: null,
    setTool: (tool) => set({ tool }),
    setDesignSection: (designSection) => set({ designSection }),
    openCanvasSize: () => {
      set({ tool: "design", designSection: "canvas" });
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("diapolab:open-sidebar"));
      }
    },
    setCanvasSize: (canvasW, canvasH, recordHistory) => {
      if (recordHistory) pushHistory();
      set({ canvasW, canvasH });
    },
    // Magic resize: reflow every slide into a new canvas ratio, keeping
    // relative composition (centres stay put, sizes/type scale uniformly).
    magicResize: (w, h) => {
      const { canvasW: ow, canvasH: oh, pages, currentIndex } = get();
      if (w === ow && h === oh) return;
      pushHistory();
      const sx = w / ow;
      const sy = h / oh;
      const s = Math.min(sx, sy);
      const next = pages.map((p) => ({
        ...p,
        elements: p.elements.map((e) => {
          const cx = (e.x + e.width / 2) * sx;
          const cy = (e.y + e.height / 2) * sy;
          const width = Math.max(8, e.width * s);
          const height = Math.max(8, e.height * s);
          const scaled = {
            ...e,
            width,
            height,
            x: Math.round(Math.max(0, Math.min(w - width, cx - width / 2))),
            y: Math.round(Math.max(0, Math.min(h - height, cy - height / 2)))
          };
          const fs = scaled.fontSize;
          if (typeof fs === "number") {
            return { ...scaled, fontSize: Math.max(8, Math.round(fs * s)) };
          }
          return scaled;
        })
      }));
      set({
        ...syncCurrent(next, currentIndex),
        canvasW: w,
        canvasH: h,
        selectedId: null,
        selectedIds: []
      });
    },
    applyBrandKit: (kit, scope) => {
      pushHistory();
      const { pages, currentIndex } = get();
      const paint = (p) => ({
        ...p,
        bgColor: kit.bg,
        elements: p.elements.map((e) => {
          if (e.type === "text") {
            const heading = e.fontSize >= 48;
            return {
              ...e,
              color: heading ? kit.text : kit.text,
              fontFamily: heading ? kit.headingFont : kit.bodyFont
            };
          }
          if (e.type === "shape") {
            return { ...e, fill: e.fill === kit.primary ? kit.secondary : kit.primary };
          }
          if (e.type === "icon") return { ...e, color: kit.accent };
          if (e.type === "quiz") {
            return { ...e, accentColor: kit.accent, fgColor: kit.text, bgColor: kit.bg };
          }
          if (e.type === "button") {
            return { ...e, bgColor: kit.primary, fgColor: kit.text };
          }
          if (e.type === "ui") {
            return { ...e, accentColor: kit.accent, fontFamily: kit.bodyFont };
          }
          if (e.type === "chart") {
            return { ...e, colors: [kit.primary, kit.secondary, kit.accent], fgColor: kit.text };
          }
          return e;
        })
      });
      const next = scope === "deck" ? pages.map(paint) : pages.map((p, i) => i === currentIndex ? paint(p) : p);
      set({ ...syncCurrent(next, currentIndex), selectedId: null, selectedIds: [] });
    },
    saveVersion: (name) => {
      const { pages, currentIndex, versions } = get();
      const version = {
        id: uid(),
        name: name?.trim() || `Version ${versions.length + 1}`,
        createdAt: Date.now(),
        pages: JSON.parse(JSON.stringify(pages)),
        currentIndex
      };
      set({ versions: [version, ...versions].slice(0, 30) });
    },
    restoreVersion: (id) => {
      const version = get().versions.find((item) => item.id === id);
      if (!version) return;
      pushHistory();
      set({
        ...syncCurrent(JSON.parse(JSON.stringify(version.pages)), version.currentIndex),
        selectedId: null,
        selectedIds: []
      });
    },
    setPresenting: (presenting) => set({ presenting }),
    setGuides: (guides) => set({ guides }),
    toggleSnapping: () => set((s) => ({ snapping: !s.snapping })),
    alignSelected: (mode) => {
      const { selectedIds, selectedId, elements, canvasW, canvasH } = get();
      const ids = selectedIds.length ? selectedIds : selectedId ? [selectedId] : [];
      const sel = elements.filter((e) => ids.includes(e.id) && !e.locked);
      if (!sel.length) return;
      pushHistory();
      const multi = sel.length > 1;
      const minX = multi ? Math.min(...sel.map((e) => e.x)) : 0;
      const maxX = multi ? Math.max(...sel.map((e) => e.x + e.width)) : canvasW;
      const minY = multi ? Math.min(...sel.map((e) => e.y)) : 0;
      const maxY = multi ? Math.max(...sel.map((e) => e.y + e.height)) : canvasH;
      const patches = /* @__PURE__ */ new Map();
      for (const e of sel) {
        if (mode === "left") patches.set(e.id, { x: minX });
        else if (mode === "center-h") patches.set(e.id, { x: minX + (maxX - minX - e.width) / 2 });
        else if (mode === "right") patches.set(e.id, { x: maxX - e.width });
        else if (mode === "top") patches.set(e.id, { y: minY });
        else if (mode === "middle") patches.set(e.id, { y: minY + (maxY - minY - e.height) / 2 });
        else patches.set(e.id, { y: maxY - e.height });
      }
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => patches.has(e.id) ? { ...e, ...patches.get(e.id) } : e
        )
      }));
    },
    distributeSelected: (axis) => {
      const { selectedIds, selectedId, elements } = get();
      const ids = selectedIds.length ? selectedIds : selectedId ? [selectedId] : [];
      const sel = elements.filter((e) => ids.includes(e.id) && !e.locked);
      if (sel.length < 3) return;
      pushHistory();
      const sorted = [...sel].sort((a, b) => axis === "h" ? a.x - b.x : a.y - b.y);
      const first = sorted[0];
      const last = sorted[sorted.length - 1];
      const span = axis === "h" ? last.x - first.x : last.y - first.y;
      const totalSize = sorted.reduce((sum, e) => sum + (axis === "h" ? e.width : e.height), 0);
      const gap = (span - totalSize) / (sorted.length - 1);
      const patches = /* @__PURE__ */ new Map();
      let cursor = axis === "h" ? first.x : first.y;
      for (const e of sorted) {
        patches.set(e.id, cursor);
        cursor += (axis === "h" ? e.width : e.height) + gap;
      }
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => patches.has(e.id) ? { ...e, [axis === "h" ? "x" : "y"]: patches.get(e.id) } : e
        )
      }));
    },
    autoArrangeSelected: (options) => {
      const { elements, selectedIds, selectedId, canvasW, canvasH } = get();
      const scope = options?.scope ?? "selected";
      const targetIds = scope === "all" ? elements.filter((e) => !e.locked && !e.hidden).map((e) => e.id) : selectedIds.length ? selectedIds : selectedId ? [selectedId] : [];
      const targets = elements.filter((e) => targetIds.includes(e.id) && !e.locked && !e.hidden);
      if (targets.length < 2) return 0;
      const patches = computeAutoArrange(targets, canvasW, canvasH, options);
      if (!patches.size) return 0;
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => patches.has(e.id) ? { ...e, ...patches.get(e.id) } : e
        )
      }));
      return patches.size;
    },
    setCroppingId: (croppingId) => set({ croppingId }),
    copySelected: () => {
      const { selectedId, elements } = get();
      if (!selectedId) return;
      const el = elements.find((e) => e.id === selectedId);
      if (el) set({ clipboard: JSON.parse(JSON.stringify(el)) });
    },
    paste: () => {
      const { clipboard } = get();
      if (!clipboard) return;
      pushHistory();
      const clone = {
        ...clipboard,
        id: uid(),
        x: clipboard.x + 30,
        y: clipboard.y + 30,
        // a pasted element never rejoins the group its source belonged to
        groupId: void 0
      };
      updateCurrentPage((p) => ({ ...p, elements: [...p.elements, clone] }));
      set({ selectedId: clone.id, selectedIds: [clone.id] });
    },
    select: (selectedId) => {
      if (!selectedId) {
        set({ selectedId: null, selectedIds: [] });
        return;
      }
      const el = get().elements.find((e) => e.id === selectedId);
      const gid = el?.groupId;
      const ids = gid ? get().elements.filter((e) => e.groupId === gid).map((e) => e.id) : [selectedId];
      set({ selectedId, selectedIds: ids });
    },
    selectAll: () => {
      const visible = get().elements.filter((e) => !e.hidden);
      if (!visible.length) return;
      set({
        selectedId: visible[visible.length - 1].id,
        selectedIds: visible.map((e) => e.id)
      });
    },
    selectMany: (ids) => {
      const valid = get().elements.filter((e) => ids.includes(e.id)).map((e) => e.id);
      set({
        selectedId: valid.length ? valid[valid.length - 1] : null,
        selectedIds: valid
      });
    },
    toggleSelect: (id) => {
      const { selectedIds } = get();
      const next = selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id];
      set({ selectedIds: next, selectedId: next.length ? next[next.length - 1] : null });
    },
    removeSelected: () => {
      const { selectedIds, selectedId } = get();
      const ids = selectedIds.length ? selectedIds : selectedId ? [selectedId] : [];
      if (!ids.length) return;
      pushHistory();
      updateCurrentPage((p) => ({ ...p, elements: p.elements.filter((e) => !ids.includes(e.id)) }));
      set({ selectedId: null, selectedIds: [] });
    },
    duplicateSelected: () => {
      const { selectedIds, selectedId, elements } = get();
      const ids = selectedIds.length ? selectedIds : selectedId ? [selectedId] : [];
      if (!ids.length) return;
      pushHistory();
      const groupRemap = /* @__PURE__ */ new Map();
      const clones = elements.filter((e) => ids.includes(e.id)).map((e) => {
        const clone = {
          ...JSON.parse(JSON.stringify(e)),
          id: uid(),
          x: e.x + 30,
          y: e.y + 30
        };
        if (e.groupId) {
          if (!groupRemap.has(e.groupId)) groupRemap.set(e.groupId, uid());
          clone.groupId = groupRemap.get(e.groupId);
        }
        return clone;
      });
      updateCurrentPage((p) => ({ ...p, elements: [...p.elements, ...clones] }));
      set({
        selectedIds: clones.map((c) => c.id),
        selectedId: clones[clones.length - 1]?.id ?? null
      });
    },
    nudgeSelected: (dx, dy) => {
      const { selectedIds, selectedId } = get();
      const ids = selectedIds.length ? selectedIds : selectedId ? [selectedId] : [];
      if (!ids.length) return;
      const now = Date.now();
      if (now - lastNudgeAt > 600) pushHistory();
      lastNudgeAt = now;
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => ids.includes(e.id) && !e.locked ? { ...e, x: e.x + dx, y: e.y + dy } : e
        )
      }));
    },
    addGroup: (els) => {
      if (!els.length) return;
      pushHistory();
      const gid = uid();
      const tagged = els.map((el) => ({ ...el, id: uid(), groupId: gid }));
      updateCurrentPage((p) => ({ ...p, elements: [...p.elements, ...tagged] }));
      set({ selectedId: tagged[tagged.length - 1].id, selectedIds: tagged.map((e) => e.id) });
    },
    groupSelected: () => {
      const { selectedIds } = get();
      if (selectedIds.length < 2) return;
      pushHistory();
      const gid = uid();
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => selectedIds.includes(e.id) ? { ...e, groupId: gid } : e
        )
      }));
    },
    ungroupSelected: () => {
      const { selectedIds } = get();
      if (!selectedIds.length) return;
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => selectedIds.includes(e.id) ? { ...e, groupId: void 0 } : e
        )
      }));
    },
    add: (el) => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, elements: [...p.elements, el] }));
      set({ selectedId: el.id, selectedIds: [el.id] });
    },
    insertAt: (el, index) => {
      pushHistory();
      updateCurrentPage((p) => {
        const next = [...p.elements];
        const clamped = Math.max(0, Math.min(index, next.length));
        next.splice(clamped, 0, el);
        return { ...p, elements: next };
      });
      set({ selectedId: el.id, selectedIds: [el.id] });
    },
    update: (id, patch) => updateCurrentPage((p) => ({
      ...p,
      elements: p.elements.map((e) => e.id === id ? { ...e, ...patch } : e)
    })),
    remove: (id) => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, elements: p.elements.filter((e) => e.id !== id) }));
      set({
        selectedId: get().selectedId === id ? null : get().selectedId,
        selectedIds: get().selectedIds.filter((x) => x !== id)
      });
    },
    duplicate: (id) => {
      const el = get().elements.find((e) => e.id === id);
      if (!el) return;
      pushHistory();
      const clone = {
        ...JSON.parse(JSON.stringify(el)),
        id: uid(),
        x: el.x + 30,
        y: el.y + 30
      };
      if (clone.groupId) clone.groupId = uid();
      updateCurrentPage((p) => ({ ...p, elements: [...p.elements, clone] }));
      set({ selectedId: clone.id, selectedIds: [clone.id] });
    },
    bringForward: (id) => {
      pushHistory();
      updateCurrentPage((p) => {
        const arr = [...p.elements];
        const i = arr.findIndex((e) => e.id === id);
        if (i < 0 || i === arr.length - 1) return p;
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        return { ...p, elements: arr };
      });
    },
    sendBackward: (id) => {
      pushHistory();
      updateCurrentPage((p) => {
        const arr = [...p.elements];
        const i = arr.findIndex((e) => e.id === id);
        if (i <= 0) return p;
        [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
        return { ...p, elements: arr };
      });
    },
    bringToFront: (id) => {
      pushHistory();
      updateCurrentPage((p) => {
        const i = p.elements.findIndex((e) => e.id === id);
        if (i < 0 || i === p.elements.length - 1) return p;
        const arr = [...p.elements];
        const [item] = arr.splice(i, 1);
        arr.push(item);
        return { ...p, elements: arr };
      });
    },
    sendToBack: (id) => {
      pushHistory();
      updateCurrentPage((p) => {
        const i = p.elements.findIndex((e) => e.id === id);
        if (i <= 0) return p;
        const arr = [...p.elements];
        const [item] = arr.splice(i, 1);
        arr.unshift(item);
        return { ...p, elements: arr };
      });
    },
    toggleHidden: (id) => {
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => e.id === id ? { ...e, hidden: !e.hidden } : e
        )
      }));
    },
    toggleHideInPresent: (id) => {
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => e.id === id ? { ...e, hideInPresent: !e.hideInPresent } : e
        )
      }));
    },
    setBg: (bgColor) => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, bgColor }));
    },
    setBgImage: (src, fit) => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, bgImage: src, bgFit: fit ?? p.bgFit ?? "cover" }));
    },
    setTransition: (t) => {
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        transition: t,
        transitionZoom: t === "zoom" ? p.transitionZoom ?? 0.5 : p.transitionZoom
      }));
    },
    setTransitionZoom: (zoom) => {
      if (!Number.isFinite(zoom)) return;
      pushHistory();
      updateCurrentPage((p) => ({ ...p, transitionZoom: Math.max(0.5, Math.min(2, zoom)) }));
    },
    setTransitionDuration: (duration) => {
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        transitionDuration: duration !== void 0 && Number.isFinite(duration) ? Math.max(0.25, Math.min(2, Math.round(duration * 20) / 20)) : void 0
      }));
    },
    setThreeScene: (patch) => {
      pushHistory();
      updateCurrentPage((p) => ({
        ...p,
        threeScene: resolveThreeScene({ ...p.threeScene ?? DEFAULT_THREE_SCENE, ...patch })
      }));
    },
    setNotes: (notes) => updateCurrentPage((p) => ({ ...p, notes })),
    setBgMusic: (music) => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, bgMusic: music }));
    },
    undo: () => {
      const { history, future } = get();
      if (history.length === 0) return;
      const prev = history[history.length - 1];
      set({
        ...syncCurrent(prev.pages, Math.min(prev.currentIndex, prev.pages.length - 1)),
        history: history.slice(0, -1),
        future: [snap(), ...future].slice(0, 50),
        selectedId: null,
        selectedIds: []
      });
    },
    redo: () => {
      const { future, history } = get();
      if (future.length === 0) return;
      const [next, ...rest] = future;
      set({
        ...syncCurrent(next.pages, Math.min(next.currentIndex, next.pages.length - 1)),
        future: rest,
        history: [...history, snap()].slice(-50),
        selectedId: null,
        selectedIds: []
      });
    },
    clear: () => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, elements: [] }));
      set({ selectedId: null, selectedIds: [] });
    },
    loadTemplate: (els, bg) => {
      pushHistory();
      updateCurrentPage((p) => ({ ...p, elements: els, bgColor: bg ?? p.bgColor }));
      set({ selectedId: null, selectedIds: [] });
    },
    loadPages: (incoming) => {
      if (!incoming || incoming.length === 0) return;
      pushHistory();
      const safe = incoming.map((p) => ({
        ...p,
        id: p.id ?? uid(),
        duration: p.duration ?? DEFAULT_PAGE_DURATION,
        elements: p.elements.map(
          (element) => element.type === "image" && element.assetKind === "icon" ? {
            ...element,
            type: "icon",
            name: "name" in element && typeof element.name === "string" ? element.name : element.src.split("/").pop()?.replace(/\.svg$/i, "") ?? "Icon",
            color: element.tint ?? "#111827",
            strokeWidth: 2,
            src: element.src
          } : element
        )
      }));
      set({ ...syncCurrent(safe, 0), selectedId: null, selectedIds: [] });
    },
    addPage: () => {
      pushHistory();
      const { pages, currentIndex, bgColor } = get();
      const created = newPage({ bgColor });
      const next = [...pages.slice(0, currentIndex + 1), created, ...pages.slice(currentIndex + 1)];
      set({ ...syncCurrent(next, currentIndex + 1), selectedId: null, selectedIds: [] });
    },
    removePage: (index) => {
      const { pages, currentIndex } = get();
      if (pages.length <= 1) return;
      pushHistory();
      const next = pages.filter((_, i) => i !== index);
      const newIdx = Math.min(
        currentIndex > index ? currentIndex - 1 : currentIndex,
        next.length - 1
      );
      set({ ...syncCurrent(next, newIdx), selectedId: null, selectedIds: [] });
    },
    duplicatePage: (index) => {
      pushHistory();
      const { pages } = get();
      const src = pages[index];
      const clone = {
        ...structuredClone(src),
        id: uid(),
        elements: src.elements.map((e) => ({ ...structuredClone(e), id: uid() }))
      };
      const next = [...pages.slice(0, index + 1), clone, ...pages.slice(index + 1)];
      set({ ...syncCurrent(next, index + 1), selectedId: null, selectedIds: [] });
    },
    insertPageAfter: (page) => {
      pushHistory();
      const { pages, currentIndex } = get();
      const next = [...pages.slice(0, currentIndex + 1), page, ...pages.slice(currentIndex + 1)];
      set({ ...syncCurrent(next, currentIndex + 1), selectedId: null, selectedIds: [] });
    },
    insertPagesAfter: (incoming) => {
      if (!incoming || incoming.length === 0) return;
      pushHistory();
      const { pages, currentIndex } = get();
      const next = [
        ...pages.slice(0, currentIndex + 1),
        ...incoming,
        ...pages.slice(currentIndex + 1)
      ];
      set({ ...syncCurrent(next, currentIndex + 1), selectedId: null, selectedIds: [] });
    },
    replacePageAt: (index, page) => {
      const { pages, currentIndex } = get();
      const targetIndex = Math.max(0, Math.min(pages.length - 1, index));
      pushHistory();
      const next = pages.map((p, i) => i === targetIndex ? page : p);
      set({ ...syncCurrent(next, targetIndex ?? currentIndex), selectedId: null, selectedIds: [] });
    },
    restyleTextRole: (role, patch) => {
      pushHistory();
      const { pages, currentIndex } = get();
      const next = pages.map((p) => ({
        ...p,
        elements: p.elements.map(
          (e) => e.type === "text" && e.textRole === role ? { ...e, ...patch } : e
        )
      }));
      set(syncCurrent(next, currentIndex));
    },
    setCurrentPage: (index) => {
      const { pages } = get();
      if (index < 0 || index >= pages.length) return;
      set({ ...syncCurrent(pages, index), selectedId: null, selectedIds: [] });
    },
    movePage: (from, to) => {
      const { pages, currentIndex } = get();
      if (from === to || from < 0 || to < 0 || from >= pages.length || to >= pages.length) return;
      pushHistory();
      const arr = [...pages];
      const [m] = arr.splice(from, 1);
      arr.splice(to, 0, m);
      const newIdx = currentIndex === from ? to : from < currentIndex && to >= currentIndex ? currentIndex - 1 : from > currentIndex && to <= currentIndex ? currentIndex + 1 : currentIndex;
      set(syncCurrent(arr, newIdx));
    },
    setPageDuration: (index, seconds) => {
      const { pages, currentIndex } = get();
      if (index < 0 || index >= pages.length) return;
      const d = Math.max(0.2, Math.min(60, seconds));
      const next = pages.map((p, i) => i === index ? { ...p, duration: d } : p);
      set(syncCurrent(next, currentIndex));
    },
    togglePageHiddenInPresent: (index) => {
      const { pages, currentIndex } = get();
      if (index < 0 || index >= pages.length) return;
      pushHistory();
      const next = pages.map(
        (p, i) => i === index ? { ...p, hiddenInPresent: !p.hiddenInPresent } : p
      );
      set(syncCurrent(next, currentIndex));
    },
    // ---- Find & replace: every element type that carries editable copy ----
    replaceAllText: (find, replaceWith, matchCase) => {
      if (!find) return 0;
      const { pages, currentIndex } = get();
      let count = 0;
      const rx = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), matchCase ? "g" : "gi");
      const sub = (s) => {
        if (!s) return s;
        const hits = s.match(rx);
        rx.lastIndex = 0;
        if (!hits) return s;
        count += hits.length;
        return s.replace(rx, replaceWith);
      };
      const next = pages.map((p) => ({
        ...p,
        elements: p.elements.map((e) => {
          switch (e.type) {
            case "text":
            case "button":
              return { ...e, text: sub(e.text) };
            case "ui":
              return {
                ...e,
                title: sub(e.title),
                body: sub(e.body),
                items: e.items.map(sub),
                files: e.files?.map(sub)
              };
            case "table":
              return { ...e, rows: e.rows.map((r) => r.map(sub)) };
            case "quiz":
              return {
                ...e,
                question: sub(e.question),
                options: e.options.map((o) => ({ ...o, text: sub(o.text) }))
              };
            case "chart":
              return {
                ...e,
                title: e.title != null ? sub(e.title) : e.title,
                data: e.data.map((d) => ({ ...d, label: sub(d.label) }))
              };
            default:
              return e;
          }
        })
      }));
      if (!count) return 0;
      pushHistory();
      set(syncCurrent(next, currentIndex));
      return count;
    },
    applyTranslatedPages: (nextPages, nextCurrentIndex, keepSelection) => {
      if (!nextPages || nextPages.length === 0) return;
      const safeIdx = Math.max(0, Math.min(nextPages.length - 1, nextCurrentIndex));
      pushHistory();
      const { selectedId, selectedIds } = get();
      set({
        ...syncCurrent(nextPages, safeIdx),
        selectedId: keepSelection ? selectedId : null,
        selectedIds: keepSelection ? selectedIds : []
      });
    },
    // ---- Master style: current page becomes the deck-wide template ----
    applyBackgroundToDeck: () => {
      pushHistory();
      const { pages, currentIndex } = get();
      const src = pages[currentIndex];
      const next = pages.map((p) => ({
        ...p,
        bgColor: src.bgColor,
        bgImage: src.bgImage,
        bgFit: src.bgFit
      }));
      set(syncCurrent(next, currentIndex));
    },
    applyTransitionToDeck: () => {
      pushHistory();
      const { pages, currentIndex } = get();
      const src = pages[currentIndex];
      const next = pages.map((p) => ({
        ...p,
        transition: src.transition,
        transitionZoom: src.transitionZoom,
        transitionDuration: src.transitionDuration,
        threeScene: src.threeScene ? { ...src.threeScene } : void 0
      }));
      set(syncCurrent(next, currentIndex));
    },
    applyThreeSceneToDeck: () => {
      pushHistory();
      const { pages, currentIndex } = get();
      const srcScene = resolveThreeScene(pages[currentIndex]?.threeScene);
      const next = pages.map((p) => ({
        ...p,
        threeScene: { ...srcScene }
      }));
      set(syncCurrent(next, currentIndex));
    },
    setDesignMeta: ({ id, name }) => set({ designId: id, designName: name }),
    setDesignName: (designName) => set({ designName }),
    loadDesign: ({ id, name, pages, canvasW, canvasH }) => {
      const normalized = pages.map((p) => ({
        ...p,
        duration: p.duration ?? DEFAULT_PAGE_DURATION
      }));
      const safePages = normalized.length > 0 ? normalized : [newPage()];
      set({
        ...syncCurrent(safePages, 0),
        canvasW,
        canvasH,
        designId: id,
        designName: name,
        history: [],
        future: [],
        selectedId: null,
        selectedIds: []
      });
    },
    newDesign: () => {
      set({
        ...syncCurrent(cloneDefaultPages(), 0),
        canvasW: DEFAULT_W,
        canvasH: DEFAULT_H,
        designId: null,
        designName: "untitled.design",
        history: [],
        future: [],
        selectedId: null,
        selectedIds: []
      });
    }
  };
});
const DEFAULT_SITE_URL = "https://diapolab.vercel.app";
function resolveSiteUrl() {
  const candidate = typeof import.meta !== "undefined" && "https://ais-dev-h65c62ogtkltrgo4mbedaz-286030594543.europe-west3.run.app" || (typeof process !== "undefined" ? process.env?.APP_URL : void 0) || DEFAULT_SITE_URL;
  return String(candidate).trim().replace(/\/+$/, "") || DEFAULT_SITE_URL;
}
const SITE_URL = resolveSiteUrl();
const SITE_NAME = "DiapoLab";
const DEFAULT_OG_IMAGE_PATH = "/screenshot.png";
const DEFAULT_OG_IMAGE_URL = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;
const DEFAULT_OG_IMAGE_ALT = "DiapoLab open-source presentation editor workspace";
const DEFAULT_OG_IMAGE_WIDTH = "1576";
const DEFAULT_OG_IMAGE_HEIGHT = "923";
function absoluteUrl(path) {
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
}
function buildPageHead({
  title,
  description,
  path,
  ogType = "website",
  robots = "index, follow",
  twitterCard = "summary_large_image",
  image = DEFAULT_OG_IMAGE_URL,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  canonical = true,
  jsonLd
}) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const isDefaultImage = imageUrl === DEFAULT_OG_IMAGE_URL;
  const meta = [
    { title },
    { name: "description", content: description },
    { name: "robots", content: robots },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:type", content: ogType },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: twitterCard },
    { name: "twitter:site", content: "@diapolab" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description }
  ];
  if (twitterCard === "summary_large_image" || image !== DEFAULT_OG_IMAGE_URL) {
    meta.push(
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt }
    );
    if (isDefaultImage) {
      meta.push(
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: DEFAULT_OG_IMAGE_WIDTH },
        { property: "og:image:height", content: DEFAULT_OG_IMAGE_HEIGHT }
      );
    }
  }
  const links = canonical ? [{ rel: "canonical", href: url }] : [];
  const scripts = jsonLd ? [
    {
      type: "application/ld+json",
      children: JSON.stringify(
        Array.isArray(jsonLd) ? { "@context": "https://schema.org", "@graph": jsonLd } : { "@context": "https://schema.org", ...jsonLd }
      )
    }
  ] : [];
  return { meta, links, scripts };
}
function buildBreadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}
const ROOT_TITLE = "DiapoLab – Open-Source Presentation & Slide Editor";
const ROOT_DESCRIPTION = "Design, animate, and present multipage slide decks right in your browser with DiapoLab. Import PowerPoint files and export to PDF, PPTX, HTML, or MP4.";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "text-7xl font-bold text-foreground", children: "404" }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 37,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 38,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 39,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/routes/__root.tsx",
        lineNumber: 43,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 42,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 36,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 35,
    columnNumber: 5
  }, this);
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 62,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 65,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6 flex flex-wrap justify-content gap-2", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/routes/__root.tsx",
          lineNumber: 69,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/routes/__root.tsx",
          lineNumber: 78,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 68,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 61,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 60,
    columnNumber: 5
  }, this);
}
const Route$q = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: ROOT_TITLE },
      { name: "description", content: ROOT_DESCRIPTION },
      { name: "author", content: SITE_NAME },
      { name: "application-name", content: SITE_NAME },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#f5f4f1" },
      { property: "og:locale", content: "en_US" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:title", content: ROOT_TITLE },
      { property: "og:description", content: ROOT_DESCRIPTION },
      { property: "og:image", content: DEFAULT_OG_IMAGE_URL },
      { property: "og:image:alt", content: DEFAULT_OG_IMAGE_ALT },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: DEFAULT_OG_IMAGE_WIDTH },
      { property: "og:image:height", content: DEFAULT_OG_IMAGE_HEIGHT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@diapolab" },
      { name: "twitter:title", content: ROOT_TITLE },
      { name: "twitter:description", content: ROOT_DESCRIPTION },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE_URL },
      { name: "twitter:image:alt", content: DEFAULT_OG_IMAGE_ALT }
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400..700&display=swap"
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=Archivo+Black&family=Bebas+Neue&family=Bungee&family=Caveat:wght@500;700&family=Cinzel:wght@600;800&family=Cormorant+Garamond:wght@500;700&family=DM+Serif+Display&family=Fira+Code:wght@500;700&family=Fraunces:wght@500;700;900&family=Inter:wght@400;500;700;800;900&family=JetBrains+Mono:wght@500;700&family=Lobster&family=Major+Mono+Display&family=Montserrat:wght@500;700;900&family=Orbitron:wght@500;700;900&family=Pacifico&family=Permanent+Marker&family=Quicksand:wght@500;700&family=Roboto:wght@400;500;700&family=Playfair+Display:wght@600;800&family=Press+Start+2P&family=Rampart+One&family=Righteous&family=Russo+One&family=Shrikhand&family=Space+Grotesk:wght@500;700&family=Space+Mono:wght@400;700&family=Syne:wght@600;800&family=Tilt+Prism&family=Unbounded:wght@600;800&family=VT323&family=Zen+Dots&display=swap"
      }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              logo: absoluteUrl("/favicon.svg"),
              sameAs: ["https://github.com/PNBPositron/DiapoLab"]
            },
            {
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_URL,
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${SITE_URL}/marketplace?q={search_term_string}`
                },
                "query-input": "required name=search_term_string"
              }
            }
          ]
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("html", { lang: "en", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("head", { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(HeadContent, {}, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 174,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 173,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("body", { children: [
      children,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Scripts, {}, void 0, false, {
        fileName: "/app/applet/src/routes/__root.tsx",
        lineNumber: 178,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 176,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 172,
    columnNumber: 5
  }, this);
}
function RootComponent() {
  const { queryClient } = Route$q.useRouteContext();
  useAuthInit();
  reactExports.useEffect(() => {
    loadCustomUiTheme();
    void useSettings.persist.rehydrate();
    void usePlugins.persist.rehydrate();
  }, []);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Theme, { theme: neutralTheme, mode: "system", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Outlet, {}, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 197,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 196,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 195,
    columnNumber: 5
  }, this);
}
const $$splitComponentImporter$d = () => import("./routes-DRhk0q8J.mjs");
const Route$p = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$d, "component"),
  head: () => buildPageHead({
    title: "DiapoLab – Open-Source Presentation & Slide Editor",
    description: "Design, animate, and present multipage slide decks right in your browser with DiapoLab. Import PowerPoint files and export to PDF, PPTX, HTML, or MP4.",
    path: "/",
    jsonLd: {
      "@type": "WebApplication",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      applicationCategory: "DesignApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      isAccessibleForFree: true,
      license: "https://opensource.org/licenses/MIT",
      screenshot: DEFAULT_OG_IMAGE_URL,
      description: "Design, animate, and present multipage slide decks right in your browser with DiapoLab. Import PowerPoint files and export to PDF, PPTX, HTML, or MP4.",
      featureList: ["Multipage visual slide editor with 90+ Google Fonts", "PowerPoint (.pptx) import and export to PDF, PPTX, HTML, PNG, GIF, and MP4", "Interactive presenter widgets including live clocks, timers, counters, and polls", "3D scene transitions, morph animations, and keyframe timelines", "Community template marketplace and custom add-on widget packs"],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    }
  })
});
const $$splitComponentImporter$c = () => import("./auth-DjmzgE9K.mjs");
const Route$o = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$c, "component"),
  validateSearch: (s) => ({
    next: typeof s.next === "string" && s.next.startsWith("/") && !s.next.startsWith("//") ? s.next : void 0
  }),
  head: () => buildPageHead({
    title: "Sign In – DiapoLab Presentation Editor",
    description: "Sign in or create a DiapoLab account to save slide decks to the cloud, publish templates, and sync projects across devices.",
    path: "/auth",
    twitterCard: "summary"
  })
});
const $$splitComponentImporter$b = () => import("./home-DpOTt12g.mjs");
const Route$n = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$b, "component"),
  head: () => ({
    meta: [{
      title: "DiapoLab — The visual workspace for expressive decks"
    }, {
      name: "description",
      content: "Design, search, version, and publish expressive presentations with DiapoLab."
    }, {
      name: "robots",
      content: "noindex, follow"
    }]
  })
});
const $$splitComponentImporter$a = () => import("./license-bK3eTonV.mjs");
const Route$m = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$a, "component"),
  head: () => buildPageHead({
    title: "MIT License – DiapoLab Open-Source Permissions",
    description: "DiapoLab is open-source software under the MIT License. Review commercial use, modification, redistribution, and warranty terms.",
    path: "/license",
    jsonLd: [{
      "@type": "WebPage",
      name: "MIT License – DiapoLab",
      url: absoluteUrl("/license"),
      license: "https://opensource.org/licenses/MIT"
    }, buildBreadcrumbJsonLd([{
      name: "DiapoLab",
      path: "/"
    }, {
      name: "MIT License",
      path: "/license"
    }])]
  })
});
const $$splitComponentImporter$9 = () => import("./marketplace-5BnnFEPa.mjs");
const Route$l = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$9, "component"),
  head: () => buildPageHead({
    title: "DiapoLab Marketplace – Slide Templates & Add-ons",
    description: "Browse community presentation templates and user-made add-ons for DiapoLab. Preview slide decks and load them directly into the browser editor.",
    path: "/marketplace",
    jsonLd: [{
      "@type": "CollectionPage",
      name: "DiapoLab Marketplace – Slide Templates & Add-ons",
      description: "Browse community presentation templates and user-made add-ons for DiapoLab.",
      url: absoluteUrl("/marketplace")
    }, buildBreadcrumbJsonLd([{
      name: "DiapoLab",
      path: "/"
    }, {
      name: "Marketplace",
      path: "/marketplace"
    }])]
  })
});
const __vite_import_meta_env__$1 = { "BASE_URL": "/", "DEV": true, "MODE": "production", "PROD": false, "SSR": true, "SUPABASE_PUBLISHABLE_KEY": "", "SUPABASE_URL": "", "TSS_DEV_SERVER": "false", "TSS_DEV_SSR_STYLES_BASEPATH": "/", "TSS_DEV_SSR_STYLES_ENABLED": "true", "TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false", "TSS_INLINE_CSS_ENABLED": "false", "TSS_ROUTER_BASEPATH": "", "TSS_SERVER_FN_BASE": "/_serverFn/", "VITE_APP_URL": "https://ais-dev-h65c62ogtkltrgo4mbedaz-286030594543.europe-west3.run.app", "VITE_SUPABASE_PROJECT_ID": "ixohivvtozrrmanfpdyr", "VITE_SUPABASE_PUBLISHABLE_KEY": "", "VITE_SUPABASE_URL": "" };
const serverEnv = __vite_import_meta_env__$1 ?? {};
function serverEnvValue(...keys) {
  for (const key of keys) {
    const value = serverEnv[key];
    if (value) return value;
  }
  return void 0;
}
function requireSupabaseEnv() {
  const url = serverEnvValue("SUPABASE_URL", "VITE_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL");
  const key = serverEnvValue(
    "SUPABASE_PUBLISHABLE_KEY",
    "VITE_SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_ANON_KEY",
    "VITE_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY"
  );
  if (!url || !key) {
    throw new Error(
      "Supabase URL / publishable key are not configured for the MCP server (set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY)."
    );
  }
  return { url, key };
}
function supabaseForUser(ctx) {
  const { url, key } = requireSupabaseEnv();
  return createClient(url, key, {
    global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
function supabaseAnon() {
  const { url, key } = requireSupabaseEnv();
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
const notAuthed = {
  content: [{ type: "text", text: "Not authenticated" }],
  isError: true
};
const listDesigns = defineTool({
  name: "list_designs",
  title: "List my designs",
  description: "List the signed-in user's saved DiapoLab designs (decks), newest first.",
  inputSchema: {
    limit: number().int().min(1).max(50).default(20).describe("Max designs to return.")
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    if (!ctx.isAuthenticated()) return notAuthed;
    const { data, error } = await supabaseForUser(ctx).from("designs").select("id, name, canvas_w, canvas_h, updated_at").order("updated_at", { ascending: false }).limit(limit ?? 20);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { designs: data ?? [] }
    };
  }
});
const getDesign = defineTool({
  name: "get_design",
  title: "Get a design",
  description: "Fetch one of the signed-in user's designs, including all slide/page content.",
  inputSchema: { id: string().uuid().describe("Design id.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ id }, ctx) => {
    if (!ctx.isAuthenticated()) return notAuthed;
    const { data, error } = await supabaseForUser(ctx).from("designs").select("id, name, canvas_w, canvas_h, pages, updated_at").eq("id", id).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data) return { content: [{ type: "text", text: "Design not found" }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { design: data }
    };
  }
});
const createDesign = defineTool({
  name: "create_design",
  title: "Create a design",
  description: "Create a new design (deck) for the signed-in user. Pages is the array of slide objects used by the editor; pass [] for an empty deck.",
  inputSchema: {
    name: string().trim().min(1).describe("Design name."),
    canvas_w: number().int().min(100).max(8e3).default(1920),
    canvas_h: number().int().min(100).max(8e3).default(1080),
    pages: array(record(string(), unknown())).default([]).describe("Slide/page objects.")
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async ({ name, canvas_w, canvas_h, pages }, ctx) => {
    if (!ctx.isAuthenticated()) return notAuthed;
    const { data, error } = await supabaseForUser(ctx).from("designs").insert({
      user_id: ctx.getUserId(),
      name,
      canvas_w: canvas_w ?? 1920,
      canvas_h: canvas_h ?? 1080,
      pages: pages ?? []
    }).select("id, name, canvas_w, canvas_h, updated_at").single();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { design: data }
    };
  }
});
const deleteDesign = defineTool({
  name: "delete_design",
  title: "Delete a design",
  description: "Permanently delete one of the signed-in user's designs.",
  inputSchema: { id: string().uuid().describe("Design id to delete.") },
  annotations: {
    readOnlyHint: false,
    destructiveHint: true,
    idempotentHint: true,
    openWorldHint: false
  },
  handler: async ({ id }, ctx) => {
    if (!ctx.isAuthenticated()) return notAuthed;
    const { error } = await supabaseForUser(ctx).from("designs").delete().eq("id", id);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return { content: [{ type: "text", text: `Deleted design ${id}` }] };
  }
});
const listPublicTemplates = defineTool({
  name: "list_public_templates",
  title: "List community templates",
  description: "Browse community-published DiapoLab templates, newest first.",
  inputSchema: { limit: number().int().min(1).max(50).default(20) },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    if (!ctx.isAuthenticated()) return notAuthed;
    const { data, error } = await supabaseForUser(ctx).from("public_templates").select("id, name, canvas_w, canvas_h, created_at").order("created_at", { ascending: false }).limit(limit ?? 20);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { templates: data ?? [] }
    };
  }
});
const getPublicTemplate = defineTool({
  name: "get_public_template",
  title: "Get a public template",
  description: "Read a published community DiapoLab template by id, including all slide/page content. No authentication required.",
  inputSchema: { id: string().uuid().describe("Template id.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ id }) => {
    const { data, error } = await supabaseAnon().from("public_templates").select("id, name, canvas_w, canvas_h, pages, created_at").eq("id", id).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data) return { content: [{ type: "text", text: "Template not found" }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { template: data }
    };
  }
});
const __vite_import_meta_env__ = { "SUPABASE_URL": "", "VITE_SUPABASE_PROJECT_ID": "ixohivvtozrrmanfpdyr", "VITE_SUPABASE_URL": "" };
const env = __vite_import_meta_env__ ?? {};
const projectRef = env.VITE_SUPABASE_PROJECT_ID || (env.SUPABASE_URL ?? env.VITE_SUPABASE_URL ?? "").match(
  /^https:\/\/([^.]+)\.supabase\.co/i
)?.[1] || "project-ref-unset";
const mcp = defineMcp({
  name: "positron-studio-mcp",
  title: "DiapoLab",
  version: "0.3.0",
  instructions: "Tools for DiapoLab, a deck/design editor. List, read, create and delete the signed-in user's designs, and browse or read community templates.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated"
  }),
  tools: [
    listDesigns,
    getDesign,
    createDesign,
    deleteDesign,
    listPublicTemplates,
    getPublicTemplate
  ]
});
const Route$k = createFileRoute()({
  server: {
    handlers: {
      ANY: createTanStackMcpHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const $$splitComponentImporter$8 = () => import("./mcp-guide-CcnxkvKH.mjs");
const Route$j = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$8, "component"),
  head: () => buildPageHead({
    title: "DiapoLab MCP Guide – Connect AI Clients to Decks",
    description: "Connect an MCP client to DiapoLab to create, edit, and manage multipage presentations programmatically using the Model Context Protocol.",
    path: "/mcp-guide",
    ogType: "article",
    jsonLd: [{
      "@type": "TechArticle",
      headline: "DiapoLab MCP Guide",
      description: "Connect an MCP client to DiapoLab to create, edit, and manage multipage presentations programmatically.",
      url: absoluteUrl("/mcp-guide"),
      author: {
        "@type": "Organization",
        name: SITE_NAME
      }
    }, buildBreadcrumbJsonLd([{
      name: "DiapoLab",
      path: "/"
    }, {
      name: "MCP Guide",
      path: "/mcp-guide"
    }])]
  })
});
const $$splitComponentImporter$7 = () => import("./privacypolicy-iOl360xw.mjs");
const Route$i = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
  head: () => buildPageHead({
    title: "Privacy Policy – DiapoLab Data & Account Handling",
    description: "Read how DiapoLab handles saved designs, local browser storage, account authentication, AI prompts, and published public templates.",
    path: "/privacypolicy",
    jsonLd: [{
      "@type": "WebPage",
      name: "Privacy Policy – DiapoLab",
      url: absoluteUrl("/privacypolicy")
    }, buildBreadcrumbJsonLd([{
      name: "DiapoLab",
      path: "/"
    }, {
      name: "Privacy Policy",
      path: "/privacypolicy"
    }])]
  })
});
function LegalShell({
  title,
  subtitle,
  icon,
  kicker = "Documentation",
  children
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-h-screen bg-white text-slate-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-6 rounded-md object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/privacypolicy.tsx",
            lineNumber: 63,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/privacypolicy.tsx",
            lineNumber: 64,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 62,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-slate-300", children: "/" }, void 0, false, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 66,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-500", children: title }, void 0, false, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 67,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 61,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/wiki", className: "inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900 hover:underline hover:underline-offset-4", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(BookOpen, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/privacypolicy.tsx",
            lineNumber: 71,
            columnNumber: 15
          }, this),
          " Wiki"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 70,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowLeft, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/privacypolicy.tsx",
            lineNumber: 74,
            columnNumber: 15
          }, this),
          " Back to editor"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 73,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 69,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/privacypolicy.tsx",
      lineNumber: 60,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/privacypolicy.tsx",
      lineNumber: 59,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("header", { className: "border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto max-w-4xl px-6 py-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-11 shrink-0 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600", children: icon ?? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ShieldCheck, { className: "size-5" }, void 0, false, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 85,
          columnNumber: 24
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 84,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs font-semibold text-blue-600", children: kicker }, void 0, false, {
            fileName: "/app/applet/src/routes/privacypolicy.tsx",
            lineNumber: 88,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl", children: title }, void 0, false, {
            fileName: "/app/applet/src/routes/privacypolicy.tsx",
            lineNumber: 89,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/privacypolicy.tsx",
          lineNumber: 87,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 83,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3 text-sm text-slate-500", children: subtitle }, void 0, false, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 94,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/privacypolicy.tsx",
      lineNumber: 82,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/privacypolicy.tsx",
      lineNumber: 81,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "mx-auto max-w-4xl px-6 py-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-4", children }, void 0, false, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 99,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "mt-12 flex flex-wrap gap-2 border-t border-slate-200 pt-6", children: [{
        to: "/privacypolicy",
        label: "Privacy policy"
      }, {
        to: "/license",
        label: "License"
      }, {
        to: "/wiki",
        label: "Wiki"
      }, {
        to: "/marketplace",
        label: "Marketplace"
      }].map((link) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: link.to, className: "rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600", children: link.label }, link.to, false, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 113,
        columnNumber: 24
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/routes/privacypolicy.tsx",
        lineNumber: 100,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/privacypolicy.tsx",
      lineNumber: 98,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/privacypolicy.tsx",
    lineNumber: 57,
    columnNumber: 10
  }, this);
}
const $$splitComponentImporter$6 = () => import("./settings-BW0F9pMq.mjs");
const Route$h = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$6, "component"),
  head: () => buildPageHead({
    title: "Editor Settings – Customize DiapoLab Workspace",
    description: "Customize DiapoLab editor themes, toolbar colors, Liquid Glass chrome, workspace backgrounds, grid snapping, and reduced motion.",
    path: "/settings",
    twitterCard: "summary"
  })
});
function escapeXml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
const Route$g = createFileRoute()({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/marketplace", changefreq: "daily", priority: "0.9" },
          { path: "/wiki", changefreq: "weekly", priority: "0.8" },
          { path: "/mcp-guide", changefreq: "monthly", priority: "0.6" },
          { path: "/license", changefreq: "yearly", priority: "0.4" },
          { path: "/privacypolicy", changefreq: "yearly", priority: "0.4" },
          { path: "/settings", changefreq: "monthly", priority: "0.3" },
          { path: "/auth", changefreq: "monthly", priority: "0.3" }
        ];
        try {
          const { data } = await supabase.from("public_templates").select("id, created_at").order("created_at", { ascending: false }).limit(200);
          for (const row of data ?? []) {
            if (!row?.id) continue;
            const lastmod = row.created_at ? row.created_at.slice(0, 10) : void 0;
            entries.push({
              path: `/t/${encodeURIComponent(row.id)}`,
              lastmod,
              changefreq: "weekly",
              priority: "0.7"
            });
          }
        } catch {
        }
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${escapeXml(`${SITE_URL}${e.path}`)}</loc>`,
            e.lastmod ? `    <lastmod>${escapeXml(e.lastmod)}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
const $$splitComponentImporter$5 = () => import("./wiki-DHtNggSf.mjs");
const Route$f = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
  head: () => buildPageHead({
    title: "DiapoLab Wiki – Documentation, Shortcuts & Guides",
    description: "Learn DiapoLab features including the AI Slide Agent, canvas formats, interactive widgets, 3D scene transitions, PowerPoint import, keyboard shortcuts, and sharing.",
    path: "/wiki",
    ogType: "article",
    jsonLd: [{
      "@type": "TechArticle",
      headline: "DiapoLab Documentation, Shortcuts & Guides",
      description: "Learn DiapoLab features including the AI Slide Agent, canvas formats, interactive widgets, 3D scene transitions, PowerPoint import, keyboard shortcuts, and sharing.",
      url: absoluteUrl("/wiki"),
      author: {
        "@type": "Organization",
        name: SITE_NAME
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME
      }
    }, {
      "@type": "FAQPage",
      mainEntity: [{
        "@type": "Question",
        name: "Is DiapoLab free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The editor, templates and themes are free to use and remix."
        }
      }, {
        "@type": "Question",
        name: "Where are my designs stored?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Locally in your browser, and in your account when you sign in. Publish or share to move them onto the server."
        }
      }, {
        "@type": "Question",
        name: "Can I import and export PowerPoint files?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The import button brings a .pptx into the editor, and the Export menu writes .pptx, PDF and more."
        }
      }, {
        "@type": "Question",
        name: "How do I report a bug?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open an issue directly on GitHub, or use the command palette (Ctrl+K) and search 'report a bug'."
        }
      }]
    }, buildBreadcrumbJsonLd([{
      name: "DiapoLab",
      path: "/"
    }, {
      name: "Wiki",
      path: "/wiki"
    }])]
  })
});
const Route$e = createFileRoute()({
  server: {
    handlers: {
      // ANY: TanStack returns SPA HTML for methods not in `handlers`; the SDK 405s instead.
      ANY: createTanStackListToolsHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const Route$d = createFileRoute()({
  server: {
    handlers: {
      ANY: createTanStackOAuthProtectedResourceMetadataHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const BLOCKED_HOST_SUFFIXES = [".localhost", ".local", ".internal", ".arpa"];
function normalizeHostname(raw) {
  const lower = raw.trim().toLowerCase().replace(/\.$/, "");
  if (lower.startsWith("[") && lower.endsWith("]")) {
    return lower.slice(1, -1);
  }
  return lower;
}
function isPrivateIpv4(ip) {
  const parts = ip.split(".");
  if (parts.length !== 4) return false;
  const nums = parts.map((p) => Number(p));
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = nums;
  if (a === 0) return true;
  if (a === 10) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a >= 224) return true;
  return false;
}
function isBlockedIpv6(host) {
  const clean = host.split("%")[0].toLowerCase();
  if (clean === "::" || clean === "::1" || clean === "0:0:0:0:0:0:0:1" || clean === "0:0:0:0:0:0:0:0") {
    return true;
  }
  if (clean.startsWith("::ffff:")) {
    const mapped = clean.slice("::ffff:".length);
    if (isPrivateIpv4(mapped)) return true;
    const hexParts = mapped.split(":");
    if (hexParts.length === 2) {
      const hi = parseInt(hexParts[0], 16);
      const lo = parseInt(hexParts[1], 16);
      if (!Number.isNaN(hi) && !Number.isNaN(lo)) {
        const ipv4 = `${hi >> 8 & 255}.${hi & 255}.${lo >> 8 & 255}.${lo & 255}`;
        if (isPrivateIpv4(ipv4)) return true;
      }
    }
    return true;
  }
  if (/^(fc|fd)[0-9a-f]{2}:/i.test(clean) || /^fe[89ab][0-9a-f]:/i.test(clean)) {
    return true;
  }
  return false;
}
function isBlockedRemoteHost(hostname) {
  const host = normalizeHostname(hostname);
  if (!host) return true;
  if (host === "localhost" || host === "metadata.google.internal" || host === "metadata")
    return true;
  if (BLOCKED_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))) return true;
  if (/^\d+$/.test(host) || /^0x[0-9a-f]+$/i.test(host) || /(^|\.)0[0-7]+(\.|$)/.test(host)) {
    return true;
  }
  if (isPrivateIpv4(host)) return true;
  if (host.includes(":") && isBlockedIpv6(host)) return true;
  return false;
}
function validateExternalUrl(raw) {
  let target;
  try {
    target = new URL(raw.trim());
  } catch {
    return { error: "Invalid URL.", status: 400 };
  }
  if (target.protocol !== "http:" && target.protocol !== "https:") {
    return { error: "Only http(s) URLs are supported.", status: 400 };
  }
  if (isBlockedRemoteHost(target.hostname)) {
    return { error: "Blocked target host.", status: 403 };
  }
  return { url: target };
}
async function safeServerFetch(initialUrl, init = {}) {
  const maxRedirects = init.maxRedirects ?? 4;
  let currentUrl = initialUrl;
  for (let hop = 0; hop <= maxRedirects; hop++) {
    if (isBlockedRemoteHost(currentUrl.hostname)) {
      throw new Error("Blocked redirect target.");
    }
    const response = await fetch(currentUrl.toString(), {
      ...init,
      redirect: "manual"
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) return { response, finalUrl: currentUrl };
      const next = new URL(location, currentUrl);
      if (next.protocol !== "http:" && next.protocol !== "https:") {
        throw new Error("Blocked redirect scheme.");
      }
      if (isBlockedRemoteHost(next.hostname)) {
        throw new Error("Blocked redirect host.");
      }
      currentUrl = next;
      continue;
    }
    return { response, finalUrl: currentUrl };
  }
  throw new Error("Too many redirects.");
}
function isSafeBrowserUrl(raw) {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}
function escapeHtmlAttr(value) {
  return value.replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[ch] ?? ch
  );
}
const Route$c = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        const raw = typeof body?.url === "string" ? body.url.trim() : "";
        const check = validateExternalUrl(raw);
        if (!check.url) {
          return Response.json(
            { error: check.error ?? "Invalid URL." },
            { status: check.status ?? 400 }
          );
        }
        const target = check.url;
        try {
          const { response, finalUrl } = await safeServerFetch(target, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; DiapoLab/1.0)",
              Accept: "text/html,application/xhtml+xml"
            },
            signal: AbortSignal.timeout(12e3)
          });
          if (!response.ok) {
            return Response.json(
              { error: `The site responded ${response.status}.` },
              { status: 502 }
            );
          }
          const html = (await response.text()).slice(0, 8e5);
          const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
          const text = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ").replace(/<svg[\s\S]*?<\/svg>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<\/(p|div|li|h[1-6]|tr|section|article|blockquote)>/gi, "\n").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&#39;|&apos;/gi, "'").replace(/&quot;/gi, '"').replace(/[\t ]+/g, " ").split("\n").map((line) => line.trim()).filter((line, i, arr) => line.length > 1 && line !== arr[i - 1]).join("\n").replace(/\n{3,}/g, "\n\n");
          return Response.json({ url: finalUrl.toString(), title, text: text.slice(0, 24e3) });
        } catch {
          return Response.json({ error: "Could not load this page." }, { status: 502 });
        }
      }
    }
  }
});
const Route$b = createFileRoute()({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const raw = new URL(request.url).searchParams.get("url") ?? "";
        const check = validateExternalUrl(raw);
        if (!check.url) {
          return new Response(check.error ?? "Invalid URL", { status: check.status ?? 400 });
        }
        try {
          const { response, finalUrl } = await safeServerFetch(check.url, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; DiapoLab/1.0)",
              Accept: "text/html,application/xhtml+xml"
            },
            signal: AbortSignal.timeout(12e3)
          });
          if (!response.ok) {
            return new Response(`Upstream ${response.status}`, { status: 502 });
          }
          let html = (await response.text()).slice(0, 15e5);
          html = html.replace(/<script[\s\S]*?<\/script>/gi, "");
          html = html.replace(/<meta[^>]+http-equiv=["']?content-security-policy["']?[^>]*>/gi, "");
          const base = `<base href="${escapeHtmlAttr(finalUrl.toString())}">`;
          if (/<head[^>]*>/i.test(html)) {
            html = html.replace(/<head([^>]*)>/i, `<head$1>${base}`);
          } else {
            html = base + html;
          }
          return new Response(html, {
            headers: {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store",
              "Content-Security-Policy": "script-src 'none'; object-src 'none'; base-uri http: https:;",
              "X-Content-Type-Options": "nosniff"
            }
          });
        } catch {
          return new Response("Could not load this page", { status: 502 });
        }
      }
    }
  }
});
const Route$a = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        const query = typeof body?.query === "string" ? body.query.trim().slice(0, 500) : "";
        if (!query) return Response.json({ error: "Enter a search query." }, { status: 400 });
        const apiKey = process.env.API_KEY_2?.trim();
        if (!apiKey)
          return Response.json({ error: "Context search is not configured." }, { status: 503 });
        const response = await fetch("https://api.context.dev/v1/web/search", {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ query, numResults: 8 })
        });
        const payload = await response.json().catch(() => null);
        if (!response.ok)
          return Response.json(
            { error: typeof payload?.error === "string" ? payload.error : "Search failed." },
            { status: 502 }
          );
        return Response.json(payload ?? { results: [] });
      }
    }
  }
});
const Route$9 = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        const raw = typeof body?.url === "string" ? body.url.trim() : "";
        const check = validateExternalUrl(raw);
        if (!check.url) {
          return Response.json(
            { error: check.error ?? "Invalid URL." },
            { status: check.status ?? 400 }
          );
        }
        const target = check.url;
        const toDataUrl = (bytes, mime) => `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;
        const mshotsUrl = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(
          target.toString()
        )}?w=1280`;
        for (let attempt = 0; attempt < 3; attempt++) {
          if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 3e3));
          try {
            const res = await fetch(mshotsUrl, {
              redirect: "follow",
              signal: AbortSignal.timeout(15e3)
            });
            const mime = res.headers.get("content-type") ?? "image/jpeg";
            if (res.ok && mime.startsWith("image/")) {
              const bytes = await res.arrayBuffer();
              if (bytes.byteLength > 12e3) {
                return Response.json({ dataUrl: toDataUrl(bytes, mime) });
              }
            }
          } catch {
          }
        }
        try {
          const res = await fetch("https://image.thum.io/check/width/1280/" + target.toString(), {
            signal: AbortSignal.timeout(2e4)
          });
          const mime = res.headers.get("content-type") ?? "image/jpeg";
          if (res.ok && mime.startsWith("image/")) {
            const bytes = await res.arrayBuffer();
            if (bytes.byteLength > 12e3) {
              return Response.json({ dataUrl: toDataUrl(bytes, mime) });
            }
          }
        } catch {
        }
        try {
          const res = await fetch(
            `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
              target.toString()
            )}`,
            { signal: AbortSignal.timeout(45e3) }
          );
          if (res.ok) {
            const payload = await res.json();
            const base64 = (typeof payload.lighthouseResult?.fullPageScreenshot?.screenshot?.data === "string" ? payload.lighthouseResult.fullPageScreenshot.screenshot.data : void 0) ?? (typeof payload.lighthouseResult?.audits?.["final-screenshot"]?.details?.data === "string" ? payload.lighthouseResult.audits["final-screenshot"].details?.data : void 0);
            if (base64 && base64.length > 1e3) {
              return Response.json({ dataUrl: `data:image/jpeg;base64,${base64}` });
            }
          }
        } catch {
        }
        return Response.json({ error: "Could not capture this page." }, { status: 502 });
      }
    }
  }
});
const LLAMA_PARSE_URL = "https://api.cloud.llamaindex.ai/api/parsing";
const Route$8 = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.api;
        if (!apiKey)
          return Response.json({ error: "LlamaParse is not configured." }, { status: 503 });
        const incoming = await request.formData().catch(() => null);
        const file = incoming?.get("file");
        if (!(file instanceof File))
          return Response.json({ error: "Upload a file." }, { status: 400 });
        if (file.size > 10 * 1024 * 1024)
          return Response.json({ error: "Files must be smaller than 10 MB." }, { status: 413 });
        const form = new FormData();
        form.append("file", file, file.name);
        form.append("result_type", "markdown");
        form.append("language", "en");
        form.append("parse_mode", "parse_page_with_layout");
        const upload = await fetch(`${LLAMA_PARSE_URL}/upload`, {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
          body: form
        });
        const uploadText = await upload.text();
        const uploadPayload = parseApiPayload(uploadText);
        const jobId = uploadPayload?.id ?? uploadPayload?.job_id;
        if (!upload.ok || !jobId) {
          const providerError = formatProviderError(uploadPayload?.error);
          return Response.json(
            {
              error: providerError || uploadPayload?.detail || `LlamaParse upload failed (${upload.status}). Check the document type and API key.`
            },
            { status: 502 }
          );
        }
        for (let attempt = 0; attempt < 30; attempt += 1) {
          await new Promise((resolve) => setTimeout(resolve, 1e3));
          const statusResponse = await fetch(`${LLAMA_PARSE_URL}/job/${jobId}`, {
            headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" }
          });
          const status = await statusResponse.json().catch(() => null);
          if (["ERROR", "FAILED", "CANCELLED"].includes(String(status?.status ?? "").toUpperCase())) {
            return Response.json(
              {
                error: formatProviderError(status?.error) || formatProviderError(status?.detail) || "LlamaParse failed to process the file."
              },
              { status: 502 }
            );
          }
          if (status?.status === "SUCCESS") {
            const resultResponse = await fetch(`${LLAMA_PARSE_URL}/job/${jobId}/result/markdown`, {
              headers: {
                Authorization: `Bearer ${apiKey}`,
                Accept: "application/json, text/plain"
              }
            });
            const resultText = await resultResponse.text();
            const result = parseApiPayload(resultText);
            const markdown = typeof result === "string" ? result : result?.markdown ?? result?.text;
            if (!resultResponse.ok || typeof markdown !== "string" || !markdown.trim()) {
              const error = typeof result === "object" && result?.error ? formatProviderError(result.error) : void 0;
              return Response.json(
                { error: error || "LlamaParse returned no markdown." },
                { status: 502 }
              );
            }
            return Response.json({ markdown, html: markdownToHtml(markdown), filename: file.name });
          }
        }
        return Response.json(
          { error: "LlamaParse timed out. Try a smaller file." },
          { status: 504 }
        );
      }
    }
  }
});
function parseApiPayload(value) {
  try {
    return JSON.parse(value);
  } catch {
    return value.trim();
  }
}
function formatProviderError(value) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return void 0;
  const error = value;
  for (const key of ["message", "detail", "error", "reason"]) {
    const candidate = error[key];
    if (typeof candidate === "string") return candidate;
    if (candidate && typeof candidate === "object") {
      const nested = formatProviderError(candidate);
      if (nested) return nested;
    }
  }
  return void 0;
}
function markdownToHtml(markdown) {
  return markdown.split(/\n{2,}/).map((block) => `<p>${escapeHtml(block.trim()).replace(/\n/g, "<br />")}</p>`).filter((block) => block !== "<p></p>").join("\n");
}
function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character
  );
}
const SYSTEM_EDIT = "You are a presentation editor. Analyze the slide and return JSON only with keys text and edits. edits must be an array of safe operations using only {type:'update', id:string, patch:object}, {type:'delete', id:string}, or {type:'addText', text:string, x:number, y:number, width:number, height:number}. Only edit when explicitly requested. Preserve existing element IDs and never invent IDs.";
const SYSTEM_ANALYSIS = "You are a concise presentation coach. Reply in plain language with one short diagnosis and up to three practical suggestions. Keep it under 80 words. No markdown tables.";
function describeSlide(slide, limit = 4200) {
  const value = slide && typeof slide === "object" ? slide : {};
  const elements = Array.isArray(value.elements) ? value.elements : [];
  const lines = elements.slice(0, 40).map((element, index) => {
    const item = element;
    const id = typeof item.id === "string" ? item.id : `element-${index}`;
    const type = typeof item.type === "string" ? item.type : "unknown";
    const text = typeof item.text === "string" ? ` text="${item.text.slice(0, 180)}"` : "";
    const geometry = ["x", "y", "width", "height"].map((key) => `${key}=${item[key] ?? 0}`).join(" ");
    const style = type === "text" ? ` fontSize=${item.fontSize ?? ""} color=${item.color ?? ""}` : ` fill=${item.fill ?? ""}`;
    return `${index + 1}. id=${id} type=${type} ${geometry}${style}${text}`;
  });
  return `background=${value.bgColor ?? "#ffffff"}; elements=${elements.length}
${lines.join("\n")}`.slice(
    0,
    limit
  );
}
function describeSlideshow(slideshow) {
  if (!Array.isArray(slideshow)) return describeSlide(slideshow);
  return slideshow.slice(0, 12).map((page, index) => `Slide ${index + 1}:
${describeSlide(page, 1800)}`).join("\n\n").slice(0, 9e3);
}
const Route$7 = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        if (!body?.page) return Response.json({ error: "A slide is required." }, { status: 400 });
        const question = body.question?.trim() || "Analyze this slide and suggest concrete improvements.";
        const wantsEdit = /\b(edit|change|update|move|resize|delete|remove|add|rewrite|modify)\b/i.test(question);
        const apiKey = process.env.GROQ_KEY_2?.trim() || process.env.GROQ_KEY?.trim();
        if (!apiKey)
          return Response.json(
            { error: "The slide assistant is not configured." },
            { status: 503 }
          );
        const messages = [
          { role: "system", content: wantsEdit ? SYSTEM_EDIT : SYSTEM_ANALYSIS },
          {
            role: "user",
            content: `${question}

Edit permission granted: ${body.canEdit === true}

Active slide outline (use element ids for edits):
${describeSlide(body.page)}

Presentation outline:
${describeSlideshow(body.slideshow ?? [body.page])}`
          }
        ];
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({
            model: "qwen/qwen3.8-27b",
            temperature: 0.35,
            max_completion_tokens: 900,
            response_format: wantsEdit ? { type: "json_object" } : void 0,
            messages
          })
        });
        const payload = await response.json().catch(() => null);
        if (!response.ok)
          return Response.json(
            { error: payload?.error?.message || "The slide assistant could not respond." },
            { status: 502 }
          );
        const rawText = payload?.choices?.[0]?.message?.content;
        if (!rawText)
          return Response.json(
            { error: "The slide assistant returned an empty response." },
            { status: 502 }
          );
        if (wantsEdit) {
          try {
            const result = JSON.parse(rawText);
            return Response.json({
              text: result.text || "I prepared the requested slide changes.",
              edits: Array.isArray(result.edits) ? result.edits : []
            });
          } catch {
            return Response.json({ text: rawText, edits: [] });
          }
        }
        return Response.json({ text: rawText });
      }
    }
  }
});
const MAX_TEXTS = 150;
const MAX_TEXT_LENGTH = 8e3;
const CONCURRENCY = 6;
const LANG_RE = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})?$/;
function shouldSkipTranslation(value) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (!new RegExp("\\p{L}", "u").test(trimmed)) return true;
  if (/^(?:https?:\/\/|mailto:|tel:|www\.)\S+$/i.test(trimmed)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  return false;
}
async function translateSingle(text, targetLang, sourceLang) {
  if (shouldSkipTranslation(text)) {
    return { translated: text };
  }
  const leadingMatch = text.match(/^\s*/);
  const trailingMatch = text.match(/\s*$/);
  const leading = leadingMatch ? leadingMatch[0] : "";
  const trailing = trailingMatch ? trailingMatch[0] : "";
  const core = text.slice(leading.length, text.length - trailing.length);
  if (!core) return { translated: text };
  const url = new URL("https://translate.googleapis.com/translate_a/single");
  url.searchParams.set("client", "gtx");
  url.searchParams.set("sl", sourceLang || "auto");
  url.searchParams.set("tl", targetLang);
  url.searchParams.set("dt", "t");
  url.searchParams.set("q", core);
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url.toString(), {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; DiapoLab/1.0)"
        },
        signal: AbortSignal.timeout(12e3)
      });
      if (!response.ok) {
        throw new Error(`Translation service returned ${response.status}`);
      }
      const data = await response.json();
      const segments = Array.isArray(data?.[0]) ? data[0] : [];
      const joined = segments.map((seg) => Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : "").join("");
      const detected = typeof data?.[2] === "string" ? data[2] : void 0;
      return {
        translated: joined ? `${leading}${joined}${trailing}` : text,
        detected
      };
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }
  throw lastError ?? new Error("Translation failed");
}
async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  const run = async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()));
  return results;
}
const Route$6 = createFileRoute()({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        if (!body || !Array.isArray(body.texts)) {
          return Response.json(
            { error: "A list of texts to translate is required." },
            { status: 400 }
          );
        }
        if (typeof body.targetLang !== "string" || !LANG_RE.test(body.targetLang.trim())) {
          return Response.json(
            { error: "A valid target language code is required." },
            { status: 400 }
          );
        }
        const targetLang = body.targetLang.trim();
        const rawSource = typeof body.sourceLang === "string" ? body.sourceLang.trim() : "auto";
        const sourceLang = rawSource === "auto" || LANG_RE.test(rawSource) ? rawSource : "auto";
        const rawTexts = body.texts.slice(0, MAX_TEXTS).map((item) => typeof item === "string" ? item.slice(0, MAX_TEXT_LENGTH) : "");
        const uniqueMap = /* @__PURE__ */ new Map();
        const uniqueTexts = [];
        for (const text of rawTexts) {
          if (!uniqueMap.has(text)) {
            uniqueMap.set(text, uniqueTexts.length);
            uniqueTexts.push(text);
          }
        }
        try {
          const translatedUnique = await mapWithConcurrency(
            uniqueTexts,
            CONCURRENCY,
            (text) => translateSingle(text, targetLang, sourceLang)
          );
          const detectedCounts = /* @__PURE__ */ new Map();
          for (const item of translatedUnique) {
            if (item.detected) {
              detectedCounts.set(item.detected, (detectedCounts.get(item.detected) ?? 0) + 1);
            }
          }
          let detectedSourceLang;
          let topCount = 0;
          for (const [lang, count] of detectedCounts.entries()) {
            if (count > topCount) {
              topCount = count;
              detectedSourceLang = lang;
            }
          }
          const translations = rawTexts.map((text) => {
            const idx = uniqueMap.get(text) ?? 0;
            return translatedUnique[idx]?.translated ?? text;
          });
          return Response.json({ translations, detectedSourceLang });
        } catch (err) {
          const message = err instanceof Error && err.message ? err.message : "Could not translate slide text right now.";
          return Response.json({ error: message }, { status: 502 });
        }
      }
    }
  }
});
const $$splitComponentImporter$4 = () => import("./auth.callback-Da1tSiIz.mjs");
const Route$5 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  head: () => ({
    meta: [{
      title: "Completing sign-in – DiapoLab"
    }, {
      name: "description",
      content: "Complete your DiapoLab sign-in and return to your projects."
    }, {
      name: "robots",
      content: "noindex, nofollow"
    }, {
      property: "og:title",
      content: "Completing sign-in – DiapoLab"
    }, {
      property: "og:description",
      content: "Complete your DiapoLab sign-in and return to your projects."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }]
  })
});
async function getProfile(userId) {
  const { data, error } = await supabase.from("profiles").select("id, display_name, username, pronouns, avatar_url").eq("id", userId).maybeSingle();
  if (error) throw error;
  return data;
}
async function getProfileByUsername(username) {
  const { data, error } = await supabase.from("profiles").select("id, display_name, username, pronouns, avatar_url").ilike("username", username).maybeSingle();
  if (error) throw error;
  return data;
}
async function saveProfile(input) {
  const { data: auth2 } = await supabase.auth.getUser();
  if (!auth2.user) throw new Error("Sign in to edit your profile");
  const username = input.username?.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 32) || null;
  const { data, error } = await supabase.from("profiles").upsert({ id: auth2.user.id, ...input, username, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).select("id, display_name, username, pronouns, avatar_url").single();
  if (error) throw error;
  return data;
}
async function isSubscribed(creatorId) {
  const { data: auth2 } = await supabase.auth.getUser();
  if (!auth2.user || auth2.user.id === creatorId) return false;
  const { data, error } = await supabase.from("creator_subscriptions").select("creator_id").eq("subscriber_id", auth2.user.id).eq("creator_id", creatorId).maybeSingle();
  if (error) throw error;
  return Boolean(data);
}
async function toggleSubscription(creatorId, subscribed) {
  const { data: auth2 } = await supabase.auth.getUser();
  if (!auth2.user) throw new Error("Sign in to subscribe to creators");
  if (subscribed) {
    const { error } = await supabase.from("creator_subscriptions").delete().eq("subscriber_id", auth2.user.id).eq("creator_id", creatorId);
    if (error) throw error;
  } else {
    const { error } = await supabase.from("creator_subscriptions").insert({ subscriber_id: auth2.user.id, creator_id: creatorId });
    if (error && !/duplicate key/i.test(error.message)) throw error;
  }
}
function profileLabel(profile, fallback = "Creator") {
  return profile?.display_name?.trim() || (profile?.username ? `@${profile.username}` : fallback);
}
const $$splitComponentImporter$3 = () => import("./profile._username-CAq7amIk.mjs");
const Route$4 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  loader: async ({
    params
  }) => {
    try {
      return await getProfileByUsername(params.username);
    } catch {
      return null;
    }
  },
  head: ({
    params,
    loaderData
  }) => {
    const prof = loaderData;
    const handle = prof?.username || params.username;
    const displayName = prof?.display_name?.trim() || `@${handle}`;
    const title = `${displayName} (@${handle}) – DiapoLab Creator`;
    const description = `Browse public presentation decks and slide templates published by ${displayName} (@${handle}) on DiapoLab.`;
    return buildPageHead({
      title,
      description,
      path: `/profile/${handle}`,
      ogType: "profile",
      twitterCard: prof?.avatar_url ? "summary" : "summary_large_image",
      image: prof?.avatar_url || void 0,
      imageAlt: `${displayName} avatar`,
      jsonLd: [{
        "@type": "ProfilePage",
        name: title,
        url: absoluteUrl(`/profile/${handle}`),
        mainEntity: {
          "@type": "Person",
          name: displayName,
          alternateName: `@${handle}`,
          url: absoluteUrl(`/profile/${handle}`),
          ...prof?.avatar_url ? {
            image: prof.avatar_url
          } : {}
        }
      }, buildBreadcrumbJsonLd([{
        name: "DiapoLab",
        path: "/"
      }, {
        name: "Marketplace",
        path: "/marketplace"
      }, {
        name: `@${handle}`,
        path: `/profile/${handle}`
      }])]
    });
  }
});
const $$splitComponentImporter$2 = () => import("./t._id-B6uIQ4Q4.mjs");
const Route$3 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  validateSearch: (search) => ({
    share: typeof search.share === "string" ? search.share : void 0
  }),
  loaderDeps: ({
    search
  }) => ({
    share: search.share
  }),
  loader: async ({
    params,
    deps
  }) => {
    if (deps.share) return {
      isPrivate: true
    };
    try {
      const {
        data
      } = await supabase.from("public_templates").select("name, pages, author_name").eq("id", params.id).maybeSingle();
      if (!data) return {
        isPrivate: false
      };
      const slides = Array.isArray(data.pages) ? data.pages.length : void 0;
      return {
        isPrivate: false,
        name: data.name ?? void 0,
        slideCount: slides,
        authorName: data.author_name ?? null
      };
    } catch {
      return {
        isPrivate: false
      };
    }
  },
  head: ({
    params,
    loaderData
  }) => {
    const meta = loaderData;
    if (meta?.isPrivate) {
      return buildPageHead({
        title: "Private Shared Deck – DiapoLab",
        description: "View a privately shared presentation deck in DiapoLab's distraction-free stage viewer.",
        path: `/t/${params.id}`,
        robots: "noindex, nofollow",
        canonical: false,
        twitterCard: "summary"
      });
    }
    const deckName = meta?.name?.trim();
    const slideInfo = typeof meta?.slideCount === "number" && meta.slideCount > 0 ? ` (${meta.slideCount} slide${meta.slideCount === 1 ? "" : "s"})` : "";
    const title = deckName ? `${deckName.slice(0, 38)} – DiapoLab Presentation` : "Shared Presentation Deck – DiapoLab";
    const description = deckName ? `Explore "${deckName}"${slideInfo} on DiapoLab. Inspect every slide, present in fullscreen, or open a copy in the editor.` : "Explore a shared multipage presentation deck on DiapoLab. Inspect every slide, present in fullscreen, or open a copy in the editor.";
    return buildPageHead({
      title,
      description,
      path: `/t/${params.id}`,
      ogType: "article",
      jsonLd: [{
        "@type": "CreativeWork",
        name: deckName || "DiapoLab Shared Presentation",
        description,
        url: absoluteUrl(`/t/${params.id}`),
        ...meta?.authorName ? {
          author: {
            "@type": "Person",
            name: meta.authorName
          }
        } : {},
        publisher: {
          "@type": "Organization",
          name: SITE_NAME
        }
      }, buildBreadcrumbJsonLd([{
        name: "DiapoLab",
        path: "/"
      }, {
        name: "Marketplace",
        path: "/marketplace"
      }, {
        name: deckName || "Shared deck",
        path: `/t/${params.id}`
      }])]
    });
  }
});
const $$splitComponentImporter$1 = () => import("./v._key-CbTOMvqv.mjs");
const Route$2 = createFileRoute()({
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  head: () => ({
    meta: [{
      title: "Live poll — DiapoLab"
    }, {
      name: "description",
      content: "Vote live on a DiapoLab poll from your phone."
    }, {
      name: "robots",
      content: "noindex"
    }]
  })
});
const oauth = () => supabase.auth.oauth;
const $$splitComponentImporter = () => import("../_._lovable.oauth.consent-BA6gMHxN.mjs");
const Route$1 = createFileRoute()({
  ssr: false,
  validateSearch: (s) => ({
    authorization_id: typeof s.authorization_id === "string" ? s.authorization_id : ""
  }),
  beforeLoad: async ({
    search,
    location
  }) => {
    if (!search.authorization_id) throw new Error("Missing authorization_id");
    const {
      data
    } = await supabase.auth.getSession();
    if (!data.session) throw redirect({
      to: "/auth",
      search: {
        next: location.pathname + location.searchStr
      }
    });
  },
  loader: async ({
    location
  }) => {
    const id = new URLSearchParams(location.search).get("authorization_id");
    const {
      data,
      error
    } = await oauth().getAuthorizationDetails(id);
    if (error) throw error;
    const immediate = data?.redirect_url ?? data?.redirect_to;
    if (immediate && !data?.client) throw redirect({
      href: immediate
    });
    return data;
  },
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  head: () => ({
    meta: [{
      title: "Connect an app – DiapoLab"
    }, {
      name: "description",
      content: "Review and approve a connection to your DiapoLab account."
    }, {
      name: "robots",
      content: "noindex, nofollow"
    }, {
      property: "og:title",
      content: "Connect an app – DiapoLab"
    }, {
      property: "og:description",
      content: "Review a DiapoLab app connection request."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary"
    }],
    links: [{
      rel: "icon",
      href: "/favicon.ico",
      type: "image/x-icon"
    }]
  })
});
const Route = createFileRoute()({
  server: {
    handlers: {
      // ANY: TanStack returns SPA HTML for methods not in `handlers`; the SDK 405s instead.
      ANY: createTanStackInvokeToolHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const IndexRoute = Route$p.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$q
});
const AuthRoute = Route$o.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$q
});
const HomeRoute = Route$n.update({
  id: "/home",
  path: "/home",
  getParentRoute: () => Route$q
});
const LicenseRoute = Route$m.update({
  id: "/license",
  path: "/license",
  getParentRoute: () => Route$q
});
const MarketplaceRoute = Route$l.update({
  id: "/marketplace",
  path: "/marketplace",
  getParentRoute: () => Route$q
});
const McpRoute = Route$k.update({
  id: "/mcp",
  path: "/mcp",
  getParentRoute: () => Route$q
});
const McpGuideRoute = Route$j.update({
  id: "/mcp-guide",
  path: "/mcp-guide",
  getParentRoute: () => Route$q
});
const PrivacypolicyRoute = Route$i.update({
  id: "/privacypolicy",
  path: "/privacypolicy",
  getParentRoute: () => Route$q
});
const SettingsRoute = Route$h.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => Route$q
});
const SitemapDotxmlRoute = Route$g.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$q
});
const WikiRoute = Route$f.update({
  id: "/wiki",
  path: "/wiki",
  getParentRoute: () => Route$q
});
const Char91DotmcpChar93ListToolsRoute = Route$e.update({
  id: "/.mcp/list-tools",
  path: "/.mcp/list-tools",
  getParentRoute: () => Route$q
});
const Char91DotwellKnownChar93OauthProtectedResourceRoute = Route$d.update({
  id: "/.well-known/oauth-protected-resource",
  path: "/.well-known/oauth-protected-resource",
  getParentRoute: () => Route$q
});
const ApiContextFetchRoute = Route$c.update({
  id: "/api/context-fetch",
  path: "/api/context-fetch",
  getParentRoute: () => Route$q
});
const ApiContextProxyRoute = Route$b.update({
  id: "/api/context-proxy",
  path: "/api/context-proxy",
  getParentRoute: () => Route$q
});
const ApiContextSearchRoute = Route$a.update({
  id: "/api/context-search",
  path: "/api/context-search",
  getParentRoute: () => Route$q
});
const ApiContextShotRoute = Route$9.update({
  id: "/api/context-shot",
  path: "/api/context-shot",
  getParentRoute: () => Route$q
});
const ApiLlamaparseRoute = Route$8.update({
  id: "/api/llamaparse",
  path: "/api/llamaparse",
  getParentRoute: () => Route$q
});
const ApiSlideAnalysisRoute = Route$7.update({
  id: "/api/slide-analysis",
  path: "/api/slide-analysis",
  getParentRoute: () => Route$q
});
const ApiTranslateRoute = Route$6.update({
  id: "/api/translate",
  path: "/api/translate",
  getParentRoute: () => Route$q
});
const AuthCallbackRoute = Route$5.update({
  id: "/callback",
  path: "/callback",
  getParentRoute: () => AuthRoute
});
const ProfileUsernameRoute = Route$4.update({
  id: "/profile/$username",
  path: "/profile/$username",
  getParentRoute: () => Route$q
});
const TIdRoute = Route$3.update({
  id: "/t/$id",
  path: "/t/$id",
  getParentRoute: () => Route$q
});
const VKeyRoute = Route$2.update({
  id: "/v/$key",
  path: "/v/$key",
  getParentRoute: () => Route$q
});
const DotlovableOauthConsentRoute = Route$1.update({
  id: "/.lovable/oauth/consent",
  path: "/.lovable/oauth/consent",
  getParentRoute: () => Route$q
});
const Char91DotmcpChar93InvokeToolToolRoute = Route.update({
  id: "/.mcp/invoke-tool/$tool",
  path: "/.mcp/invoke-tool/$tool",
  getParentRoute: () => Route$q
});
const AuthRouteChildren = {
  AuthCallbackRoute
};
const AuthRouteWithChildren = AuthRoute._addFileChildren(AuthRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AuthRoute: AuthRouteWithChildren,
  HomeRoute,
  LicenseRoute,
  MarketplaceRoute,
  McpRoute,
  McpGuideRoute,
  PrivacypolicyRoute,
  SettingsRoute,
  SitemapDotxmlRoute,
  WikiRoute,
  Char91DotmcpChar93ListToolsRoute,
  Char91DotwellKnownChar93OauthProtectedResourceRoute,
  ApiContextFetchRoute,
  ApiContextProxyRoute,
  ApiContextSearchRoute,
  ApiContextShotRoute,
  ApiLlamaparseRoute,
  ApiSlideAnalysisRoute,
  ApiTranslateRoute,
  ProfileUsernameRoute,
  TIdRoute,
  VKeyRoute,
  DotlovableOauthConsentRoute,
  Char91DotmcpChar93InvokeToolToolRoute
};
const routeTree = Route$q._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  SAMPLE_PLUGIN_CODE as $,
  getOrientationLabel as A,
  saveCustomUiTheme as B,
  CANVAS_FORMATS as C,
  DEFAULT_BRAND_KIT as D,
  EDITOR_COLOR_PALETTE as E,
  newUi as F,
  newButton as G,
  chartStylePatch as H,
  newQuiz as I,
  quizStylePatch as J,
  KEYFRAME_EASINGS as K,
  newPoll as L,
  tableStylePatch as M,
  springEasing as N,
  THREE_SCENE_PRESETS as O,
  THREE_COLOR_SWATCHES as P,
  DEFAULT_THREE_SCENE as Q,
  getPresetSceneConfig as R,
  CURATED_COLOR_HARMONIES as S,
  TABLE_STYLE_RECIPES as T,
  UI_STYLE_THEMES as U,
  DEFAULT_FILTERS as V,
  CANVAS_PRESETS as W,
  Route$o as X,
  useAuthStore as Y,
  LegalShell as Z,
  profileLabel as _,
  allPlugins as a,
  DEFAULT_WORKSPACE_BG as a0,
  PANEL_LABELS as a1,
  EDITOR_THEMES as a2,
  Route$4 as a3,
  getProfileByUsername as a4,
  isSubscribed as a5,
  toggleSubscription as a6,
  Route$3 as a7,
  isLightColor as a8,
  embedProvider as a9,
  Route$2 as aa,
  Route$1 as ab,
  oauth as ac,
  router as ad,
  usePlugins as b,
  useAuth as c,
  useSettings as d,
  newShape as e,
  newText as f,
  getProfile as g,
  newTable as h,
  instantiateWidget as i,
  newChart as j,
  isSafeBrowserUrl as k,
  escapeHtmlAttr as l,
  signOut as m,
  newImage as n,
  newEmbed as o,
  newQr as p,
  newIcon as q,
  resolveThreeScene as r,
  saveProfile as s,
  toEmbedSrc as t,
  useEditor as u,
  newVideo as v,
  newAudio as w,
  formatAspectRatio as x,
  DEFAULT_ARRANGE_OPTIONS as y,
  countElementOverlaps as z
};
