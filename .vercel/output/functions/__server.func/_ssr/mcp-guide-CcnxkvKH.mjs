import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { B as BookOpen, A as ArrowLeft, cR as Terminal } from "../_libs/lucide-react.mjs";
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
function McpGuide() {
  const [mcpUrl, setMcpUrl] = reactExports.useState("https://your-diapolab-domain/mcp");
  reactExports.useEffect(() => {
    setMcpUrl(`${window.location.origin}/mcp`);
  }, []);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-h-screen bg-white text-slate-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-6 rounded-md object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
            lineNumber: 14,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
            lineNumber: 15,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 13,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-slate-300", children: "/" }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 17,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-500", children: "MCP guide" }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 18,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 12,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/wiki", className: "inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900 hover:underline hover:underline-offset-4", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(BookOpen, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
            lineNumber: 22,
            columnNumber: 15
          }, this),
          " Wiki"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 21,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowLeft, { className: "size-3.5" }, void 0, false, {
            fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
            lineNumber: 25,
            columnNumber: 15
          }, this),
          " Back to editor"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 24,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 20,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
      lineNumber: 11,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
      lineNumber: 10,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "mx-auto max-w-3xl px-6 py-10", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-xl border border-slate-200 bg-white p-6 sm:p-8", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "grid size-11 shrink-0 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Terminal, { className: "size-5" }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 35,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 34,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs font-semibold text-blue-600", children: "DiapoLab MCP" }, void 0, false, {
            fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
            lineNumber: 38,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl", children: "Connect an MCP client to your presentations" }, void 0, false, {
            fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
            lineNumber: 39,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 37,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 33,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-4 max-w-2xl text-sm leading-relaxed text-slate-600", children: "Add DiapoLab as a remote MCP server. Your client can then list templates and designs, read presentation data, and create or delete designs when you approve those actions." }, void 0, false, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 45,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6 rounded-lg border border-slate-200 bg-slate-950 p-5 text-sm text-slate-100", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mb-2 font-mono text-xs text-slate-400", children: "MCP server URL" }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 51,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("code", { className: "break-all font-mono text-xs text-blue-300 sm:text-sm", children: mcpUrl }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 52,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 50,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("ol", { className: "mt-6 grid gap-3 sm:grid-cols-3", children: ["Open your MCP client settings", "Add the URL above as a remote server", "Approve access and ask for a slide task"].map((step, index) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { className: "rounded-lg border border-slate-200 bg-slate-50/60 p-4", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-xs font-semibold tabular-nums text-blue-600", children: [
          "0",
          index + 1
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 57,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-xs font-semibold leading-relaxed text-slate-800", children: step }, void 0, false, {
          fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
          lineNumber: 60,
          columnNumber: 17
        }, this)
      ] }, step, true, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 56,
        columnNumber: 152
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 55,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-6 rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3 text-xs leading-relaxed text-slate-600", children: "Keep your MCP client signed in to the same DiapoLab account. Never paste private access tokens into prompts. If your client does not support remote MCP yet, use the server URL above with its OAuth-enabled connector." }, void 0, false, {
        fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
        lineNumber: 64,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
      lineNumber: 32,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
      lineNumber: 31,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/mcp-guide.tsx?tsr-split=component",
    lineNumber: 9,
    columnNumber: 10
  }, this);
}
export {
  McpGuide as component
};
