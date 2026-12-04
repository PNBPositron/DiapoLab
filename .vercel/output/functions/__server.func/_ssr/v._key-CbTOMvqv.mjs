import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-D5gVHxz6.mjs";
import { aa as Route$2 } from "./router-Bt8mFCgD.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv-formats.mjs";
import { bB as Radio, cA as Wifi, f4 as WifiOff, aE as Check } from "../_libs/lucide-react.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-router.mjs";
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
function VotePage() {
  const {
    key
  } = Route$2.useParams();
  const [question, setQuestion] = reactExports.useState("Waiting for the poll…");
  const [options, setOptions] = reactExports.useState([]);
  const [votes, setVotes] = reactExports.useState({});
  const [picked, setPicked] = reactExports.useState(null);
  const [connected, setConnected] = reactExports.useState(false);
  const chanRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const chan = supabase.channel("poll-" + key);
    chanRef.current = chan;
    chan.on("broadcast", {
      event: "state"
    }, ({
      payload
    }) => {
      if (payload?.question) setQuestion(payload.question);
      if (Array.isArray(payload?.options)) setOptions(payload.options);
    }).on("broadcast", {
      event: "tally"
    }, ({
      payload
    }) => {
      if (payload?.votes) setVotes(payload.votes);
    }).on("broadcast", {
      event: "vote"
    }, ({
      payload
    }) => {
      const id = payload?.optionId;
      if (id) setVotes((v) => ({
        ...v,
        [id]: (v[id] ?? 0) + 1
      }));
    }).on("broadcast", {
      event: "reset"
    }, () => {
      setVotes({});
      setPicked(null);
    }).subscribe((status) => {
      setConnected(status === "SUBSCRIBED");
      if (status === "SUBSCRIBED") {
        chan.send({
          type: "broadcast",
          event: "hello",
          payload: {}
        });
      }
    });
    return () => {
      supabase.removeChannel(chan);
      chanRef.current = null;
    };
  }, [key]);
  const cast = (optionId) => {
    if (picked) return;
    setPicked(optionId);
    setVotes((v) => ({
      ...v,
      [optionId]: (v[optionId] ?? 0) + 1
    }));
    chanRef.current?.send({
      type: "broadcast",
      event: "vote",
      payload: {
        optionId
      }
    });
  };
  const total = Object.values(votes).reduce((a, b) => a + b, 0);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid min-h-screen place-items-center bg-white p-6 text-slate-900", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mb-3 flex items-center justify-between px-1", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Radio, { className: "size-3.5" }, void 0, false, {
          fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
          lineNumber: 85,
          columnNumber: 13
        }, this),
        " Live poll"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
        lineNumber: 84,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "inline-flex items-center gap-1.5 text-xs font-medium text-slate-500", children: [
        connected ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Wifi, { className: "size-3.5 text-emerald-600" }, void 0, false, {
          fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
          lineNumber: 88,
          columnNumber: 26
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(WifiOff, { className: "size-3.5 text-slate-400" }, void 0, false, {
          fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
          lineNumber: 88,
          columnNumber: 75
        }, this),
        connected ? "Connected" : "Connecting…"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
        lineNumber: 87,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
      lineNumber: 83,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-xl border border-slate-200 bg-white p-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-xl font-semibold leading-snug tracking-tight text-slate-900", children: question }, void 0, false, {
        fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
        lineNumber: 94,
        columnNumber: 11
      }, this),
      options.length === 0 ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-5 text-sm text-slate-500", children: "The presenter hasn't opened this poll yet. This page updates automatically." }, void 0, false, {
        fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
        lineNumber: 98,
        columnNumber: 35
      }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-5 flex flex-col gap-2.5", children: options.map((opt, i) => {
        const count = votes[opt.id] ?? 0;
        const pct = total ? Math.round(count / total * 100) : 0;
        const mine = picked === opt.id;
        return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { disabled: !!picked, onClick: () => cast(opt.id), className: `relative overflow-hidden rounded-lg border px-4 py-3 text-left transition disabled:cursor-default ${mine ? "border-blue-500 bg-blue-50/40" : "border-slate-200 bg-white hover:border-blue-300"}`, children: [
          picked && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { "aria-hidden": true, className: "absolute inset-y-0 left-0 bg-blue-500/12", style: {
            width: pct + "%",
            transition: "width 420ms cubic-bezier(0.16,1,0.3,1)"
          } }, void 0, false, {
            fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
            lineNumber: 106,
            columnNumber: 32
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "relative flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex items-center gap-3 text-sm font-semibold text-slate-900", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: `grid size-6 shrink-0 place-items-center rounded-md text-xs font-semibold ${mine ? "bg-blue-600 text-white" : "border border-slate-200 bg-slate-50 text-slate-700"}`, children: String.fromCharCode(65 + i) }, void 0, false, {
                fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
                lineNumber: 112,
                columnNumber: 25
              }, this),
              opt.text
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
              lineNumber: 111,
              columnNumber: 23
            }, this),
            picked && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex items-center gap-2 text-xs font-semibold tabular-nums text-slate-700", children: [
              pct,
              "%",
              mine && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-4 text-blue-600", strokeWidth: 2.5 }, void 0, false, {
                fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
                lineNumber: 119,
                columnNumber: 36
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
              lineNumber: 117,
              columnNumber: 34
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
            lineNumber: 110,
            columnNumber: 21
          }, this)
        ] }, opt.id, true, {
          fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
          lineNumber: 105,
          columnNumber: 20
        }, this);
      }) }, void 0, false, {
        fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
        lineNumber: 100,
        columnNumber: 20
      }, this),
      picked && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-4 text-xs text-slate-500", children: "Vote sent — thanks! Results update live." }, void 0, false, {
        fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
        lineNumber: 126,
        columnNumber: 22
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
      lineNumber: 93,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-6 text-center text-xs text-slate-400", children: "Made with DiapoLab" }, void 0, false, {
      fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
      lineNumber: 128,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
    lineNumber: 82,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/v.$key.tsx?tsr-split=component",
    lineNumber: 81,
    columnNumber: 10
  }, this);
}
export {
  VotePage as component
};
