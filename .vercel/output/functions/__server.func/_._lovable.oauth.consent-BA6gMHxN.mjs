import { r as reactExports, e as jsxDevRuntimeExports } from "./_libs/react.mjs";
import { ab as Route$1, ac as oauth } from "./_ssr/router-Bt8mFCgD.mjs";
import "./_libs/lovable.dev__mcp-js.mjs";
import "./_libs/modelcontextprotocol__sdk.mjs";
import "./_libs/zod-to-json-schema.mjs";
import "./_libs/ajv-formats.mjs";
import { e as LoaderCircle } from "./_libs/lucide-react.mjs";
import "./_libs/tanstack__react-query.mjs";
import "./_libs/tanstack__query-core.mjs";
import "./_libs/tanstack__react-router.mjs";
import "./_libs/tanstack__router-core.mjs";
import "./_libs/tanstack__history.mjs";
import "./_libs/seroval.mjs";
import "./_libs/cookie-es.mjs";
import "./_libs/seroval-plugins.mjs";
import "./_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "./_libs/isbot.mjs";
import "./_libs/astryxdesign__theme-neutral.mjs";
import "./_ssr/client-D5gVHxz6.mjs";
import "./_libs/supabase__supabase-js.mjs";
import "./_libs/supabase__postgrest-js.mjs";
import "./_libs/supabase__realtime-js.mjs";
import "./_libs/supabase__phoenix.mjs";
import "./_libs/supabase__storage-js.mjs";
import "./_libs/iceberg-js.mjs";
import "./_libs/supabase__auth-js.mjs";
import "tslib";
import "./_libs/supabase__functions-js.mjs";
import "./_libs/zustand.mjs";
import "./_libs/astryxdesign__core.mjs";
import "./_libs/stylexjs__stylex.mjs";
import "./_libs/zod.mjs";
import "./_libs/jose.mjs";
import "./_libs/ajv.mjs";
import "./_libs/fast-deep-equal.mjs";
import "./_libs/json-schema-traverse.mjs";
import "./_libs/fast-uri.mjs";
function Consent() {
  const details = Route$1.useLoaderData();
  const {
    authorization_id
  } = Route$1.useSearch();
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const decide = async (approve) => {
    setBusy(true);
    setError(null);
    const result = approve ? await oauth().approveAuthorization(authorization_id) : await oauth().denyAuthorization(authorization_id);
    if (result.error) {
      setBusy(false);
      setError(result.error.message);
      return;
    }
    window.location.href = result.data?.redirect_url ?? result.data?.redirect_to ?? "/";
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "grid min-h-screen place-items-center bg-white p-6 text-slate-900", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mb-5 flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-8 rounded-lg object-contain" }, void 0, false, {
        fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
        lineNumber: 47,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "font-display text-base font-semibold tracking-tight text-slate-900", children: "DiapoLab" }, void 0, false, {
        fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
        lineNumber: 48,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
      lineNumber: 46,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-xl font-semibold tracking-tight text-slate-900", children: [
      "Connect ",
      details?.client?.name ?? "this app"
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
      lineNumber: 52,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-sm leading-relaxed text-slate-500", children: "This app is requesting permission to access DiapoLab on your behalf." }, void 0, false, {
      fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
      lineNumber: 55,
      columnNumber: 9
    }, this),
    error && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-600", children: error }, void 0, false, {
      fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
      lineNumber: 58,
      columnNumber: 19
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6 flex gap-3", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { disabled: busy, onClick: () => decide(true), className: "flex flex-1 items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-60", children: [
        busy && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3.5 animate-spin" }, void 0, false, {
          fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
          lineNumber: 63,
          columnNumber: 22
        }, this),
        "Approve"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
        lineNumber: 62,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { disabled: busy, onClick: () => decide(false), className: "flex-1 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-60", children: "Deny" }, void 0, false, {
        fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
        lineNumber: 66,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
      lineNumber: 61,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
    lineNumber: 45,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/[.]lovable.oauth.consent.tsx?tsr-split=component",
    lineNumber: 44,
    columnNumber: 10
  }, this);
}
export {
  Consent as component
};
