import { e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as ArrowLeft, B as BookOpen, bY as Zap, aV as Sparkles, aD as MonitorPlay, af as LayoutGrid, j as Shapes, aK as Puzzle, bT as Scissors, bl as Command, f1 as Braces, dO as Keyboard, w as WandSparkles, M as Moon, aT as FileUp, aJ as Presentation, f2 as Plug, h as Share2, ex as CircleQuestionMark, T as Type, I as Image, ba as Camera, m as Layers, n as Palette, o as Folder, ad as ChevronRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
const SECTIONS = [{
  id: "getting-started",
  label: "Getting started",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Sparkles, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 6,
    columnNumber: 9
  }, void 0)
}, {
  id: "formats",
  label: "Canvas formats",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MonitorPlay, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 10,
    columnNumber: 9
  }, void 0)
}, {
  id: "panels",
  label: "Panels",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 14,
    columnNumber: 9
  }, void 0)
}, {
  id: "elements",
  label: "Elements",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Shapes, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 18,
    columnNumber: 9
  }, void 0)
}, {
  id: "plugins",
  label: "Plugins & packs",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Puzzle, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 22,
    columnNumber: 9
  }, void 0)
}, {
  id: "rotoscope",
  label: "Rotoscope",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Scissors, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 26,
    columnNumber: 9
  }, void 0)
}, {
  id: "palette",
  label: "Command palette",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Command, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 30,
    columnNumber: 9
  }, void 0)
}, {
  id: "ai",
  label: "AI slideshow JSON",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Braces, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 34,
    columnNumber: 9
  }, void 0)
}, {
  id: "agent",
  label: "AI Slide Agent",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Sparkles, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 38,
    columnNumber: 9
  }, void 0)
}, {
  id: "shortcuts",
  label: "Shortcuts",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Keyboard, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 42,
    columnNumber: 9
  }, void 0)
}, {
  id: "effects",
  label: "Effects & motion",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WandSparkles, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 46,
    columnNumber: 9
  }, void 0)
}, {
  id: "accessibility",
  label: "Dark mode & a11y",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Moon, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 50,
    columnNumber: 9
  }, void 0)
}, {
  id: "publishing",
  label: "Publishing & sharing",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Share2, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 54,
    columnNumber: 9
  }, void 0)
}, {
  id: "faq",
  label: "FAQ",
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CircleQuestionMark, { className: "size-3.5" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 58,
    columnNumber: 9
  }, void 0)
}];
const PANELS = [{
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 61,
    columnNumber: 9
  }, void 0),
  name: "Home",
  desc: "Community templates and starter decks, loaded in one click."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Type, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 65,
    columnNumber: 9
  }, void 0),
  name: "Text",
  desc: "Titles, headings and paragraphs, with custom fonts."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Shapes, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 69,
    columnNumber: 9
  }, void 0),
  name: "Elements",
  desc: "Shapes, icons, charts, tables, quizzes, buttons and more."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Image, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 73,
    columnNumber: 9
  }, void 0),
  name: "Library",
  desc: "Searchable stock photos and illustrations."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Camera, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 77,
    columnNumber: 9
  }, void 0),
  name: "Media",
  desc: "Upload your own photos, videos and audio, or record your screen and webcam."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Layers, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 81,
    columnNumber: 9
  }, void 0),
  name: "Presets",
  desc: "Ready-made widgets, whole-slide blocks and layout presets."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Palette, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 85,
    columnNumber: 9
  }, void 0),
  name: "Design",
  desc: "Colors, background presets, multi-stop gradients, brand kit, canvas size, magic resize and speaker notes."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Layers, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 89,
    columnNumber: 9
  }, void 0),
  name: "Layers",
  desc: "Select, reorder, hide, lock and multi-select elements on the current slide."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Folder, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 93,
    columnNumber: 9
  }, void 0),
  name: "Projects",
  desc: "Open and manage your saved designs."
}, {
  icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Sparkles, { className: "size-4" }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 97,
    columnNumber: 9
  }, void 0),
  name: "Agent",
  desc: "Chat with the AI Slide Agent to generate or redesign slides on your canvas."
}];
const ELEMENTS = [["Text", "Inline-editable titles and paragraphs, with fonts, transforms, typewriter and count-up animations, masks."], ["Shapes", "Seventy-six vector shapes in six searchable categories (Basics, Arrows & Flow, Callouts, Stars & Nature, Cyber and Decorative), with five insert styles, plus fills, gradients, strokes and visual effects."], ["Icons", "A searchable icon library, recolorable per element, with animated icons."], ["Images", "Crop, shape masks, one-click remove background and rotoscope cutouts, plus filters including glitch, pixelate and posterize."], ["Photo grids", "Photo and illustration grids where any cell can be swapped for a video."], ["Whole-slide blocks", "Full-canvas blocks (cover, agenda, section, closing) you fill in a single pass."], ["Video & audio", "Trim window, playback speed, loop and a custom poster frame, straight on the slide."], ["Charts", "Bar, line, area, pie and donut charts, with a data editor in the inspector (type, style pack, title, data points and options)."], ["Tables", "Styled grids with headers, zebra rows and per-style recipes."], ["Quizzes & polls", "Right-or-wrong quizzes (re-skinned by the UI style pack), and live polls synced via Supabase Realtime, with a QR code so the audience votes from their phone."], ["Interactive widgets", "Live clocks, timers, stopwatches, counters, ratings, tabs and toggles that keep running during the presentation."], ["QR codes", "A standalone QR element with editable colors and styling, ready to place on any slide."], ["Buttons", "Open a link or jump to any slide during a presentation."], ["UI components", "Twenty-four kinds (cards, terminals, phones...) in thirteen style packs."], ["FlowCraft diagrams", "Sixteen diagram types: flows, structures, networks and layouts, with per-style gradients and group restyling."], ["Embeds", "YouTube, Vimeo, Spotify, SoundCloud, Google Maps and Figma links become embeds automatically."]];
const SHORTCUTS = [["Ctrl K", "Toggle the command palette"], ["Ctrl Z", "Undo (Ctrl Shift Z redoes)"], ["Ctrl C / V", "Copy and paste the selection"], ["Ctrl D", "Duplicate the selection"], ["Del", "Delete the selection"], ["Ctrl F", "Find and replace across the whole deck"], ["Arrows", "Nudge the selection (Shift = 10 px steps)"], ["Shift Click", "Add an element to the selection"], ["Double-click", "Edit a text element inline"], ["Alt (while dragging)", "Temporarily bypass snapping"], ["Wheel", "Scroll the workspace"], ["Ctrl Wheel", "Zoom the canvas"], ["Esc", "Unpin the sidebar, close menus and dialogs"]];
function Wiki() {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-h-screen bg-white text-slate-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-6 rounded-lg object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 110,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 111,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 109,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-slate-300", children: "/" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 113,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-500", children: "Wiki" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 114,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 108,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/marketplace", className: "hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex", children: "Marketplace" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 117,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/mcp-guide", className: "hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex", children: "MCP guide" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 120,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowLeft, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 124,
            columnNumber: 15
          }, this),
          " Back to editor"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 123,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 116,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 107,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 106,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("header", { className: "border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto max-w-6xl px-6 py-10 sm:py-12", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-12 shrink-0 place-items-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(BookOpen, { className: "size-5" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 135,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 134,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs font-semibold text-blue-600", children: "Documentation" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 138,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl", children: "DiapoLab Wiki" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 139,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 137,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 133,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-4 max-w-2xl text-sm leading-relaxed text-slate-600", children: "Everything you need to build decks fast: the AI Slide Agent, formats, panels, elements, motion, audio, rotoscope cutouts, shortcuts, effects, dark mode, and how to share your work with the community." }, void 0, false, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 144,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 132,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 131,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex max-w-6xl gap-10 px-6 py-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("aside", { className: "sticky top-20 hidden h-fit w-52 shrink-0 flex-col gap-0.5 lg:flex", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mb-2 px-3 text-xs font-semibold text-slate-500", children: "On this page" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 155,
          columnNumber: 11
        }, this),
        SECTIONS.map((s) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("a", { href: `#${s.id}`, className: "flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-blue-600", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-slate-400", children: s.icon }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 157,
            columnNumber: 15
          }, this),
          s.label
        ] }, s.id, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 156,
          columnNumber: 30
        }, this))
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 154,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "min-w-0 flex-1 space-y-6", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "getting-started", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Sparkles, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 164,
          columnNumber: 47
        }, this), kicker: "Basics", title: "Getting started", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "The first time you open the editor, a welcome dialog walks you through three quick choices: your canvas format, whether to start from a public template, and which panel to open first. Prefer to explore on your own? Hit ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("em", { children: "Skip" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 168,
              columnNumber: 65
            }, this),
            ". You can always pick a template later from the ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Home" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 169,
              columnNumber: 39
            }, this),
            " panel, a format from",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Design" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 170,
              columnNumber: 15
            }, this),
            ", and your saved designs from ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Projects" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 170,
              columnNumber: 68
            }, this),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 165,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Name your deck in the toolbar, and press ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Save" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 173,
              columnNumber: 56
            }, this),
            " to store it in your account once you are signed in. The ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "History" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 174,
              columnNumber: 51
            }, this),
            " button in the bottom dock snapshots versions of your deck so you can go back to any of them."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 172,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Callout, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Zap, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 177,
            columnNumber: 28
          }, this), children: [
            "The fastest route to a finished deck: load a template from Home, restyle it with the Design panel and the brand kit, then hit ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Present" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 179,
              columnNumber: 56
            }, this),
            " in the toolbar."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 177,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Each slide can also carry ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "speaker notes" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 182,
              columnNumber: 41
            }, this),
            ", written in the",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Speaker notes" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 183,
              columnNumber: 15
            }, this),
            " section of the Design panel. They are saved with the slide, never rendered on the canvas, and show up in ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "presenter view" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 184,
              columnNumber: 67
            }, this),
            " ",
            "next to the timer and a preview of the next slide, and each slide thumbnail can show a badge when it carries notes, so nothing gets lost while you rehearse."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 181,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Two more helpers live in the pages bar: the ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "slide grid" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 189,
              columnNumber: 59
            }, this),
            " button opens an overview of every slide, so you can jump anywhere or reorder the deck at a glance, and the ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "eye" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 191,
              columnNumber: 23
            }, this),
            " toggle on any slide hides it from the presentation — the deck keeps it while editing, but the audience never sees it during Present."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 188,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Individual ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "elements" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 195,
              columnNumber: 26
            }, this),
            " can be hidden from the presentation too, using the same ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Hide in presentation" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 196,
              columnNumber: 24
            }, this),
            " action from the element menu: handy for off-slide staging areas or helper notes."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 194,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 164,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "formats", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MonitorPlay, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 201,
          columnNumber: 39
        }, this), kicker: "Canvas", title: "Canvas formats", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Pick the right canvas for the job. You can change the size at any time from",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Design" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 204,
              columnNumber: 15
            }, this),
            ": magic resize re-flows every slide to the new proportions, keeping the composition and scaling type along the way."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 202,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("ul", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: "• Slide 16:9 — 1920×1080, the default for decks" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 208,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: "• Landscape — 1920×1080" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 209,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: "• Square — 1080×1080, for feed posts" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 210,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: "• Story — 1080×1920, vertical social format" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 211,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: "• Post 4:5 — 1080×1350" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 212,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: "• A4 — 1240×1754, for print" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 213,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 207,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 201,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "panels", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 217,
          columnNumber: 38
        }, this), kicker: "Sidebar", title: "Panels", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Hover the left rail to open the sidebar, or click a tool to pin it open. Each tool is a panel with its own job. Hide or show panels in",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Settings → Visible panels" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 221,
              columnNumber: 15
            }, this),
            ", and press ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Esc" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 221,
              columnNumber: 69
            }, this),
            " to unpin. Use the",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Layers" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 222,
              columnNumber: 15
            }, this),
            " panel under Design to toggle visibility, lock, reorder and multi-select elements."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 218,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-4 grid gap-3 sm:grid-cols-2", children: PANELS.map((p) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:border-slate-300", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700", children: p.icon }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 227,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-semibold text-slate-900", children: p.name }, void 0, false, {
                fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
                lineNumber: 231,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-0.5 text-xs leading-relaxed text-slate-500", children: p.desc }, void 0, false, {
                fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
                lineNumber: 232,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 230,
              columnNumber: 19
            }, this)
          ] }, p.name, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 226,
            columnNumber: 32
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 225,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 217,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "elements", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Shapes, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 238,
          columnNumber: 40
        }, this), kicker: "Insert", title: "Elements", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Everything that can live on a slide. Insert them from the panels or the command palette, then style each one in the inspector on the right. Align and distribute actions work on a single element or a multi-selection, and smart snapping keeps everything on the grid (hold ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Alt" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 243,
              columnNumber: 44
            }, this),
            " to bypass it while dragging). To tidy a crowded slide, use ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Auto-arrange" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 244,
              columnNumber: 34
            }, this),
            " in the Design panel:",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Smart auto" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 245,
              columnNumber: 15
            }, this),
            ", ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Balanced grid" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 245,
              columnNumber: 44
            }, this),
            ", ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Row flow" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 245,
              columnNumber: 76
            }, this),
            " ",
            "or ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Column flow" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 246,
              columnNumber: 18
            }, this),
            " places your selection (or every unlocked element on the slide) without overlaps, with an auto-fit for oversized items."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 239,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-4 grid gap-3 sm:grid-cols-2", children: ELEMENTS.map(([name, desc]) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:border-slate-300", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "text-xs font-semibold text-slate-900", children: name }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 251,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-1 text-xs leading-relaxed text-slate-500", children: desc }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 252,
              columnNumber: 19
            }, this)
          ] }, name, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 250,
            columnNumber: 47
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 249,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 238,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "plugins", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Puzzle, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 257,
          columnNumber: 39
        }, this), kicker: "Extend", title: "Plugins & widget packs", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Plugins extend the editor with ready-made widgets and mini-apps. Four ships built in — you never have to install them: ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Widget packs" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 260,
              columnNumber: 47
            }, this),
            " (glitch, terminal, digital, glass and modern text and shape groups that drop on the canvas as one grouped block), ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Paint" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 262,
              columnNumber: 23
            }, this),
            " (a drawing studio: brush, shapes, arrows),",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Video" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 263,
              columnNumber: 15
            }, this),
            " (upload, trim and insert clips) and ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "AI Search" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 263,
              columnNumber: 74
            }, this),
            " ",
            "(web search with sourced results from Context.dev)."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 258,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "You can also plug in your own: the plugin formats are small pieces of JavaScript —",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { children: [
              "diapolabPlugin(",
              "{ name, apps, widgets }",
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 268,
              columnNumber: 15
            }, this),
            ",",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { children: [
              "diapolabApp(",
              "{ name, apps }",
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 269,
              columnNumber: 15
            }, this),
            " for apps only, or",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { children: [
              "diapolabPack(",
              "{ name, widgets }",
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 270,
              columnNumber: 15
            }, this),
            " for widget packs only. Import the code from the Components panel or the command palette, then enable, disable or remove each plugin. Apps of type ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "runtime" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 272,
              columnNumber: 41
            }, this),
            " run your HTML in a sandboxed iframe with a tiny ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { children: "diapolab.insert()" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 273,
              columnNumber: 27
            }, this),
            " API that places elements on the slide, and any imported plugin can be exported back to portable code to share or publish it."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 266,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Callout, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Zap, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 276,
            columnNumber: 28
          }, this), children: "Plugin widgets behave like native elements: they are restyled by the inspector, group as one block, and can be saved inside any deck." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 276,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 257,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "rotoscope", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Scissors, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 282,
          columnNumber: 41
        }, this), kicker: "Images", title: "Rotoscope & cutouts", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Select an image and open the ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "rotoscope editor" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 284,
              columnNumber: 44
            }, this),
            " from the inspector to cut a subject out of its background. Paint over the areas to hide with the erase/restore brushes, or switch to ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Outline (points)" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 286,
              columnNumber: 51
            }, this),
            " mode and click point by point around the subject, then close the shape. The tinted overlay shows exactly what will be hidden, and you choose whether the outlined shape is kept or masked out."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 283,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "The cutout is stored as a ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "non-destructive mask" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 292,
              columnNumber: 41
            }, this),
            " on the element: the original image is never modified, and you can reopen the editor at any time to refine the mask."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 291,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Callout, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Zap, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 296,
            columnNumber: 28
          }, this), children: "For a quick cutout, start from Outline mode and click a point every few pixels around the subject; undo a point with the step-back button." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 296,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 282,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "palette", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Command, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 302,
          columnNumber: 39
        }, this), kicker: "Power tool", title: "Command palette", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
          "Press ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Ctrl" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 304,
            columnNumber: 21
          }, this),
          " + ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "K" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 304,
            columnNumber: 39
          }, this),
          " anywhere in the editor to open the command palette. It fuzzy-searches across actions, insertions, shortcuts, feature guides, add-on widgets and links, and remembers your recent commands. Type “insert chart”, “group”, or “undo”, navigate with the arrow keys, run with ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "↵" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 307,
            columnNumber: 74
          }, this),
          ", close with",
          " ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Esc" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 308,
            columnNumber: 15
          }, this),
          "."
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 303,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 302,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "ai", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Braces, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 312,
          columnNumber: 34
        }, this), kicker: "For LLMs", title: "Generate slideshows with AI", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: "Give an LLM the editor contract below, then ask it to return only valid JSON. The example shows the shape of a complete deck: canvas settings, pages, and elements with position, size, styling, and content. Pages can also set a background, a transition and presenter notes, and elements cover the whole catalog above: shapes, images, text, charts, tables, quizzes, buttons, UI components and embeds. Keep element types and properties consistent with the example so the result can be imported safely as a .json design." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 313,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-800 px-4 py-2.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-xs font-semibold text-blue-300", children: "slideshow.json" }, void 0, false, {
                fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
                lineNumber: 324,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs text-slate-400", children: "Starter contract" }, void 0, false, {
                fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
                lineNumber: 327,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 323,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("pre", { className: "overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-slate-200", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { children: `{
  "title": "Product launch",
  "canvas": { "width": 1920, "height": 1080, "format": "16:9" },
  "pages": [
    {
      "id": "page-1",
      "background": "#F8FAFC",
      "elements": [
        {
          "id": "title-1", "type": "text",
          "x": 140, "y": 180, "width": 1100, "height": 150,
          "text": "Ship better ideas",
          "fontSize": 76, "fontFamily": "Inter", "fontWeight": 700,
          "color": "#0F172A", "align": "left"
        },
        {
          "id": "hero-1", "type": "shape",
          "shape": "roundedRect", "x": 140, "y": 390,
          "width": 720, "height": 280, "fill": "#2563EB",
          "radius": 24, "opacity": 1
        },
        {
          "id": "image-1", "type": "image",
          "src": "https://images.unsplash.com/photo-example",
          "x": 980, "y": 180, "width": 720, "height": 490,
          "fit": "cover", "radius": 24
        }
      ]
    }
  ]
}` }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 330,
              columnNumber: 17
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 329,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 322,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Callout, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Braces, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 363,
            columnNumber: 28
          }, this), children: "Prompt pattern: “Create a 5-page investor pitch about [topic]. Return only JSON matching the DiapoLab slideshow contract. Use unique ids, a 1920×1080 canvas, and keep every element inside the page bounds.”" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 363,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 312,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "agent", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Sparkles, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 370,
          columnNumber: 37
        }, this), kicker: "AI", title: "AI Slide Agent", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "The ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "AI Slide Agent" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 372,
              columnNumber: 19
            }, this),
            " panel (in the sidebar, powered by Gemini) turns plain-language requests into finished slides: describe a deck, a single slide, charts, tables or edits, and it plans the layout and builds native, fully editable elements directly on your canvas — text, shapes, icons, charts, tables, UI components and buttons. It can see your current deck structure and brand kit, so new slides stay consistent with the rest of the presentation."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 371,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Choose how the agent applies its work with the action mode: ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Auto" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 380,
              columnNumber: 75
            }, this),
            " ",
            "decides the best operation, ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Add" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 381,
              columnNumber: 43
            }, this),
            " inserts slides after the current one,",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Slide" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 382,
              columnNumber: 15
            }, this),
            " rebuilds the current slide, and ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Deck" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 382,
              columnNumber: 70
            }, this),
            " creates a whole new deck. Pick a slide count (Auto, 1, 3, 5 or 7) and a visual style — Minimal, Editorial, Midnight, Aurora, Cyber, Glass, Nordic or Sunset — or leave both on Auto to match the topic and brand kit."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 379,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Each reply shows a summary, the plan steps it executed, and every slide it touched as a button that jumps straight to it. Follow-up suggestion chips continue the conversation (“add speaker notes”, “make the headline bolder”), the conversation remembers previous turns, and ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Undo last" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 391,
              columnNumber: 45
            }, this),
            " reverts the agent's most recent change with one click."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 387,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Callout, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Zap, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 394,
            columnNumber: 28
          }, this), children: "Not sure where to start? The panel's quick starts build a startup pitch deck, a KPI chart slide, a pricing comparison table or redesign the current slide in one click." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 394,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 370,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "shortcuts", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Keyboard, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 400,
          columnNumber: 41
        }, this), kicker: "Speed", title: "Shortcuts", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white", children: SHORTCUTS.map(([keys, label]) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-3 px-4 py-2.5", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-700", children: label }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 403,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: keys }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 404,
              columnNumber: 19
            }, this)
          ] }, keys, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 402,
            columnNumber: 49
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 401,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "While presenting:" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 408,
              columnNumber: 15
            }, this),
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "←" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 408,
              columnNumber: 50
            }, this),
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "→" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 408,
              columnNumber: 63
            }, this),
            " or ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Space" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 408,
              columnNumber: 79
            }, this),
            " ",
            "navigate slides, ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "1" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 409,
              columnNumber: 32
            }, this),
            "–",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "9" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 409,
              columnNumber: 45
            }, this),
            " jump to a slide, ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "P" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 409,
              columnNumber: 75
            }, this),
            " toggles the presenter view (notes, timer and next slide), ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "R" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 410,
              columnNumber: 61
            }, this),
            " replays the slide animations, and ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Esc" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 411,
              columnNumber: 31
            }, this),
            " leaves the presentation."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 407,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Presenter toolkit:" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 414,
              columnNumber: 15
            }, this),
            " the presentation HUD doubles as a live annotation layer. ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "L" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 415,
              columnNumber: 22
            }, this),
            " turns the cursor into a ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "laser pointer" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 415,
              columnNumber: 59
            }, this),
            " with a glowing trail, ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "D" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 416,
              columnNumber: 30
            }, this),
            " lets you ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "draw ink" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 416,
              columnNumber: 52
            }, this),
            " directly on the slide (pick a pen color from the palette, and press ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "C" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 417,
              columnNumber: 61
            }, this),
            " to wipe it clean),",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "B" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 418,
              columnNumber: 15
            }, this),
            " / ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "W" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 418,
              columnNumber: 30
            }, this),
            " drop a ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "black or white curtain" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 418,
              columnNumber: 50
            }, this),
            " over the stage so you can pause the projection, and ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "G" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 419,
              columnNumber: 58
            }, this),
            " opens the full",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "slide overview grid" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 420,
              columnNumber: 15
            }, this),
            ", just like in the editor."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 413,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3", children: [
            "The same HUD can ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "auto-play" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 423,
              columnNumber: 32
            }, this),
            " the deck: set the interval in seconds, toggle looping, and the presentation advances on its own while respecting hidden slides. Settings gathers the matching display options: auto-hide the controls and cursor after inactivity, hide the ink annotations, the 3D stage button or the slide counter, for a cleaner broadcast."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 422,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 400,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "effects", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WandSparkles, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 431,
          columnNumber: 39
        }, this), kicker: "Motion", title: "Effects & motion", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("ul", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Slide transitions" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 434,
              columnNumber: 17
            }, this),
            " — fade, slide, zoom, flip, morph, tv, neon, cube, blur, three parallax modes, reveal, shutter, swirl, warp, prism and origami, plus five true 3D scene transitions rendered in WebGL:",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "cube, carousel, flip, fold and helix" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 437,
              columnNumber: 17
            }, this),
            ". Pick one per slide from the dock under the canvas, with a live preview, and filter the picker by category —",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "All" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 439,
              columnNumber: 17
            }, this),
            ", ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Classic" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 439,
              columnNumber: 39
            }, this),
            ", ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Glitch" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 439,
              columnNumber: 65
            }, this),
            ",",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Cinema" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 440,
              columnNumber: 17
            }, this),
            " or ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "3D" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 440,
              columnNumber: 44
            }, this),
            " — to find the right transition faster. A short sound can accompany each transition: enable",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Slide sound effects" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 442,
              columnNumber: 17
            }, this),
            " in Settings and pick a soft whoosh or a subtle click, then use ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Test sound" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 443,
              columnNumber: 33
            }, this),
            " to preview it."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 433,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "3D scenes" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 446,
              columnNumber: 17
            }, this),
            " — with a 3D transition selected, the",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "3D Scene & Colors" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 447,
              columnNumber: 17
            }, this),
            " dialog gives your slides a real Three.js stage: ten scene environments, a draggable live preview with front, hero and low camera angles, a duration slider (0.6–2.2 s), stage floor and floating prisms toggles, and per-part color pickers (backdrop, accent & glow, frame, floor) with a palette shuffle. Apply the scene to all slides in one click."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 445,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Element animations" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 454,
              columnNumber: 17
            }, this),
            " — entrance animations per element (pop, fade-up, glitch, bounce, spin, blur-in and more, including 3D entrances like flip, tumble, orbit or depth pop), with a delay to stagger objects."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 453,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Typewriter & count-up" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 459,
              columnNumber: 17
            }, this),
            " — animate text typing itself letter by letter, and count numbers up to their final value, ideal for big figures and KPI slides."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 458,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Motion paths" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 464,
              columnNumber: 17
            }, this),
            " — trace a custom path in the inspector and make any element travel along it, with audio cues that fire as the element passes each point."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 463,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Audio & music" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 468,
              columnNumber: 17
            }, this),
            " — attach audio cues to elements, and set a background music track per slide. Everything stays synced to the slide timeline while presenting."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 467,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Keyframe animations" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 473,
              columnNumber: 17
            }, this),
            " — capture any element state on a timeline and tween between keyframes with easing curves, from expo-out to overshoot."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 472,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Shape effects" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 477,
              columnNumber: 17
            }, this),
            " — Liquid Glass for a frosted translucent look, plus neon, soft shadow, inner glow, holographic, glitch and honeycomb."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 476,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Shape masks" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 481,
              columnNumber: 17
            }, this),
            " — clip text, shapes and images into circles, hexagons, blobs and more."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 480,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Image filters" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 485,
              columnNumber: 17
            }, this),
            " — brightness, contrast, saturation, temperature and tint, blur, sepia and hue-rotate, plus live glitch, pixelate, posterize and film-grain noise effects."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 484,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Gradients" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 490,
              columnNumber: 17
            }, this),
            " — build multi-stop gradients with up to six color stops and position sliders, for element fills and slide backgrounds alike."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 489,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "3D transforms" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 494,
              columnNumber: 17
            }, this),
            " — add perspective, rotate on X/Y, and optional cursor-following tilt in presentation mode."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 493,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Interactions" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 498,
              columnNumber: 17
            }, this),
            " — hover effects (glitch, color, gradient) and click-to-jump so any element can navigate to another slide during a presentation."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 497,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 432,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 431,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "accessibility", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Moon, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 504,
          columnNumber: 45
        }, this), kicker: "Comfort", title: "Dark mode & accessibility", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Toggle ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "dark mode" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 506,
              columnNumber: 22
            }, this),
            " with the moon/sun pill at the bottom of the tool rail. The whole editor chrome switches to dark — panels, toolbar, zoom dock and scrollbars — while the canvas keeps your slide's own colors, so what you design is exactly what your audience sees."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 505,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "The built-in ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "accessibility checker" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 512,
              columnNumber: 28
            }, this),
            " (in Settings) checks the current slide for WCAG contrast issues, fonts that are too small to read from a distance, and elements that sit outside the visible canvas, so you can fix them before presenting."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 511,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            "Settings also gathers the rest of the comfort options: an",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "editor theme" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 518,
              columnNumber: 15
            }, this),
            " picker for the chrome, with a",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Theme Studio" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 519,
              columnNumber: 15
            }, this),
            " to build a custom theme from color tokens and save it on this device or publish it to the marketplace, plus",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "toolbar & sidebar tints" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 521,
              columnNumber: 15
            }, this),
            " (a preset palette from Pure White and Frost Slate to Obsidian and Midnight Blue) with a ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Liquid Glass" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 522,
              columnNumber: 65
            }, this),
            " option for a translucent chrome, a ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "canvas grid" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 523,
              columnNumber: 43
            }, this),
            " toggle, a",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "workspace background" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 524,
              columnNumber: 15
            }, this),
            " behind the canvas (a preset backdrop, a solid tint or your own image), and ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "reduced motion" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 525,
              columnNumber: 44
            }, this),
            " controls with duration and spring sliders for panel animations. Preferences are stored on the device."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 516,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 504,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "publishing", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Share2, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 530,
          columnNumber: 42
        }, this), kicker: "Community", title: "Publishing & sharing", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(FileUp, { className: "mr-1 inline size-3.5 text-blue-500" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 532,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Publish a template" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 533,
              columnNumber: 15
            }, this),
            " — from the toolbar menu, share your deck with the community. It appears in the Home panel and on the",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/marketplace", className: "font-medium text-blue-600 underline", children: "marketplace" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 535,
              columnNumber: 15
            }, this),
            ", and you can rename or unpublish it at any time from",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Settings → My published templates" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 539,
              columnNumber: 15
            }, this),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 531,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Presentation, { className: "mr-1 inline size-3.5 text-blue-500" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 542,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Share a deck" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 543,
              columnNumber: 15
            }, this),
            " — the share button copies a private share link. Anyone with the link opens a clean view-only page with a Present button and a page counter, without ever seeing your editor. Manage your links from",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Settings → Private share links" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 546,
              columnNumber: 15
            }, this),
            ": copy them again or revoke any link, cutting off access instantly."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 541,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Export & import" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 550,
              columnNumber: 15
            }, this),
            " — the Export menu saves the current slide as PNG or JPG, the whole deck as PDF, PPTX, HTML, Markdown or MP4, an animated GIF, or the",
            " ",
            "editable JSON source file. The import button brings .pptx decks and .json designs back into the editor."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 549,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Creator profiles" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 556,
              columnNumber: 15
            }, this),
            " — sign in to set a username, display name and avatar. Your published templates appear on your public profile page, and other users can follow your work by subscribing to you from the marketplace and their profile pages."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 555,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Plug, { className: "mr-1 inline size-3.5 text-blue-500" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 562,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Cloud saving" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 563,
              columnNumber: 15
            }, this),
            " — sign in to save your designs online and reopen them from the Projects panel on any device."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 561,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 530,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Section, { id: "faq", icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CircleQuestionMark, { className: "size-4" }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 568,
          columnNumber: 35
        }, this), kicker: "FAQ", title: "Frequently asked questions", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Faq, { q: "Is DiapoLab free?", children: "Yes. The editor, templates and themes are free to use and remix." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 569,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Faq, { q: "Where are my designs stored?", children: "Locally in your browser, and in your account when you sign in. Publish or share to move them onto the server." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 572,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Faq, { q: "Can I import and export PowerPoint files?", children: "Yes. The import button brings a .pptx into the editor, and the Export menu writes .pptx, PDF and more." }, void 0, false, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 576,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Faq, { q: "How do I report a bug?", children: [
            "Open an issue directly on",
            " ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("a", { href: "https://github.com/PNBPositron/DiapoLab/issues", className: "font-medium text-blue-600 underline", children: "GitHub" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 582,
              columnNumber: 15
            }, this),
            ", or use the command palette (",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "Ctrl" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 585,
              columnNumber: 45
            }, this),
            "+",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Kbd, { children: "K" }, void 0, false, {
              fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
              lineNumber: 585,
              columnNumber: 61
            }, this),
            ") and search “report a bug”."
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
            lineNumber: 580,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 568,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("footer", { className: "border-t border-slate-200 pt-6", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap gap-2", children: [{
          to: "/",
          label: "Editor"
        }, {
          to: "/marketplace",
          label: "Marketplace"
        }, {
          to: "/mcp-guide",
          label: "MCP guide"
        }, {
          to: "/privacypolicy",
          label: "Privacy policy"
        }, {
          to: "/license",
          label: "License"
        }].map((link) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: link.to, className: "rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600", children: link.label }, link.to, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 606,
          columnNumber: 28
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 590,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
          lineNumber: 589,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 163,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 152,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 104,
    columnNumber: 10
  }, this);
}
function Section({
  id,
  icon,
  kicker,
  title,
  children
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("section", { id, className: "scroll-mt-20 rounded-3xl border border-slate-200 bg-white p-6", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-8 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600", children: icon }, void 0, false, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 633,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs font-semibold text-blue-600", children: kicker }, void 0, false, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 636,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 632,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "mt-2 font-display text-lg font-semibold tracking-tight text-slate-900", children: title }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 638,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600", children }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 641,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 631,
    columnNumber: 10
  }, this);
}
function Kbd({
  children
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("kbd", { className: "rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-700", children }, void 0, false, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 649,
    columnNumber: 10
  }, this);
}
function Callout({
  icon,
  children
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-3 flex items-start gap-2.5 rounded-2xl border border-blue-200 bg-blue-50/50 px-4 py-3 text-xs leading-relaxed text-blue-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "mt-0.5 shrink-0 text-blue-600", children: icon }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 661,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 662,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 660,
    columnNumber: 10
  }, this);
}
function Faq({
  q,
  children
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("details", { className: "group rounded-2xl border border-slate-200 bg-white px-4 py-3 [&_summary::-webkit-details-marker]:hidden", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("summary", { className: "flex cursor-pointer items-center justify-between gap-3 text-xs font-semibold text-slate-800", children: [
      q,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronRight, { className: "size-3.5 shrink-0 text-slate-400 transition-transform group-open:rotate-90" }, void 0, false, {
        fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
        lineNumber: 675,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 673,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-xs leading-relaxed text-slate-600", children }, void 0, false, {
      fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
      lineNumber: 677,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/wiki.tsx?tsr-split=component",
    lineNumber: 672,
    columnNumber: 10
  }, this);
}
export {
  Wiki as component
};
