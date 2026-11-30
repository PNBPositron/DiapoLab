export type AgentStyle =
  | "auto"
  | "minimal"
  | "editorial"
  | "midnight"
  | "cyberpunk"
  | "aurora"
  | "liquid_glass"
  | "nordic"
  | "sunset";

export type AgentMode = "auto" | "insert_after_current" | "replace_current" | "replace_deck";

export type AgentOperation =
  "replace_deck" | "insert_after_current" | "replace_current" | "reply_only";

export type AgentHistoryTurn = {
  role: "user" | "assistant";
  content: string;
};

export type AgentBrandKit = {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  text: string;
  headingFont: string;
  bodyFont: string;
};

export type AgentSlideSummary = {
  index: number;
  id: string;
  bgColor: string;
  elementCount: number;
  title?: string;
  texts: string[];
  elementTypes: string[];
};

export type AgentDeckContext = {
  canvasW: number;
  canvasH: number;
  currentIndex: number;
  totalSlides: number;
  currentSlideEmpty: boolean;
  slides: AgentSlideSummary[];
  brandKit?: AgentBrandKit;
};

export type AgentElementSpec =
  | {
      type: "text";
      text: string;
      textRole?: "title" | "subtitle" | "body";
      x: number;
      y: number;
      width: number;
      height: number;
      fontSize: number;
      color: string;
      fontFamily?: string;
      fontWeight?: number;
      align?: "left" | "center" | "right";
      italic?: boolean;
      bullet?: boolean;
      letterSpacing?: number;
      lineHeight?: number;
      textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";
      opacity?: number;
      animation?: string;
      animationDelay?: number;
    }
  | {
      type: "shape";
      shape: string;
      x: number;
      y: number;
      width: number;
      height: number;
      fill: string;
      stroke?: string;
      strokeWidth?: number;
      cornerRadius?: number;
      opacity?: number;
      effect?: "none" | "liquid_glass" | "neon" | "soft_shadow" | "inner_glow" | "holographic";
      gradientFrom?: string;
      gradientTo?: string;
      gradientAngle?: number;
      animation?: string;
      animationDelay?: number;
    }
  | {
      type: "icon";
      name: string;
      x: number;
      y: number;
      width: number;
      height: number;
      color: string;
      strokeWidth?: number;
      animation?: string;
      animationDelay?: number;
    }
  | {
      type: "chart";
      chart: "bar" | "line" | "area" | "pie" | "donut";
      title?: string;
      x: number;
      y: number;
      width: number;
      height: number;
      data: Array<{ label: string; value: number }>;
      colors?: string[];
      bgColor?: string;
      fgColor?: string;
      uiStyle?: string;
      showValues?: boolean;
      showAxes?: boolean;
      animation?: string;
      animationDelay?: number;
    }
  | {
      type: "table";
      x: number;
      y: number;
      width: number;
      height: number;
      rows: string[][];
      headerRow?: boolean;
      zebra?: boolean;
      firstColBold?: boolean;
      bgColor?: string;
      fgColor?: string;
      accentColor?: string;
      fontSize?: number;
      tableStyle?: string;
      animation?: string;
      animationDelay?: number;
    }
  | {
      type: "ui";
      kind: string;
      uiStyle?: string;
      x: number;
      y: number;
      width: number;
      height: number;
      title: string;
      body?: string;
      value?: number;
      items?: string[];
      accentColor?: string;
      bgColor?: string;
      fgColor?: string;
      animation?: string;
      animationDelay?: number;
    }
  | {
      type: "button";
      text: string;
      x: number;
      y: number;
      width: number;
      height: number;
      bgColor: string;
      fgColor: string;
      borderColor?: string;
      cornerRadius?: number;
      fontSize?: number;
      fontFamily?: string;
      action?: "next-slide" | "prev-slide" | "first-slide" | "link";
      href?: string;
      animation?: string;
      animationDelay?: number;
    };

export type AgentSlideSpec = {
  title: string;
  bgColor: string;
  transition?: string;
  duration?: number;
  notes?: string;
  elements: AgentElementSpec[];
};

export type AgentPlanResponse = {
  message: string;
  steps: string[];
  operation: AgentOperation;
  targetSlideIndex?: number;
  slides: AgentSlideSpec[];
  followUpSuggestions: string[];
};

export type AgentRequestBody = {
  prompt: string;
  mode?: AgentMode;
  style?: AgentStyle;
  slideCount?: number | null;
  history?: AgentHistoryTurn[];
  context: AgentDeckContext;
};

export const AGENT_STYLE_OPTIONS: Array<{ value: AgentStyle; label: string; hint: string }> = [
  { value: "auto", label: "Auto", hint: "Match topic & brand kit" },
  { value: "minimal", label: "Minimal", hint: "Clean architectural Swiss" },
  { value: "editorial", label: "Editorial", hint: "Warm magazine serif" },
  { value: "midnight", label: "Midnight", hint: "Deep navy & indigo glow" },
  { value: "aurora", label: "Aurora", hint: "Crisp light gradient cards" },
  { value: "cyberpunk", label: "Cyber", hint: "Neon cyan & obsidian" },
  { value: "liquid_glass", label: "Glass", hint: "Frosted translucent layers" },
  { value: "nordic", label: "Nordic", hint: "Cool slate & forest teal" },
  { value: "sunset", label: "Sunset", hint: "Warm cream & ember" },
];
