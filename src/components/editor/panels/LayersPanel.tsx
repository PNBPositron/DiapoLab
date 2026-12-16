import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import {
  AppWindow,
  AudioLines,
  ChartColumn,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  Globe,
  Image as ImageIcon,
  ImagePlus,
  Layers3,
  ListChecks,
  Lock,
  LockOpen,
  Maximize2,
  MonitorOff,
  MousePointerClick,
  Play,
  Shapes,
  Smile,
  Table,
  Trash2,
  Type,
  Upload,
  X,
} from "lucide-react";
import { MAX_IMAGE_DATA_URL_LENGTH, prepareImage } from "@/lib/image-assets";
import { listMedia, saveMedia, type MediaLibraryItem } from "@/lib/media-library";
import { newImage, useEditor, type AnyElement, type ImageElement } from "@/store/editor";
import { PanelHeader, SearchField, SegmentedControl } from "../ui/selectors";

const OVERLAY_BLEND_MODES = [
  { value: "normal", label: "Normal" },
  { value: "overlay", label: "Overlay" },
  { value: "screen", label: "Screen" },
  { value: "multiply", label: "Multiply" },
  { value: "soft-light", label: "Soft light" },
  { value: "lighten", label: "Lighten" },
  { value: "darken", label: "Darken" },
] as const;

type OverlayPlacement = "cover" | "contain" | "center" | "element";
type OverlayOrder = "top" | "above";

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read this file."));
    reader.readAsDataURL(file);
  });

const TYPE_ICON: Record<string, ComponentType<{ className?: string }>> = {
  text: Type,
  image: ImageIcon,
  shape: Shapes,
  button: Play,
  video: Play,
  audio: AudioLines,
  chart: ChartColumn,
  quiz: ListChecks,
  table: Table,
  ui: AppWindow,
  icon: Smile,
  embed: Globe,
};

const TYPE_LABEL: Record<string, string> = {
  text: "Text",
  image: "Image",
  shape: "Shape",
  button: "Button",
  video: "Video",
  audio: "Audio",
  chart: "Chart",
  quiz: "Quiz",
  table: "Table",
  ui: "UI block",
  icon: "Icon",
  embed: "Embed",
};

const labelFor = (el: AnyElement): string => {
  const t = el as { text?: string; name?: string };
  if (t.text && t.text.trim()) return t.text.trim().slice(0, 32);
  if (t.name && t.name.trim()) return t.name.trim().slice(0, 32);
  return TYPE_LABEL[el.type] ?? el.type.charAt(0).toUpperCase() + el.type.slice(1);
};

const stripExt = (filename: string) => filename.replace(/\.[^.]+$/, "").trim();

/**
 * Layers side panel: current slide elements ordered top-to-bottom (frontmost first).
 * Click to select, Shift+click to multi-select, toggle visibility/lock, reorder z-index,
 * or insert and configure overlay images.
 */
