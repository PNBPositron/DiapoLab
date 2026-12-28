import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  newImage,
  newShape,
  newText,
  useEditor,
  type AnyElement,
  type ElementAnimation,
  type SlideTransition,
} from "@/store/editor";
import { CanvasElement } from "./CanvasElement";
import { ensureFontsForPages } from "@/lib/fontLoader";
import { prepareImage } from "@/lib/image-assets";
import { importPPTXFile } from "@/lib/import-pptx";
import { importJSONFile } from "@/lib/export";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignStartHorizontal,
  AlignStartVertical,
  BringToFront,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardPaste,
  Columns2,
  Copy,
  CopyPlus,
  FileUp,
  Grid3x3,
  Group,
  Heading2,
  History,
  ImagePlus,
  LayoutTemplate,
  Lock,
  Magnet,
  Minus,
  Monitor,
  MonitorOff,
  Palette,
  Plus,
  SendToBack,
  Shapes,
  SlidersHorizontal,
  StickyNote,
  Trash2,
  Type,
  Ungroup,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChipGroup, OptionGrid, PanelHeader } from "./ui/selectors";
import { VersionHistoryDialog } from "./VersionHistoryDialog";
import { ThreeSceneDialog } from "./ThreeSceneDialog";
import {
  TRANSITION_OPTIONS,
  TRANSITION_ICONS,
  TRANSITION_CATEGORIES,
  ELEMENT_ANIMATION_OPTIONS,
  getDefaultTransitionDurationMs,
  getTransitionCategory,
  isGlitchTransition,
  isThreeTransition,
  formatTransitionLabel,
  type TransitionCategory,
} from "@/lib/motion-catalog";
import { resolveThreeScene } from "@/lib/three-scene";
import { ThreeTransitionStage } from "./ThreeTransitionStage";
import { useSettings } from "@/store/settings";
import { playTransitionSound } from "@/lib/transition-sound";

