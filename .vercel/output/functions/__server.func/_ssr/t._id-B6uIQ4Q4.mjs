import { r as reactExports, e as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { s as supabase } from "./client-D5gVHxz6.mjs";
import { a7 as Route$3, u as useEditor } from "./router-Bt8mFCgD.mjs";
import { i as isThreeTransition, f as formatTransitionLabel, P as PresentationMode, r as requestPresentationFullscreen } from "./PresentationMode-BdPzuXSR.mjs";
import { S as SlideThumbnail } from "./SlideThumbnail-CHG_3Hm8.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv-formats.mjs";
import { P as Play, aD as MonitorPlay, e as LoaderCircle, f3 as Link2Off, a3 as Lock, aE as Check, E as Copy, aL as ExternalLink, ac as ChevronLeft, ad as ChevronRight, cs as Pause, p as Sun, M as Moon, bt as Rows3, af as LayoutGrid, bF as Maximize2, b9 as QrCode } from "../_libs/lucide-react.mjs";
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
import "../_libs/motion.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/three.mjs";
import "./bar-appearance-C5iDJQFx.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
function formatAspectRatio(w, h) {
  if (!w || !h) return "16:9";
  const r = w / h;
  if (Math.abs(r - 16 / 9) < 0.04) return "16:9";
  if (Math.abs(r - 9 / 16) < 0.04) return "9:16";
  if (Math.abs(r - 4 / 3) < 0.04) return "4:3";
  if (Math.abs(r - 4 / 5) < 0.04) return "4:5";
  if (Math.abs(r - 1) < 0.04) return "1:1";
  if (Math.abs(r - 1240 / 1754) < 0.04) return "A4";
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const d = gcd(Math.round(w), Math.round(h));
  return `${Math.round(w / d)}:${Math.round(h / d)}`;
}
function SharedTemplate() {
  const {
    id
  } = Route$3.useParams();
  const {
    share
  } = Route$3.useSearch();
  const navigate = useNavigate();
  const [error, setError] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [ready, setReady] = reactExports.useState(false);
  const [shareUrl, setShareUrl] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const [viewMode, setViewMode] = reactExports.useState("stage");
  const [stageTone, setStageTone] = reactExports.useState("light");
  const [autoAdvance, setAutoAdvance] = reactExports.useState(false);
  const [qrExpanded, setQrExpanded] = reactExports.useState(true);
  const pages = useEditor((s) => s.pages);
  const currentIndex = useEditor((s) => s.currentIndex);
  const setCurrentPage = useEditor((s) => s.setCurrentPage);
  const presenting = useEditor((s) => s.presenting);
  const canvasW = useEditor((s) => s.canvasW);
  const canvasH = useEditor((s) => s.canvasH);
  const isPrivateShare = Boolean(share);
  const visibleSlides = reactExports.useMemo(() => {
    const shown = pages.map((page, index) => ({
      page,
      index
    })).filter(({
      page
    }) => !page.hiddenInPresent);
    return shown.length > 0 ? shown : pages.map((page, index) => ({
      page,
      index
    }));
  }, [pages]);
  const activeVisiblePos = reactExports.useMemo(() => {
    const pos = visibleSlides.findIndex((item) => item.index === currentIndex);
    return pos >= 0 ? pos : 0;
  }, [visibleSlides, currentIndex]);
  const activeEntry = visibleSlides[activeVisiblePos];
  const hiddenSlideCount = pages.length - visibleSlides.length;
  const hasThreeD = reactExports.useMemo(() => visibleSlides.some(({
    page
  }) => isThreeTransition(page.transition)), [visibleSlides]);
  reactExports.useEffect(() => {
    let cancelled = false;
    setReady(false);
    setError(null);
    setAutoAdvance(false);
    (async () => {
      if (share) {
        const {
          data: data2,
          error: rpcError
        } = await supabase.rpc("get_shared_design", {
          p_design_id: id,
          p_token: share
        });
        if (cancelled) return;
        if (rpcError) {
          setError(/^could not find|does not exist|function/i.test(rpcError.message) ? "Private links are not enabled on this server yet. The database function get_shared_design must be installed." : rpcError.message);
          return;
        }
        if (!data2) {
          setError("This private link is invalid or has been revoked by the owner.");
          return;
        }
        const shared = data2;
        const st2 = useEditor.getState();
        st2.setCanvasSize(shared.canvas_w, shared.canvas_h);
        st2.loadPages(shared.pages);
        const firstVis2 = shared.pages.findIndex((p) => !p.hiddenInPresent);
        if (firstVis2 > 0) st2.setCurrentPage(firstVis2);
        st2.setDesignMeta({
          id: null,
          name: shared.name
        });
        setName(shared.name);
        setReady(true);
        setShareUrl(window.location.href);
        return;
      }
      const {
        data,
        error: err
      } = await supabase.from("public_templates").select("name, canvas_w, canvas_h, pages").eq("id", id).maybeSingle();
      if (cancelled) return;
      if (err || !data) {
        setError("This shared deck doesn't exist or is no longer public.");
        return;
      }
      const loadedPages = data.pages;
      const st = useEditor.getState();
      st.setCanvasSize(data.canvas_w, data.canvas_h);
      st.loadPages(loadedPages);
      const firstVis = loadedPages.findIndex((p) => !p.hiddenInPresent);
      if (firstVis > 0) st.setCurrentPage(firstVis);
      st.setDesignMeta({
        id: null,
        name: data.name
      });
      setName(data.name);
      setReady(true);
      setShareUrl(window.location.href);
    })();
    return () => {
      cancelled = true;
      useEditor.getState().setPresenting(false);
    };
  }, [id, share]);
  reactExports.useEffect(() => {
    if (!name) return;
    const previousTitle = document.title;
    document.title = `${name} — DiapoLab`;
    return () => {
      document.title = previousTitle;
    };
  }, [name]);
  reactExports.useEffect(() => {
    if (!ready || error || presenting) return;
    const onKeyDown = (e) => {
      const target = e.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        if (activeVisiblePos < visibleSlides.length - 1) {
          e.preventDefault();
          setCurrentPage(visibleSlides[activeVisiblePos + 1].index);
        }
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (activeVisiblePos > 0) {
          e.preventDefault();
          setCurrentPage(visibleSlides[activeVisiblePos - 1].index);
        }
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setViewMode((v) => v === "stage" ? "grid" : "stage");
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        void requestPresentationFullscreen();
        useEditor.getState().setPresenting(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [ready, error, presenting, activeVisiblePos, visibleSlides, setCurrentPage]);
  reactExports.useEffect(() => {
    if (!ready || !autoAdvance || presenting || visibleSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      const nextPos = (activeVisiblePos + 1) % visibleSlides.length;
      setCurrentPage(visibleSlides[nextPos].index);
    }, 5e3);
    return () => window.clearInterval(timer);
  }, [ready, autoAdvance, presenting, activeVisiblePos, visibleSlides, setCurrentPage]);
  const startPresentation = (slideIndex) => {
    if (!ready) return;
    setAutoAdvance(false);
    if (typeof slideIndex === "number") {
      setCurrentPage(slideIndex);
    } else if (activeEntry) {
      setCurrentPage(activeEntry.index);
    }
    void requestPresentationFullscreen();
    useEditor.getState().setPresenting(true);
  };
  const handleCopyLink = async () => {
    const urlToCopy = shareUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2e3);
    } catch {
    }
  };
  const handleOpenCopyInEditor = () => {
    const st = useEditor.getState();
    st.setCanvasSize(canvasW, canvasH);
    st.loadPages(structuredClone(pages));
    st.setDesignMeta({
      id: null,
      name: `${name || "Shared deck"} (Copy)`
    });
    navigate({
      to: "/"
    });
  };
  const stepPrev = () => {
    if (activeVisiblePos > 0) {
      setCurrentPage(visibleSlides[activeVisiblePos - 1].index);
    }
  };
  const stepNext = () => {
    if (activeVisiblePos < visibleSlides.length - 1) {
      setCurrentPage(visibleSlides[activeVisiblePos + 1].index);
    }
  };
  const ratioLabel = formatAspectRatio(canvasW, canvasH);
  const aspect = (canvasW / Math.max(1, canvasH)).toFixed(4);
  const stageMaxWidthStyle = {
    maxWidth: `min(100%, calc(62vh * ${aspect}))`
  };
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-h-screen bg-[#fafafa] text-slate-900", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("header", { className: "sticky top-0 z-30 border-b border-slate-200 bg-white", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight text-slate-950", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("img", { src: "/favicon.svg", alt: "", className: "size-6 shrink-0 rounded-md object-contain" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 264,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "DiapoLab" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 265,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 263,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("nav", { className: "hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/marketplace", className: "shrink-0 whitespace-nowrap transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4", children: "Marketplace" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 269,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/wiki", className: "shrink-0 whitespace-nowrap transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4", children: "Documentation" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 272,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "shrink-0 whitespace-nowrap transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4", children: "Workspace" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 275,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 268,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex shrink-0 items-center", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", disabled: !ready || Boolean(error), onClick: () => startPresentation(), className: "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-45", children: [
        ready ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Play, { className: "size-3.5 fill-white" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 282,
          columnNumber: 24
        }, this) : error ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(MonitorPlay, { className: "size-3.5" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 282,
          columnNumber: 75
        }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LoaderCircle, { className: "size-3.5 animate-spin" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 282,
          columnNumber: 114
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: ready ? "Present deck" : error ? "Unavailable" : "Loading" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 283,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 281,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 280,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 262,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 261,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("main", { className: "mx-auto max-w-[1360px] px-6 py-8 lg:px-10 lg:py-10", children: error ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto mt-10 max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center sm:p-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "mx-auto grid size-12 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link2Off, { className: "size-5" }, void 0, false, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 292,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 291,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "mt-5 text-2xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]", children: "Shared link unavailable" }, void 0, false, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 294,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-3 text-sm leading-relaxed text-slate-600", children: error }, void 0, false, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 297,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-7 flex flex-wrap items-center justify-center gap-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700", children: "Open workspace" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 299,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/marketplace", className: "inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50", children: "Browse templates" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 302,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 298,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 290,
      columnNumber: 18
    }, this) : !ready ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-9 w-72 animate-pulse rounded-lg bg-slate-200/80" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 308,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-4 w-56 animate-pulse rounded bg-slate-200/60" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 309,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 307,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "aspect-video w-full animate-pulse rounded-xl border border-slate-200 bg-white" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 312,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "h-80 animate-pulse rounded-xl border border-slate-200 bg-white" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 313,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 311,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 306,
      columnNumber: 29
    }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("section", { className: "mb-8 flex flex-col justify-between gap-5 border-b border-slate-200/80 pb-6 md:flex-row md:items-end", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-slate-950 [text-wrap:balance]", children: name || "Untitled deck" }, void 0, false, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 319,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "inline-flex items-center gap-1.5 font-medium text-slate-700", children: [
              isPrivateShare && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Lock, { className: "size-3.5 text-slate-500", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 324,
                columnNumber: 40
              }, this),
              isPrivateShare ? "Private link" : "Public template"
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 323,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 327,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: isPrivateShare ? "View only" : "Community remixable" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 328,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 329,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "tabular-nums", children: [
              visibleSlides.length,
              " ",
              visibleSlides.length === 1 ? "slide" : "slides"
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 330,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 333,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono tabular-nums", children: [
              canvasW,
              "×",
              canvasH,
              " (",
              ratioLabel,
              ")"
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 334,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 322,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 318,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center gap-2.5 shrink-0", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: handleCopyLink, className: "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", children: [
            copied ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-3.5 text-emerald-600" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 342,
              columnNumber: 29
            }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Copy, { className: "size-3.5 text-slate-500" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 342,
              columnNumber: 79
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: copied ? "Link copied" : "Copy link" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 343,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 341,
            columnNumber: 17
          }, this),
          !isPrivateShare && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: handleOpenCopyInEditor, className: "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ExternalLink, { className: "size-3.5 text-slate-500" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 346,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Open copy in editor" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 347,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 345,
            columnNumber: 37
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 340,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 317,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "min-w-0 space-y-5", children: viewMode === "stage" && activeEntry ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: `group relative flex min-h-[300px] items-center justify-center rounded-xl border p-4 transition-colors duration-200 sm:p-8 ${stageTone === "dark" ? "border-slate-800 bg-[#0b0f19]" : "border-slate-200 bg-[#f1f3f5]"}`, children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "relative w-full overflow-hidden rounded-xl shadow-[0_20px_56px_-18px_rgba(15,23,42,0.28)] ring-1 ring-black/10", style: stageMaxWidthStyle, onDoubleClick: () => startPresentation(activeEntry.index), children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(SlideThumbnail, { page: activeEntry.page, canvasW, canvasH, hidePresentElements: true, className: "w-full" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 359,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 358,
              columnNumber: 23
            }, this),
            visibleSlides.length > 1 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(jsxDevRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: stepPrev, disabled: activeVisiblePos === 0, "aria-label": "Previous slide", className: "absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg border border-slate-200 bg-white text-slate-900 shadow-md transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:pointer-events-none disabled:opacity-0 sm:left-5", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronLeft, { className: "size-5" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 364,
                columnNumber: 29
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 363,
                columnNumber: 27
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: stepNext, disabled: activeVisiblePos >= visibleSlides.length - 1, "aria-label": "Next slide", className: "absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg border border-slate-200 bg-white text-slate-900 shadow-md transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:pointer-events-none disabled:opacity-0 sm:right-5", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronRight, { className: "size-5" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 367,
                columnNumber: 29
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 366,
                columnNumber: 27
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 362,
              columnNumber: 52
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 357,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: stepPrev, disabled: activeVisiblePos === 0, "aria-label": "Previous slide", className: "grid size-9 place-items-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronLeft, { className: "size-4" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 376,
                columnNumber: 27
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 375,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "min-w-[4.5rem] text-center font-mono text-xs font-medium tabular-nums text-slate-700", children: [
                String(activeVisiblePos + 1).padStart(2, "0"),
                " /",
                " ",
                String(visibleSlides.length).padStart(2, "0")
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 378,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: stepNext, disabled: activeVisiblePos >= visibleSlides.length - 1, "aria-label": "Next slide", className: "grid size-9 place-items-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ChevronRight, { className: "size-4" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 383,
                columnNumber: 27
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 382,
                columnNumber: 25
              }, this),
              visibleSlides.length > 1 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setAutoAdvance((v) => !v), className: `ml-1 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-medium transition-colors ${autoAdvance ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`, children: [
                autoAdvance ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Pause, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 387,
                  columnNumber: 44
                }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Play, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 387,
                  columnNumber: 77
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: autoAdvance ? "Pause preview" : "Auto-advance" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 388,
                  columnNumber: 29
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 386,
                columnNumber: 54
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 374,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-0.5 rounded-lg bg-slate-100 p-1", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setStageTone("light"), "aria-label": "Light stage background", className: `inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${stageTone === "light" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`, children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Sun, { className: "size-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 396,
                    columnNumber: 29
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Light" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 397,
                    columnNumber: 29
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 395,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setStageTone("dark"), "aria-label": "Dark stage background", className: `inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${stageTone === "dark" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`, children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Moon, { className: "size-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 400,
                    columnNumber: 29
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Dark" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 401,
                    columnNumber: 29
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 399,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 394,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-0.5 rounded-lg bg-slate-100 p-1", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setViewMode("stage"), className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-900 shadow-2xs", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Rows3, { className: "size-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 408,
                    columnNumber: 29
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Stage" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 409,
                    columnNumber: 29
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 407,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setViewMode("grid"), className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 412,
                    columnNumber: 29
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Grid" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 413,
                    columnNumber: 29
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 411,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 406,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => startPresentation(activeEntry.index), className: "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-600", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Maximize2, { className: "size-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 418,
                  columnNumber: 27
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: [
                  "Fullscreen from #",
                  activeVisiblePos + 1
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 419,
                  columnNumber: 27
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 417,
                columnNumber: 25
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 392,
              columnNumber: 23
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 373,
            columnNumber: 21
          }, this),
          visibleSlides.length > 1 && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "overflow-x-auto pb-2", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex gap-3", children: visibleSlides.map(({
            page,
            index
          }, visIdx) => {
            const selected = index === activeEntry.index;
            return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { role: "button", tabIndex: 0, onClick: () => setCurrentPage(index), onDoubleClick: () => startPresentation(index), onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setCurrentPage(index);
              }
            }, "aria-label": `Go to slide ${visIdx + 1}`, "aria-current": selected ? "true" : void 0, className: "group shrink-0 cursor-pointer text-left focus-visible:outline-none", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: `w-36 overflow-hidden rounded-xl border bg-white transition-all sm:w-40 ${selected ? "border-blue-600 ring-2 ring-blue-600/25" : "border-slate-200 opacity-85 hover:border-slate-300 hover:opacity-100"}`, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(SlideThumbnail, { page, canvasW, canvasH, hidePresentElements: true, className: "w-full" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 439,
                columnNumber: 35
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 438,
                columnNumber: 33
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-1.5 flex items-center justify-between px-0.5 text-[11px] tabular-nums", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: selected ? "font-semibold text-blue-600" : "font-mono text-slate-500", children: String(visIdx + 1).padStart(2, "0") }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 442,
                  columnNumber: 35
                }, this),
                page.transition && page.transition !== "none" && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "truncate text-[10px] text-slate-400", children: formatTransitionLabel(page.transition) }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 445,
                  columnNumber: 85
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 441,
                columnNumber: 33
              }, this)
            ] }, page.id, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 432,
              columnNumber: 28
            }, this);
          }) }, void 0, false, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 426,
            columnNumber: 25
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 425,
            columnNumber: 50
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 356,
          columnNumber: 56
        }, this) : (
          /* Grid Overview Mode */
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-xs font-medium text-slate-600 tabular-nums", children: [
                "All ",
                visibleSlides.length,
                " ",
                visibleSlides.length === 1 ? "slide" : "slides",
                " ",
                "· Click to inspect or double-click to present"
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 456,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center gap-0.5 rounded-lg bg-slate-100 p-1", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setViewMode("stage"), className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Rows3, { className: "size-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 462,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Stage" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 463,
                    columnNumber: 27
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 461,
                  columnNumber: 25
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setViewMode("grid"), className: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-900 shadow-2xs", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(LayoutGrid, { className: "size-3.5" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 466,
                    columnNumber: 27
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Grid" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 467,
                    columnNumber: 27
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 465,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 460,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 455,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3", children: visibleSlides.map(({
              page,
              index
            }, visIdx) => {
              const selected = index === activeEntry?.index;
              return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { role: "button", tabIndex: 0, onClick: () => {
                setCurrentPage(index);
                setViewMode("stage");
              }, onDoubleClick: () => startPresentation(index), onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setCurrentPage(index);
                  setViewMode("stage");
                }
              }, className: "group cursor-pointer text-left focus-visible:outline-none", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: `overflow-hidden rounded-xl border bg-white transition-all duration-150 ${selected ? "border-blue-600 ring-2 ring-blue-600/20" : "border-slate-200 hover:border-slate-300 hover:shadow-sm"}`, children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(SlideThumbnail, { page, canvasW, canvasH, hidePresentElements: true, className: "w-full" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 489,
                  columnNumber: 31
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 488,
                  columnNumber: 29
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-2 flex items-center justify-between px-0.5 text-xs text-slate-500", children: [
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono font-medium tabular-nums text-slate-800", children: [
                    "Slide ",
                    String(visIdx + 1).padStart(2, "0")
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 492,
                    columnNumber: 31
                  }, this),
                  /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "text-[11px] text-slate-400", children: page.transition && page.transition !== "none" ? formatTransitionLabel(page.transition) : "Standard" }, void 0, false, {
                    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                    lineNumber: 495,
                    columnNumber: 31
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 491,
                  columnNumber: 29
                }, this)
              ] }, page.id, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 478,
                columnNumber: 26
              }, this);
            }) }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 472,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 454,
            columnNumber: 13
          }, this)
        ) }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 355,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("aside", { className: "rounded-xl border border-slate-200 bg-white p-6", children: [
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "text-sm font-semibold text-slate-950", children: "Deck overview" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 508,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: () => setQrExpanded((v) => !v), "aria-expanded": qrExpanded, className: "inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QrCode, { className: "size-3.5" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 510,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: qrExpanded ? "Hide QR" : "Show QR" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 511,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 509,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 507,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dl", { className: "mt-4 divide-y divide-slate-100 text-xs", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between py-2.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dt", { className: "text-slate-500", children: "Access" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 517,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dd", { className: "font-medium text-slate-900", children: isPrivateShare ? "Private link · View only" : "Public · View & remix" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 518,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 516,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between py-2.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dt", { className: "text-slate-500", children: "Slides" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 523,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dd", { className: "font-mono font-medium tabular-nums text-slate-900", children: [
                visibleSlides.length,
                hiddenSlideCount > 0 ? ` (${hiddenSlideCount} hidden)` : ""
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 524,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 522,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between py-2.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dt", { className: "text-slate-500", children: "Format" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 530,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dd", { className: "font-mono font-medium tabular-nums text-slate-900", children: [
                canvasW,
                "×",
                canvasH,
                " · ",
                ratioLabel
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 531,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 529,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between py-2.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dt", { className: "text-slate-500", children: "Transitions" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 536,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("dd", { className: "font-medium text-slate-900", children: hasThreeD ? "Interactive 3D & motion" : "Slide motion" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 537,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 535,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 515,
            columnNumber: 17
          }, this),
          qrExpanded && shareUrl && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-5 border-t border-slate-100 pt-5 text-center", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mx-auto inline-block rounded-xl border border-slate-200 bg-white p-3", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QRCodeSVG, { value: shareUrl, size: 120, level: "M", marginSize: 1 }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 545,
              columnNumber: 23
            }, this) }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 544,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2.5 text-xs leading-relaxed text-slate-500", children: "Scan to open this presentation on your phone or tablet." }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 547,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 543,
            columnNumber: 44
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-5 space-y-2 border-t border-slate-100 pt-5", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: handleCopyLink, className: "flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50", children: [
              copied ? /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Check, { className: "size-3.5 text-emerald-600" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 554,
                columnNumber: 31
              }, this) : /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Copy, { className: "size-3.5 text-slate-500" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 554,
                columnNumber: 81
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: copied ? "Link copied to clipboard" : "Copy share link" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 555,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 553,
              columnNumber: 19
            }, this),
            !isPrivateShare && /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("button", { type: "button", onClick: handleOpenCopyInEditor, className: "flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(ExternalLink, { className: "size-3.5 text-slate-500" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 558,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Open copy in editor" }, void 0, false, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 559,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 557,
              columnNumber: 39
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 552,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-5 border-t border-slate-100 pt-4 text-[11px] text-slate-500", children: [
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "font-medium text-slate-700", children: "Shortcuts" }, void 0, false, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 564,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-2 space-y-1.5", children: [
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Navigate slides" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 567,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-slate-700", children: "← / →" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 568,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 566,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Fullscreen present" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 571,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-slate-700", children: "F" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 572,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 570,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: "Toggle slide grid" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 575,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "font-mono text-slate-700", children: "G" }, void 0, false, {
                  fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                  lineNumber: 576,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
                lineNumber: 574,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
              lineNumber: 565,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
            lineNumber: 563,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 506,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 353,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 315,
      columnNumber: 20
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 289,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("footer", { className: "mx-auto mt-10 flex max-w-[1360px] items-center justify-between border-t border-slate-200/80 px-6 py-6 text-xs text-slate-500 lg:px-10", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { children: [
        "Shared via",
        " ",
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/", className: "font-medium text-slate-700 hover:text-blue-600", children: "DiapoLab" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 588,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 586,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("span", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/marketplace", className: "hover:text-slate-900", children: "Marketplace" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 593,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Link, { to: "/wiki", className: "hover:text-slate-900", children: "Documentation" }, void 0, false, {
          fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
          lineNumber: 596,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
        lineNumber: 592,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 585,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(PresentationMode, {}, void 0, false, {
      fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
      lineNumber: 602,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/t.$id.tsx?tsr-split=component",
    lineNumber: 259,
    columnNumber: 10
  }, this);
}
export {
  SharedTemplate as component
};
