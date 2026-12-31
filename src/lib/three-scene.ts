export type ThreeScenePreset =
  | "studio"
  | "minimal"
  | "nebula"
  | "grid"
  | "horizon"
  | "aurora"
  | "monolith"
  | "prism"
  | "orbit"
  | "void";

export type ThreeSceneConfig = {
  scenePreset: ThreeScenePreset;
  bgColor: string;
  accentColor: string;
  frameColor: string;
  floorColor: string;
  showFloor: boolean;
  showParticles: boolean;
  duration: number;
};

export type ThreeScenePresetMeta = {
  id: ThreeScenePreset;
  label: string;
  description: string;
  config: ThreeSceneConfig;
};

export const THREE_SCENE_PRESETS: ThreeScenePresetMeta[] = [
  {
    id: "studio",
    label: "Dark Studio",
    description: "Matte charcoal sweep & stone plinth",
    config: {
      scenePreset: "studio",
      bgColor: "#141619",
      accentColor: "#b89f7d",
      frameColor: "#3a3d42",
      floorColor: "#1c1f24",
      showFloor: true,
      showParticles: false,
      duration: 1.25,
    },
  },
  {
    id: "minimal",
    label: "Gallery",
    description: "Warm chalk wall & brushed aluminum",
    config: {
      scenePreset: "minimal",
      bgColor: "#eceae4",
      accentColor: "#4a5568",
      frameColor: "#c8c5be",
      floorColor: "#e2dfd7",
      showFloor: true,
      showParticles: false,
      duration: 1.15,
    },
  },
  {
    id: "aurora",
    label: "Glass Atrium",
    description: "Frosted glass fins in cool daylight",
    config: {
      scenePreset: "aurora",
      bgColor: "#dfe5e8",
      accentColor: "#5c7682",
      frameColor: "#475259",
      floorColor: "#d3dbe0",
      showFloor: true,
      showParticles: false,
      duration: 1.3,
    },
  },
  {
    id: "monolith",
    label: "Basalt Hall",
    description: "Stepped stone piers & quiet wash",
    config: {
      scenePreset: "monolith",
      bgColor: "#16171a",
      accentColor: "#8c95a3",
      frameColor: "#2d3035",
      floorColor: "#1e2024",
      showFloor: true,
      showParticles: false,
      duration: 1.3,
    },
  },
  {
    id: "orbit",
    label: "Observatory",
    description: "Brushed brass arcs in slate studio",
    config: {
      scenePreset: "orbit",
      bgColor: "#15191f",
      accentColor: "#bfa27a",
      frameColor: "#3b414a",
      floorColor: "#1c2128",
      showFloor: true,
      showParticles: false,
      duration: 1.25,
    },
  },
  {
    id: "grid",
    label: "Drafting Hall",
    description: "Subtle stone seams & fluted columns",
    config: {
      scenePreset: "grid",
      bgColor: "#e7e5df",
      accentColor: "#5d666b",
      frameColor: "#52585c",
      floorColor: "#dcd9d1",
      showFloor: true,
      showParticles: false,
      duration: 1.2,
    },
  },
  {
    id: "horizon",
    label: "Warm Plaster",
    description: "Curved clay sweep & brass arch",
    config: {
      scenePreset: "horizon",
      bgColor: "#241d19",
      accentColor: "#c89b6e",
      frameColor: "#544740",
      floorColor: "#2f2621",
      showFloor: true,
      showParticles: false,
      duration: 1.35,
    },
  },
  {
    id: "prism",
    label: "Sculpture Court",
    description: "Travertine blocks in soft daylight",
    config: {
      scenePreset: "prism",
      bgColor: "#ebe8e2",
      accentColor: "#8f7a66",
      frameColor: "#b8b2a8",
      floorColor: "#e0dcd3",
      showFloor: true,
      showParticles: false,
      duration: 1.2,
    },
  },
  {
    id: "nebula",
    label: "Midnight Slate",
    description: "Deep umber-slate & delicate arcs",
    config: {
      scenePreset: "nebula",
      bgColor: "#17141a",
      accentColor: "#9c8da3",
      frameColor: "#3c3642",
      floorColor: "#201c24",
      showFloor: true,
      showParticles: true,
      duration: 1.35,
    },
  },
  {
    id: "void",
    label: "Clean Stage",
    description: "Distraction-free floating frame",
    config: {
      scenePreset: "void",
      bgColor: "#111316",
      accentColor: "#8a9199",
      frameColor: "#2f3338",
      floorColor: "#111316",
      showFloor: false,
      showParticles: false,
      duration: 1.1,
    },
  },
];

export const DEFAULT_THREE_SCENE: ThreeSceneConfig = THREE_SCENE_PRESETS[0].config;

export const THREE_COLOR_SWATCHES = {
  bg: ["#111316", "#141619", "#15191f", "#17141a", "#241d19", "#dfe5e8", "#eceae4", "#f2efe9"],
  accent: ["#b89f7d", "#8c95a3", "#5c7682", "#6b7f72", "#a87962", "#9c8da3", "#4a5568", "#d4cfc5"],
  frame: ["#2d3035", "#3a3d42", "#475259", "#544740", "#6e7378", "#9ca0a4", "#c8c5be", "#e2dfd7"],
  floor: ["#1c1f24", "#1c2128", "#201c24", "#2f2621", "#3a3d42", "#c8c5be", "#d3dbe0", "#e2dfd7"],
};

export const CURATED_COLOR_HARMONIES: Array<
  Pick<ThreeSceneConfig, "bgColor" | "accentColor" | "frameColor" | "floorColor">
> = [
  { bgColor: "#141619", accentColor: "#b89f7d", frameColor: "#3a3d42", floorColor: "#1c1f24" },
  { bgColor: "#eceae4", accentColor: "#4a5568", frameColor: "#c8c5be", floorColor: "#e2dfd7" },
  { bgColor: "#181d1a", accentColor: "#8a9c88", frameColor: "#37403a", floorColor: "#212824" },
  { bgColor: "#241d19", accentColor: "#c89b6e", frameColor: "#544740", floorColor: "#2f2621" },
  { bgColor: "#dfe5e8", accentColor: "#5c7682", frameColor: "#475259", floorColor: "#d3dbe0" },
  { bgColor: "#1a1719", accentColor: "#b08b82", frameColor: "#40393c", floorColor: "#242022" },
  { bgColor: "#15191f", accentColor: "#7e92a6", frameColor: "#363e4a", floorColor: "#1c222b" },
];

export function getPresetSceneConfig(preset: ThreeScenePreset): ThreeSceneConfig {
  return (THREE_SCENE_PRESETS.find((p) => p.id === preset) ?? THREE_SCENE_PRESETS[0]).config;
}

export function resolveThreeScene(
  patch?: Partial<ThreeSceneConfig> | null,
  fallbackLight = false,
): ThreeSceneConfig {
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
    duration:
      typeof patch.duration === "number" && Number.isFinite(patch.duration)
        ? Math.max(0.55, Math.min(2.4, patch.duration))
        : presetBase.duration,
  };
}

export function isLightColor(hex: string): boolean {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length !== 3 && clean.length !== 6) return false;
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return false;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.58;
}
