import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a3 as Route$4, a4 as getProfileByUsername, a5 as isSubscribed, _ as profileLabel, a6 as toggleSubscription } from "./router-Bt8mFCgD.mjs";
import { l as listPublicTemplates } from "./designs-Dw_GDMhf.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv-formats.mjs";
import { A as ArrowLeft, e as LoaderCircle, aN as UserRound, aE as Check } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/astryxdesign__theme-neutral.mjs";
import "./client-D5gVHxz6.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zustand.mjs";
import "../_libs/astryxdesign__core.mjs";
import "../_libs/stylexjs__stylex.mjs";
import "../_libs/zod.mjs";
import "../_libs/jose.mjs";
import "../_libs/ajv.mjs";
import "../_libs/fast-deep-equal.mjs";
import "../_libs/json-schema-traverse.mjs";
import "../_libs/fast-uri.mjs";
function PublicProfile() {
  const {
    username
  } = Route$4.useParams();
  const [profile, setProfile] = reactExports.useState(null);
  const [templates, setTemplates] = reactExports.useState([]);
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    Promise.all([getProfileByUsername(username), listPublicTemplates()]).then(async ([found, all]) => {
      if (!found) throw new Error("Creator not found");
      setProfile(found);
      setTemplates(all.filter((template) => template.user_id === found.id));
      setSubscribed(await isSubscribed(found.id));
    }).catch((e) => setError(e instanceof Error ? e.message : "Could not load profile")).finally(() => setBusy(false));
  }, [username]);
  const subscribe = async () => {
    if (!profile) return;
    setBusy(true);
    try {
      await toggleSubscription(profile.id, subscribed);
      setSubscribed(!subscribed);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update subscription");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-h-screen bg-white text-slate-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-6 rounded-md object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 42,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 43,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 41,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-slate-300", children: "/" }, void 0, false, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 45,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-500", children: "Creator profile" }, void 0, false, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 46,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 40,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/marketplace", className: "inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowLeft, { className: "size-3.5" }, void 0, false, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 50,
          columnNumber: 15
        }, this),
        " Marketplace"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 49,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 48,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
      lineNumber: 39,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
      lineNumber: 38,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "mx-auto max-w-4xl px-6 py-10", children: error ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-lg border border-rose-200 bg-rose-50 p-5 text-sm font-medium text-rose-600", children: error }, void 0, false, {
      fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
      lineNumber: 57,
      columnNumber: 18
    }, this) : busy && !profile ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2 py-12 text-sm text-slate-500", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-4 animate-spin text-blue-600" }, void 0, false, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 60,
        columnNumber: 13
      }, this),
      " Loading profile…"
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
      lineNumber: 59,
      columnNumber: 39
    }, this) : profile && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("section", { className: "flex flex-wrap items-center justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border border-blue-100 bg-blue-50 text-blue-600", children: profile.avatar_url ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: profile.avatar_url, alt: "", className: "size-full object-cover" }, void 0, false, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 65,
            columnNumber: 43
          }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(UserRound, { className: "size-7" }, void 0, false, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 65,
            columnNumber: 120
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 64,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-2xl font-semibold tracking-tight text-slate-900", children: profileLabel(profile) }, void 0, false, {
              fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
              lineNumber: 68,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-0.5 text-sm text-slate-500", children: [
              "@",
              profile.username,
              profile.pronouns ? ` · ${profile.pronouns}` : ""
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
              lineNumber: 71,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 67,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 63,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: subscribe, disabled: busy, className: `inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition disabled:opacity-50 ${subscribed ? "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100" : "bg-blue-600 text-white hover:bg-blue-700"}`, children: [
          subscribed ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-3.5 text-blue-600" }, void 0, false, {
            fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
            lineNumber: 78,
            columnNumber: 33
          }, this) : null,
          subscribed ? "Subscribed" : "Subscribe"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 77,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 62,
        columnNumber: 15
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "mt-8 font-display text-sm font-semibold text-slate-900", children: "Published templates" }, void 0, false, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 83,
        columnNumber: 15
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-3 grid gap-4 sm:grid-cols-2", children: templates.map((template) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/t/$id", params: {
        id: template.id
      }, search: {
        share: void 0
      }, className: "rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-400 hover:bg-blue-50/20", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h3", { className: "text-sm font-semibold text-slate-900", children: template.name }, void 0, false, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 92,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-1 text-xs tabular-nums text-slate-500", children: [
          template.pages?.length ?? 0,
          " slides"
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
          lineNumber: 93,
          columnNumber: 21
        }, this)
      ] }, template.id, true, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 87,
        columnNumber: 44
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
        lineNumber: 86,
        columnNumber: 15
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
      lineNumber: 61,
      columnNumber: 31
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
      lineNumber: 56,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/profile.$username.tsx?tsr-split=component",
    lineNumber: 37,
    columnNumber: 10
  }, this);
}
export {
  PublicProfile as component
};
