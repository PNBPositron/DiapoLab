import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Grid2x2,
  ImagePlus,
  LayoutGrid,
  Monitor,
  Music,
  RefreshCw,
  Sparkles,
  Upload,
  Video,
  X,
} from "lucide-react";
import { ChipGroup, PanelHeader, SegmentedControl } from "../ui/selectors";
import {
  newAudio,
  newImage,
  newVideo,
  useEditor,
  type AnyElement,
  type ImageElement,
  type VideoElement,
} from "@/store/editor";
import { prepareImage } from "@/lib/image-assets";
import { listMedia, removeMedia, saveMedia, type MediaLibraryItem } from "@/lib/media-library";
import {
  DIAPOLAB_MEDIA_MIME,
  GRID_LAYOUTS,
  GRID_PLACEHOLDER_SRC,
  applyMediaToCanvasCells,
  buildGridElements,
  buildReflowedGridElements,
  createCustomGridLayout,
  getGridBoundsForFootprint,
  isGridPlaceholder,
  isMediaGridElement,
  sortElementsReadingOrder,
  type GridCategory,
  type GridFootprint,
  type GridLayout,
  type MediaSlotAsset,
} from "@/lib/media-grid";

type MediaTab = "uploads" | "grids";
type GridFilter = "all" | GridCategory;

const GAP_OPTIONS = [
  { value: 0, label: "0px" },
  { value: 10, label: "10px" },
  { value: 20, label: "20px" },
  { value: 32, label: "32px" },
] as const;

const RADIUS_OPTIONS = [
  { value: 0, label: "0px" },
  { value: 12, label: "12px" },
  { value: 24, label: "24px" },
  { value: 36, label: "36px" },
] as const;

const FOOTPRINT_OPTIONS: Array<{ value: GridFootprint; label: string; title: string }> = [
  { value: "balanced", label: "Balanced", title: "Medium centered grid" },
  { value: "wide", label: "Wide", title: "Wide slide showcase" },
  { value: "full", label: "Full", title: "Full-bleed slide margins" },
  { value: "square", label: "Square", title: "1:1 square frame" },
];

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read this file."));
    reader.readAsDataURL(file);
  });

async function fileToMediaSlot(file: File): Promise<MediaSlotAsset | null> {
  if (file.type.startsWith("image/")) {
    const src =
      file.type === "image/gif" ? await readFileAsDataUrl(file) : await prepareImage(file);
    return { kind: "image", src };
  }
  if (file.type.startsWith("video/")) {
    if (file.size > 25 * 1024 * 1024) {
      throw new Error(`${file.name} is too large (max 25 MB).`);
    }
    const src = await readFileAsDataUrl(file);
    return { kind: "video", src };
  }
  return null;
}