export function Canvas() {
  const {
    elements,
    bgColor,
    select,
    selectAll,
    guides,
    canvasW,
    canvasH,
    pages,
    currentIndex,
    selectedId,
    selectedIds,
    selectMany,
    clipboard,
    update,
    setTransition,
    setTransitionZoom,
    setTransitionDuration,
    applyTransitionToDeck,
    setNotes,
    snapping,
    toggleSnapping,
    copySelected,
    paste,
    duplicateSelected,
    removeSelected,
    bringForward,
    sendBackward,
    bringToFront,
    sendToBack,
    groupSelected,
    ungroupSelected,
    alignSelected,
    toggleHideInPresent,
    openCanvasSize,
    add,
    setTool,
    setCurrentPage,
  } = useEditor();
  const page = pages[currentIndex];
  const currentTransition: SlideTransition = page.transition ?? "none";
  const wrapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState(0.5);
  const fitScaleRef = useRef(0.5);
  const [zoom, setZoom] = useState<number | null>(null);
  const [zoomMenuOpen, setZoomMenuOpen] = useState(false);
  const [spaceHeld, setSpaceHeld] = useState(false);
  const [panning, setPanning] = useState(false);
  const [dragOverFile, setDragOverFile] = useState(false);
  const [hoveredTransition, setHoveredTransition] = useState<SlideTransition | null>(null);
  const [transitionCategory, setTransitionCategory] = useState<TransitionCategory>("all");
  const [appliedDeckNotice, setAppliedDeckNotice] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [sceneEditorOpen, setSceneEditorOpen] = useState(false);
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number; hasTarget: boolean } | null>(null);
  const [lassoPoints, setLassoPoints] = useState<Array<{ x: number; y: number }> | null>(null);
  const lassoRef = useRef<{
    pointerId: number;
    points: Array<{ x: number; y: number }>;
    additive: boolean;
  } | null>(null);
  const transitionSound = useSettings((s) => s.transitionSound);
  const setTransitionSound = useSettings((s) => s.setTransitionSound);
  const canvasGrid = useSettings((s) => s.canvasGrid);
  const toggleCanvasGrid = useSettings((s) => s.toggleCanvasGrid);
  const editorDark = useSettings((s) => s.editorDark);
  const activePreviewTransition = hoveredTransition ?? currentTransition;
  const isThreeActive = isThreeTransition(currentTransition);
  const isThreePreview = isThreeTransition(activePreviewTransition);
  const currentThreeScene = resolveThreeScene(page.threeScene);
  const scale = zoom ?? fitScale;
  const changeZoom = (value: number) => setZoom(Math.max(0.1, Math.min(3, value)));
  const notesText = page.notes ?? "";
  const notesWords = notesText.trim() ? notesText.trim().split(/\s+/).length : 0;

  // Detect dark slide background so quick-inserted title text starts with legible contrast.
  const isSlideDark = (() => {
    const m = bgColor.trim().match(/^#([0-9a-f]{6})$/i);
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const lum = (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
    return lum < 135;
  })();

  const insertImageFile = async (file: File, offsetIndex = 0) => {
    try {
      const dataUrl = await prepareImage(file);
      const img = new Image();
      img.src = dataUrl;
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        if (img.complete) resolve();
      });
      const st = useEditor.getState();
      const nw = img.naturalWidth || 640;
      const nh = img.naturalHeight || 420;
      const maxW = Math.round(st.canvasW * 0.6);
      const maxH = Math.round(st.canvasH * 0.6);
      const ratio = Math.min(maxW / nw, maxH / nh, 1);
      const width = Math.max(80, Math.round(nw * ratio));
      const height = Math.max(80, Math.round(nh * ratio));
      const step = offsetIndex * 32;
      const x = Math.round((st.canvasW - width) / 2) + step;
      const y = Math.round((st.canvasH - height) / 2) + step;
      st.add(newImage(dataUrl, { x, y, width, height }));
      toast.success(`Added ${file.name || "image"}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add image");
    }
  };

  useEffect(() => {
    void ensureFontsForPages(
      pages.map((page) => ({
        elements: page.elements.filter(
          (element): element is Extract<typeof element, { fontFamily?: string }> =>
            "fontFamily" in element,
        ),
      })),
    );
  }, [pages]);

  useEffect(() => {
    const fit = () => {
      const el = wrapRef.current;
      if (!el) return;
      const padding = 80;
      const sx = (el.clientWidth - padding) / canvasW;
      const sy = (el.clientHeight - padding) / canvasH;
      const nextFit = Math.max(0.1, Math.min(sx, sy, 1));
      fitScaleRef.current = nextFit;
      setFitScale(nextFit);
    };
    fit();
    const obs = new ResizeObserver(fit);
    if (wrapRef.current) obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, [canvasW, canvasH]);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      if ((event.target as HTMLElement).closest('[contenteditable="true"]')) return;
      // plain wheel scrolls the canvas; zoom only with Ctrl/Cmd + wheel
      if (!(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      const delta =
        event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? node.clientHeight : 1);
      setZoom((value) =>
        Math.max(0.1, Math.min(3, (value ?? fitScale) * Math.exp(-delta * 0.002))),
      );
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [fitScale]);

  useEffect(() => {
    const isTyping = (t: HTMLElement | null) =>
      t?.tagName === "INPUT" || t?.tagName === "TEXTAREA" || t?.isContentEditable;

    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (useEditor.getState().presenting) return;
      if (e.code === "Space" && !isTyping(t) && t?.tagName !== "BUTTON") {
        e.preventDefault();
        setSpaceHeld(true);
        return;
      }
      if (isTyping(t)) return;

      const st = useEditor.getState();
      if (e.key === "Escape") {
        if (st.croppingId) return;
        if (st.formatPainter) {
          st.clearFormatPainter();
          return;
        }
        if (st.selectedIds.length > 0 || st.selectedId) {
          st.select(null);
        }
        return;
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (st.selectedIds.length > 0 || st.selectedId) {
          e.preventDefault();
          st.removeSelected();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) st.redo();
        else st.undo();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "a") {
        e.preventDefault();
        st.selectAll();
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "d" || e.key === "D")) {
        if (st.selectedIds.length > 0 || st.selectedId) {
          e.preventDefault();
          st.duplicateSelected();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        const el = st.selectedId ? st.elements.find((item) => item.id === st.selectedId) : null;
        if (el && (el.type === "text" || el.type === "button")) {
          e.preventDefault();
          st.update(el.id, { fontWeight: (el.fontWeight ?? 400) >= 700 ? 400 : 700 } as never);
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "g") {
        if (e.shiftKey) {
          if (st.selectedIds.length > 0) {
            e.preventDefault();
            st.ungroupSelected();
          }
        } else if (st.selectedIds.length > 1) {
          e.preventDefault();
          st.groupSelected();
        }
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "]" || e.key === "}")) {
        if (st.selectedId) {
          e.preventDefault();
          if (e.shiftKey) st.bringToFront(st.selectedId);
          else st.bringForward(st.selectedId);
        }
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "[" || e.key === "{")) {
        if (st.selectedId) {
          e.preventDefault();
          if (e.shiftKey) st.sendToBack(st.selectedId);
          else st.sendBackward(st.selectedId);
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "0") {
        e.preventDefault();
        setZoom(null);
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "=" || e.key === "+")) {
        e.preventDefault();
        setZoom((v) => Math.min(3, (v ?? fitScaleRef.current) + 0.15));
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "-") {
        e.preventDefault();
        setZoom((v) => Math.max(0.1, (v ?? fitScaleRef.current) - 0.15));
      }
      if (e.key === "PageDown" || (e.altKey && e.key === "ArrowRight")) {
        if (st.currentIndex < st.pages.length - 1) {
          e.preventDefault();
          st.setCurrentPage(st.currentIndex + 1);
        }
        return;
      }
      if (e.key === "PageUp" || (e.altKey && e.key === "ArrowLeft")) {
        if (st.currentIndex > 0) {
          e.preventDefault();
          st.setCurrentPage(st.currentIndex - 1);
        }
        return;
      }
      // Nudge: arrows = 1px, Shift+arrows = 10px
      if (e.key.startsWith("Arrow") && !e.altKey) {
        const ids = st.selectedIds.length ? st.selectedIds : st.selectedId ? [st.selectedId] : [];
        if (!ids.length) return;
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        st.nudgeSelected(dx, dy);
      }
    };
    const onCopy = (e: ClipboardEvent) => {
      if (useEditor.getState().presenting) return;
      if (isTyping(document.activeElement as HTMLElement | null)) return;
      const state = useEditor.getState();
      const element = state.elements.find((item) => item.id === state.selectedId);
      if (!element || !e.clipboardData) return;
      const serialized = JSON.stringify(element);
      e.clipboardData.setData("text/plain", `DIAPOLAB_ELEMENT_V1:${serialized}`);
      try {
        localStorage.setItem(
          "diapolab:element-clipboard:v1",
          JSON.stringify({ expiresAt: Date.now() + 15 * 60 * 1000, element }),
        );
      } catch {
        // The system clipboard remains the primary transfer path.
      }
      e.preventDefault();
      useEditor.setState({ clipboard: JSON.parse(serialized) as AnyElement });
    };
    const onPaste = (e: ClipboardEvent) => {
      if (useEditor.getState().presenting) return;
      if (isTyping(document.activeElement as HTMLElement | null)) return;
      const pastedText = e.clipboardData?.getData("text/plain") ?? "";
      const marker = "DIAPOLAB_ELEMENT_V1:";
      let elementPayload = pastedText.startsWith(marker) ? pastedText.slice(marker.length) : "";
      if (!elementPayload) {
        try {
          const stored = JSON.parse(
            localStorage.getItem("diapolab:element-clipboard:v1") ?? "null",
          );
          if (stored?.expiresAt > Date.now() && stored.element) {
            elementPayload = JSON.stringify(stored.element);
          }
        } catch {
          // Continue with normal paste handling when the cross-tab fallback is unavailable.
        }
      }
      if (elementPayload) {
        try {
          const element = JSON.parse(elementPayload) as AnyElement;
          if (
            element &&
            typeof element === "object" &&
            typeof element.type === "string" &&
            Number.isFinite(element.x) &&
            Number.isFinite(element.y) &&
            Number.isFinite(element.width) &&
            Number.isFinite(element.height)
          ) {
            e.preventDefault();
            useEditor.setState({ clipboard: element });
            useEditor.getState().paste();
            return;
          }
        } catch {
          // Ignore malformed app clipboard content and continue with normal paste handling.
        }
      }
      const files = Array.from(e.clipboardData?.files ?? []).filter((f) =>
        f.type.startsWith("image/"),
      );
      if (files.length === 0) return;
      e.preventDefault();
      files.forEach((f, idx) => void insertImageFile(f, idx));
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") setSpaceHeld(false);
    };
    const onBlur = () => {
      setSpaceHeld(false);
      setPanning(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("copy", onCopy);
    window.addEventListener("paste", onPaste);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("copy", onCopy);
      window.removeEventListener("paste", onPaste);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    if (!ctxMenu) return;
    const close = () => setCtxMenu(null);
    window.addEventListener("mousedown", close);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("blur", close);
    };
  }, [ctxMenu]);

  const beginLasso = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      event.button !== 0 ||
      (event.target as HTMLElement).closest("[data-canvas-element]") ||
      useEditor.getState().presenting
    ) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = {
      x: ((event.clientX - bounds.left) / bounds.width) * canvasW,
      y: ((event.clientY - bounds.top) / bounds.height) * canvasH,
    };
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    lassoRef.current = {
      pointerId: event.pointerId,
      points: [point],
      additive: event.shiftKey || event.ctrlKey || event.metaKey,
    };
    setLassoPoints([point]);
  };

  const moveLasso = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = lassoRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = {
      x: Math.max(0, Math.min(canvasW, ((event.clientX - bounds.left) / bounds.width) * canvasW)),
      y: Math.max(0, Math.min(canvasH, ((event.clientY - bounds.top) / bounds.height) * canvasH)),
    };
    const previous = gesture.points[gesture.points.length - 1];
    if (Math.hypot(point.x - previous.x, point.y - previous.y) < 3) return;
    gesture.points.push(point);
    setLassoPoints([...gesture.points]);
  };

  const finishLasso = (event: ReactPointerEvent<HTMLDivElement>) => {
    const gesture = lassoRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    lassoRef.current = null;
    setLassoPoints(null);
    if (gesture.points.length < 3) {
      if (useEditor.getState().formatPainter) {
        useEditor.getState().clearFormatPainter();
      } else if (!gesture.additive) {
        select(null);
      }
      return;
    }
    const contains = (x: number, y: number) => {
      let inside = false;
      for (let i = 0, j = gesture.points.length - 1; i < gesture.points.length; j = i++) {
        const a = gesture.points[i];
        const b = gesture.points[j];
        if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) {
          inside = !inside;
        }
      }
      return inside;
    };
    const hits = elements
      .filter(
        (element) =>
          !element.hidden &&
          contains(element.x + element.width / 2, element.y + element.height / 2),
      )
      .map((element) => element.id);
    selectMany(gesture.additive ? [...selectedIds, ...hits] : hits);
  };

  const activeEl = selectedId ? elements.find((e) => e.id === selectedId) : undefined;
  const selectedEls = elements.filter((e) => selectedIds.includes(e.id));
  const sharedGroupId = selectedEls[0]?.groupId;
  const isSelGrouped = Boolean(
    selectedEls.length > 1 &&
    sharedGroupId &&
    selectedEls.every((e) => e.groupId === sharedGroupId),
  );

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full overflow-hidden"
      aria-label="Slide preview"
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes("Files")) {
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
          setDragOverFile(true);
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setDragOverFile(false);
        }
      }}
      onDrop={(e) => {
        if (!e.dataTransfer.files?.length) return;
        e.preventDefault();
        setDragOverFile(false);
        const files = Array.from(e.dataTransfer.files);
        const deckFile = files.find((f) => /\.(pptx|json)$/i.test(f.name));
        if (deckFile) {
          const run = /\.pptx$/i.test(deckFile.name)
            ? importPPTXFile(deckFile)
            : importJSONFile(deckFile);
          void run
            .then(() => toast.success(`Imported ${deckFile.name}`))
            .catch((err) =>
              toast.error(err instanceof Error ? err.message : "Could not import file"),
            );
          return;
        }
        const imageFiles = files.filter((f) => f.type.startsWith("image/"));
        if (imageFiles.length > 0) {
          imageFiles.forEach((f, idx) => void insertImageFile(f, idx));
        } else {
          toast.info("Drop an image (.png, .jpg, .webp) or deck (.pptx, .json)");
        }
      }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest('[contenteditable="true"]')) return;
        const elNode = (e.target as HTMLElement).closest<HTMLElement>("[data-canvas-element]");
        const elId = elNode?.dataset.elementId;
        if (elId && !selectedIds.includes(elId)) {
          select(elId);
        }
        e.preventDefault();
        const menuW = 224;
        const menuH = elId || selectedId ? 330 : 190;
        const x = Math.min(e.clientX, window.innerWidth - menuW - 12);
        const y = Math.min(e.clientY, window.innerHeight - menuH - 12);
        setCtxMenu({
          x: Math.max(12, x),
          y: Math.max(12, y),
          hasTarget: Boolean(elId || selectedId),
        });
      }}
    >
      <div
        ref={scrollRef}
        onMouseDownCapture={(e) => {
          if (!spaceHeld && e.button !== 1) return;
          const scroller = scrollRef.current;
          if (!scroller) return;
          e.preventDefault();
          e.stopPropagation();
          setPanning(true);
          const startX = e.clientX;
          const startY = e.clientY;
          const startLeft = scroller.scrollLeft;
          const startTop = scroller.scrollTop;
          const onMove = (m: MouseEvent) => {
            scroller.scrollLeft = startLeft - (m.clientX - startX);
            scroller.scrollTop = startTop - (m.clientY - startY);
          };
          const onUp = () => {
            setPanning(false);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
          };
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onUp);
        }}
        className={`absolute inset-0 overflow-auto pb-16 ${
          panning ? "cursor-grabbing select-none" : spaceHeld ? "cursor-grab select-none" : ""
        }`}
      >
        <div className="flex min-h-full min-w-full w-max items-center justify-center p-10">
          <div
            className="relative shrink-0"
            style={{
              width: canvasW * scale,
              height: canvasH * scale,
              transition: "width 120ms ease-out, height 120ms ease-out",
            }}
          >
            <div
              id="canvas-export"
              onPointerDown={beginLasso}
              onPointerMove={moveLasso}
              onPointerUp={finishLasso}
              onPointerCancel={() => {
                lassoRef.current = null;
                setLassoPoints(null);
              }}
              className="absolute left-0 top-0 overflow-hidden rounded-lg ring-1 ring-slate-200/80 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12)]"
              style={{
                width: canvasW,
                height: canvasH,
                backgroundColor: "#ffffff",
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                isolation: "isolate",
              }}
            >
              {page.bgImage ? (
                <img
                  src={page.bgImage}
                  alt=""
                  aria-hidden="true"
                  crossOrigin="anonymous"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="pointer-events-none absolute inset-0 z-0 size-full"
                  style={{
                    objectFit: page.bgFit ?? "cover",
                    objectPosition: "center",
                    backgroundColor: bgColor,
                  }}
                />
              ) : bgColor.includes("gradient(") ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{ background: bgColor }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="editor-slide-dots pointer-events-none absolute inset-0 z-0"
                  style={{
                    backgroundColor: bgColor,
                    backgroundImage:
                      "radial-gradient(rgba(148, 163, 184, 0.28) 1.5px, transparent 1.5px)",
                    backgroundSize: "28px 28px",
                  }}
                />
              )}
              <div className="relative size-full">
                {elements
                  .filter((el) => !el.hidden)
                  .map((el) => (
                    <CanvasElement key={el.id} element={el} scale={scale} />
                  ))}
              </div>
              {(guides.v.length > 0 || guides.h.length > 0) && (
                <div className="pointer-events-none absolute inset-0 z-50">
                  {guides.v.map((x, i) => (
                    <div
                      key={`v${i}-${x}`}
                      style={{
                        position: "absolute",
                        left: x,
                        top: 0,
                        width: 1 / scale,
                        height: canvasH,
                        background: "#ff0080",
                        boxShadow: `0 0 ${4 / scale}px #ff0080`,
                      }}
                    />
                  ))}
                  {guides.h.map((y, i) => (
                    <div
                      key={`h${i}-${y}`}
                      style={{
                        position: "absolute",
                        top: y,
                        left: 0,
                        height: 1 / scale,
                        width: canvasW,
                        background: "#ff0080",
                        boxShadow: `0 0 ${4 / scale}px #ff0080`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            {lassoPoints && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-[60] overflow-visible"
                width={canvasW}
                height={canvasH}
                viewBox={`0 0 ${canvasW} ${canvasH}`}
                style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
              >
                <path
                  d={`${lassoPoints.map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`).join(" ")}${lassoPoints.length > 2 ? " Z" : ""}`}
                  fill="rgba(37, 99, 235, 0.12)"
                  stroke="#2563eb"
                  strokeWidth={2 / scale}
                  strokeDasharray={`${6 / scale} ${4 / scale}`}
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {/* Editor-only alignment grid overlay — kept outside #canvas-export so exports stay clean */}
            {canvasGrid && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 overflow-hidden rounded-lg"
                style={{
                  width: canvasW,
                  height: canvasH,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                  backgroundImage:
                    "linear-gradient(to right, rgba(37,99,235,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.14) 1px, transparent 1px), linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)",
                  backgroundSize: "160px 160px, 160px 160px, 40px 40px, 40px 40px",
                }}
              />
            )}
            {/* Editor-only empty slide quick-start — outside #canvas-export so exports stay blank */}
            {elements.length === 0 && !page.bgImage && (
              <div
                onMouseDown={(e) => e.stopPropagation()}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4"
              >
                <div className="studio-dock pointer-events-auto w-[min(400px,100%)] rounded-2xl p-4 shadow-lg">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-tight text-slate-500">
                      Slide {currentIndex + 1} · Blank canvas
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">Ctrl+K</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        add(
                          newText({
                            x: Math.round((canvasW - 960) / 2),
                            y: Math.round(canvasH / 2 - 110),
                            width: 960,
                            height: 140,
                            fontSize: 84,
                            fontWeight: 700,
                            align: "center",
                            text: "Presentation Title",
                            color: isSlideDark ? "#ffffff" : "#0f172a",
                          }),
                        )
                      }
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        editorDark
                          ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-blue-500 hover:bg-blue-950/50 hover:text-blue-300"
                          : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700"
                      }`}
                    >
                      <Type className="size-4 shrink-0 text-blue-600" />
                      <span>Add title</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fg = isSlideDark ? "#ffffff" : "#0f172a";
                        const sub = isSlideDark ? "#cbd5e1" : "#475569";
                        add(
                          newText({
                            x: Math.round(canvasW * 0.1),
                            y: Math.round(canvasH * 0.34),
                            width: Math.round(canvasW * 0.8),
                            height: 140,
                            fontSize: 80,
                            fontWeight: 700,
                            align: "center",
                            text: "Executive Summary",
                            color: fg,
                          }),
                        );
                        add(
                          newText({
                            x: Math.round(canvasW * 0.18),
                            y: Math.round(canvasH * 0.52),
                            width: Math.round(canvasW * 0.64),
                            height: 90,
                            fontFamily: "DM Sans",
                            fontSize: 34,
                            fontWeight: 500,
                            align: "center",
                            text: "Concise subtitle explaining the key takeaway.",
                            color: sub,
                          }),
                        );
                      }}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        editorDark
                          ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-blue-500 hover:bg-blue-950/50 hover:text-blue-300"
                          : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700"
                      }`}
                    >
                      <Heading2 className="size-4 shrink-0 text-blue-600" />
                      <span>Title + subtitle</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fg = isSlideDark ? "#ffffff" : "#0f172a";
                        const cardBg = isSlideDark ? "#1e293b" : "#f8fafc";
                        const cardBorder = isSlideDark ? "#334155" : "#e2e8f0";
                        const padX = Math.round(canvasW * 0.08);
                        const colW = Math.round((canvasW - padX * 2 - 48) / 2);
                        const cardY = Math.round(canvasH * 0.28);
                        const cardH = Math.round(canvasH * 0.58);
                        add(
                          newText({
                            x: padX,
                            y: Math.round(canvasH * 0.1),
                            width: canvasW - padX * 2,
                            height: 100,
                            fontSize: 56,
                            fontWeight: 800,
                            align: "left",
                            text: "Key Comparison",
                            color: fg,
                          }),
                        );
                        add(
                          newShape("rect", {
                            x: padX,
                            y: cardY,
                            width: colW,
                            height: cardH,
                            cornerRadius: 20,
                            fill: cardBg,
                            stroke: cardBorder,
                            strokeWidth: 2,
                          }),
                        );
                        add(
                          newShape("rect", {
                            x: padX + colW + 48,
                            y: cardY,
                            width: colW,
                            height: cardH,
                            cornerRadius: 20,
                            fill: cardBg,
                            stroke: cardBorder,
                            strokeWidth: 2,
                          }),
                        );
                      }}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        editorDark
                          ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-blue-500 hover:bg-blue-950/50 hover:text-blue-300"
                          : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700"
                      }`}
                    >
                      <Columns2 className="size-4 shrink-0 text-blue-600" />
                      <span>Two columns</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        add(
                          newShape("rect", {
                            x: Math.round((canvasW - 360) / 2),
                            y: Math.round((canvasH - 240) / 2),
                            width: 360,
                            height: 240,
                            cornerRadius: 16,
                          }),
                        )
                      }
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        editorDark
                          ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-blue-500 hover:bg-blue-950/50 hover:text-blue-300"
                          : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700"
                      }`}
                    >
                      <Shapes className="size-4 shrink-0 text-blue-600" />
                      <span>Add shape</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTool("home");
                        window.dispatchEvent(
                          new CustomEvent("diapolab:open-sidebar", { detail: { tool: "home" } }),
                        );
                      }}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        editorDark
                          ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-blue-500 hover:bg-blue-950/50 hover:text-blue-300"
                          : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700"
                      }`}
                    >
                      <LayoutTemplate className="size-4 shrink-0 text-blue-600" />
                      <span>Templates</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new CustomEvent("diapolab:open-import"))}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        editorDark
                          ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-blue-500 hover:bg-blue-950/50 hover:text-blue-300"
                          : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700"
                      }`}
                    >
                      <FileUp className="size-4 shrink-0 text-blue-600" />
                      <span>Import deck</span>
                    </button>
                  </div>
                  <p className="mt-2.5 text-center text-[10px] text-slate-400">
                    Double-click text to edit · Drop images · Space+drag to pan
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {dragOverFile && (
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-blue-600/10 backdrop-blur-[1px]">
          <div className="studio-dock flex items-center gap-2.5 rounded-xl border-2 border-dashed border-blue-600 px-5 py-3 text-sm font-semibold text-blue-600 shadow-lg">
            <ImagePlus className="size-5" />
            <span>Drop image or .pptx / .json deck to insert</span>
          </div>
        </div>
      )}

      <div className="zoom-dock absolute bottom-4 left-1/2 z-10 flex h-9 -translate-x-1/2 items-center gap-0.5 px-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-md"
          title="Zoom out (Ctrl+-)"
          aria-label="Zoom out"
          disabled={scale <= 0.1}
          onClick={() => changeZoom(scale - 0.1)}
        >
          <Minus className="size-3.5" />
        </Button>
        <Popover open={zoomMenuOpen} onOpenChange={setZoomMenuOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              title={
                zoom !== null
                  ? "Zoom presets · Ctrl+0 to fit"
                  : "Zoom presets · Currently fitted to screen"
              }
              aria-label={`Canvas zoom ${Math.round(scale * 100)}%`}
              className={`flex h-7 min-w-13 items-center justify-center gap-0.5 whitespace-nowrap rounded-md px-1.5 font-mono text-xs font-semibold tabular-nums transition ${
                zoom !== null ? "text-blue-600" : ""
              }`}
            >
              <span>{Math.round(scale * 100)}%</span>
              <ChevronDown className="size-3 opacity-60" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            side="top"
            align="center"
            sideOffset={8}
            className="toolbar-flyout w-36 p-1"
          >
            <button
              type="button"
              onClick={() => {
                setZoom(null);
                setZoomMenuOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition ${
                zoom === null ? "bg-blue-50 text-blue-600" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span>Fit screen</span>
              <span className="font-mono text-[10px] opacity-60">Ctrl+0</span>
            </button>
            {[0.5, 0.75, 1, 1.5, 2].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  changeZoom(preset);
                  setZoomMenuOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-mono text-xs tabular-nums transition ${
                  zoom !== null && Math.abs(zoom - preset) < 0.01
                    ? "bg-blue-50 font-semibold text-blue-600"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span>{Math.round(preset * 100)}%</span>
              </button>
            ))}
          </PopoverContent>
        </Popover>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-md"
          title="Zoom in (Ctrl+=)"
          aria-label="Zoom in"
          disabled={scale >= 3}
          onClick={() => changeZoom(scale + 0.1)}
        >
          <Plus className="size-3.5" />
        </Button>
        <button
          type="button"
          onClick={openCanvasSize}
          title={`Change canvas size (${canvasW} × ${canvasH} px)`}
          aria-label={`Change canvas size, currently ${canvasW} by ${canvasH} pixels`}
          className="hidden whitespace-nowrap rounded-md px-2 py-1 font-mono text-[11px] tabular-nums opacity-75 transition hover:opacity-100 sm:inline"
        >
          {canvasW}×{canvasH}
        </button>
        <div className="flex items-center gap-0.5 pl-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-md"
            title="Previous slide (PageUp)"
            aria-label="Previous slide"
            disabled={currentIndex <= 0}
            onClick={() => setCurrentPage(currentIndex - 1)}
          >
            <ChevronLeft className="size-3.5" />
          </Button>
          <span className="whitespace-nowrap px-1 font-mono text-[11px] font-medium tabular-nums">
            {currentIndex + 1} / {pages.length}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-md"
            title="Next slide (PageDown)"
            aria-label="Next slide"
            disabled={currentIndex >= pages.length - 1}
            onClick={() => setCurrentPage(currentIndex + 1)}
          >
            <ChevronRight className="size-3.5" />
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-md"
          title={snapping ? "Snapping on (Alt to bypass while dragging)" : "Snapping off"}
          aria-label="Toggle snapping"
          aria-pressed={snapping}
          onClick={toggleSnapping}
        >
          <Magnet className={"size-4 " + (snapping ? "text-blue-600" : "opacity-60")} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-md"
          title={canvasGrid ? "Hide alignment grid" : "Show alignment grid"}
          aria-label="Toggle alignment grid"
          aria-pressed={canvasGrid}
          onClick={toggleCanvasGrid}
        >
          <Grid3x3 className={"size-4 " + (canvasGrid ? "text-blue-600" : "opacity-60")} />
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="relative h-7 w-7 rounded-md"
              title="Speaker notes for this slide"
              aria-label="Speaker notes"
            >
              <StickyNote
                className={"size-4 " + (notesText.trim() ? "text-amber-500" : "opacity-70")}
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            side="top"
            align="center"
            className={`w-80 rounded-xl border p-3.5 shadow-xl ${
              editorDark
                ? "border-slate-700 bg-slate-900 text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold">
                <StickyNote className="size-3.5 text-amber-500" />
                Speaker notes · Slide #{currentIndex + 1}
              </span>
              <span className="font-mono text-[10px] tabular-nums text-slate-400">
                {notesWords} {notesWords === 1 ? "word" : "words"}
                {notesWords > 0 ? ` · ~${Math.max(1, Math.round(notesWords / 2.2))}s` : ""}
              </span>
            </div>
            <textarea
              rows={4}
              value={notesText}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write talking points shown in Presenter View (press P while presenting)..."
              className={`w-full resize-y rounded-md border px-3 py-2 text-xs leading-relaxed outline-none transition focus:ring-2 focus:ring-blue-500/25 ${
                editorDark
                  ? "border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:border-blue-500"
                  : "border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
              }`}
            />
          </PopoverContent>
        </Popover>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-md"
          title="Slide version history"
          aria-label="Slide version history"
          onClick={() => setHistoryOpen(true)}
        >
          <History className="size-4" />
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              aria-label="Slide transition"
              title="Slide transition & animations"
              className="h-7 gap-1.5 whitespace-nowrap rounded-md px-2 text-xs font-medium"
            >
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              {formatTransitionLabel(currentTransition)}
              <ChevronDown className="size-3" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            side="top"
            align="end"
            className="selector-panel space-y-3 rounded-xl p-3.5"
          >
            <PanelHeader title="Slide transition">
              <div className="flex items-center gap-1.5">
                {pages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      applyTransitionToDeck();
                      setAppliedDeckNotice(true);
                      window.setTimeout(() => setAppliedDeckNotice(false), 1600);
                    }}
                    title="Apply current slide transition to all slides"
                    className={`flex h-7 items-center rounded-md border px-2 text-[11px] font-medium transition ${
                      appliedDeckNotice
                        ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {appliedDeckNotice ? "Applied" : "Apply all"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const next = !transitionSound;
                    setTransitionSound(next);
                    if (next) {
                      playTransitionSound({
                        force: true,
                        isThreeD: isThreePreview,
                        isGlitch: isGlitchTransition(activePreviewTransition),
                      });
                    }
                  }}
                  aria-pressed={transitionSound}
                  title={
                    transitionSound ? "Transition sound effects on" : "Transition sound effects off"
                  }
                  className={`flex h-7 items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition ${
                    transitionSound
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {transitionSound ? (
                    <Volume2 className="size-3.5" />
                  ) : (
                    <VolumeX className="size-3.5" />
                  )}
                  <span>{transitionSound ? "Sound on" : "Muted"}</span>
                </button>
              </div>
            </PanelHeader>
            {selectedId && (
              <div className="rounded-lg border border-slate-200/80 bg-slate-50/80 p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Selected object motion
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {elements.find((element) => element.id === selectedId)?.type ?? "object"}
                  </span>
                </div>
                <OptionGrid
                  columns={3}
                  label="Object animations"
                  value={elements.find((element) => element.id === selectedId)?.animation ?? "none"}
                  onChange={(animation) =>
                    update(selectedId, { animation: animation as ElementAnimation })
                  }
                  options={ELEMENT_ANIMATION_OPTIONS.map(({ value, short, icon }) => ({
                    value,
                    label: short,
                    icon,
                  }))}
                />
              </div>
            )}
            <div
              className="transition-mini"
              role="img"
              aria-label={`${formatTransitionLabel(activePreviewTransition)} transition preview`}
            >
              {isThreePreview ? (
                <ThreeTransitionStage
                  mode="mini"
                  transition={activePreviewTransition}
                  outgoingPage={
                    pages.length > 1 ? pages[currentIndex > 0 ? currentIndex - 1 : 1] : undefined
                  }
                  incomingPage={pages.length > 1 ? page : undefined}
                  canvasW={canvasW}
                  canvasH={canvasH}
                  playTrigger={0}
                  interactive
                  sceneConfig={page.threeScene}
                  className="h-full w-full"
                />
              ) : (
                <div
                  key={activePreviewTransition}
                  className="transition-mini-stage"
                  data-transition={activePreviewTransition}
                >
                  <span className="transition-mini-mark" />
                  <span className="transition-mini-line" />
                  <span className="transition-mini-line" />
                </div>
              )}
            </div>
            {currentTransition !== "none" && (
              <div className="space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/75 px-3 py-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-16 shrink-0 text-[11px] font-medium text-slate-600">
                    Duration
                  </span>
                  <input
                    type="range"
                    min={0.25}
                    max={2.0}
                    step={0.05}
                    value={
                      page.transitionDuration ??
                      getDefaultTransitionDurationMs(currentTransition) / 1000
                    }
                    onChange={(e) => setTransitionDuration(Number(e.target.value))}
                    aria-label="Slide transition duration"
                    className="h-1.5 flex-1 cursor-pointer accent-blue-600"
                  />
                  <span className="w-10 text-right font-mono text-[11px] tabular-nums text-slate-500">
                    {(
                      page.transitionDuration ??
                      getDefaultTransitionDurationMs(currentTransition) / 1000
                    ).toFixed(2)}
                    s
                  </span>
                </div>
                {currentTransition === "zoom" && (
                  <div className="flex items-center gap-2.5">
                    <span className="w-16 shrink-0 text-[11px] font-medium text-slate-600">
                      Start zoom
                    </span>
                    <input
                      type="range"
                      min={0.5}
                      max={1.8}
                      step={0.05}
                      value={page.transitionZoom ?? 0.5}
                      onChange={(e) => setTransitionZoom(Number(e.target.value))}
                      aria-label="Zoom transition start scale"
                      className="h-1.5 flex-1 cursor-pointer accent-blue-600"
                    />
                    <span className="w-10 text-right font-mono text-[11px] tabular-nums text-slate-500">
                      {Math.round((page.transitionZoom ?? 0.5) * 100)}%
                    </span>
                  </div>
                )}
              </div>
            )}
            {isThreeActive && (
              <button
                type="button"
                onClick={() => setSceneEditorOpen(true)}
                className="flex w-full items-center justify-between rounded-lg border border-blue-200/80 bg-blue-50/75 px-3 py-2 text-xs font-medium text-blue-700 transition hover:bg-blue-100/80"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                  <span>Edit 3D scene &amp; colors</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[10px] capitalize opacity-75">
                    {currentThreeScene.scenePreset}
                  </span>
                  <span
                    className="size-3 rounded-sm border border-white/70"
                    style={{ backgroundColor: currentThreeScene.bgColor }}
                  />
                  <span
                    className="size-3 rounded-sm border border-white/70"
                    style={{ backgroundColor: currentThreeScene.accentColor }}
                  />
                </span>
              </button>
            )}
            <ChipGroup
              value={transitionCategory}
              onChange={setTransitionCategory}
              label="Transition categories"
              options={TRANSITION_CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
            />
            <OptionGrid
              columns={3}
              label="Slide transitions"
              value={currentTransition}
              onChange={(next) => {
                setTransition(next);
                if (next !== "none") {
                  playTransitionSound({
                    isThreeD: isThreeTransition(next),
                    isGlitch: isGlitchTransition(next),
                  });
                }
              }}
              onPreview={setHoveredTransition}
              options={TRANSITION_OPTIONS.filter(
                (value) =>
                  transitionCategory === "all" ||
                  getTransitionCategory(value) === transitionCategory,
              ).map((value) => ({
                value,
                label: formatTransitionLabel(value),
                icon: TRANSITION_ICONS[value],
              }))}
            />
          </PopoverContent>
        </Popover>
        {isThreeActive && (
          <Button
            type="button"
            variant="ghost"
            onClick={() => setSceneEditorOpen(true)}
            aria-label="Edit 3D scene and colors"
            title="Edit 3D scene & colors"
            className="h-7 gap-1.5 whitespace-nowrap rounded-md px-2 text-xs font-medium text-blue-700"
          >
            <Palette className="size-3.5 text-blue-600" aria-hidden="true" />
            <span>3D Scene</span>
            <span
              className="size-2.5 rounded-sm border border-white/70"
              style={{ backgroundColor: currentThreeScene.accentColor }}
              aria-hidden="true"
            />
          </Button>
        )}
      </div>

      {ctxMenu && (
        <div
          onMouseDown={(e) => e.stopPropagation()}
          style={{ left: ctxMenu.x, top: ctxMenu.y }}
          className={`fixed z-[80] w-56 rounded-xl border p-1.5 text-xs shadow-xl ${
            editorDark
              ? "border-slate-700 bg-slate-900 text-slate-100"
              : "border-slate-200 bg-white text-slate-800"
          }`}
        >
          {ctxMenu.hasTarget && activeEl ? (
            <>
              <button
                type="button"
                onClick={() => {
                  duplicateSelected();
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <CopyPlus className="size-3.5 text-slate-400" />
                  Duplicate
                </span>
                <span className="font-mono text-[10px] text-slate-400">Ctrl+D</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  copySelected();
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Copy className="size-3.5 text-slate-400" />
                  Copy
                </span>
                <span className="font-mono text-[10px] text-slate-400">Ctrl+C</span>
              </button>
              {clipboard && (
                <button
                  type="button"
                  onClick={() => {
                    paste();
                    setCtxMenu(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                    editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ClipboardPaste className="size-3.5 text-slate-400" />
                    Paste
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">Ctrl+V</span>
                </button>
              )}
              <div className={`my-1 h-px ${editorDark ? "bg-slate-800" : "bg-slate-100"}`} />
              <div className="px-2 py-1">
                <div className="mb-1 text-[11px] font-semibold text-slate-400">Align</div>
                <div className="grid grid-cols-6 gap-1">
                  {[
                    { mode: "left" as const, title: "Align left", Icon: AlignStartVertical },
                    {
                      mode: "center-h" as const,
                      title: "Center horizontally",
                      Icon: AlignCenterVertical,
                    },
                    { mode: "right" as const, title: "Align right", Icon: AlignEndVertical },
                    { mode: "top" as const, title: "Align top", Icon: AlignStartHorizontal },
                    {
                      mode: "middle" as const,
                      title: "Center vertically",
                      Icon: AlignCenterHorizontal,
                    },
                    { mode: "bottom" as const, title: "Align bottom", Icon: AlignEndHorizontal },
                  ].map(({ mode, title, Icon }) => (
                    <button
                      key={mode}
                      type="button"
                      title={title}
                      onClick={() => {
                        alignSelected(mode);
                        setCtxMenu(null);
                      }}
                      className={`grid size-7 place-items-center rounded-md transition ${
                        editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="size-3.5" />
                    </button>
                  ))}
                </div>
              </div>
              <div className={`my-1 h-px ${editorDark ? "bg-slate-800" : "bg-slate-100"}`} />
              <button
                type="button"
                onClick={() => {
                  bringToFront(activeEl.id);
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <BringToFront className="size-3.5 text-slate-400" />
                Bring to front
              </button>
              <button
                type="button"
                onClick={() => {
                  bringForward(activeEl.id);
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <ChevronUp className="size-3.5 text-slate-400" />
                Bring forward
              </button>
              <button
                type="button"
                onClick={() => {
                  sendBackward(activeEl.id);
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <ChevronDown className="size-3.5 text-slate-400" />
                Send backward
              </button>
              <button
                type="button"
                onClick={() => {
                  sendToBack(activeEl.id);
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <SendToBack className="size-3.5 text-slate-400" />
                Send to back
              </button>
              {selectedIds.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    if (isSelGrouped) ungroupSelected();
                    else groupSelected();
                    setCtxMenu(null);
                  }}
                  className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                    editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                  }`}
                >
                  {isSelGrouped ? (
                    <>
                      <Ungroup className="size-3.5 text-slate-400" />
                      Ungroup
                    </>
                  ) : (
                    <>
                      <Group className="size-3.5 text-slate-400" />
                      Group selection
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  update(activeEl.id, { locked: !activeEl.locked } as never);
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                {activeEl.locked ? (
                  <>
                    <Unlock className="size-3.5 text-slate-400" />
                    Unlock element
                  </>
                ) : (
                  <>
                    <Lock className="size-3.5 text-slate-400" />
                    Lock element
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleHideInPresent(activeEl.id);
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                {activeEl.hideInPresent ? (
                  <>
                    <Monitor className="size-3.5 text-amber-500" />
                    Show in present mode
                  </>
                ) : (
                  <>
                    <MonitorOff className="size-3.5 text-slate-400" />
                    Hide in present mode
                  </>
                )}
              </button>
              <div className={`my-1 h-px ${editorDark ? "bg-slate-800" : "bg-slate-100"}`} />
              <button
                type="button"
                onClick={() => {
                  removeSelected();
                  setCtxMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-rose-500 transition hover:bg-rose-500/10"
              >
                <span className="flex items-center gap-2">
                  <Trash2 className="size-3.5" />
                  Delete
                </span>
                <span className="font-mono text-[10px] opacity-70">Del</span>
              </button>
            </>
          ) : (
            <>
              {clipboard && (
                <button
                  type="button"
                  onClick={() => {
                    paste();
                    setCtxMenu(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                    editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ClipboardPaste className="size-3.5 text-slate-400" />
                    Paste
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">Ctrl+V</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  selectAll();
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Group className="size-3.5 text-slate-400" />
                  Select all
                </span>
                <span className="font-mono text-[10px] text-slate-400">Ctrl+A</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleCanvasGrid();
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Grid3x3 className="size-3.5 text-slate-400" />
                  {canvasGrid ? "Hide alignment grid" : "Show alignment grid"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleSnapping();
                  setCtxMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition ${
                  editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Magnet className="size-3.5 text-slate-400" />
                  {snapping ? "Disable snapping" : "Enable snapping"}
                </span>
              </button>
            </>
          )}
        </div>
      )}

      <VersionHistoryDialog open={historyOpen} onOpenChange={setHistoryOpen} />
      <ThreeSceneDialog open={sceneEditorOpen} onOpenChange={setSceneEditorOpen} />
    </div>
  );
}
