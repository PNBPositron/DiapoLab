import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-D5gVHxz6.mjs";
import { X as Route$o, Y as useAuthStore } from "./router-Bt8mFCgD.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv-formats.mjs";
import { A as ArrowLeft, es as Cloud, n as Palette, eZ as MonitorSmartphone, ab as EyeOff, ae as Eye, e as LoaderCircle, aH as ArrowRight } from "../_libs/lucide-react.mjs";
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
function AuthPage() {
  const navigate = useNavigate();
  const {
    next
  } = Route$o.useSearch();
  const user = useAuthStore((s) => s.user);
  const [mode, setMode] = reactExports.useState("signin");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [name, setName] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!user) return;
    if (next) window.location.replace(next);
    else navigate({
      to: "/"
    });
  }, [user, navigate, next]);
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = mode === "signup" ? await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: next ? window.location.origin + next : window.location.origin,
          data: {
            display_name: name || email.split("@")[0]
          }
        }
      }) : await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (result.error) throw result.error;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex min-h-screen flex-col items-center justify-center bg-white p-4 sm:p-6", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mb-4 flex w-full max-w-4xl items-center justify-between", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowLeft, { className: "size-3.5" }, void 0, false, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 54,
          columnNumber: 11
        }, this),
        " Back to editor"
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
        lineNumber: 53,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/wiki", className: "text-xs font-medium text-slate-500 transition hover:text-slate-900 hover:underline hover:underline-offset-4", children: "Documentation" }, void 0, false, {
        fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
        lineNumber: 56,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
      lineNumber: 52,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "hidden flex-col justify-between border-r border-slate-200 bg-slate-50/70 p-10 text-slate-900 lg:flex", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-9 rounded-lg object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 65,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-display text-base font-semibold tracking-tight text-slate-900", children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 66,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 64,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs font-semibold text-blue-600", children: "Presentation studio" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 73,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-slate-900", children: [
              "Design slides that ",
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-blue-600", children: "feel alive." }, void 0, false, {
                fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
                lineNumber: 75,
                columnNumber: 36
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 74,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3 text-sm leading-relaxed text-slate-600", children: "Build decks with shapes, morph transitions, live polls, and clean exports." }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 77,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 72,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("ul", { className: "space-y-3.5", children: [{
            icon: Cloud,
            text: "Save your designs and pick up on any device"
          }, {
            icon: Palette,
            text: "40+ shape effects, liquid glass, themes"
          }, {
            icon: MonitorSmartphone,
            text: "Present fullscreen with laser & annotation tools"
          }].map(({
            icon: Icon,
            text
          }) => /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("li", { className: "flex items-center gap-3 text-xs font-medium text-slate-700", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-600", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Icon, { className: "size-4" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 97,
              columnNumber: 21
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 96,
              columnNumber: 19
            }, this),
            text
          ] }, text, true, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 95,
            columnNumber: 19
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 82,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 71,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "text-xs text-slate-500", children: "DiapoLab · Design & presentation editor" }, void 0, false, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 104,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
        lineNumber: 63,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-col justify-center bg-white p-6 sm:p-10", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "mb-6 flex items-center gap-2.5 lg:hidden", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.ico", alt: "DiapoLab", className: "size-8 rounded-lg object-contain" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 110,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-display text-base font-semibold tracking-tight text-slate-900", children: "DiapoLab" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 111,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 109,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-2xl font-semibold tracking-tight text-slate-900", children: mode === "signin" ? "Welcome back" : "Create your account" }, void 0, false, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 116,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-1.5 text-sm text-slate-500", children: mode === "signin" ? "Sign in to sync your designs across devices." : "Sign up to save and share your presentations." }, void 0, false, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 119,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("form", { onSubmit: submit, className: "mt-7 space-y-4", children: [
          mode === "signup" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Field, { label: "Display name", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Ada Lovelace", className: "w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 125,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 124,
            columnNumber: 35
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Field, { label: "Email", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "you@example.com", className: "w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 128,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 127,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Field, { label: "Password", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "relative", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("input", { type: showPassword ? "text" : "password", required: true, minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), placeholder: "••••••••", className: "w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 132,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setShowPassword((s) => !s), "aria-label": showPassword ? "Hide password" : "Show password", className: "absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition hover:text-slate-700", children: showPassword ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(EyeOff, { className: "size-4" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 134,
              columnNumber: 35
            }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Eye, { className: "size-4" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 134,
              columnNumber: 67
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 133,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 131,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 130,
            columnNumber: 13
          }, this),
          error && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-600", children: error }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 139,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "submit", disabled: loading, className: "group flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-60", children: [
            loading && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-4 animate-spin" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 144,
              columnNumber: 27
            }, this),
            mode === "signin" ? "Sign in" : "Create account",
            !loading && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-0.5" }, void 0, false, {
              fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
              lineNumber: 146,
              columnNumber: 28
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 143,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 123,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { onClick: () => {
          setMode(mode === "signin" ? "signup" : "signin");
          setError(null);
        }, className: "text-xs text-slate-500 transition hover:text-slate-900", children: mode === "signin" ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
          "No account yet?",
          " ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-semibold text-blue-600 hover:underline", children: "Sign up" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 157,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 155,
          columnNumber: 36
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
          "Already have an account?",
          " ",
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-semibold text-blue-600 hover:underline", children: "Sign in" }, void 0, false, {
            fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
            lineNumber: 160,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 158,
          columnNumber: 23
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 151,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
          lineNumber: 150,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
        lineNumber: 108,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
      lineNumber: 61,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
    lineNumber: 51,
    columnNumber: 10
  }, this);
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("label", { className: "block", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "mb-1.5 block text-xs font-semibold text-slate-700", children: label }, void 0, false, {
      fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
      lineNumber: 176,
      columnNumber: 7
    }, this),
    children
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/auth.tsx?tsr-split=component",
    lineNumber: 175,
    columnNumber: 10
  }, this);
}
export {
  AuthPage as component
};
