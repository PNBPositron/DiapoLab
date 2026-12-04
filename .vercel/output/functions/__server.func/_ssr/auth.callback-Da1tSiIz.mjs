import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-D5gVHxz6.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function AuthCallback() {
  reactExports.useEffect(() => {
    const finish = async () => {
      const code = new URLSearchParams(window.location.search).get("code");
      const next = new URLSearchParams(window.location.search).get("next");
      if (code) await supabase.auth.exchangeCodeForSession(code);
      window.location.replace(next?.startsWith("/") ? next : "/");
    };
    void finish();
  }, []);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "grid min-h-screen place-items-center bg-ink font-mono text-sm text-teal", children: "Completing GitHub sign-in…" }, void 0, false, {
    fileName: "/app/applet/src/routes/auth.callback.tsx?tsr-split=component",
    lineNumber: 13,
    columnNumber: 10
  }, this);
}
export {
  AuthCallback as component
};
