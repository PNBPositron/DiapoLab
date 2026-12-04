import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { d as useSettings, c as useAuth, u as useEditor, a1 as PANEL_LABELS, N as springEasing, a2 as EDITOR_THEMES, a0 as DEFAULT_WORKSPACE_BG } from "./router-Bt8mFCgD.mjs";
import { B as BAR_COLOR_PRESETS, p as playTransitionSound, a as ColorPickerPopover } from "./bar-appearance-C5iDJQFx.mjs";
import { g as listMyPublicTemplates, h as listMyShareLinks, i as deleteShareLink, r as renamePublicTemplate, j as deletePublicTemplate } from "./designs-Dw_GDMhf.mjs";
import { a as formatUtcDate } from "./date-DPFRHC6T.mjs";
import { i as Settings, ao as X, c3 as CodeXml, aE as Check, c4 as LayoutDashboard, y as SlidersHorizontal, n as Palette, W as Wallpaper, a5 as MonitorOff, V as Volume2, e as LoaderCircle, aw as Link2, E as Copy, aL as ExternalLink, a6 as Trash2, bE as Pencil, bI as Globe, U as Upload, an as RotateCcw, C as ChevronDown } from "../_libs/lucide-react.mjs";
const MAX_IMAGE_DATA_URL_LENGTH = 13e5;
async function prepareImage(file, maxSide = 1920) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Choose an image file.");
  }
  if (file.size > 25 * 1024 * 1024) throw new Error("Image too large (max 25 MB).");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await new Promise((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Could not read this image."));
      if (image.complete && image.naturalWidth > 0) resolve();
    });
    let scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    if (!image.naturalWidth || !image.naturalHeight) throw new Error("Could not read this image.");
    for (let attempt = 0; attempt < 8; attempt++) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Image processing is unavailable.");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const result = canvas.toDataURL("image/webp", attempt > 1 ? 0.7 : 0.8);
      if (result.length <= MAX_IMAGE_DATA_URL_LENGTH) return result;
      scale *= 0.75;
    }
    throw new Error("Image is too large to embed in a design. Choose a smaller image.");
  } finally {
    URL.revokeObjectURL(url);
  }
}
const WORKSPACE_BG_PRESETS = [
  { id: "clean", label: "Pure White" },
  { id: "aurora", label: "Aurora Sky" },
  { id: "warm-paper", label: "Warm Sand" },
  { id: "sage-mist", label: "Sage Mist" }
];
function PresetPreview({ id }) {
  if (id === "clean") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-full w-full bg-white" }, void 0, false, {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 21,
      columnNumber: 12
    }, this);
  }
  if (id === "aurora") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        className: "h-full w-full",
        style: {
          background: "radial-gradient(65% 60% at 88% 15%, rgba(196, 181, 253, 0.72), transparent 72%), radial-gradient(60% 60% at 14% 85%, rgba(147, 197, 253, 0.78), transparent 70%), linear-gradient(135deg, #eef4ff 0%, #f8faff 55%, #f3efff 100%)"
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
        lineNumber: 25,
        columnNumber: 7
      },
      this
    );
  }
  if (id === "warm-paper") {
    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        className: "h-full w-full",
        style: {
          background: "radial-gradient(70% 70% at 80% 15%, rgba(253, 230, 196, 0.55), transparent 70%), linear-gradient(145deg, #fbf8f3 0%, #efe6d8 100%)"
        }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
        lineNumber: 36,
        columnNumber: 7
      },
      this
    );
  }
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      className: "h-full w-full",
      style: {
        background: "radial-gradient(65% 60% at 85% 15%, rgba(167, 243, 208, 0.52), transparent 70%), radial-gradient(60% 60% at 15% 85%, rgba(186, 230, 253, 0.62), transparent 70%), linear-gradient(135deg, #f2faf7 0%, #eef7fb 100%)"
      }
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 46,
      columnNumber: 5
    },
    this
  );
}
function WorkspaceBackgroundLayer() {
  const workspaceBg = useSettings((s) => s.workspaceBg);
  const workspaceBgColor = useSettings((s) => s.workspaceBgColor);
  const workspaceBgImage = useSettings((s) => s.workspaceBgImage);
  const workspaceBgOpacity = useSettings((s) => s.workspaceBgOpacity);
  const editorDark = useSettings((s) => s.editorDark);
  const [imgFailed, setImgFailed] = reactExports.useState(false);
  const imageSrc = workspaceBg === "custom-image" && workspaceBgImage ? workspaceBgImage : null;
  reactExports.useEffect(() => {
    setImgFailed(false);
  }, [imageSrc]);
  const opacityFraction = Math.max(0, Math.min(100, workspaceBgOpacity)) / 100;
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      "aria-hidden": "true",
      className: "editor-ambient-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300",
      children: [
        opacityFraction < 1 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: "absolute inset-0",
            style: {
              backgroundColor: editorDark ? "#080c15" : "#f8fafc",
              backgroundImage: editorDark ? "linear-gradient(45deg, rgba(255,255,255,0.035) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,255,255,0.035) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.035) 75%), linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.035) 75%)" : "linear-gradient(45deg, rgba(15,23,42,0.04) 25%, transparent 25%), linear-gradient(-45deg, rgba(15,23,42,0.04) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(15,23,42,0.04) 75%), linear-gradient(-45deg, transparent 75%, rgba(15,23,42,0.04) 75%)",
              backgroundSize: "24px 24px",
              backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0"
            }
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
            lineNumber: 82,
            columnNumber: 9
          },
          this
        ),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
          "div",
          {
            className: "absolute inset-0 transition-opacity duration-150",
            style: { opacity: opacityFraction },
            children: imageSrc && !imgFailed ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "img",
              {
                src: imageSrc,
                alt: "",
                onError: () => setImgFailed(true),
                className: "h-full w-full object-cover"
              },
              imageSrc,
              false,
              {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 99,
                columnNumber: 11
              },
              this
            ) : workspaceBg === "aurora" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "div",
                {
                  className: "absolute inset-0",
                  style: {
                    background: editorDark ? "radial-gradient(62% 56% at 88% 12%, rgba(79, 139, 255, 0.16) 0%, transparent 70%), radial-gradient(54% 58% at 10% 88%, rgba(99, 102, 241, 0.14) 0%, transparent 68%), linear-gradient(180deg, #0b1220 0%, #0d1526 100%)" : "radial-gradient(62% 56% at 88% 12%, rgba(212, 205, 255, 0.58) 0%, rgba(212, 205, 255, 0) 70%), radial-gradient(54% 58% at 10% 88%, rgba(191, 219, 254, 0.72) 0%, rgba(191, 219, 254, 0) 68%), radial-gradient(48% 45% at 14% 12%, rgba(224, 238, 255, 0.85) 0%, rgba(224, 238, 255, 0) 65%), linear-gradient(135deg, #f3f7ff 0%, #f8faff 48%, #f2f5ff 100%)"
                  }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                  lineNumber: 108,
                  columnNumber: 13
                },
                this
              ),
              !editorDark && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                "svg",
                {
                  className: "absolute bottom-0 left-0 h-[44%] w-[52%] opacity-75",
                  viewBox: "0 0 720 420",
                  fill: "none",
                  preserveAspectRatio: "none",
                  children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "path",
                      {
                        d: "M-40 240 C 120 190, 230 330, 420 360 C 560 382, 650 398, 720 420 L -40 420 Z",
                        fill: "url(#ed-wave-1)"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                        lineNumber: 123,
                        columnNumber: 17
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: "M-40 315 C 140 270, 260 365, 480 420 L -40 420 Z", fill: "url(#ed-wave-2)" }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                      lineNumber: 127,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("defs", { children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "linearGradient",
                        {
                          id: "ed-wave-1",
                          x1: "0",
                          y1: "210",
                          x2: "540",
                          y2: "420",
                          gradientUnits: "userSpaceOnUse",
                          children: [
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "0", stopColor: "#dbeafe", stopOpacity: "0.82" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                              lineNumber: 137,
                              columnNumber: 21
                            }, this),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "1", stopColor: "#eff6ff", stopOpacity: "0" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                              lineNumber: 138,
                              columnNumber: 21
                            }, this)
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                          lineNumber: 129,
                          columnNumber: 19
                        },
                        this
                      ),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "linearGradient",
                        {
                          id: "ed-wave-2",
                          x1: "0",
                          y1: "290",
                          x2: "400",
                          y2: "420",
                          gradientUnits: "userSpaceOnUse",
                          children: [
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "0", stopColor: "#bfdbfe", stopOpacity: "0.65" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                              lineNumber: 148,
                              columnNumber: 21
                            }, this),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("stop", { offset: "1", stopColor: "#e0e7ff", stopOpacity: "0" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                              lineNumber: 149,
                              columnNumber: 21
                            }, this)
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                          lineNumber: 140,
                          columnNumber: 19
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                      lineNumber: 128,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                  lineNumber: 117,
                  columnNumber: 15
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 107,
              columnNumber: 11
            }, this) : workspaceBg === "warm-paper" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  background: editorDark ? "linear-gradient(145deg, #141210 0%, #1c1815 100%)" : "radial-gradient(65% 60% at 85% 15%, rgba(253, 230, 196, 0.45), transparent 70%), linear-gradient(145deg, #fbf8f3 0%, #f1e9dc 100%)"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 156,
                columnNumber: 11
              },
              this
            ) : workspaceBg === "sage-mist" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  background: editorDark ? "radial-gradient(65% 60% at 85% 15%, rgba(16, 185, 129, 0.12), transparent 70%), linear-gradient(135deg, #0b1615 0%, #0d1722 100%)" : "radial-gradient(65% 60% at 85% 15%, rgba(167, 243, 208, 0.42), transparent 70%), radial-gradient(60% 60% at 15% 85%, rgba(186, 230, 253, 0.55), transparent 70%), linear-gradient(135deg, #f3faf7 0%, #f2f8fc 100%)"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 165,
                columnNumber: 11
              },
              this
            ) : workspaceBg === "custom-color" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  backgroundColor: workspaceBgColor,
                  backgroundImage: editorDark ? "linear-gradient(180deg, rgba(7, 11, 22, 0.55), rgba(7, 11, 22, 0.65))" : "radial-gradient(65% 60% at 82% 14%, rgba(255, 255, 255, 0.35), transparent 70%)"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 174,
                columnNumber: 11
              },
              this
            ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  background: editorDark ? "#0b1220" : "#ffffff"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 184,
                columnNumber: 11
              },
              this
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
            lineNumber: 94,
            columnNumber: 7
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 77,
      columnNumber: 5
    },
    this
  );
}
function WorkspaceBackgroundPicker({ compact = false }) {
  const {
    workspaceBg,
    workspaceBgColor,
    workspaceBgImage,
    workspaceBgOpacity,
    setWorkspaceBg,
    setWorkspaceBgColor,
    setWorkspaceBgImage,
    setWorkspaceBgOpacity,
    resetWorkspaceBg,
    editorDark
  } = useSettings();
  const fileRef = reactExports.useRef(null);
  const [uploading, setUploading] = reactExports.useState(false);
  const [uploadError, setUploadError] = reactExports.useState(null);
  const handleUpload = async (file) => {
    setUploadError(null);
    setUploading(true);
    try {
      const dataUrl = await prepareImage(file, 1600);
      setWorkspaceBgImage(dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Could not load image");
    } finally {
      setUploading(false);
    }
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: `grid gap-2 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`, children: WORKSPACE_BG_PRESETS.map((preset) => {
      const active = workspaceBg === preset.id;
      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          type: "button",
          onClick: () => {
            setUploadError(null);
            setWorkspaceBg(preset.id);
          },
          "aria-pressed": active,
          className: `group relative overflow-hidden rounded-lg border p-1.5 text-left transition-colors ${active ? "border-blue-600 bg-blue-50/60 ring-1 ring-blue-600/20" : "border-slate-200 bg-white hover:border-slate-300"}`,
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "relative aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-200/80", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PresetPreview, { id: preset.id }, void 0, false, {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 250,
                columnNumber: 17
              }, this),
              active && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "absolute right-1.5 top-1.5 grid size-4 place-items-center rounded bg-blue-600 text-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-2.5", strokeWidth: 3 }, void 0, false, {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 253,
                columnNumber: 21
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 252,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 249,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "div",
              {
                className: `mt-1.5 truncate px-0.5 text-[11px] font-semibold ${active ? "text-blue-700" : "text-slate-700"}`,
                children: preset.label
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 257,
                columnNumber: 15
              },
              this
            )
          ]
        },
        preset.id,
        true,
        {
          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
          lineNumber: 235,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 231,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center gap-2 pt-0.5", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        ColorPickerPopover,
        {
          value: workspaceBgColor,
          onChange: (hex) => {
            setUploadError(null);
            setWorkspaceBgColor(hex);
          },
          swatches: [
            "#ffffff",
            "#f8fafc",
            "#eef4ff",
            "#fdf2f8",
            "#f0fdf4",
            "#fef9c3",
            "#e0f2fe",
            "#0f172a"
          ],
          dark: compact && editorDark,
          align: "start",
          children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              "aria-label": "Custom workspace background color",
              className: `flex h-8 cursor-pointer items-center gap-2 rounded-md border px-2.5 text-xs font-medium transition-colors ${workspaceBg === "custom-color" ? "border-blue-600 bg-blue-50/70 text-blue-700" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"}`,
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "span",
                  {
                    className: "size-4 shrink-0 rounded border border-slate-300/80",
                    style: { backgroundColor: workspaceBgColor }
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                    lineNumber: 297,
                    columnNumber: 13
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "whitespace-nowrap", children: "Color" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                  lineNumber: 301,
                  columnNumber: 13
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-[10px] uppercase text-slate-400", children: workspaceBgColor }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                  lineNumber: 302,
                  columnNumber: 13
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 288,
              columnNumber: 11
            },
            this
          )
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
          lineNumber: 269,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          type: "button",
          onClick: () => fileRef.current?.click(),
          disabled: uploading,
          className: `flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 text-xs font-medium transition-colors disabled:opacity-60 ${workspaceBg === "custom-image" ? "border-blue-600 bg-blue-50/70 text-blue-700" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"}`,
          children: [
            uploading ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3.5 animate-spin" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 319,
              columnNumber: 13
            }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Upload, { className: "size-3.5" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 321,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: workspaceBgImage ? "Replace image" : "Upload image" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 323,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
          lineNumber: 308,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "input",
        {
          ref: fileRef,
          type: "file",
          accept: "image/*",
          className: "hidden",
          onChange: (e) => {
            const f = e.target.files?.[0];
            if (f) void handleUpload(f);
            e.target.value = "";
          }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
          lineNumber: 326,
          columnNumber: 9
        },
        this
      ),
      (workspaceBg !== DEFAULT_WORKSPACE_BG || workspaceBgOpacity !== 100) && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          type: "button",
          onClick: () => {
            setUploadError(null);
            resetWorkspaceBg();
          },
          className: "ml-auto flex h-8 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800",
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(RotateCcw, { className: "size-3" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 347,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Reset" }, void 0, false, {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 348,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
          lineNumber: 339,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 268,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("label", { className: "flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-700", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "shrink-0 font-medium", children: "Background transparency" }, void 0, false, {
        fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
        lineNumber: 355,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "input",
        {
          type: "range",
          min: 0,
          max: 100,
          step: 1,
          value: workspaceBgOpacity,
          onChange: (e) => setWorkspaceBgOpacity(+e.target.value),
          "aria-label": "Workspace background opacity",
          className: "h-1.5 min-w-0 flex-1 cursor-pointer accent-blue-600"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
          lineNumber: 356,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "w-10 shrink-0 text-right font-mono text-[11px] tabular-nums text-slate-500", children: [
        workspaceBgOpacity,
        "%"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
        lineNumber: 366,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 354,
      columnNumber: 7
    }, this),
    workspaceBgImage && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      "div",
      {
        className: `flex items-center justify-between gap-2 rounded-lg border p-2 ${workspaceBg === "custom-image" ? "border-blue-200 bg-blue-50/40" : "border-slate-200 bg-slate-50/70"}`,
        children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setWorkspaceBg("custom-image"),
              className: "flex min-w-0 flex-1 items-center gap-2.5 text-left",
              children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "img",
                  {
                    src: workspaceBgImage,
                    alt: "Custom background",
                    className: "h-9 w-14 shrink-0 rounded-md border border-slate-200 object-cover"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                    lineNumber: 384,
                    columnNumber: 13
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "truncate text-xs font-semibold text-slate-800", children: "Custom image" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                    lineNumber: 390,
                    columnNumber: 15
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-[10px] text-slate-500", children: workspaceBg === "custom-image" ? "Active" : "Click to apply" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                    lineNumber: 391,
                    columnNumber: 15
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                  lineNumber: 389,
                  columnNumber: 13
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 379,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setWorkspaceBgImage(null),
              title: "Remove custom image",
              "aria-label": "Remove custom image",
              className: "grid size-7 shrink-0 place-items-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600",
              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Trash2, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
                lineNumber: 403,
                columnNumber: 13
              }, this)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
              lineNumber: 396,
              columnNumber: 11
            },
            this
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
        lineNumber: 372,
        columnNumber: 9
      },
      this
    ),
    uploadError && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "rounded-lg bg-rose-50 px-3 py-2 text-[11px] font-medium text-rose-700", children: uploadError }, void 0, false, {
      fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
      lineNumber: 409,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/WorkspaceBackground.tsx",
    lineNumber: 230,
    columnNumber: 5
  }, this);
}
const title = "text-xs font-semibold text-slate-800";
const help = "mt-0.5 text-[11px] leading-relaxed text-slate-500";
function Section({
  icon,
  label,
  desc,
  trailing,
  children,
  defaultOpen = true,
  collapsible = false
}) {
  const [open, setOpen] = reactExports.useState(defaultOpen);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("section", { className: "mb-4 overflow-hidden rounded-lg border border-slate-200 bg-white", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-4 p-4", children: [
      collapsible ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          onClick: () => setOpen((o) => !o),
          className: "flex min-w-0 items-center gap-3 text-left",
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-8 shrink-0 place-items-center rounded-md border border-slate-200 bg-slate-50 text-slate-500", children: icon }, void 0, false, {
              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
              lineNumber: 77,
              columnNumber: 13
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `flex items-center gap-1.5 ${title}`, children: [
                label,
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  ChevronDown,
                  {
                    className: `size-3.5 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 83,
                    columnNumber: 17
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 81,
                columnNumber: 15
              }, this),
              desc && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: help + " block", children: desc }, void 0, false, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 87,
                columnNumber: 24
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
              lineNumber: 80,
              columnNumber: 13
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
          lineNumber: 73,
          columnNumber: 11
        },
        this
      ) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex min-w-0 items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-8 shrink-0 place-items-center rounded-md border border-slate-200 bg-slate-50 text-slate-500", children: icon }, void 0, false, {
          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
          lineNumber: 92,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: title, children: label }, void 0, false, {
            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
            lineNumber: 96,
            columnNumber: 15
          }, this),
          desc && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: help, children: desc }, void 0, false, {
            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
            lineNumber: 97,
            columnNumber: 24
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
          lineNumber: 95,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
        lineNumber: 91,
        columnNumber: 11
      }, this),
      trailing
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
      lineNumber: 71,
      columnNumber: 7
    }, this),
    open && children && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "border-t border-slate-200/80 p-4", children }, void 0, false, {
      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
      lineNumber: 103,
      columnNumber: 28
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
    lineNumber: 70,
    columnNumber: 5
  }, this);
}
function Switch({ on, onClick, label }) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "button",
    {
      onClick,
      role: "switch",
      "aria-checked": on,
      "aria-label": label,
      className: `relative h-5 w-9 shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-blue-600" : "bg-slate-200"}`,
      children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "span",
        {
          className: `absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ${on ? "translate-x-4" : ""}`
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
          lineNumber: 118,
          columnNumber: 7
        },
        this
      )
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
      lineNumber: 111,
      columnNumber: 5
    },
    this
  );
}
function SettingsDialog({ onClose }) {
  const {
    panels,
    togglePanel,
    resetPanels,
    panelDurationMs,
    setPanelDurationMs,
    panelStiffness,
    setPanelStiffness,
    reduceMotion,
    setReduceMotion,
    resetMotion,
    transitionSound,
    setTransitionSound,
    transitionSoundStyle,
    setTransitionSoundStyle,
    editorTheme,
    setEditorTheme,
    editorDark,
    setEditorDark,
    barColor,
    setBarColor,
    barLiquidGlass,
    setBarLiquidGlass,
    resetBarAppearance,
    a11yCheck,
    setA11yCheck,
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
  const { user } = useAuth();
  const { pages, loadPages } = useEditor();
  const [motionOpen, setMotionOpen] = reactExports.useState(false);
  const [developerOpen, setDeveloperOpen] = reactExports.useState(false);
  const imageMap = reactExports.useRef(/* @__PURE__ */ new Map());
  const toDraft = () => {
    const map = /* @__PURE__ */ new Map();
    const byValue = /* @__PURE__ */ new Map();
    const text = JSON.stringify(
      pages,
      (_k, v) => {
        if (typeof v === "string" && v.startsWith("data:")) {
          let key = byValue.get(v);
          if (!key) {
            key = `[embedded-image-${map.size + 1}]`;
            map.set(key, v);
            byValue.set(v, key);
          }
          return key;
        }
        return v;
      },
      2
    );
    imageMap.current = map;
    return text;
  };
  const [jsonDraft, setJsonDraft] = reactExports.useState(toDraft);
  const [jsonStatus, setJsonStatus] = reactExports.useState(null);
  const [templates, setTemplates] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const [shareLinks, setShareLinks] = reactExports.useState(null);
  const [shareBusy, setShareBusy] = reactExports.useState(null);
  const [shareError, setShareError] = reactExports.useState(null);
  const [copiedLinkId, setCopiedLinkId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!user) {
      setTemplates([]);
      setShareLinks([]);
      return;
    }
    listMyPublicTemplates().then(setTemplates).catch((e) => setError(e instanceof Error ? e.message : "Failed to load templates"));
    listMyShareLinks().then(setShareLinks).catch((e) => setShareError(e instanceof Error ? e.message : "Failed to load share links"));
  }, [user]);
  const applyJson = () => {
    try {
      const parsed = JSON.parse(
        jsonDraft,
        (_k, v) => typeof v === "string" && imageMap.current.has(v) ? imageMap.current.get(v) : v
      );
      if (!Array.isArray(parsed) || parsed.some((page) => !page || !Array.isArray(page.elements)))
        throw new Error("Expected an array of slides with elements.");
      loadPages(parsed);
      setJsonStatus("Slideshow updated");
    } catch (e) {
      setJsonStatus(e instanceof Error ? e.message : "Invalid slideshow JSON");
    }
  };
  const rename = async (template) => {
    const name = window.prompt("Template name", template.name);
    if (!name || name === template.name) return;
    setBusy(template.id);
    try {
      await renamePublicTemplate(template.id, name);
      setTemplates(
        (list) => (list ?? []).map((item) => item.id === template.id ? { ...item, name } : item)
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Rename failed");
    } finally {
      setBusy(null);
    }
  };
  const remove = async (template) => {
    if (!window.confirm(`Unpublish "${template.name}"? This removes it from the community.`))
      return;
    setBusy(template.id);
    try {
      await deletePublicTemplate(template.id);
      setTemplates((list) => (list ?? []).filter((item) => item.id !== template.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setBusy(null);
    }
  };
  const shareUrlFor = (link) => `${window.location.origin}/t/${link.design_id}?share=${link.token}`;
  const copyShare = async (link) => {
    try {
      await navigator.clipboard.writeText(shareUrlFor(link));
      setCopiedLinkId(link.id);
      setTimeout(() => setCopiedLinkId((cur) => cur === link.id ? null : cur), 1500);
    } catch {
      setShareError("Copy failed — clipboard unavailable");
    }
  };
  const removeShare = async (link) => {
    if (!window.confirm(`Revoke this private link?

"${link.design_name ?? "Deleted design"}" — anyone holding the link will lose access.`))
      return;
    setShareBusy(link.id);
    try {
      await deleteShareLink(link.id);
      setShareLinks((list) => (list ?? []).filter((l) => l.id !== link.id));
    } catch (e) {
      setShareError(e instanceof Error ? e.message : "Revoke failed");
    } finally {
      setShareBusy(null);
    }
  };
  const visibleCount = Object.keys(PANEL_LABELS).filter((id) => panels[id]).length;
  const totalPanels = Object.keys(PANEL_LABELS).length;
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    "div",
    {
      className: "fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/35 p-3 backdrop-blur-xs sm:p-6",
      onClick: onClose,
      children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "div",
        {
          "data-editor-modal": "",
          role: "dialog",
          "aria-modal": "true",
          className: "relative my-3 max-h-[min(900px,calc(100vh-1.5rem))] w-full max-w-4xl overflow-y-auto overflow-x-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-2xl sm:my-6",
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("header", { className: "relative border-b border-slate-200 bg-white px-5 py-4 sm:px-6", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "relative flex items-center gap-3 pr-12", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Settings, { className: "size-4.5" }, void 0, false, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 304,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 303,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "text-base font-semibold tracking-tight text-slate-900", children: "Settings" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 307,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 truncate text-xs text-slate-500", children: "Preferences are stored on this device." }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 308,
                  columnNumber: 15
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 306,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
              lineNumber: 302,
              columnNumber: 11
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
              lineNumber: 301,
              columnNumber: 9
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
              "button",
              {
                onClick: onClose,
                "aria-label": "Close settings",
                className: "absolute right-4 top-4 z-10 grid size-8 place-items-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800",
                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(X, { className: "size-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 319,
                  columnNumber: 11
                }, this)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 314,
                columnNumber: 9
              },
              this
            ),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "p-4 sm:p-6", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CodeXml, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 325,
                    columnNumber: 19
                  }, this),
                  label: "Developer mode",
                  desc: "Inspect and edit the active slideshow JSON.",
                  trailing: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    Switch,
                    {
                      on: developerOpen,
                      label: "Developer mode",
                      onClick: () => {
                        setJsonDraft(toDraft());
                        setJsonStatus(null);
                        setDeveloperOpen((open) => !open);
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 329,
                      columnNumber: 15
                    },
                    this
                  )
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 324,
                  columnNumber: 11
                },
                this
              ),
              developerOpen && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("section", { className: "mb-4 overflow-hidden rounded-lg border border-slate-800 bg-slate-900", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "p-4", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                  "textarea",
                  {
                    value: jsonDraft,
                    onChange: (event) => {
                      setJsonDraft(event.target.value);
                      setJsonStatus(null);
                    },
                    spellCheck: false,
                    className: "h-72 w-full resize-y rounded-md border border-slate-700 bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-200 outline-none transition-colors focus:border-blue-500"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 343,
                    columnNumber: 17
                  },
                  this
                ),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-3 flex items-center justify-between gap-3", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "span",
                    {
                      className: `font-mono text-[11px] ${jsonStatus?.includes("updated") ? "text-blue-400" : "text-slate-400"}`,
                      children: jsonStatus ?? `${pages.length} slides loaded`
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 353,
                      columnNumber: 19
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      onClick: applyJson,
                      className: "flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700",
                      children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-3.5" }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 362,
                          columnNumber: 21
                        }, this),
                        " Apply changes"
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 358,
                      columnNumber: 19
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 352,
                  columnNumber: 17
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 342,
                columnNumber: 15
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 341,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutDashboard, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 371,
                    columnNumber: 19
                  }, this),
                  label: "Visible panels",
                  desc: "Choose which tools appear in the editor sidebar.",
                  trailing: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      onClick: resetPanels,
                      className: "shrink-0 text-[11px] font-medium text-slate-500 underline transition-colors hover:text-slate-800",
                      children: "Reset"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 375,
                      columnNumber: 15
                    },
                    this
                  ),
                  children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: Object.keys(PANEL_LABELS).map((id) => {
                      const on = panels[id];
                      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "button",
                        {
                          onClick: () => togglePanel(id),
                          className: `flex items-center gap-2.5 rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${on ? "border-blue-300 bg-blue-50/70 text-blue-700" : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50"}`,
                          children: [
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                              "span",
                              {
                                className: `grid size-4 shrink-0 place-items-center rounded border transition-colors ${on ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 bg-white"}`,
                                children: on && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-2.5", strokeWidth: 3 }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 401,
                                  columnNumber: 30
                                }, this)
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 396,
                                columnNumber: 21
                              },
                              this
                            ),
                            PANEL_LABELS[id]
                          ]
                        },
                        id,
                        true,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 387,
                          columnNumber: 19
                        },
                        this
                      );
                    }) }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 383,
                      columnNumber: 13
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2.5 text-right font-mono text-[11px] tabular-nums text-slate-400", children: [
                      visibleCount,
                      "/",
                      totalPanels,
                      " visible"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 408,
                      columnNumber: 13
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 370,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(SlidersHorizontal, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 415,
                    columnNumber: 19
                  }, this),
                  label: "Panel motion",
                  desc: "Animation duration, spring stiffness and accessibility.",
                  collapsible: true,
                  defaultOpen: false,
                  trailing: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "button",
                    {
                      onClick: resetMotion,
                      className: "shrink-0 text-[11px] font-medium text-slate-500 underline transition-colors hover:text-slate-800",
                      children: "Reset"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 421,
                      columnNumber: 15
                    },
                    this
                  ),
                  children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-4", children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("label", { className: "block text-xs text-slate-600", children: [
                      "Duration",
                      " ",
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono tabular-nums text-slate-400", children: [
                        panelDurationMs,
                        "ms"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 432,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "input",
                        {
                          type: "range",
                          min: 0,
                          max: 1200,
                          step: 20,
                          value: panelDurationMs,
                          disabled: reduceMotion,
                          onChange: (event) => setPanelDurationMs(+event.target.value),
                          className: "mt-2 w-full accent-blue-600 disabled:opacity-40"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 433,
                          columnNumber: 17
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 430,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("label", { className: "block text-xs text-slate-600", children: [
                      "Spring stiffness",
                      " ",
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono tabular-nums text-slate-400", children: panelStiffness }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 446,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "input",
                        {
                          type: "range",
                          min: 0,
                          max: 100,
                          value: panelStiffness,
                          disabled: reduceMotion,
                          onChange: (event) => setPanelStiffness(+event.target.value),
                          className: "mt-2 w-full accent-blue-600 disabled:opacity-40"
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 447,
                          columnNumber: 17
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 444,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-7 overflow-hidden rounded-md border border-slate-200 bg-slate-100", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "div",
                      {
                        className: "h-full w-1/3 rounded-md bg-blue-600",
                        style: {
                          animation: reduceMotion ? void 0 : `panel-motion-demo ${panelDurationMs}ms ${springEasing(panelStiffness)} both`
                        }
                      },
                      `${panelDurationMs}-${panelStiffness}-${reduceMotion}`,
                      false,
                      {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 458,
                        columnNumber: 17
                      },
                      this
                    ) }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 457,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2.5", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-medium text-slate-700", children: "Reduced motion" }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 470,
                          columnNumber: 19
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-[11px] text-slate-500", children: "Disable panel animations." }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 471,
                          columnNumber: 19
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 469,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        Switch,
                        {
                          on: reduceMotion,
                          label: "Reduced motion",
                          onClick: () => setReduceMotion(!reduceMotion)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 473,
                          columnNumber: 17
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 468,
                      columnNumber: 15
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 429,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 414,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Palette, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 484,
                    columnNumber: 19
                  }, this),
                  label: "Editor theme",
                  desc: "Choose the visual style for the editor chrome.",
                  children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3", children: EDITOR_THEMES.map((theme) => {
                    const on = editorTheme === theme.id;
                    return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "button",
                      {
                        onClick: () => setEditorTheme(theme.id),
                        className: `relative rounded-md border p-3 text-left transition-colors ${on ? "border-blue-400 bg-blue-50/70" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"}`,
                        children: [
                          on && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "absolute right-2.5 top-2.5 grid size-4 place-items-center rounded bg-blue-600 text-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-2.5", strokeWidth: 3 }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 503,
                            columnNumber: 25
                          }, this) }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 502,
                            columnNumber: 23
                          }, this),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "div",
                            {
                              className: `text-xs font-semibold ${on ? "text-blue-700" : "text-slate-700"}`,
                              children: theme.label
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 506,
                              columnNumber: 21
                            },
                            this
                          ),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-0.5 text-[11px] text-slate-500", children: theme.hint }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 511,
                            columnNumber: 21
                          }, this)
                        ]
                      },
                      theme.id,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 492,
                        columnNumber: 19
                      },
                      this
                    );
                  }) }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 488,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 483,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Wallpaper, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 520,
                    columnNumber: 19
                  }, this),
                  label: "Workspace background",
                  desc: "Choose a preset backdrop, solid tint, or upload your own image behind the canvas.",
                  children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WorkspaceBackgroundPicker, {}, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 524,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 519,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Palette, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 529,
                    columnNumber: 19
                  }, this),
                  label: "Appearance & accessibility",
                  desc: "Dark editor chrome, bar colors, liquid glass surfaces, and accessibility checks.",
                  children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-2.5", children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2.5", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-medium text-slate-700", children: "Dark editor" }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 536,
                          columnNumber: 19
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-[11px] text-slate-500", children: "Dark chrome around the slides. Slide content is untouched." }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 537,
                          columnNumber: 19
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 535,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        Switch,
                        {
                          on: editorDark,
                          label: "Dark editor",
                          onClick: () => setEditorDark(!editorDark)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 541,
                          columnNumber: 17
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 534,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2.5", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-medium text-slate-700", children: "Liquid glass for bars" }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 550,
                          columnNumber: 19
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-[11px] text-slate-500", children: "Translucent frosted glass look with soft blur and specular highlights on toolbars, rails, and docks." }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 551,
                          columnNumber: 19
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 549,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        Switch,
                        {
                          on: barLiquidGlass,
                          label: "Liquid glass for bars",
                          onClick: () => setBarLiquidGlass(!barLiquidGlass)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 556,
                          columnNumber: 17
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 548,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-3", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-medium text-slate-700", children: "Bar color" }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 566,
                            columnNumber: 21
                          }, this),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-[11px] text-slate-500", children: "Customize the surface tint of top, side, and floating editor bars." }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 567,
                            columnNumber: 21
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 565,
                          columnNumber: 19
                        }, this),
                        (barColor !== null || barLiquidGlass) && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                          "button",
                          {
                            type: "button",
                            onClick: resetBarAppearance,
                            className: "text-[11px] font-medium text-slate-500 underline transition-colors hover:text-slate-800",
                            children: "Reset bars"
                          },
                          void 0,
                          false,
                          {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 572,
                            columnNumber: 21
                          },
                          this
                        )
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 564,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-2.5 flex flex-wrap items-center gap-2", children: [
                        BAR_COLOR_PRESETS.map((preset) => {
                          const active = barColor === preset.value;
                          return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "button",
                            {
                              type: "button",
                              onClick: () => setBarColor(preset.value),
                              title: preset.label,
                              "aria-label": `Bar color: ${preset.label}`,
                              "aria-pressed": active,
                              className: `flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-colors ${active ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600/20" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`,
                              children: [
                                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                                  "span",
                                  {
                                    className: "size-3.5 shrink-0 rounded border border-slate-300",
                                    style: {
                                      background: preset.value ?? (editorDark ? "linear-gradient(135deg,#101a2e 50%,#ffffff 50%)" : "linear-gradient(135deg,#ffffff 50%,#e2e8f0 50%)")
                                    }
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                    lineNumber: 598,
                                    columnNumber: 25
                                  },
                                  this
                                ),
                                preset.value === null && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Auto" }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 608,
                                  columnNumber: 51
                                }, this)
                              ]
                            },
                            preset.label,
                            true,
                            {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 585,
                              columnNumber: 23
                            },
                            this
                          );
                        }),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                          "label",
                          {
                            className: "flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-300",
                            title: "Pick custom bar color",
                            children: [
                              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                                "input",
                                {
                                  type: "color",
                                  value: barColor ?? (editorDark ? "#101a2e" : "#ffffff"),
                                  onChange: (e) => setBarColor(e.target.value),
                                  "aria-label": "Custom bar color",
                                  className: "size-4 cursor-pointer rounded border-0 bg-transparent p-0"
                                },
                                void 0,
                                false,
                                {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 616,
                                  columnNumber: 21
                                },
                                this
                              ),
                              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-[10px] text-slate-500", children: barColor ?? "Custom" }, void 0, false, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 623,
                                columnNumber: 21
                              }, this)
                            ]
                          },
                          void 0,
                          true,
                          {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 612,
                            columnNumber: 19
                          },
                          this
                        )
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 581,
                        columnNumber: 17
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 563,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2.5", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-medium text-slate-700", children: "Accessibility checker" }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 632,
                          columnNumber: 19
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-[11px] text-slate-500", children: "Flags low-contrast text, small fonts and off-canvas elements on the current slide." }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 633,
                          columnNumber: 19
                        }, this)
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 631,
                        columnNumber: 17
                      }, this),
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        Switch,
                        {
                          on: a11yCheck,
                          label: "Accessibility checker",
                          onClick: () => setA11yCheck(!a11yCheck)
                        },
                        void 0,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 638,
                          columnNumber: 17
                        },
                        this
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 630,
                      columnNumber: 15
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 533,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 528,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MonitorOff, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 649,
                    columnNumber: 19
                  }, this),
                  label: "Present mode display",
                  desc: "Control which presenter overlays appear while presenting (or press H anytime for clean screen).",
                  children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-2.5", children: [
                    {
                      title: "Hide presenter toolbar",
                      desc: "Hide the bottom-left presenter controls bar (press H or hover bottom-left to reveal).",
                      on: presentHideHud,
                      toggle: () => setPresentHideHud(!presentHideHud)
                    },
                    {
                      title: "Hide 3D Stage button",
                      desc: "Hide the bottom-right 3D Stage launcher (still accessible with key 3).",
                      on: presentHide3dButton,
                      toggle: () => setPresentHide3dButton(!presentHide3dButton)
                    },
                    {
                      title: "Hide slide number counter",
                      desc: "Hide the 1/N slide counter inside presentation controls.",
                      on: presentHideSlideCounter,
                      toggle: () => setPresentHideSlideCounter(!presentHideSlideCounter)
                    },
                    {
                      title: "Auto-hide controls when idle",
                      desc: "Fade out presenter controls and cursor after a short pause in movement.",
                      on: presentAutoHideHud,
                      toggle: () => setPresentAutoHideHud(!presentAutoHideHud)
                    },
                    {
                      title: "Hide ink annotations",
                      desc: "Temporarily hide live ink drawings on slides without erasing them.",
                      on: presentHideInk,
                      toggle: () => setPresentHideInk(!presentHideInk)
                    }
                  ].map((item) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    "div",
                    {
                      className: "flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2.5",
                      children: [
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-medium text-slate-700", children: item.title }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 691,
                            columnNumber: 21
                          }, this),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-[11px] text-slate-500", children: item.desc }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 692,
                            columnNumber: 21
                          }, this)
                        ] }, void 0, true, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 690,
                          columnNumber: 19
                        }, this),
                        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Switch, { on: item.on, label: item.title, onClick: item.toggle }, void 0, false, {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 694,
                          columnNumber: 19
                        }, this)
                      ]
                    },
                    item.title,
                    true,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 686,
                      columnNumber: 17
                    },
                    this
                  )) }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 653,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 648,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Volume2, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 702,
                    columnNumber: 19
                  }, this),
                  label: "Slide sound effects",
                  desc: "Play a short, subtle audio cue whenever a slide transition begins.",
                  trailing: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                    Switch,
                    {
                      on: transitionSound,
                      label: "Slide sound effects",
                      onClick: () => {
                        const next = !transitionSound;
                        setTransitionSound(next);
                        if (next) playTransitionSound({ force: true, style: transitionSoundStyle });
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 706,
                      columnNumber: 15
                    },
                    this
                  ),
                  children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: [
                      { id: "whoosh", label: "Soft whoosh" },
                      { id: "click", label: "Subtle click" }
                    ].map((opt) => {
                      const active = transitionSoundStyle === opt.id;
                      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "button",
                        {
                          type: "button",
                          disabled: !transitionSound,
                          onClick: () => {
                            setTransitionSoundStyle(opt.id);
                            playTransitionSound({ force: true, style: opt.id });
                          },
                          className: `rounded-md border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-45 ${active ? "border-blue-600 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`,
                          children: opt.label
                        },
                        opt.id,
                        false,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 727,
                          columnNumber: 21
                        },
                        this
                      );
                    }) }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 718,
                      columnNumber: 15
                    }, this),
                    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "button",
                      {
                        type: "button",
                        onClick: () => playTransitionSound({ force: true, style: transitionSoundStyle }),
                        className: "flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900",
                        children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Volume2, { className: "size-3.5" }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 751,
                            columnNumber: 17
                          }, this),
                          "Test sound"
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 746,
                        columnNumber: 15
                      },
                      this
                    )
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 717,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 701,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link2, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 759,
                    columnNumber: 19
                  }, this),
                  label: "Private share links",
                  desc: !user ? "Sign in to manage your private links." : "Anyone holding a link can view the deck. Revoking deletes the link instantly.",
                  children: [
                    !user ? null : shareLinks === null ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-1 flex items-center gap-2 text-xs text-slate-400", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3 animate-spin" }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 769,
                        columnNumber: 17
                      }, this),
                      " Loading…"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 768,
                      columnNumber: 15
                    }, this) : shareLinks.length === 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: help, children: "No private links yet. Create one from the share menu of a saved design." }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 772,
                      columnNumber: 15
                    }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("ul", { className: "space-y-2", children: shareLinks.map((link) => {
                      const url = shareUrlFor(link);
                      return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                        "li",
                        {
                          className: "flex items-center gap-3 rounded-md border border-slate-200 bg-white p-2.5 transition-colors hover:border-slate-300",
                          children: [
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid size-10 shrink-0 place-items-center rounded bg-slate-100 text-slate-500", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link2, { className: "size-4" }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 785,
                              columnNumber: 25
                            }, this) }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 784,
                              columnNumber: 23
                            }, this),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0 flex-1", children: [
                              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "truncate text-xs font-medium text-slate-800", children: link.design_name ?? "Deleted design" }, void 0, false, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 788,
                                columnNumber: 25
                              }, this),
                              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "truncate font-mono text-[10px] text-slate-400", title: url, children: url }, void 0, false, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 791,
                                columnNumber: 25
                              }, this),
                              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-[11px] tabular-nums text-slate-400", children: [
                                "Created ",
                                formatUtcDate(link.created_at)
                              ] }, void 0, true, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 794,
                                columnNumber: 25
                              }, this)
                            ] }, void 0, true, {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 787,
                              columnNumber: 23
                            }, this),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                              "button",
                              {
                                onClick: () => copyShare(link),
                                disabled: shareBusy === link.id,
                                className: "grid size-8 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700",
                                "aria-label": `Copy link for ${link.design_name ?? "deleted design"}`,
                                title: "Copy link",
                                children: copiedLinkId === link.id ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-3.5 text-blue-600" }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 806,
                                  columnNumber: 27
                                }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Copy, { className: "size-3.5" }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 808,
                                  columnNumber: 27
                                }, this)
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 798,
                                columnNumber: 23
                              },
                              this
                            ),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                              "a",
                              {
                                href: url,
                                target: "_blank",
                                rel: "noreferrer",
                                className: "grid size-8 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700",
                                "aria-label": `Open link for ${link.design_name ?? "deleted design"}`,
                                title: "Open link",
                                children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ExternalLink, { className: "size-3.5" }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 819,
                                  columnNumber: 25
                                }, this)
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 811,
                                columnNumber: 23
                              },
                              this
                            ),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                              "button",
                              {
                                onClick: () => removeShare(link),
                                disabled: shareBusy === link.id,
                                className: "grid size-8 place-items-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600",
                                "aria-label": `Revoke link for ${link.design_name ?? "deleted design"}`,
                                title: "Revoke link",
                                children: shareBusy === link.id ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3.5 animate-spin" }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 829,
                                  columnNumber: 27
                                }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Trash2, { className: "size-3.5" }, void 0, false, {
                                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                  lineNumber: 831,
                                  columnNumber: 27
                                }, this)
                              },
                              void 0,
                              false,
                              {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 821,
                                columnNumber: 23
                              },
                              this
                            )
                          ]
                        },
                        link.id,
                        true,
                        {
                          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                          lineNumber: 780,
                          columnNumber: 21
                        },
                        this
                      );
                    }) }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 776,
                      columnNumber: 15
                    }, this),
                    shareError && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3 text-xs text-rose-600", children: shareError }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 839,
                      columnNumber: 28
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 758,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Section,
                {
                  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Globe, { className: "size-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                    lineNumber: 844,
                    columnNumber: 19
                  }, this),
                  label: "My published templates",
                  desc: !user ? "Sign in to manage your templates." : void 0,
                  children: [
                    !user ? null : templates === null ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-1 flex items-center gap-2 text-xs text-slate-400", children: [
                      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3 animate-spin" }, void 0, false, {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 850,
                        columnNumber: 17
                      }, this),
                      " Loading…"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 849,
                      columnNumber: 15
                    }, this) : templates.length === 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: help, children: "You haven't published any templates yet." }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 853,
                      columnNumber: 15
                    }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("ul", { className: "space-y-2", children: templates.map((template) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                      "li",
                      {
                        className: "flex items-center gap-3 rounded-md border border-slate-200 bg-white p-2.5 transition-colors hover:border-slate-300",
                        children: [
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "size-10 shrink-0 overflow-hidden rounded bg-slate-100", children: template.thumbnail && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "img",
                            {
                              src: template.thumbnail,
                              alt: "",
                              className: "h-full w-full object-cover"
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 863,
                              columnNumber: 25
                            },
                            this
                          ) }, void 0, false, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 861,
                            columnNumber: 21
                          }, this),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0 flex-1", children: [
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "truncate text-xs font-medium text-slate-800", children: template.name }, void 0, false, {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 871,
                              columnNumber: 23
                            }, this),
                            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-[11px] tabular-nums text-slate-400", children: [
                              formatUtcDate(template.created_at),
                              " · ",
                              template.pages?.length ?? 0,
                              " slides"
                            ] }, void 0, true, {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 874,
                              columnNumber: 23
                            }, this)
                          ] }, void 0, true, {
                            fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                            lineNumber: 870,
                            columnNumber: 21
                          }, this),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "button",
                            {
                              onClick: () => rename(template),
                              disabled: busy === template.id,
                              className: "grid size-8 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700",
                              "aria-label": `Rename ${template.name}`,
                              children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Pencil, { className: "size-3.5" }, void 0, false, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 884,
                                columnNumber: 23
                              }, this)
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 878,
                              columnNumber: 21
                            },
                            this
                          ),
                          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                            "button",
                            {
                              onClick: () => remove(template),
                              disabled: busy === template.id,
                              className: "grid size-8 place-items-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600",
                              "aria-label": `Unpublish ${template.name}`,
                              children: busy === template.id ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3.5 animate-spin" }, void 0, false, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 893,
                                columnNumber: 25
                              }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Trash2, { className: "size-3.5" }, void 0, false, {
                                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                                lineNumber: 895,
                                columnNumber: 25
                              }, this)
                            },
                            void 0,
                            false,
                            {
                              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                              lineNumber: 886,
                              columnNumber: 21
                            },
                            this
                          )
                        ]
                      },
                      template.id,
                      true,
                      {
                        fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                        lineNumber: 857,
                        columnNumber: 19
                      },
                      this
                    )) }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 855,
                      columnNumber: 15
                    }, this),
                    error && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3 text-xs text-rose-600", children: error }, void 0, false, {
                      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                      lineNumber: 902,
                      columnNumber: 23
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 843,
                  columnNumber: 11
                },
                this
              ),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "flex flex-wrap gap-4 border-t border-slate-200 pt-4 text-xs", children: [
                { to: "/marketplace", label: "Marketplace" },
                { to: "/license", label: "License" },
                { to: "/privacypolicy", label: "Privacy policy" }
              ].map((link) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
                Link,
                {
                  to: link.to,
                  onClick: onClose,
                  className: "font-medium text-slate-500 transition-colors hover:text-slate-900",
                  children: link.label
                },
                link.to,
                false,
                {
                  fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                  lineNumber: 912,
                  columnNumber: 15
                },
                this
              )) }, void 0, false, {
                fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
                lineNumber: 906,
                columnNumber: 11
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
              lineNumber: 322,
              columnNumber: 9
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
          lineNumber: 293,
          columnNumber: 7
        },
        this
      )
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/editor/SettingsDialog.tsx",
      lineNumber: 289,
      columnNumber: 5
    },
    this
  );
}
export {
  MAX_IMAGE_DATA_URL_LENGTH as M,
  SettingsDialog as S,
  WorkspaceBackgroundLayer as W,
  WorkspaceBackgroundPicker as a,
  prepareImage as p
};
