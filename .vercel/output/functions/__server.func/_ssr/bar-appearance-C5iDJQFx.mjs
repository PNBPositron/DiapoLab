import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { P as Popover, a as PopoverTrigger, b as PopoverPortal, c as PopoverContent } from "../_libs/radix-ui__react-popover.mjs";
import { d as useSettings } from "./router-Bt8mFCgD.mjs";
import { cu as Pipette } from "../_libs/lucide-react.mjs";
function hexToRgb(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3)
    h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h || "000000", 16);
  return { r: n >> 16 & 255, g: n >> 8 & 255, b: n & 255 };
}
function rgbToHex({ r, g, b }) {
  return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}
function rgbToHsv({ r, g, b }) {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = (gn - bn) / d % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max === 0 ? 0 : d / max, v: max };
}
function hsvToRgb(h, s, v) {
  const c = v * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs(hp % 2 - 1));
  let rn = 0, gn = 0, bn = 0;
  if (hp < 1) [rn, gn, bn] = [c, x, 0];
  else if (hp < 2) [rn, gn, bn] = [x, c, 0];
  else if (hp < 3) [rn, gn, bn] = [0, c, x];
  else if (hp < 4) [rn, gn, bn] = [0, x, c];
  else if (hp < 5) [rn, gn, bn] = [x, 0, c];
  else [rn, gn, bn] = [c, 0, x];
  const m = v - c;
  return { r: (rn + m) * 255, g: (gn + m) * 255, b: (bn + m) * 255 };
}
const DEFAULT_EDITOR_SWATCHES = [
  "#000000",
  "#ffffff",
  "#0ea5e9",
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f43f5e",
  "#f97316",
  "#eab308",
  "#10b981",
  "#06b6d4",
  "#64748b"
];
const RECENT_COLORS_KEY = "diapolab.recentColors";
const MAX_RECENT = 10;
function readRecentColors() {
  try {
    const raw = typeof window === "undefined" ? null : localStorage.getItem(RECENT_COLORS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((c) => typeof c === "string" && /^#[0-9a-fA-F]{6}$/.test(c)).map((c) => c.toLowerCase()).slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}
function writeRecentColors(colors) {
  try {
    localStorage.setItem(RECENT_COLORS_KEY, JSON.stringify(colors));
  } catch {
  }
}
function ColorPicker({
  value,
  onChange,
  opacity,
  onOpacityChange,
  dark = false
}) {
  const isDark = dark || typeof document !== "undefined" && document.body.classList.contains("editor-dark-modals");
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
  const [hsv, setHsv] = reactExports.useState(() => rgbToHsv(hexToRgb(safeHex)));
  const [hexDraft, setHexDraft] = reactExports.useState(safeHex);
  const [recentColors, setRecentColors] = reactExports.useState([]);
  const [hasEyedropper, setHasEyedropper] = reactExports.useState(false);
  const svRef = reactExports.useRef(null);
  const dragging = reactExports.useRef(false);
  const lastEmitted = reactExports.useRef(safeHex);
  const showOpacity = opacity !== void 0 && !!onOpacityChange;
  reactExports.useEffect(() => {
    setRecentColors(readRecentColors());
    setHasEyedropper("EyeDropper" in window);
  }, []);
  reactExports.useEffect(() => {
    if (/^#[0-9a-fA-F]{6}$/.test(value)) {
      setHsv(rgbToHsv(hexToRgb(value)));
      setHexDraft(value);
      lastEmitted.current = value;
    }
  }, [value]);
  const recordRecent = (hex) => {
    const h = hex.toLowerCase();
    if (!/^#[0-9a-f]{6}$/.test(h)) return;
    setRecentColors((prev) => {
      if (prev[0] === h) return prev;
      const next = [h, ...prev.filter((c) => c !== h)].slice(0, MAX_RECENT);
      writeRecentColors(next);
      return next;
    });
  };
  const applyHex = (hex) => {
    const h = hex.toLowerCase();
    setHsv(rgbToHsv(hexToRgb(h)));
    setHexDraft(h);
    lastEmitted.current = h;
    onChange(h);
    recordRecent(h);
  };
  const emit = (h, s, v) => {
    setHsv({ h, s, v });
    const hex = rgbToHex(hsvToRgb(h, s, v));
    setHexDraft(hex);
    lastEmitted.current = hex;
    onChange(hex);
  };
  const commitRecent = () => {
    if (!dragging.current) recordRecent(lastEmitted.current);
  };
  const applyFromPointer = (clientX, clientY) => {
    const el = svRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const s = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const v = 1 - Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    emit(hsv.h, s, v);
  };
  const onSvDown = (e) => {
    dragging.current = true;
    e.target.setPointerCapture?.(e.pointerId);
    applyFromPointer(e.clientX, e.clientY);
  };
  const onSvMove = (e) => {
    if (dragging.current) applyFromPointer(e.clientX, e.clientY);
  };
  const onSvUp = () => {
    dragging.current = false;
    recordRecent(lastEmitted.current);
  };
  const pickWithEyedropper = async () => {
    const EyeDropperCtor = window.EyeDropper;
    if (!EyeDropperCtor) return;
    try {
      const res = await new EyeDropperCtor().open();
      if (res?.sRGBHex) applyHex(res.sRGBHex);
    } catch {
    }
  };
  const borderCls = isDark ? "border-slate-700" : "border-slate-200";
  const inputBgCls = isDark ? "border-slate-700 bg-slate-950 text-slate-100 focus:border-blue-400" : "border-slate-200 bg-white text-slate-800 focus:border-blue-500";
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-2.5", children: [
    recentColors.length > 0 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-[11px] font-semibold text-slate-400", children: "Recent colors" }, void 0, false, {
        fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
        lineNumber: 219,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap gap-1.5", children: recentColors.map((c) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          type: "button",
          onClick: () => applyHex(c),
          title: c,
          "aria-label": `Use recent color ${c}`,
          className: `size-6 rounded-md border shadow-2xs transition hover:border-blue-400 ${borderCls}`,
          style: { background: c }
        },
        c,
        false,
        {
          fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
          lineNumber: 224,
          columnNumber: 15
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
        lineNumber: 222,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
      lineNumber: 218,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        ref: svRef,
        onPointerDown: onSvDown,
        onPointerMove: onSvMove,
        onPointerUp: onSvUp,
        onPointerCancel: onSvUp,
        className: `relative h-24 w-full cursor-crosshair touch-none rounded-lg border ${borderCls}`,
        style: {
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))`
        },
        children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_4px_rgba(0,0,0,0.4)]",
            style: {
              left: `${hsv.s * 100}%`,
              top: `${(1 - hsv.v) * 100}%`,
              background: safeHex
            }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
            lineNumber: 250,
            columnNumber: 9
          },
          this
        )
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
        lineNumber: 239,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "input",
      {
        type: "range",
        min: 0,
        max: 360,
        value: Math.round(hsv.h),
        onChange: (e) => emit(+e.target.value, hsv.s, hsv.v),
        onPointerUp: commitRecent,
        onKeyUp: commitRecent,
        onBlur: commitRecent,
        className: "h-2.5 w-full cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md",
        style: {
          background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)"
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
        lineNumber: 261,
        columnNumber: 7
      },
      this
    ),
    showOpacity && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "input",
        {
          type: "range",
          min: 0,
          max: 100,
          value: Math.round((opacity ?? 1) * 100),
          onChange: (e) => onOpacityChange(Math.round(+e.target.value) / 100),
          className: "h-2.5 w-full min-w-0 flex-1 cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md",
          style: {
            background: `linear-gradient(to right, transparent, ${safeHex})`
          },
          title: "Opacity"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
          lineNumber: 280,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          className: `flex items-center rounded-md border px-1.5 py-0.5 font-mono text-[10px] shadow-2xs ${isDark ? "border-slate-700 bg-slate-950 text-slate-200" : "border-slate-200 bg-white text-slate-700"}`,
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: Math.round((opacity ?? 1) * 100) }, void 0, false, {
              fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
              lineNumber: 299,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "ml-0.5 text-slate-400", children: "%" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
              lineNumber: 300,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
          lineNumber: 292,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
      lineNumber: 279,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          className: `size-7 shrink-0 rounded-md border ${borderCls}`,
          style: {
            background: safeHex,
            opacity: showOpacity ? opacity ?? 1 : 1
          }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
          lineNumber: 307,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "input",
        {
          value: hexDraft,
          onChange: (e) => {
            const v = e.target.value.startsWith("#") ? e.target.value : "#" + e.target.value;
            setHexDraft(v);
            if (/^#[0-9a-fA-F]{6}$/.test(v)) applyHex(v);
          },
          onBlur: commitRecent,
          spellCheck: false,
          placeholder: "#000000",
          className: `h-7 min-w-0 flex-1 rounded-md border px-2 font-mono text-[11px] outline-none transition focus:ring-2 focus:ring-blue-500/15 ${inputBgCls}`
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
          lineNumber: 314,
          columnNumber: 9
        },
        this
      ),
      hasEyedropper && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          type: "button",
          onClick: pickWithEyedropper,
          title: "Pick color from screen",
          className: `grid size-7 shrink-0 place-items-center rounded-md border transition hover:border-blue-400 hover:text-blue-500 ${isDark ? "border-slate-700 bg-slate-950 text-slate-300" : "border-slate-200 bg-white text-slate-500"}`,
          children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Pipette, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
            lineNumber: 337,
            columnNumber: 13
          }, this)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
          lineNumber: 327,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
      lineNumber: 306,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
    lineNumber: 215,
    columnNumber: 5
  }, this);
}
function ColorPickerPopover({
  value,
  onChange,
  swatches = DEFAULT_EDITOR_SWATCHES,
  opacity,
  onOpacityChange,
  dark = false,
  align = "center",
  side = "bottom",
  sideOffset = 6,
  children
}) {
  const [dialogContainer, setDialogContainer] = reactExports.useState(null);
  const isDark = dark || typeof document !== "undefined" && document.body.classList.contains("editor-dark-modals");
  const detectDialog = (el) => {
    const dialog = el?.closest('[role="dialog"]');
    setDialogContainer(dialog);
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Popover, { children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      PopoverTrigger,
      {
        asChild: true,
        onPointerDownCapture: (e) => detectDialog(e.currentTarget),
        onClickCapture: (e) => detectDialog(e.currentTarget),
        children
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
        lineNumber: 384,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PopoverPortal, { container: dialogContainer ?? void 0, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      PopoverContent,
      {
        "data-editor-color-popover": "",
        side,
        align,
        sideOffset,
        collisionBoundary: dialogContainer ?? void 0,
        collisionPadding: 10,
        className: `pointer-events-auto z-[120] w-60 rounded-xl border p-3 shadow-xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 ${isDark ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900"}`,
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            ColorPicker,
            {
              value,
              onChange,
              opacity,
              onOpacityChange,
              dark: isDark
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
              lineNumber: 405,
              columnNumber: 11
            },
            this
          ),
          swatches.length > 0 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "div",
            {
              className: `mt-2.5 flex flex-wrap gap-1.5 border-t pt-2.5 ${isDark ? "border-slate-800" : "border-slate-100"}`,
              children: swatches.map((swatch) => {
                const active = value.toLowerCase() === swatch.toLowerCase();
                return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "button",
                  {
                    type: "button",
                    onClick: () => onChange(swatch),
                    title: swatch,
                    "aria-label": `Select color ${swatch}`,
                    className: `size-5 rounded-full border transition ${isDark ? "border-slate-700" : "border-slate-200/80"} ${active ? "ring-2 ring-blue-500 ring-offset-1" : "hover:border-slate-400"}`,
                    style: { backgroundColor: swatch }
                  },
                  swatch,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
                    lineNumber: 421,
                    columnNumber: 19
                  },
                  this
                );
              })
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
              lineNumber: 413,
              columnNumber: 13
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
        lineNumber: 392,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
      lineNumber: 391,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/ColorPicker.tsx",
    lineNumber: 383,
    columnNumber: 5
  }, this);
}
let sharedCtx = null;
let noiseBuffer = null;
function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx || sharedCtx.state === "closed") {
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => void 0);
  }
  return sharedCtx;
}
function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.45);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
  }
  noiseBuffer = buffer;
  return buffer;
}
function playWhoosh(ctx, isThreeD = false) {
  const now = ctx.currentTime;
  const dur = isThreeD ? 0.34 : 0.24;
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.4, now);
  filter.frequency.setValueAtTime(220, now);
  filter.frequency.exponentialRampToValueAtTime(isThreeD ? 1180 : 960, now + dur * 0.42);
  filter.frequency.exponentialRampToValueAtTime(320, now + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(1e-4, now);
  gain.gain.linearRampToValueAtTime(isThreeD ? 0.095 : 0.075, now + dur * 0.3);
  gain.gain.exponentialRampToValueAtTime(1e-4, now + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + dur + 0.02);
  if (isThreeD) {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.18);
    oscGain.gain.setValueAtTime(1e-4, now);
    oscGain.gain.linearRampToValueAtTime(0.018, now + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.24);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }
}
function playClick(ctx) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(290, now + 0.032);
  gain.gain.setValueAtTime(1e-4, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 4e-3);
  gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.042);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}