export function LayersPanel() {
  const {
    elements,
    selectedId,
    selectedIds,
    canvasW,
    canvasH,
    select,
    toggleSelect,
    toggleHidden,
    toggleHideInPresent,
    bringForward,
    sendBackward,
    duplicate,
    remove,
    update,
    add,
    insertAt,
  } = useEditor();
  const [query, setQuery] = useState("");
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [placement, setPlacement] = useState<OverlayPlacement>("cover");
  const [blendMode, setBlendMode] = useState<string>("normal");
  const [opacityPct, setOpacityPct] = useState<number>(85);
  const [insertOrder, setInsertOrder] = useState<OverlayOrder>("top");
  const [lockOnAdd, setLockOnAdd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [libraryImages, setLibraryImages] = useState<MediaLibraryItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!overlayOpen) return;
    let active = true;
    void listMedia().then((items) => {
      if (active) setLibraryImages(items.filter((m) => m.kind === "image").slice(0, 6));
    });
    return () => {
      active = false;
    };
  }, [overlayOpen]);

  // Top layer first: the elements array is bottom-to-top z-order.
  const layers = useMemo(() => [...elements].reverse(), [elements]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return layers;
    return layers.filter((el) => {
      const name = labelFor(el).toLowerCase();
      const kind = (TYPE_LABEL[el.type] ?? el.type).toLowerCase();
      const overlayTag = el.isOverlay ? "overlay" : "";
      return name.includes(q) || kind.includes(q) || overlayTag.includes(q);
    });
  }, [layers, query]);

  const activeEl = elements.find((e) => e.id === selectedId) ?? null;
  const activeImage = activeEl?.type === "image" ? (activeEl as ImageElement) : null;
  const isTopmost = activeEl ? elements[elements.length - 1]?.id === activeEl.id : false;
  const isBottommost = activeEl ? elements[0]?.id === activeEl.id : false;

  const insertOverlayFromSrc = (src: string, rawName?: string) => {
    if (placement === "element") {
      if (!activeEl) {
        setError("Select an element before adding an element-only overlay.");
        return;
      }
      update(activeEl.id, {
        overlayImage: src,
        overlayImageOpacity: Math.max(0.05, Math.min(1, opacityPct / 100)),
        overlayImageBlendMode: blendMode === "normal" ? undefined : blendMode,
      } as never);
      setOverlayOpen(false);
      return;
    }

    const cleanName = rawName ? stripExt(rawName) : "";
    const layerName = cleanName ? `Overlay · ${cleanName}` : "Overlay image";
    const size = Math.min(480, Math.round(Math.min(canvasW, canvasH) * 0.6));
    const bounds =
      placement === "center"
        ? {
            x: Math.round((canvasW - size) / 2),
            y: Math.round((canvasH - size) / 2),
            width: size,
            height: size,
            fit: "contain" as const,
          }
        : {
            x: 0,
            y: 0,
            width: canvasW,
            height: canvasH,
            fit: placement === "contain" ? ("contain" as const) : ("cover" as const),
          };

    const el = newImage(src, {
      ...bounds,
      opacity: Math.max(0.05, Math.min(1, opacityPct / 100)),
      blendMode: blendMode === "normal" ? undefined : blendMode,
      locked: lockOnAdd,
      isOverlay: true,
      name: layerName,
    });

    if (insertOrder === "above" && activeEl) {
      const idx = elements.findIndex((item) => item.id === activeEl.id);
      if (idx >= 0) {
        insertAt(el, idx + 1);
        setOverlayOpen(false);
        return;
      }
    }
    add(el);
    setOverlayOpen(false);
  };

  const handleOverlayFiles = async (files: FileList | File[]) => {
    const file = Array.from(files).find((f) => f.type.startsWith("image/"));
    if (!file) {
      setError("Choose an image file (PNG, JPG, WebP, GIF, or SVG).");
      return;
    }
    setError(null);
    setBusy(true);
    try {
      let src: string;
      if (file.type === "image/gif") {
        const raw = await readFileAsDataUrl(file);
        src = raw.length <= MAX_IMAGE_DATA_URL_LENGTH ? raw : await prepareImage(file);
      } else {
        src = await prepareImage(file);
      }
      insertOverlayFromSrc(src, file.name);
      if (src.length <= 6_000_000) {
        try {
          const saved = await saveMedia({ name: file.name, kind: "image", src });
          setLibraryImages((prev) =>
            [saved, ...prev.filter((m) => m.src !== saved.src)].slice(0, 6),
          );
        } catch {
          // Ignore storage quota issues; the overlay is already embedded in the slide.
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load this image.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3.5">
      <PanelHeader
        kicker="Layers"
        title="Slide layers"
        description="Select, reorder, hide, lock, or add overlay images on this slide."
        icon={Layers3}
      >
        <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-slate-500">
          {elements.length}
        </span>
      </PanelHeader>

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => {
            setError(null);
            setOverlayOpen((open) => !open);
          }}
          aria-expanded={overlayOpen}
          className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
            overlayOpen
              ? "border-blue-300 bg-blue-50/80 text-blue-700"
              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700"
          }`}
        >
          <span className="flex items-center gap-2">
            <ImagePlus className="size-3.5 shrink-0" />
            <span>Add overlay image</span>
          </span>
          {overlayOpen ? (
            <X className="size-3.5 opacity-70" />
          ) : (
            <ChevronDown className="size-3.5 opacity-60" />
          )}
        </button>

        {overlayOpen && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                void handleOverlayFiles(e.dataTransfer.files);
              }}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-4 text-center transition hover:border-blue-400 hover:bg-blue-50/40"
            >
              <Upload className="size-4 text-blue-600" />
              <span className="text-[11px] font-semibold text-slate-700">
                {busy ? "Processing image…" : "Upload or drop overlay image"}
              </span>
              <span className="text-[10px] text-slate-400">
                PNG, WebP, JPG, GIF, SVG · auto-compressed
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                disabled={busy}
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) void handleOverlayFiles(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>

            {error && <p className="text-[10px] font-medium text-rose-600">{error}</p>}

            <div className="space-y-1.5">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Coverage
              </span>
              <SegmentedControl
                label="Overlay coverage"
                value={placement}
                onChange={(value) => setPlacement(value as OverlayPlacement)}
                options={[
                  { value: "cover", label: "Full slide", title: "Cover entire slide" },
                  { value: "contain", label: "Fit slide", title: "Fit inside slide bounds" },
                  { value: "center", label: "Centered", title: "Insert centered overlay" },
                  ...(activeEl
                    ? [
                        {
                          value: "element",
                          label: "Selected element",
                          title: "Apply only to the selected element",
                        },
                      ]
                    : []),
                ]}
              />
            </div>

            {activeEl && (
              <div className="space-y-1.5">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Stack position
                </span>
                <SegmentedControl
                  label="Overlay stack position"
                  value={insertOrder}
                  onChange={setInsertOrder}
                  options={[
                    { value: "top", label: "Top of slide", title: "Place above all layers" },
                    {
                      value: "above",
                      label: "Above selected",
                      title: "Place above selected layer",
                    },
                  ]}
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Blend mode
                </span>
                <select
                  value={blendMode}
                  onChange={(e) => setBlendMode(e.target.value)}
                  className="h-8 w-full rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-700 outline-none focus:border-blue-500"
                >
                  {OVERLAY_BLEND_MODES.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  <span>Opacity</span>
                  <span className="font-mono tabular-nums text-slate-600">{opacityPct}%</span>
                </span>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={opacityPct}
                  onChange={(e) => setOpacityPct(Number(e.target.value))}
                  aria-label="Overlay opacity"
                  className="mt-1.5 w-full accent-blue-600"
                />
              </label>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 text-[11px] text-slate-600">
              <input
                type="checkbox"
                checked={lockOnAdd}
                onChange={(e) => setLockOnAdd(e.target.checked)}
                className="rounded border-slate-300 accent-blue-600"
              />
              <span>Lock position (click through to edit below)</span>
            </label>

            {libraryImages.length > 0 && (
              <div className="space-y-1.5">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  From your library
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {libraryImages.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => insertOverlayFromSrc(item.src, item.name)}
                      title={`Add "${item.name}" as overlay`}
                      className="overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-blue-400"
                    >
                      <img src={item.src} alt="" className="aspect-square w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {elements.length > 0 && (
        <div className="grid grid-cols-7 gap-1 rounded-lg border border-slate-200/90 bg-slate-50/70 p-1">
          <button
            type="button"
            disabled={!activeEl || isTopmost}
            onClick={() => activeEl && bringForward(activeEl.id)}
            title="Bring forward"
            aria-label="Bring selected layer forward"
            className="grid h-8 place-items-center rounded-md text-slate-600 transition hover:bg-white hover:text-slate-900 hover:shadow-2xs disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronUp className="size-4" />
          </button>
          <button
            type="button"
            disabled={!activeEl || isBottommost}
            onClick={() => activeEl && sendBackward(activeEl.id)}
            title="Send backward"
            aria-label="Send selected layer backward"
            className="grid h-8 place-items-center rounded-md text-slate-600 transition hover:bg-white hover:text-slate-900 hover:shadow-2xs disabled:pointer-events-none disabled:opacity-35"
          >
            <ChevronDown className="size-4" />
          </button>
          <button
            type="button"
            disabled={!activeEl}
            onClick={() => activeEl && toggleHidden(activeEl.id)}
            title={activeEl?.hidden ? "Show selected layer" : "Hide selected layer"}
            aria-label={activeEl?.hidden ? "Show selected layer" : "Hide selected layer"}
            className={`grid h-8 place-items-center rounded-md transition disabled:pointer-events-none disabled:opacity-35 ${
              activeEl?.hidden
                ? "bg-blue-50 text-blue-600"
                : "text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-2xs"
            }`}
          >
            {activeEl?.hidden ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          </button>
          <button
            type="button"
            disabled={!activeEl}
            onClick={() => activeEl && toggleHideInPresent(activeEl.id)}
            title={activeEl?.hideInPresent ? "Show in present mode" : "Hide in present mode"}
            aria-label={activeEl?.hideInPresent ? "Show in present mode" : "Hide in present mode"}
            className={`grid h-8 place-items-center rounded-md transition disabled:pointer-events-none disabled:opacity-35 ${
              activeEl?.hideInPresent
                ? "bg-amber-50 text-amber-600"
                : "text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-2xs"
            }`}
          >
            <MonitorOff className="size-3.5" />
          </button>
          <button
            type="button"
            disabled={!activeEl}
            onClick={() => activeEl && update(activeEl.id, { locked: !activeEl.locked } as never)}
            title={activeEl?.locked ? "Unlock selected layer" : "Lock selected layer"}
            aria-label={activeEl?.locked ? "Unlock selected layer" : "Lock selected layer"}
            className={`grid h-8 place-items-center rounded-md transition disabled:pointer-events-none disabled:opacity-35 ${
              activeEl?.locked
                ? "bg-amber-50 text-amber-600"
                : "text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-2xs"
            }`}
          >
            {activeEl?.locked ? <Lock className="size-3.5" /> : <LockOpen className="size-3.5" />}
          </button>
          <button
            type="button"
            disabled={!activeEl}
            onClick={() => activeEl && duplicate(activeEl.id)}
            title="Duplicate selected layer"
            aria-label="Duplicate selected layer"
            className="grid h-8 place-items-center rounded-md text-slate-600 transition hover:bg-white hover:text-slate-900 hover:shadow-2xs disabled:pointer-events-none disabled:opacity-35"
          >
            <Copy className="size-3.5" />
          </button>
          <button
            type="button"
            disabled={!activeEl}
            onClick={() => activeEl && remove(activeEl.id)}
            title="Delete selected layer"
            aria-label="Delete selected layer"
            className="grid h-8 place-items-center rounded-md text-slate-600 transition hover:bg-rose-50 hover:text-rose-600 disabled:pointer-events-none disabled:opacity-35"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      )}

      {activeImage && (
        <div className="space-y-2 rounded-lg border border-slate-200/90 bg-slate-50/70 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {activeImage.isOverlay ? "Overlay controls" : "Image overlay"}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  update(activeImage.id, {
                    x: 0,
                    y: 0,
                    width: canvasW,
                    height: canvasH,
                    fit: "cover",
                    isOverlay: true,
                  } as never)
                }
                title="Expand image to fill the entire slide"
                className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
              >
                <Maximize2 className="size-2.5" />
                Fill slide
              </button>
              <button
                type="button"
                onClick={() =>
                  update(activeImage.id, {
                    isOverlay: !activeImage.isOverlay,
                  } as never)
                }
                aria-pressed={!!activeImage.isOverlay}
                title="Mark as overlay (click-through when locked or presenting)"
                className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium transition ${
                  activeImage.isOverlay
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300"
                }`}
              >
                <MousePointerClick className="size-2.5" />
                Overlay
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="block text-[10px] text-slate-500">Blend</span>
              <select
                value={activeImage.blendMode ?? "normal"}
                onChange={(e) =>
                  update(activeImage.id, {
                    blendMode: e.target.value === "normal" ? undefined : e.target.value,
                  } as never)
                }
                className="h-7 w-full rounded-md border border-slate-200 bg-white px-1.5 text-[11px] font-medium text-slate-700 outline-none focus:border-blue-500"
              >
                {OVERLAY_BLEND_MODES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="flex items-center justify-between text-[10px] text-slate-500">
                <span>Opacity</span>
                <span className="font-mono tabular-nums text-slate-600">
                  {Math.round((activeImage.opacity ?? 1) * 100)}%
                </span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round((activeImage.opacity ?? 1) * 100)}
                onChange={(e) =>
                  update(activeImage.id, { opacity: Number(e.target.value) / 100 } as never)
                }
                aria-label="Selected image opacity"
                className="mt-1 w-full accent-blue-600"
              />
            </label>
          </div>
        </div>
      )}

      {activeEl?.overlayImage && (
        <div className="space-y-2 rounded-lg border border-slate-200/90 bg-slate-50/70 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Element overlay
            </span>
            <button
              type="button"
              onClick={() => update(activeEl.id, { overlayImage: undefined } as never)}
              className="rounded border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50"
            >
              Remove
            </button>
          </div>
          <label className="space-y-1">
            <span className="flex items-center justify-between text-[10px] text-slate-500">
              <span>Opacity</span>
              <span className="font-mono tabular-nums text-slate-600">
                {Math.round((activeEl.overlayImageOpacity ?? 0.85) * 100)}%
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={Math.round((activeEl.overlayImageOpacity ?? 0.85) * 100)}
              onChange={(e) =>
                update(activeEl.id, { overlayImageOpacity: Number(e.target.value) / 100 } as never)
              }
              aria-label="Element overlay opacity"
              className="w-full accent-blue-600"
            />
          </label>
          <label className="space-y-1">
            <span className="block text-[10px] text-slate-500">Blend mode</span>
            <select
              value={activeEl.overlayImageBlendMode ?? "normal"}
              onChange={(e) =>
                update(activeEl.id, {
                  overlayImageBlendMode: e.target.value === "normal" ? undefined : e.target.value,
                } as never)
              }
              className="h-8 w-full rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-700 outline-none focus:border-blue-500"
            >
              {OVERLAY_BLEND_MODES.map((mode) => (
                <option key={mode.value} value={mode.value}>
                  {mode.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {layers.length > 4 && (
        <SearchField value={query} onChange={setQuery} placeholder="Filter layers…" />
      )}

      <div className="space-y-1.5">
        {layers.length === 0 && (
          <div className="rounded-lg border border-dashed border-slate-200 px-4 py-8 text-center">
            <Layers3 className="mx-auto size-5 text-slate-300" />
            <p className="mt-2 text-xs font-medium text-slate-500">No objects on this slide yet</p>
            <p className="mt-1 text-[11px] text-slate-400">
              Add text, shapes, or an overlay image to manage their order here.
            </p>
            {!overlayOpen && (
              <button
                type="button"
                onClick={() => setOverlayOpen(true)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
              >
                <ImagePlus className="size-3.5" />
                Add overlay image
              </button>
            )}
          </div>
        )}

        {layers.length > 0 && filtered.length === 0 && (
          <div className="rounded-lg border border-dashed border-slate-200 px-4 py-8 text-center text-xs text-slate-400">
            No layers match "{query}".
          </div>
        )}

        {filtered.map((el) => {
          const Icon = TYPE_ICON[el.type] ?? Shapes;
          const selected = selectedIds.includes(el.id) || selectedId === el.id;
          const hidden = !!el.hidden;
          const topmost = elements[elements.length - 1]?.id === el.id;
          const bottommost = elements[0]?.id === el.id;
          const imgEl = el.type === "image" ? (el as ImageElement) : null;
          const opacityLabel =
            imgEl && imgEl.opacity !== undefined && imgEl.opacity < 1
              ? `${Math.round(imgEl.opacity * 100)}%`
              : null;

          return (
            <div
              key={el.id}
              className={`group flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-colors ${
                selected
                  ? "border-blue-300 bg-blue-50/75 text-blue-900"
                  : "border-slate-200/80 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/70"
              }`}
            >
              <button
                type="button"
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                title={`Select ${labelFor(el)} (Shift+click for multi-select)`}
                onClick={(e) => {
                  if (e.shiftKey) toggleSelect(el.id);
                  else select(el.id);
                }}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center overflow-hidden rounded-md border transition-colors ${
                    selected
                      ? "border-blue-200 bg-white text-blue-600"
                      : "border-slate-200/80 bg-slate-50 text-slate-500"
                  }`}
                >
                  {imgEl ? (
                    <img
                      src={imgEl.src}
                      alt=""
                      className={`size-full object-cover ${hidden ? "opacity-40" : ""}`}
                    />
                  ) : (
                    <Icon className={`size-3.5 ${hidden ? "opacity-40" : ""}`} />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-xs font-medium ${
                      hidden ? "text-slate-400 line-through" : ""
                    }`}
                  >
                    {labelFor(el)}
                  </span>
                  <span className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
                    <span>{TYPE_LABEL[el.type] ?? el.type}</span>
                    {el.isOverlay && (
                      <span className="rounded bg-blue-50 px-1 py-0.5 text-[9px] font-semibold text-blue-600">
                        Overlay
                      </span>
                    )}
                    {el.blendMode && el.blendMode !== "normal" && (
                      <span className="text-[9px] capitalize text-slate-400">{el.blendMode}</span>
                    )}
                    {opacityLabel && <span className="font-mono text-[9px]">{opacityLabel}</span>}
                    {el.hideInPresent && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold text-amber-700">
                        Present off
                      </span>
                    )}
                  </span>
                </span>
              </button>

              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  title={el.hideInPresent ? "Show in present mode" : "Hide in present mode"}
                  aria-label={el.hideInPresent ? "Show in present mode" : "Hide in present mode"}
                  onClick={() => toggleHideInPresent(el.id)}
                  className={`grid size-6 place-items-center rounded transition hover:bg-slate-100 ${
                    el.hideInPresent
                      ? "text-amber-600"
                      : "text-slate-400 opacity-0 group-hover:opacity-100 focus:opacity-100"
                  }`}
                >
                  <MonitorOff className="size-3.5" />
                </button>
                <button
                  type="button"
                  title={hidden ? "Show layer" : "Hide layer"}
                  aria-label={hidden ? "Show layer" : "Hide layer"}
                  onClick={() => toggleHidden(el.id)}
                  className={`grid size-6 place-items-center rounded transition hover:bg-slate-100 ${
                    hidden
                      ? "text-slate-500"
                      : "text-slate-400 opacity-0 group-hover:opacity-100 focus:opacity-100"
                  }`}
                >
                  {hidden ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                </button>
                <button
                  type="button"
                  title={el.locked ? "Unlock layer" : "Lock layer"}
                  aria-label={el.locked ? "Unlock layer" : "Lock layer"}
                  onClick={() => update(el.id, { locked: !el.locked } as never)}
                  className={`grid size-6 place-items-center rounded transition hover:bg-slate-100 ${
                    el.locked
                      ? "text-amber-500"
                      : "text-slate-400 opacity-0 group-hover:opacity-100 focus:opacity-100"
                  }`}
                >
                  {el.locked ? <Lock className="size-3.5" /> : <LockOpen className="size-3.5" />}
                </button>
                <button
                  type="button"
                  title="Bring forward"
                  aria-label="Bring forward"
                  disabled={topmost}
                  onClick={() => bringForward(el.id)}
                  className="grid size-6 place-items-center rounded text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:pointer-events-none disabled:opacity-25"
                >
                  <ChevronUp className="size-3.5" />
                </button>
                <button
                  type="button"
                  title="Send backward"
                  aria-label="Send backward"
                  disabled={bottommost}
                  onClick={() => sendBackward(el.id)}
                  className="grid size-6 place-items-center rounded text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:pointer-events-none disabled:opacity-25"
                >
                  <ChevronDown className="size-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {layers.length > 0 && (
        <p className="text-[10px] text-slate-400">
          Tip: hold <span className="font-medium text-slate-500">Shift</span> and click to
          multi-select layers.
        </p>
      )}
    </div>
  );
}