export function MediaPanel() {
  const [tab, setTab] = useState<MediaTab>("uploads");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    add,
    addGroup,
    replaceGroup,
    updateMany,
    canvasW,
    canvasH,
    elements,
    selectedId,
    selectedIds,
  } = useEditor();
  const bgMusic = useEditor((s) => s.pages[s.currentIndex]?.bgMusic);
  const inputRef = useRef<HTMLInputElement>(null);

  // Media the user imported before, saved in this browser.
  const [library, setLibrary] = useState<MediaLibraryItem[]>([]);
  useEffect(() => {
    void listMedia().then(setLibrary);
  }, []);

  // ---- Grid builder & style state ----
  const [gridFilter, setGridFilter] = useState<GridFilter>("all");
  const [gridGap, setGridGap] = useState<number>(12);
  const [gridRadius, setGridRadius] = useState<number>(12);
  const [gridFootprint, setGridFootprint] = useState<GridFootprint>("wide");
  const [queuedLibraryIds, setQueuedLibraryIds] = useState<string[]>([]);
  const [reflowMode, setReflowMode] = useState<boolean>(true);
  const [customCols, setCustomCols] = useState<number>(3);
  const [customRows, setCustomRows] = useState<number>(2);
  const [matrixHover, setMatrixHover] = useState<{ cols: number; rows: number } | null>(null);
  const [dropLayoutId, setDropLayoutId] = useState<string | null>(null);
  const [dropZoneHover, setDropZoneHover] = useState<boolean>(false);
  const [uploadsClickFillsSelected, setUploadsClickFillsSelected] = useState<boolean>(true);
  // Track the layout used per groupId so gap tweaks can reflow existing grids smoothly.
  const groupLayoutMapRef = useRef<Record<string, GridLayout>>({});

  // Visual library items (images + videos) usable inside grid cells.
  const visualLibrary = useMemo(
    () =>
      library.filter(
        (m): m is MediaLibraryItem & { kind: "image" | "video" } => m.kind !== "audio",
      ),
    [library],
  );

  // Clean up queued IDs if items are deleted from library.
  useEffect(() => {
    const existing = new Set(visualLibrary.map((m) => m.id));
    setQueuedLibraryIds((prev) => prev.filter((id) => existing.has(id)));
  }, [visualLibrary]);

  const queuedMedia = useMemo<MediaSlotAsset[]>(() => {
    const byId = new Map(visualLibrary.map((m) => [m.id, m]));
    return queuedLibraryIds
      .map((id) => byId.get(id))
      .filter((m): m is MediaLibraryItem & { kind: "image" | "video" } => Boolean(m))
      .map((m) => ({ kind: m.kind, src: m.src }));
  }, [queuedLibraryIds, visualLibrary]);

  // Selected single media cell (for 1-click fill from Uploads library)
  const selectedSingleMediaCell = useMemo(() => {
    if (!selectedId) return null;
    const el = elements.find((e) => e.id === selectedId);
    if (!el || !isMediaGridElement(el)) return null;
    if (selectedIds.length > 1 && !el.groupId) return null;
    return el;
  }, [elements, selectedId, selectedIds.length]);

  const selectedCellIsPlaceholder = Boolean(
    selectedSingleMediaCell &&
    selectedSingleMediaCell.type === "image" &&
    isGridPlaceholder(selectedSingleMediaCell.src),
  );

  // Selected grid (2+ image/video cells selected together)
  const selectedGridCells = useMemo(() => {
    if (selectedIds.length < 2) return [];
    const activeSet = new Set(selectedIds);
    const matches = elements.filter(
      (e): e is ImageElement | VideoElement => activeSet.has(e.id) && isMediaGridElement(e),
    );
    return matches.length >= 2 ? sortElementsReadingOrder(matches) : [];
  }, [elements, selectedIds]);

  const hasSelectedGrid = selectedGridCells.length >= 2;
  const selectedGridGroupId = useMemo(() => {
    const gid = selectedGridCells[0]?.groupId;
    if (!gid) return undefined;
    return selectedGridCells.every((c) => c.groupId === gid) ? gid : undefined;
  }, [selectedGridCells]);

  const emptySelectedGridCells = useMemo(
    () =>
      selectedGridCells.filter(
        (c): c is ImageElement => c.type === "image" && isGridPlaceholder(c.src),
      ),
    [selectedGridCells],
  );

  const filteredLayouts = useMemo(
    () =>
      gridFilter === "all" ? GRID_LAYOUTS : GRID_LAYOUTS.filter((l) => l.category === gridFilter),
    [gridFilter],
  );

  // ---- Screen & webcam recording (MediaRecorder -> video element) ----
  const [rec, setRec] = useState<{
    mode: "screen" | "cam";
    stream: MediaStream;
    recorder: MediaRecorder;
    chunks: Blob[];
    url: string;
  } | null>(null);
  const recRef = useRef(rec);
  recRef.current = rec;
  useEffect(
    () => () => {
      recRef.current?.stream.getTracks().forEach((t) => t.stop());
    },
    [],
  );

  const persistToLibrary = async (
    items: Array<{ name: string; kind: "image" | "video" | "audio"; src: string }>,
  ) => {
    for (const item of items) {
      if (item.src.length > 6_000_000) continue;
      try {
        const saved = await saveMedia(item);
        setLibrary((l) => [saved, ...l.filter((m) => m.src !== saved.src)]);
      } catch {
        // Quota exceeded or private mode: the deck keeps working without the library.
      }
    }
  };

  const finishRec = async (
    mode: "screen" | "cam",
    recorder: MediaRecorder,
    chunks: Blob[],
    stream: MediaStream,
  ) => {
    stream.getTracks().forEach((t) => t.stop());
    setRec(null);
    setError(null);
    try {
      const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
      if (blob.size > 25 * 1024 * 1024) throw new Error("Recording too long (max 25 MB).");
      const file = new File(
        [blob],
        mode === "screen" ? "screen-recording.webm" : "webcam-recording.webm",
        {
          type: blob.type || "video/webm",
        },
      );
      const src = await readFileAsDataUrl(file);
      add(newVideo(src, { muted: false, loop: false }));
      await persistToLibrary([{ name: file.name, kind: "video", src }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the recording.");
    }
  };

  const startRec = async (mode: "screen" | "cam") => {
    setError(null);
    try {
      const stream =
        mode === "screen"
          ? await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: true })
          : await navigator.mediaDevices.getUserMedia({
              video: { width: 1280, height: 720 },
              audio: true,
            });
      const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000 });
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onstop = () => {
        void finishRec(mode, recorder, chunks, stream);
      };
      recorder.start(250);
      stream.getVideoTracks()[0]?.addEventListener("ended", () => {
        if (recorder.state !== "inactive") recorder.stop();
      });
      setRec({ mode, stream, recorder, chunks, url: "" });
    } catch {
      setError("Recording cancelled or permission denied.");
    }
  };

  const stopRec = () => {
    if (rec && rec.recorder.state !== "inactive") rec.recorder.stop();
  };

  const importFiles = async (files: FileList | File[]) => {
    setError(null);
    setBusy(true);
    const toLibrary: Array<{ name: string; kind: "image" | "video" | "audio"; src: string }> = [];
    try {
      for (const file of Array.from(files)) {
        if (file.type.startsWith("image/")) {
          const src =
            file.type === "image/gif" ? await readFileAsDataUrl(file) : await prepareImage(file);
          add(newImage(src, { x: 200, y: 200, width: 480, height: 480, fit: "cover" }));
          toLibrary.push({ name: file.name, kind: "image", src });
        } else if (file.type.startsWith("video/")) {
          if (file.size > 25 * 1024 * 1024)
            throw new Error(file.name + " is too large (max 25 MB).");
          const src = await readFileAsDataUrl(file);
          add(newVideo(src, { muted: true, loop: true }));
          toLibrary.push({ name: file.name, kind: "video", src });
        } else if (file.type.startsWith("audio/")) {
          if (file.size > 25 * 1024 * 1024)
            throw new Error(file.name + " is too large (max 25 MB).");
          const src = await readFileAsDataUrl(file);
          add(newAudio(src));
          toLibrary.push({ name: file.name, kind: "audio", src });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Import failed.");
    } finally {
      setBusy(false);
    }
    await persistToLibrary(toLibrary);
  };

  const insertFromLibrary = (m: MediaLibraryItem) => {
    if (
      m.kind !== "audio" &&
      selectedSingleMediaCell &&
      (selectedCellIsPlaceholder || uploadsClickFillsSelected)
    ) {
      applyMediaToCanvasCells(selectedSingleMediaCell.id, [{ kind: m.kind, src: m.src }]);
      return;
    }
    if (m.kind === "image") {
      add(newImage(m.src, { x: 200, y: 200, width: 480, height: 480, fit: "cover" }));
    } else if (m.kind === "video") {
      add(newVideo(m.src, { muted: true, loop: true }));
    } else {
      add(newAudio(m.src));
    }
  };

  const removeFromLibrary = async (id: string) => {
    setLibrary((l) => l.filter((m) => m.id !== id));
    try {
      await removeMedia(id);
    } catch {
      // Already gone from storage: nothing to do.
    }
  };

  // ---- Grid insertion / reflow helpers ----
  const applyOrInsertLayout = (
    layout: GridLayout,
    overrideMedia?: MediaSlotAsset[],
    options?: { forceInsert?: boolean; gap?: number; radius?: number },
  ) => {
    const gap = options?.gap ?? gridGap;
    const cornerRadius = options?.radius ?? gridRadius;
    const mediaToUse = overrideMedia ?? queuedMedia;

    if (!options?.forceInsert && hasSelectedGrid && reflowMode) {
      const next = buildReflowedGridElements({
        existing: selectedGridCells,
        layout,
        gap,
        cornerRadius,
        extraMedia: mediaToUse,
      });
      replaceGroup(
        selectedGridCells.map((c) => c.id),
        next,
        true,
      );
      const nextGid = useEditor.getState().elements.find((e) => e.id === next[0]?.id)?.groupId;
      if (nextGid) groupLayoutMapRef.current[nextGid] = layout;
      return;
    }

    const bounds = getGridBoundsForFootprint(canvasW, canvasH, gridFootprint);
    const cells = buildGridElements({
      layout,
      bounds,
      gap,
      cornerRadius,
      media: mediaToUse,
    });
    addGroup(cells);
    const st = useEditor.getState();
    const createdGid = st.elements.find((e) => st.selectedIds.includes(e.id))?.groupId;
    if (createdGid) groupLayoutMapRef.current[createdGid] = layout;
  };

  const handleGapChange = (nextGap: number) => {
    setGridGap(nextGap);
    if (hasSelectedGrid && reflowMode && selectedGridGroupId) {
      const knownLayout = groupLayoutMapRef.current[selectedGridGroupId];
      if (knownLayout) {
        applyOrInsertLayout(knownLayout, undefined, { gap: nextGap });
      }
    }
  };

  const handleRadiusChange = (nextRadius: number) => {
    setGridRadius(nextRadius);
    if (hasSelectedGrid && reflowMode) {
      const radiusVal = nextRadius > 0 ? nextRadius : undefined;
      updateMany(
        selectedGridCells.map((c) => ({
          id: c.id,
          patch: { cornerRadius: radiusVal } as Partial<AnyElement>,
        })),
        true,
      );
    }
  };

  const handleDropFilesOnGrid = async (files: FileList | File[], layout?: GridLayout) => {
    setError(null);
    setBusy(true);
    const slots: MediaSlotAsset[] = [];
    const toLibrary: Array<{ name: string; kind: "image" | "video"; src: string }> = [];
    try {
      for (const file of Array.from(files)) {
        const slot = await fileToMediaSlot(file);
        if (slot) {
          slots.push(slot);
          toLibrary.push({ name: file.name, kind: slot.kind, src: slot.src });
        }
      }
      if (slots.length === 0) return;

      if (layout) {
        applyOrInsertLayout(layout, slots);
      } else if (hasSelectedGrid && emptySelectedGridCells.length > 0 && reflowMode) {
        // Fill empty cells of the selected grid directly.
        const count = Math.min(slots.length, emptySelectedGridCells.length);
        updateMany(
          emptySelectedGridCells.slice(0, count).map((cell, i) => ({
            id: cell.id,
            patch:
              slots[i].kind === "video"
                ? ({
                    type: "video",
                    src: slots[i].src,
                    muted: true,
                    loop: true,
                    fit: "cover",
                  } as Partial<AnyElement>)
                : ({
                    type: "image",
                    src: slots[i].src,
                    fit: "cover",
                    cropZoom: undefined,
                    cropX: undefined,
                    cropY: undefined,
                    cropRect: undefined,
                  } as Partial<AnyElement>),
          })),
          true,
        );
      } else {
        // Auto-pick a clean matching layout for the number of dropped photos/videos.
        const autoLayout =
          slots.length === 1
            ? GRID_LAYOUTS[0]
            : slots.length === 2
              ? GRID_LAYOUTS.find((l) => l.id === "two-cols")!
              : slots.length === 3
                ? GRID_LAYOUTS.find((l) => l.id === "feature-left")!
                : slots.length === 4
                  ? GRID_LAYOUTS.find((l) => l.id === "four-squares")!
                  : slots.length === 5
                    ? GRID_LAYOUTS.find((l) => l.id === "editorial-5")!
                    : slots.length === 6
                      ? GRID_LAYOUTS.find((l) => l.id === "gallery-3x2")!
                      : GRID_LAYOUTS.find((l) => l.id === "mosaic-9")!;
        applyOrInsertLayout(autoLayout, slots, { forceInsert: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load dropped media.");
    } finally {
      setBusy(false);
    }
    await persistToLibrary(toLibrary);
  };

  const fillEmptySelectedFromLibrary = () => {
    if (!emptySelectedGridCells.length) return;
    const source =
      queuedMedia.length > 0
        ? queuedMedia
        : visualLibrary.map((m): MediaSlotAsset => ({ kind: m.kind, src: m.src }));
    if (source.length === 0) return;

    const count = Math.min(emptySelectedGridCells.length, source.length);
    updateMany(
      emptySelectedGridCells.slice(0, count).map((cell, i) => ({
        id: cell.id,
        patch:
          source[i].kind === "video"
            ? ({
                type: "video",
                src: source[i].src,
                muted: true,
                loop: true,
                fit: "cover",
              } as Partial<AnyElement>)
            : ({
                type: "image",
                src: source[i].src,
                fit: "cover",
                cropZoom: undefined,
                cropX: undefined,
                cropY: undefined,
                cropRect: undefined,
              } as Partial<AnyElement>),
      })),
      true,
    );
  };

  const clearSelectedGridMedia = () => {
    if (!hasSelectedGrid) return;
    updateMany(
      selectedGridCells.map((c) => ({
        id: c.id,
        patch: {
          type: "image",
          src: GRID_PLACEHOLDER_SRC,
          fit: "cover",
          cropZoom: undefined,
          cropX: undefined,
          cropY: undefined,
          cropRect: undefined,
        } as Partial<AnyElement>,
      })),
      true,
    );
  };

  const toggleQueueLibraryItem = (id: string) => {
    setQueuedLibraryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const activeMatrix = matrixHover ?? { cols: customCols, rows: customRows };

  return (
    <div className="panel-content flex h-full w-full flex-col gap-3 text-slate-800">
      <PanelHeader
        kicker="Media"
        title="Media & Photo Grids"
        description="Upload media, record screen or cam, and arrange multi-frame photo grids."
        icon={LayoutGrid}
      />

      <SegmentedControl
        label="Media content"
        value={tab}
        onChange={setTab}
        options={[
          {
            value: "uploads",
            label: "Uploads",
            icon: Upload,
            title: "Import images, GIFs, videos and audio",
          },
          { value: "grids", label: "Grids", icon: Grid2x2, title: "Photo grid builder & layouts" },
        ]}
      />

      {tab === "uploads" ? (
        <div className="space-y-3">
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              void importFiles(e.dataTransfer.files);
            }}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/60 px-4 py-7 text-center transition hover:border-blue-400 hover:bg-blue-50/50"
          >
            <Upload className="size-6 text-slate-400" />
            <span className="text-xs font-semibold text-slate-700">
              Drop media here, or click to browse
            </span>
            <span className="text-[10px] leading-snug text-slate-400">
              Images, GIFs, videos and audio files. Max 25 MB per file.
            </span>
            <input
              ref={inputRef}
              type="file"
              multiple
              accept="image/*,video/*,audio/*"
              className="hidden"
              onChange={(e) => {
                void importFiles(e.target.files ?? []);
                e.target.value = "";
              }}
            />
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => void startRec("screen")}
              disabled={!!rec}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700 disabled:opacity-40"
            >
              <Monitor className="size-4 text-slate-400" /> Record screen
            </button>
            <button
              type="button"
              onClick={() => void startRec("cam")}
              disabled={!!rec}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700 disabled:opacity-40"
            >
              <Video className="size-4 text-slate-400" /> Record webcam
            </button>
          </div>

          {rec && (
            <div className="space-y-2 rounded-lg border border-rose-200 bg-rose-50/60 p-3">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-rose-600">
                <span className="size-2 animate-pulse rounded-full bg-rose-500" />
                Recording {rec.mode === "screen" ? "screen" : "webcam"}…
              </div>
              <video
                src={rec.url}
                muted
                autoPlay
                playsInline
                className="w-full rounded-md border border-rose-200 bg-black"
              />
              <button
                type="button"
                onClick={stopRec}
                className="w-full rounded-md bg-rose-600 py-2 text-[11px] font-semibold text-white transition hover:bg-rose-500"
              >
                Stop & insert on slide
              </button>
            </div>
          )}

          {busy && (
            <p className="text-center text-[10px] font-semibold text-slate-500">Importing…</p>
          )}
          {error && <p className="text-[10px] font-medium text-rose-500">{error}</p>}

          <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-[11px] font-semibold text-slate-600">
              Background music (this slide)
            </p>
            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2 text-[11px] font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50">
              <Music className="size-3.5" /> {bgMusic ? "Replace music" : "Add music to this slide"}
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  try {
                    if (file.size > 6 * 1024 * 1024) throw new Error("Music too large (max 6 MB).");
                    const src = await readFileAsDataUrl(file);
                    useEditor.getState().setBgMusic({ src, volume: 0.6, loop: true });
                  } catch (err) {
                    setError(err instanceof Error ? err.message : "Could not load this file.");
                  }
                }}
              />
            </label>
            {bgMusic && (
              <>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={bgMusic.volume ?? 0.6}
                  onChange={(e) =>
                    useEditor.getState().setBgMusic({ ...bgMusic, volume: Number(e.target.value) })
                  }
                  className="w-full accent-blue-600"
                  aria-label="Music volume"
                />
                <button
                  type="button"
                  onClick={() => useEditor.getState().setBgMusic(undefined)}
                  className="w-full rounded-lg border border-rose-200 bg-rose-50 py-1.5 text-[10px] font-semibold text-rose-600 transition hover:bg-rose-100"
                >
                  Remove music
                </button>
              </>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Your library
              </p>
              {library.length > 0 && (
                <span className="text-[10px] text-slate-400">Drag onto any grid cell</span>
              )}
            </div>

            {selectedSingleMediaCell && library.length > 0 && (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50/70 px-2.5 py-2">
                <span className="text-[10px] font-medium text-blue-700">
                  {selectedCellIsPlaceholder
                    ? "Empty grid cell selected — click to fill"
                    : "Click library item:"}
                </span>
                {!selectedCellIsPlaceholder && (
                  <button
                    type="button"
                    onClick={() => setUploadsClickFillsSelected((v) => !v)}
                    className="rounded border border-blue-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-50"
                  >
                    {uploadsClickFillsSelected ? "Replaces cell" : "Adds new"}
                  </button>
                )}
              </div>
            )}

            {library.length === 0 ? (
              <p className="text-[10px] leading-snug text-slate-400">
                Media you import is saved in this browser and shows up here, ready to reuse or drag
                into grid cells.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {library.map((m) => (
                  <div key={m.id} className="group relative">
                    <button
                      type="button"
                      draggable={m.kind !== "audio"}
                      onDragStart={(e) => {
                        if (m.kind === "audio") return;
                        e.dataTransfer.effectAllowed = "copy";
                        e.dataTransfer.setData(
                          DIAPOLAB_MEDIA_MIME,
                          JSON.stringify({ kind: m.kind, src: m.src, name: m.name }),
                        );
                      }}
                      onClick={() => insertFromLibrary(m)}
                      title={
                        selectedSingleMediaCell &&
                        m.kind !== "audio" &&
                        (selectedCellIsPlaceholder || uploadsClickFillsSelected)
                          ? `Fill selected cell with ${m.name}`
                          : `Insert ${m.name} (or drag onto a grid cell)`
                      }
                      className="block w-full overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-blue-400"
                    >
                      {m.kind === "image" ? (
                        <img src={m.src} alt="" className="aspect-square w-full object-cover" />
                      ) : m.kind === "video" ? (
                        <video
                          src={m.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="aspect-square w-full object-cover"
                        />
                      ) : (
                        <span className="grid aspect-square w-full place-items-center bg-slate-100">
                          <Music className="size-4 text-slate-400" />
                        </span>
                      )}
                      <span className="block truncate px-1 py-0.5 text-[8px] font-medium text-slate-500">
                        {m.name}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void removeFromLibrary(m.id)}
                      aria-label={"Remove " + m.name + " from library"}
                      className="absolute right-1 top-1 hidden rounded bg-slate-900/70 p-0.5 text-white transition hover:bg-slate-900 group-hover:block"
                    >
                      <X className="size-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Active canvas grid contextual controls */}
          {hasSelectedGrid && (
            <div className="space-y-2 rounded-lg border border-blue-200 bg-blue-50/60 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-blue-700">
                    Selected grid · <span className="tabular-nums">{selectedGridCells.length}</span>{" "}
                    frames
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {emptySelectedGridCells.length > 0
                      ? `${emptySelectedGridCells.length} empty frame${emptySelectedGridCells.length > 1 ? "s" : ""}`
                      : "All frames filled"}
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white p-0.5">
                  <button
                    type="button"
                    aria-pressed={reflowMode}
                    onClick={() => setReflowMode(true)}
                    className={`rounded px-2 py-1 text-[10px] font-semibold transition ${
                      reflowMode ? "bg-blue-600 text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Reflow
                  </button>
                  <button
                    type="button"
                    aria-pressed={!reflowMode}
                    onClick={() => setReflowMode(false)}
                    className={`rounded px-2 py-1 text-[10px] font-semibold transition ${
                      !reflowMode ? "bg-blue-600 text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    New
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {emptySelectedGridCells.length > 0 && visualLibrary.length > 0 && (
                  <button
                    type="button"
                    onClick={fillEmptySelectedFromLibrary}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Sparkles className="size-3.5" />
                    Fill empty (
                    {Math.min(
                      emptySelectedGridCells.length,
                      queuedMedia.length || visualLibrary.length,
                    )}
                    )
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearSelectedGridMedia}
                  title="Reset grid frames back to placeholders"
                  className="flex items-center justify-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                >
                  <RefreshCw className="size-3" />
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* Dropzone to generate/populate a grid in one step */}
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDropZoneHover(true);
            }}
            onDragLeave={() => setDropZoneHover(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDropZoneHover(false);
              if (e.dataTransfer.files?.length) {
                void handleDropFilesOnGrid(e.dataTransfer.files);
              }
            }}
            className={`flex cursor-pointer items-center gap-2.5 rounded-lg border border-dashed px-3 py-2.5 transition ${
              dropZoneHover
                ? "border-blue-500 bg-blue-50/70"
                : "border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/40"
            }`}
          >
            <ImagePlus className="size-4 shrink-0 text-blue-600" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-slate-700">
                Drop photos/videos to auto-grid
              </p>
              <p className="text-[10px] text-slate-400">
                Or drop directly onto any layout card below
              </p>
            </div>
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  void handleDropFilesOnGrid(e.target.files);
                }
                e.target.value = "";
              }}
            />
          </label>

          {busy && (
            <p className="text-center text-[10px] font-semibold text-slate-500">Building grid…</p>
          )}
          {error && <p className="text-[10px] font-medium text-rose-500">{error}</p>}

          {/* Grid Style Controls: Gap, Corner Radius, Footprint */}
          <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-500">Gap</span>
                <span className="font-mono text-[10px] tabular-nums text-slate-400">
                  {gridGap}px
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {GAP_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={gridGap === opt.value}
                    onClick={() => handleGapChange(opt.value)}
                    className={`rounded-md border py-1 font-mono text-[10px] font-semibold tabular-nums transition ${
                      gridGap === opt.value
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-500">Corner radius</span>
                <span className="font-mono text-[10px] tabular-nums text-slate-400">
                  {gridRadius}px
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {RADIUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={gridRadius === opt.value}
                    onClick={() => handleRadiusChange(opt.value)}
                    className={`rounded-md border py-1 font-mono text-[10px] font-semibold tabular-nums transition ${
                      gridRadius === opt.value
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {(!hasSelectedGrid || !reflowMode) && (
              <div className="space-y-1">
                <span className="block text-[10px] font-semibold text-slate-500">Slide size</span>
                <div className="grid grid-cols-4 gap-1">
                  {FOOTPRINT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      title={opt.title}
                      aria-pressed={gridFootprint === opt.value}
                      onClick={() => setGridFootprint(opt.value)}
                      className={`rounded-md border py-1 text-[10px] font-semibold transition ${
                        gridFootprint === opt.value
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Optional library queue to pre-fill inserted grids */}
          {visualLibrary.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-slate-500">
                  Pre-fill from library{" "}
                  {queuedMedia.length > 0 && (
                    <span className="font-mono tabular-nums text-blue-600">
                      ({queuedMedia.length} queued)
                    </span>
                  )}
                </span>
                {queuedLibraryIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setQueuedLibraryIds([])}
                    className="text-[10px] font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Clear
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setQueuedLibraryIds(visualLibrary.slice(0, 6).map((m) => m.id))}
                    className="text-[10px] font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Select all
                  </button>
                )}
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {visualLibrary.slice(0, 12).map((m) => {
                  const order = queuedLibraryIds.indexOf(m.id);
                  const selected = order >= 0;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleQueueLibraryItem(m.id)}
                      title={
                        selected
                          ? `Queued #${order + 1} (click to remove)`
                          : `Queue ${m.name} for next grid`
                      }
                      className={`relative size-11 shrink-0 overflow-hidden rounded-md border transition ${
                        selected
                          ? "border-blue-600 ring-2 ring-blue-500/30"
                          : "border-slate-200 opacity-85 hover:border-blue-400 hover:opacity-100"
                      }`}
                    >
                      {m.kind === "image" ? (
                        <img src={m.src} alt="" className="size-full object-cover" />
                      ) : (
                        <video src={m.src} muted playsInline className="size-full object-cover" />
                      )}
                      {selected && (
                        <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-blue-600 font-mono text-[9px] font-bold tabular-nums text-white shadow-xs">
                          {order + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Layout category chips */}
          <ChipGroup
            label="Grid layout categories"
            value={gridFilter}
            onChange={setGridFilter}
            options={[
              { value: "all", label: "All" },
              { value: "splits", label: "Splits" },
              { value: "editorial", label: "Editorial" },
              { value: "mosaics", label: "Mosaics" },
            ]}
          />

          {/* Preset layout grid */}
          <div className="grid grid-cols-2 gap-2">
            {filteredLayouts.map((layout) => {
              const isDropTarget = dropLayoutId === layout.id;
              const previewGapPx = gridGap === 0 ? 0.5 : Math.min(4, Math.max(1.5, gridGap / 7));
              const previewRadiusPx = Math.min(6, Math.round(gridRadius / 5));
              return (
                <button
                  key={layout.id}
                  type="button"
                  title={
                    hasSelectedGrid && reflowMode
                      ? `Reflow selected grid into ${layout.label}`
                      : `Insert ${layout.label} (${layout.cells.length} frames)`
                  }
                  onClick={() => applyOrInsertLayout(layout)}
                  onDragOver={(e) => {
                    if (e.dataTransfer.types.includes("Files")) {
                      e.preventDefault();
                      e.stopPropagation();
                      setDropLayoutId(layout.id);
                    }
                  }}
                  onDragLeave={() => setDropLayoutId((cur) => (cur === layout.id ? null : cur))}
                  onDrop={(e) => {
                    if (!e.dataTransfer.files?.length) return;
                    e.preventDefault();
                    e.stopPropagation();
                    setDropLayoutId(null);
                    void handleDropFilesOnGrid(e.dataTransfer.files, layout);
                  }}
                  className={`group rounded-lg border bg-white p-1.5 text-left transition ${
                    isDropTarget
                      ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/25"
                      : "border-slate-200 hover:border-blue-400 hover:bg-blue-50/40"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px]">
                    {layout.cells.map((c, i) => {
                      const willFill = i < queuedMedia.length;
                      return (
                        <div
                          key={i}
                          className={`absolute transition ${
                            willFill
                              ? "bg-blue-500/75 group-hover:bg-blue-600/80"
                              : "bg-slate-200 group-hover:bg-blue-300/75"
                          }`}
                          style={{
                            borderRadius: `${previewRadiusPx}px`,
                            left: `calc(${(c.x / layout.cols) * 100}% + ${previewGapPx}px)`,
                            top: `calc(${(c.y / layout.rows) * 100}% + ${previewGapPx}px)`,
                            width: `calc(${(c.w / layout.cols) * 100}% - ${previewGapPx * 2}px)`,
                            height: `calc(${(c.h / layout.rows) * 100}% - ${previewGapPx * 2}px)`,
                          }}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between px-0.5">
                    <span className="truncate text-[10px] font-semibold text-slate-600">
                      {layout.label}
                    </span>
                    <span className="font-mono text-[9px] tabular-nums text-slate-400">
                      {layout.cells.length}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Custom Cols × Rows Grid Matrix */}
          <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-700">Custom matrix</span>
              <span className="font-mono text-[10px] font-semibold tabular-nums text-blue-600">
                {activeMatrix.cols} × {activeMatrix.rows} ({activeMatrix.cols * activeMatrix.rows})
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="grid grid-cols-5 gap-1"
                onMouseLeave={() => setMatrixHover(null)}
                role="group"
                aria-label="Pick custom grid dimensions"
              >
                {Array.from({ length: 25 }).map((_, idx) => {
                  const r = Math.floor(idx / 5) + 1;
                  const c = (idx % 5) + 1;
                  const active = c <= activeMatrix.cols && r <= activeMatrix.rows;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onMouseEnter={() => setMatrixHover({ cols: c, rows: r })}
                      onClick={() => {
                        setCustomCols(c);
                        setCustomRows(r);
                        applyOrInsertLayout(createCustomGridLayout(c, r));
                      }}
                      aria-label={`Insert ${c} by ${r} grid`}
                      className={`size-4 rounded-[3px] border transition ${
                        active
                          ? "border-blue-500 bg-blue-500/80"
                          : "border-slate-200 bg-slate-100 hover:border-blue-300"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex flex-1 flex-col gap-1.5">
                <p className="text-[10px] leading-snug text-slate-400">
                  Hover & click a size up to 5×5, or apply current selection.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    applyOrInsertLayout(createCustomGridLayout(customCols, customRows))
                  }
                  className="flex items-center justify-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1.5 font-mono text-[10px] font-semibold tabular-nums text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  <Check className="size-3 text-blue-600" />
                  {hasSelectedGrid && reflowMode ? "Reflow" : "Insert"} {customCols}×{customRows}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MediaPanel;