function playGlitchSound(ctx) {
  const now = ctx.currentTime;
  const dur = 0.19;
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const hp = ctx.createBiquadFilter();
  hp.type = "bandpass";
  hp.frequency.setValueAtTime(1850, now);
  hp.frequency.exponentialRampToValueAtTime(3400, now + 0.06);
  hp.frequency.exponentialRampToValueAtTime(780, now + dur);
  hp.Q.setValueAtTime(2.6, now);
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(1e-4, now);
  nGain.gain.linearRampToValueAtTime(0.055, now + 0.015);
  nGain.gain.exponentialRampToValueAtTime(8e-3, now + 0.08);
  nGain.gain.linearRampToValueAtTime(0.042, now + 0.11);
  nGain.gain.exponentialRampToValueAtTime(1e-4, now + dur);
  src.connect(hp);
  hp.connect(nGain);
  nGain.connect(ctx.destination);
  src.start(now);
  src.stop(now + dur + 0.02);
  const osc = ctx.createOscillator();
  const oGain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.setValueAtTime(1140, now + 0.045);
  osc.frequency.setValueAtTime(360, now + 0.095);
  oGain.gain.setValueAtTime(1e-4, now);
  oGain.gain.linearRampToValueAtTime(0.018, now + 0.01);
  oGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.14);
  osc.connect(oGain);
  oGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}
