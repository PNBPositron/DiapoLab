import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { B as BUILTIN_TEMPLATES, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./builtin-templates-DsrbbI8h.mjs";
import { S as SlideThumbnail } from "./SlideThumbnail-CHG_3Hm8.mjs";
import { l as listPublicTemplates } from "./designs-Dw_GDMhf.mjs";
import { b as usePlugins, _ as profileLabel, $ as SAMPLE_PLUGIN_CODE, u as useEditor } from "./router-Bt8mFCgD.mjs";
import { a as formatUtcDate } from "./date-DPFRHC6T.mjs";
import "../_libs/qrcode.react.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv-formats.mjs";
import { B as BookOpen, d as Search, aP as LayoutTemplate, aK as Puzzle, c3 as CodeXml, e_ as ArrowUpRight, m as Layers, eD as Calendar, aH as ArrowRight, e$ as PackageOpen, w as WandSparkles, aE as Check, e as LoaderCircle, a6 as Trash2 } from "../_libs/lucide-react.mjs";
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
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./client-D5gVHxz6.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/astryxdesign__theme-neutral.mjs";
import "../_libs/zustand.mjs";
import "../_libs/astryxdesign__core.mjs";
import "../_libs/stylexjs__stylex.mjs";
import "../_libs/zod.mjs";
import "../_libs/jose.mjs";
import "../_libs/ajv.mjs";
import "../_libs/fast-deep-equal.mjs";
import "../_libs/json-schema-traverse.mjs";
import "../_libs/fast-uri.mjs";
function Marketplace() {
  const [tab, setTab] = reactExports.useState("templates");
  const [templates, setTemplates] = reactExports.useState(null);
  const [query, setQuery] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const navigate = useNavigate();
  const plugins = usePlugins((s) => s.plugins);
  const removePlugin = usePlugins((s) => s.removePlugin);
  const togglePlugin = usePlugins((s) => s.togglePlugin);
  const [importOpen, setImportOpen] = reactExports.useState(false);
  const [pluginCode, setPluginCode] = reactExports.useState("");
  const [importError, setImportError] = reactExports.useState(null);
  const [importSuccess, setImportSuccess] = reactExports.useState(null);
  reactExports.useEffect(() => {
    listPublicTemplates().then((remote) => {
      setTemplates([...BUILTIN_TEMPLATES, ...remote.filter((r) => !BUILTIN_TEMPLATES.some((b) => b.id === r.id))]);
    }).catch(() => setTemplates(BUILTIN_TEMPLATES));
  }, []);
  const applyTemplate = (t) => {
    useEditor.getState().loadPages(t.pages);
    navigate({
      to: "/"
    });
  };
  const tryImport = () => {
    setImportError(null);
    setImportSuccess(null);
    try {
      const plugin = usePlugins.getState().importPlugin(pluginCode);
      setImportSuccess(`✓ Imported "${plugin.name}" — ${plugin.widgets.length} widget${plugin.widgets.length === 1 ? "" : "s"}`);
      setPluginCode("");
    } catch (e) {
      setImportError(e instanceof Error ? e.message : "Import failed");
    }
  };
  const q = query.trim().toLowerCase();
  const filteredTemplates = (templates ?? []).filter((t) => !q || t.name.toLowerCase().includes(q));
  const filteredPlugins = plugins.filter((p) => !q || p.name.toLowerCase().includes(q) || (p.author ?? "").toLowerCase().includes(q));
  const counts = {
    templates: templates?.length ?? 0,
    plugins: plugins.length
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-h-screen bg-white text-slate-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-6 rounded-md object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 61,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 62,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 60,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-slate-300", children: "/" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 64,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-500", children: "Marketplace" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 65,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 59,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/wiki", className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(BookOpen, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 69,
            columnNumber: 15
          }, this),
          " Wiki"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 68,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowLeft, {}, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 72,
            columnNumber: 15
          }, this),
          " Back to editor"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 71,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 67,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 58,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 57,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("header", { className: "border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto max-w-6xl px-6 py-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs font-medium text-slate-500", children: "Community & extensions" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 82,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl", children: "Marketplace" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 83,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2.5 text-sm leading-relaxed text-slate-600", children: "Community templates and user-made add-ons. Everything is free — load it, remix it, make it yours." }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 86,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 81,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6 flex max-w-xl items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 transition-colors focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Search, { className: "size-4 shrink-0 text-slate-400" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 94,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Search templates, add-ons, authors…", className: "min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 95,
          columnNumber: 13
        }, this),
        query && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => setQuery(""), className: "shrink-0 rounded px-2 py-0.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800", children: "Clear" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 96,
          columnNumber: 23
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "hidden shrink-0 border-l border-slate-200 pl-3 font-mono text-[11px] tabular-nums text-slate-400 sm:inline", children: [
          filteredTemplates.length + filteredPlugins.length,
          " results"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 99,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 93,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 80,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 79,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "mx-auto max-w-6xl px-6 py-8", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mb-6 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1", children: [["templates", "Templates", LayoutTemplate], ["plugins", "Add-ons", Puzzle]].map(([id, label, Icon]) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => setTab(id), className: `flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${tab === id ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`, children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Icon, { className: `size-3.5 ${tab === id ? "text-blue-600" : "text-slate-400"}` }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 111,
            columnNumber: 17
          }, this),
          label,
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-[11px] tabular-nums text-slate-400", children: counts[id] }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 113,
            columnNumber: 17
          }, this)
        ] }, id, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 110,
          columnNumber: 159
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 109,
          columnNumber: 11
        }, this),
        tab === "plugins" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => {
          setImportOpen(true);
          setImportError(null);
          setImportSuccess(null);
        }, className: "flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CodeXml, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 123,
            columnNumber: 15
          }, this),
          " Import add-on code"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 118,
          columnNumber: 33
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 108,
        columnNumber: 9
      }, this),
      error && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-600", children: error }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 127,
        columnNumber: 19
      }, this),
      tab === "templates" ? templates === null ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Loading, {}, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 131,
        columnNumber: 53
      }, this) : filteredTemplates.length === 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Empty, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutTemplate, { className: "size-5" }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 131,
        columnNumber: 113
      }, this), title: "No templates found", text: templates.length === 0 ? "Nothing published yet — be the first to share a deck from the editor toolbar." : `No template matches “${query}”.` }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 131,
        columnNumber: 100
      }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3", children: filteredTemplates.map((t) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "group relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { role: "button", tabIndex: 0, onClick: () => applyTemplate(t), onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            applyTemplate(t);
          }
        }, className: "relative block aspect-video w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-slate-50 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", children: [
          t.pages?.[0] ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(SlideThumbnail, { page: t.pages[0], canvasW: t.canvas_w, canvasH: t.canvas_h, className: "h-full w-full" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 139,
            columnNumber: 37
          }, this) : null,
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition-opacity duration-150 group-hover:bg-slate-950/20 group-hover:opacity-100", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-medium text-slate-900 shadow-sm", children: [
            "Use template ",
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowUpRight, { className: "size-3.5 text-blue-600" }, void 0, false, {
              fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
              lineNumber: 142,
              columnNumber: 38
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 141,
            columnNumber: 23
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 140,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 133,
          columnNumber: 19
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-1 items-center justify-between gap-3 px-4 py-3", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => applyTemplate(t), className: "block max-w-full truncate text-left text-xs font-semibold text-slate-900 hover:text-blue-600", title: t.name, children: t.name }, void 0, false, {
              fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
              lineNumber: 148,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-1 flex items-center gap-1 text-[11px] tabular-nums text-slate-500", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Layers, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
                lineNumber: 152,
                columnNumber: 25
              }, this),
              " ",
              t.pages?.length ?? 0,
              " slides",
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "mx-1", children: "·" }, void 0, false, {
                fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
                lineNumber: 153,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Calendar, { className: "size-3" }, void 0, false, {
                fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
                lineNumber: 154,
                columnNumber: 25
              }, this),
              " ",
              formatUtcDate(t.created_at)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
              lineNumber: 151,
              columnNumber: 23
            }, this),
            t.creator_profile?.username && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/profile/$username", params: {
              username: t.creator_profile.username
            }, className: "mt-2 inline-flex max-w-full items-center gap-1.5 text-[11px] font-medium text-blue-600 hover:underline", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-4 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-50 text-[8px] font-semibold text-blue-600", children: t.creator_profile.avatar_url ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: t.creator_profile.avatar_url, alt: "", className: "size-full object-cover" }, void 0, false, {
                fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
                lineNumber: 160,
                columnNumber: 61
              }, this) : profileLabel(t.creator_profile).slice(0, 1).toUpperCase() }, void 0, false, {
                fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
                lineNumber: 159,
                columnNumber: 27
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "truncate", children: [
                "by ",
                profileLabel(t.creator_profile)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
                lineNumber: 162,
                columnNumber: 27
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
              lineNumber: 156,
              columnNumber: 55
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 147,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => applyTemplate(t), "aria-label": `Use template ${t.name}`, className: "grid size-8 shrink-0 place-items-center rounded-md border border-slate-200 bg-white text-slate-400 transition-colors group-hover:border-slate-300 group-hover:text-blue-600", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowRight, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 166,
            columnNumber: 23
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 165,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 146,
          columnNumber: 19
        }, this)
      ] }, t.id, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 132,
        columnNumber: 43
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 131,
        columnNumber: 332
      }, this) : filteredPlugins.length === 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Empty, { icon: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PackageOpen, { className: "size-5" }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 170,
        columnNumber: 66
      }, this), title: plugins.length === 0 ? "No add-ons yet" : "No add-on matches your search", text: plugins.length === 0 ? "Import add-on code to add custom widget presets — they appear in the editor's Presets panel." : `No add-on matches “${query}”.`, action: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => {
        setImportOpen(true);
        setImportError(null);
        setImportSuccess(null);
      }, className: "mt-1 flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CodeXml, { className: "size-3.5" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 175,
          columnNumber: 17
        }, this),
        " Import add-on code"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 170,
        columnNumber: 351
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 170,
        columnNumber: 53
      }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3", children: filteredPlugins.map((p) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PluginCard, { plugin: p, onToggle: () => togglePlugin(p.id), onRemove: () => removePlugin(p.id) }, p.id, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 177,
        columnNumber: 39
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 176,
        columnNumber: 31
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "mt-14 flex flex-wrap gap-5 border-t border-slate-200 pt-6 text-xs", children: [{
        to: "/",
        label: "Editor"
      }, {
        to: "/wiki",
        label: "Wiki"
      }, {
        to: "/privacypolicy",
        label: "Privacy policy"
      }, {
        to: "/license",
        label: "License"
      }].map((link) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: link.to, className: "font-medium text-slate-500 transition-colors hover:text-slate-900", children: link.label }, link.to, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 194,
        columnNumber: 24
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 181,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 106,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Dialog, { open: importOpen, onOpenChange: setImportOpen, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(DialogContent, { className: "max-w-2xl rounded-xl sm:rounded-xl border border-slate-200 bg-white p-0 shadow-2xl", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(DialogHeader, { className: "border-b border-slate-200 bg-white px-5 py-3.5", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(DialogTitle, { className: "flex items-center gap-2 text-sm font-semibold text-slate-900", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(CodeXml, { className: "size-4 text-slate-500" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 205,
          columnNumber: 15
        }, this),
        "Import add-on"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 204,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 203,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-3 p-5", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs leading-relaxed text-slate-600", children: [
          "Paste add-on code below. Call",
          " ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { className: "rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-blue-700", children: "diapolabPlugin({ name, widgets: [...] })" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 212,
            columnNumber: 15
          }, this),
          " ",
          "with an array of widgets — each widget is a named set of canvas elements that will appear in the editor's ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("strong", { children: "Presets → Blocks" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 216,
            columnNumber: 38
          }, this),
          " section."
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 210,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("textarea", { value: pluginCode, onChange: (e) => {
          setPluginCode(e.target.value);
          setImportError(null);
          setImportSuccess(null);
        }, spellCheck: false, placeholder: "// Paste your add-on code here…", className: "h-56 w-full resize-y rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none transition-colors focus:border-blue-500" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 218,
          columnNumber: 13
        }, this),
        importError && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-600", children: importError }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 223,
          columnNumber: 29
        }, this),
        importSuccess && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700", children: [
          importSuccess,
          " ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "font-semibold underline", children: "Open the editor →" }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 228,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 226,
          columnNumber: 31
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between gap-3 pt-1", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => setPluginCode(SAMPLE_PLUGIN_CODE), className: "flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WandSparkles, { className: "size-3.5" }, void 0, false, {
              fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
              lineNumber: 234,
              columnNumber: 17
            }, this),
            " Load sample"
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 233,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: tryImport, disabled: !pluginCode.trim(), className: "flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-40", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-3.5" }, void 0, false, {
              fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
              lineNumber: 237,
              columnNumber: 17
            }, this),
            " Import add-on"
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 236,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 232,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 209,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 202,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 201,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
    lineNumber: 55,
    columnNumber: 10
  }, this);
}
function ArrowLeft() {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("svg", { className: "size-3.5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: "M19 12H5" }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 247,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("path", { d: "m12 19-7-7 7-7" }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 248,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
    lineNumber: 246,
    columnNumber: 10
  }, this);
}
function PluginCard({
  plugin,
  onToggle,
  onRemove
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex h-24 items-center justify-center border-b border-slate-200 bg-slate-50/70", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-10 place-items-center rounded-md border border-slate-200 bg-white text-blue-600", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Puzzle, { className: "size-4.5" }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 264,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 263,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 262,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "px-4 py-3.5", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "truncate text-xs font-semibold text-slate-900", title: plugin.name, children: plugin.name }, void 0, false, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 270,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-1 truncate text-[11px] tabular-nums text-slate-500", children: [
            plugin.author ? `by ${plugin.author}` : "Unknown author",
            plugin.version ? ` · v${plugin.version}` : "",
            " · ",
            formatUtcDate(plugin.importedAt)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
            lineNumber: 273,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 269,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: onRemove, title: "Remove add-on", className: "grid size-7 shrink-0 place-items-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Trash2, { className: "size-3.5" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 279,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 278,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 268,
        columnNumber: 9
      }, this),
      plugin.description && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600", children: plugin.description }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 282,
        columnNumber: 32
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2.5 truncate text-[11px] text-slate-500", children: [
        plugin.widgets.slice(0, 4).map((w) => w.name).join(" · "),
        plugin.widgets.length > 4 ? ` · +${plugin.widgets.length - 4} more` : ""
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 285,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: onToggle, className: `mt-3 flex w-full items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${plugin.enabled ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/70" : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"}`, children: plugin.enabled ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: "✓ Enabled — widgets in Presets" }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 290,
        columnNumber: 29
      }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: "Disabled" }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 290,
        columnNumber: 67
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 289,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 267,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
    lineNumber: 260,
    columnNumber: 10
  }, this);
}
function Loading() {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3", children: [
    [0, 1, 2].map((i) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "overflow-hidden rounded-lg border border-slate-200 bg-white", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "aspect-video w-full animate-pulse bg-slate-100" }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 298,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-2 px-4 py-3.5", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-3 w-2/3 animate-pulse rounded bg-slate-100" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 300,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-2.5 w-1/3 animate-pulse rounded bg-slate-100" }, void 0, false, {
          fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
          lineNumber: 301,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 299,
        columnNumber: 11
      }, this)
    ] }, i, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 297,
      columnNumber: 27
    }, this)),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "col-span-full flex items-center justify-center gap-2 py-4 text-xs text-slate-500", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3.5 animate-spin text-blue-600" }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 305,
        columnNumber: 9
      }, this),
      " Loading…"
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 304,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
    lineNumber: 296,
    columnNumber: 10
  }, this);
}
function Empty({
  icon,
  title,
  text,
  action
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-14 text-center", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-400", children: icon }, void 0, false, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 321,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-sm font-semibold text-slate-800", children: title }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 325,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500", children: text }, void 0, false, {
        fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
        lineNumber: 326,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
      lineNumber: 324,
      columnNumber: 7
    }, this),
    action
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/marketplace.tsx?tsr-split=component",
    lineNumber: 320,
    columnNumber: 10
  }, this);
}
export {
  Marketplace as component
};