function playTransitionSound(options = {}) {
  try {
    const state = useSettings.getState();
    if (!options.force && !state.transitionSound) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    const style = options.style ?? state.transitionSoundStyle ?? "whoosh";
    if (options.isGlitch && style !== "click") {
      playGlitchSound(ctx);
    } else if (style === "click") {
      playClick(ctx);
    } else {
      playWhoosh(ctx, options.isThreeD);
    }
  } catch {
  }
}
function parseHexRgb(hex) {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = parseInt(full, 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function isDarkColor(hex) {
  const rgb = parseHexRgb(hex);
  if (!rgb) return false;
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.36;
}
function rgbaFromHex(hex, alpha) {
  const rgb = parseHexRgb(hex);
  if (!rgb) return `rgba(255, 255, 255, ${alpha})`;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}
const BAR_COLOR_PRESETS = [
  { label: "Auto", value: null },
  { label: "Pure White", value: "#ffffff" },
  { label: "Frost Slate", value: "#f1f5f9" },
  { label: "Sky Mist", value: "#e0f2fe" },
  { label: "Lavender", value: "#ede9fe" },
  { label: "Mint", value: "#d1fae5" },
  { label: "Warm Sand", value: "#fef3c7" },
  { label: "Rose", value: "#ffe4e6" },
  { label: "Deep Slate", value: "#1e293b" },
  { label: "Obsidian", value: "#0f172a" },
  { label: "Midnight Blue", value: "#172554" }
];
function getBarChromeProps(barColor, editorDark, barLiquidGlass) {
  const effectiveBg = barColor ?? (editorDark ? "#101a2e" : "#ffffff");
  const isBarDark = barColor ? isDarkColor(barColor) : editorDark;
  const classes = [];
  if (barLiquidGlass) classes.push("editor-liquid-glass");
  if (barColor) classes.push("editor-bar-tinted");
  if (isBarDark) classes.push("editor-bar-dark");
  const solidBg = effectiveBg;
  const glassBg = rgbaFromHex(effectiveBg, isBarDark ? 0.64 : 0.68);
  const panelGlassBg = rgbaFromHex(effectiveBg, isBarDark ? 0.72 : 0.76);
  const borderCol = barColor ? isBarDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)" : editorDark ? "rgba(148, 163, 184, 0.22)" : "#e2e8f0";
  const fgCol = isBarDark ? "#f1f5f9" : "#0f172a";
  const mutedCol = isBarDark ? "#cbd5e1" : "#475569";
  const hoverBg = isBarDark ? "rgba(255, 255, 255, 0.11)" : "rgba(15, 23, 42, 0.06)";
  const inputBg = isBarDark ? "rgba(15, 23, 42, 0.52)" : "rgba(248, 250, 252, 0.78)";
  const style = {
    "--editor-bar-bg": solidBg,
    "--editor-bar-glass-bg": glassBg,
    "--editor-bar-panel-glass-bg": panelGlassBg,
    "--editor-bar-fg": fgCol,
    "--editor-bar-muted": mutedCol,
    "--editor-bar-border": borderCol,
    "--editor-bar-hover": hoverBg,
    "--editor-bar-input-bg": inputBg
  };
  if (barColor) {
    Object.assign(style, {
      "--selector-surface": barLiquidGlass ? panelGlassBg : solidBg,
      "--selector-muted": inputBg,
      "--selector-ink": fgCol,
      "--selector-subtle": mutedCol,
      "--selector-border": borderCol,
      "--selector-accent": isBarDark ? "#60a5fa" : "#2563eb",
      "--selector-active": isBarDark ? "rgba(37, 99, 235, 0.25)" : "#eff6ff"
    });
  }
  return {
    className: classes.join(" "),
    style,
    isBarDark
  };
}
export {
  BAR_COLOR_PRESETS as B,
  ColorPicker as C,
  ColorPickerPopover as a,
  getBarChromeProps as g,
  playTransitionSound as p
};
