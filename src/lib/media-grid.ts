import {
  newImage,
  newVideo,
  useEditor,
  type AnyElement,
  type ImageElement,
  type VideoElement,
} from "@/store/editor";

export type GridCategory = "splits" | "editorial" | "mosaics";

export type GridCell = { x: number; y: number; w: number; h: number };

export type GridLayout = {
  id: string;
  label: string;
  category: GridCategory;
  cols: number;
  rows: number;
  cells: GridCell[];
};

export type GridFootprint = "balanced" | "wide" | "full" | "square";

export type MediaSlotAsset = {
  kind: "image" | "video";
  src: string;
};

export type DraggedLibraryMedia = {
  kind: "image" | "video" | "audio";
  src: string;
  name?: string;
};

export const DIAPOLAB_MEDIA_MIME = "application/x-diapolab-media";

/* Clean neutral placeholder SVG without outer perimeter borders so object-fit: cover
 * never clips edges across tall portrait or wide panoramic grid cells. */
export const GRID_PLACEHOLDER_SRC =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#e2e8f0"/><g transform="translate(136 96)" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="42" height="36" rx="6"/><circle cx="16" cy="17" r="4"/><path d="M45 31 34 20 11 41"/></g></svg>',
  );

/* Recognize both the current placeholder SVG and the legacy Photo placeholder SVG
 * so older saved decks also get interactive drop/click placeholder behavior. */
export function isGridPlaceholder(src: string | undefined): boolean {
  if (!src) return false;
  if (src === GRID_PLACEHOLDER_SRC) return true;
  if (!src.startsWith("data:image/svg+xml")) return false;
  return (
    src.includes("%3EPhoto%3C%2Ftext%3E") ||
    src.includes(">Photo</text>") ||
    src.includes("M45%2031%2034%2020%2011%2041")
  );
}

export const GRID_LAYOUTS: GridLayout[] = [
  // ---- Splits & Strips ----
  {
    id: "two-cols",
    label: "2 Columns",
    category: "splits",
    cols: 2,
    rows: 1,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 1, h: 1 },
    ],
  },
  {
    id: "two-rows",
    label: "2 Rows",
    category: "splits",
    cols: 1,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 0, y: 1, w: 1, h: 1 },
    ],
  },
  {
    id: "split-2-1",
    label: "Split 2:1",
    category: "splits",
    cols: 3,
    rows: 1,
    cells: [
      { x: 0, y: 0, w: 2, h: 1 },
      { x: 2, y: 0, w: 1, h: 1 },
    ],
  },
  {
    id: "split-1-2",
    label: "Split 1:2",
    category: "splits",
    cols: 3,
    rows: 1,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 2, h: 1 },
    ],
  },
  {
    id: "three-cols",
    label: "3 Columns",
    category: "splits",
    cols: 3,
    rows: 1,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 1, h: 1 },
      { x: 2, y: 0, w: 1, h: 1 },
    ],
  },
  {
    id: "four-cols",
    label: "4 Filmstrip",
    category: "splits",
    cols: 4,
    rows: 1,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 1, h: 1 },
      { x: 2, y: 0, w: 1, h: 1 },
      { x: 3, y: 0, w: 1, h: 1 },
    ],
  },

  // ---- Editorial & Hero ----
  {
    id: "feature-left",
    label: "Hero left",
    category: "editorial",
    cols: 3,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 2, h: 2 },
      { x: 2, y: 0, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
    ],
  },
  {
    id: "feature-right",
    label: "Hero right",
    category: "editorial",
    cols: 3,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 0, y: 1, w: 1, h: 1 },
      { x: 1, y: 0, w: 2, h: 2 },
    ],
  },
  {
    id: "feature-top",
    label: "Hero banner",
    category: "editorial",
    cols: 3,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 3, h: 1 },
      { x: 0, y: 1, w: 1, h: 1 },
      { x: 1, y: 1, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
    ],
  },
  {
    id: "spotlight-4",
    label: "Spotlight 4",
    category: "editorial",
    cols: 4,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 2, h: 2 },
      { x: 2, y: 0, w: 2, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
      { x: 3, y: 1, w: 1, h: 1 },
    ],
  },
  {
    id: "editorial-5",
    label: "Editorial 5",
    category: "editorial",
    cols: 4,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 2, h: 2 },
      { x: 2, y: 0, w: 1, h: 1 },
      { x: 3, y: 0, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
      { x: 3, y: 1, w: 1, h: 1 },
    ],
  },

  // ---- Mosaics & Galleries ----
  {
    id: "four-squares",
    label: "2×2 Grid",
    category: "mosaics",
    cols: 2,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 1, h: 1 },
      { x: 0, y: 1, w: 1, h: 1 },
      { x: 1, y: 1, w: 1, h: 1 },
    ],
  },
  {
    id: "gallery-3x2",
    label: "3×2 Gallery",
    category: "mosaics",
    cols: 3,
    rows: 2,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 1, h: 1 },
      { x: 2, y: 0, w: 1, h: 1 },
      { x: 0, y: 1, w: 1, h: 1 },
      { x: 1, y: 1, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
    ],
  },
  {
    id: "bento-6",
    label: "Bento 6",
    category: "mosaics",
    cols: 4,
    rows: 3,
    cells: [
      { x: 0, y: 0, w: 2, h: 2 },
      { x: 2, y: 0, w: 2, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
      { x: 3, y: 1, w: 1, h: 1 },
      { x: 0, y: 2, w: 1, h: 1 },
      { x: 1, y: 2, w: 3, h: 1 },
    ],
  },
  {
    id: "mosaic-9",
    label: "3×3 Mosaic",
    category: "mosaics",
    cols: 3,
    rows: 3,
    cells: [
      { x: 0, y: 0, w: 1, h: 1 },
      { x: 1, y: 0, w: 1, h: 1 },
      { x: 2, y: 0, w: 1, h: 1 },
      { x: 0, y: 1, w: 1, h: 1 },
      { x: 1, y: 1, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
      { x: 0, y: 2, w: 1, h: 1 },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
    ],
  },
];

export function createCustomGridLayout(cols: number, rows: number): GridLayout {
  const c = Math.max(1, Math.min(5, Math.round(cols)));
  const r = Math.max(1, Math.min(5, Math.round(rows)));
  const cells: GridCell[] = [];
  for (let y = 0; y < r; y++) {
    for (let x = 0; x < c; x++) {
      cells.push({ x, y, w: 1, h: 1 });
    }
  }
  return {
    id: `custom-${c}x${r}`,
    label: `${c}×${r} Custom`,
    category: "mosaics",
    cols: c,
    rows: r,
    cells,
  };
}

export function getGridBoundsForFootprint(
  canvasW: number,
  canvasH: number,
  footprint: GridFootprint,
): { x: number; y: number; width: number; height: number } {
  let width: number;
  let height: number;
  switch (footprint) {
    case "wide":
      width = Math.round(canvasW * 0.78);
      height = Math.round(canvasH * 0.72);
      break;
    case "full":
      width = Math.round(canvasW * 0.9);
      height = Math.round(canvasH * 0.84);
      break;
    case "square": {
      const side = Math.round(Math.min(canvasW, canvasH) * 0.7);
      width = side;
      height = side;
      break;
    }
    case "balanced":
    default:
      width = Math.round(canvasW * 0.58);
      height = Math.round(canvasH * 0.6);
      break;
  }
  return {
    x: Math.round((canvasW - width) / 2),
    y: Math.round((canvasH - height) / 2),
    width: Math.max(160, width),
    height: Math.max(120, height),
  };
}

export function computeGridFrames(
  layout: GridLayout,
  bounds: { x: number; y: number; width: number; height: number },
  gap: number,
): Array<{ x: number; y: number; width: number; height: number }> {
  const safeGap = Math.max(0, gap);
  const cw = Math.max(20, (bounds.width - safeGap * (layout.cols - 1)) / layout.cols);
  const ch = Math.max(20, (bounds.height - safeGap * (layout.rows - 1)) / layout.rows);
  const colLeft = (c: number) => Math.round(bounds.x + c * (cw + safeGap));
  const colRight = (c: number) => Math.round(bounds.x + c * (cw + safeGap) + cw);
  const rowTop = (r: number) => Math.round(bounds.y + r * (ch + safeGap));
  const rowBottom = (r: number) => Math.round(bounds.y + r * (ch + safeGap) + ch);

  return layout.cells.map((c) => {
    const x = colLeft(c.x);
    const y = rowTop(c.y);
    const width = Math.max(24, colRight(c.x + c.w - 1) - x);
    const height = Math.max(24, rowBottom(c.y + c.h - 1) - y);
    return { x, y, width, height };
  });
}

export function buildGridElements(options: {
  layout: GridLayout;
  bounds: { x: number; y: number; width: number; height: number };
  gap: number;
  cornerRadius: number;
  media?: MediaSlotAsset[];
}): Array<ImageElement | VideoElement> {
  const frames = computeGridFrames(options.layout, options.bounds, options.gap);
  const media = options.media ?? [];
  const radius = options.cornerRadius > 0 ? options.cornerRadius : undefined;

  return frames.map((frame, i) => {
    const item = media[i];
    if (item?.kind === "video") {
      return newVideo(item.src, {
        ...frame,
        fit: "cover",
        cornerRadius: radius,
        muted: true,
        loop: true,
      });
    }
    return newImage(item?.src ?? GRID_PLACEHOLDER_SRC, {
      ...frame,
      fit: "cover",
      cornerRadius: radius,
    });
  });
}

export function isMediaGridElement(el: AnyElement): el is ImageElement | VideoElement {
  return el.type === "image" || el.type === "video";
}

export function sortElementsReadingOrder<T extends { x: number; y: number }>(els: T[]): T[] {
  return [...els].sort((a, b) => (Math.abs(a.y - b.y) > 24 ? a.y - b.y : a.x - b.x));
}

export function getElementsBounds(
  els: Array<{ x: number; y: number; width: number; height: number }>,
) {
  const minX = Math.min(...els.map((e) => e.x));
  const minY = Math.min(...els.map((e) => e.y));
  const maxX = Math.max(...els.map((e) => e.x + e.width));
  const maxY = Math.max(...els.map((e) => e.y + e.height));
  return {
    x: Math.round(minX),
    y: Math.round(minY),
    width: Math.max(120, Math.round(maxX - minX)),
    height: Math.max(100, Math.round(maxY - minY)),
  };
}

export function buildReflowedGridElements(options: {
  existing: Array<ImageElement | VideoElement>;
  layout: GridLayout;
  gap: number;
  cornerRadius: number;
  extraMedia?: MediaSlotAsset[];
}): Array<ImageElement | VideoElement> {
  const ordered = sortElementsReadingOrder(options.existing);
  const bounds = getElementsBounds(ordered);
  const frames = computeGridFrames(options.layout, bounds, options.gap);
  const radius = options.cornerRadius > 0 ? options.cornerRadius : undefined;

  // Preserve real populated media first, keeping reading order.
  const populated: Array<ImageElement | VideoElement> = ordered.filter(
    (el) => el.type === "video" || !isGridPlaceholder(el.src),
  );
  const extraQueue = [...(options.extraMedia ?? [])];

  return frames.map((frame, i) => {
    const source = populated[i];
    if (source) {
      if (source.type === "video") {
        return {
          ...source,
          ...frame,
          fit: source.fit ?? "cover",
          cornerRadius: radius,
        };
      }
      return {
        ...source,
        ...frame,
        fit: source.fit ?? "cover",
        cornerRadius: radius,
      };
    }

    const nextExtra = extraQueue.shift();
    if (nextExtra) {
      if (nextExtra.kind === "video") {
        return newVideo(nextExtra.src, {
          ...frame,
          fit: "cover",
          cornerRadius: radius,
          muted: true,
          loop: true,
        });
      }
      return newImage(nextExtra.src, {
        ...frame,
        fit: "cover",
        cornerRadius: radius,
      });
    }

    return newImage(GRID_PLACEHOLDER_SRC, {
      ...frame,
      fit: "cover",
      cornerRadius: radius,
    });
  });
}

export function buildCellReplacementPatch(
  media: MediaSlotAsset,
): Partial<ImageElement> | Partial<VideoElement> {
  if (media.kind === "video") {
    return {
      type: "video",
      src: media.src,
      muted: true,
      loop: true,
      fit: "cover",
      cropZoom: undefined,
      cropX: undefined,
      cropY: undefined,
      cropRect: undefined,
      filters: undefined,
    } as Partial<VideoElement>;
  }
  return {
    type: "image",
    src: media.src,
    fit: "cover",
    cropZoom: undefined,
    cropX: undefined,
    cropY: undefined,
    cropRect: undefined,
  } as Partial<ImageElement>;
}

export function applyMediaToCanvasCells(targetId: string, mediaItems: MediaSlotAsset[]): number {
  if (mediaItems.length === 0) return 0;
  const st = useEditor.getState();
  const target = st.elements.find((e) => e.id === targetId);
  if (!target || !isMediaGridElement(target)) return 0;

  let slotIds: string[] = [target.id];
  if (mediaItems.length > 1 && target.groupId) {
    const groupMedia = sortElementsReadingOrder(
      st.elements.filter(
        (e): e is ImageElement | VideoElement =>
          e.groupId === target.groupId && isMediaGridElement(e),
      ),
    );
    const placeholdersAfterOrTarget = groupMedia.filter(
      (e) => e.id === target.id || (e.type === "image" && isGridPlaceholder(e.src)),
    );
    const others = groupMedia.filter(
      (e) => e.id !== target.id && !(e.type === "image" && isGridPlaceholder(e.src)),
    );
    // Start at the exact hovered/dropped cell, then fill remaining empty cells, then filled cells.
    const restPlaceholders = placeholdersAfterOrTarget.filter((e) => e.id !== target.id);
    slotIds = [target.id, ...restPlaceholders.map((e) => e.id), ...others.map((e) => e.id)];
  }

  const count = Math.min(mediaItems.length, slotIds.length);
  const patches = slotIds.slice(0, count).map((id, idx) => ({
    id,
    patch: buildCellReplacementPatch(mediaItems[idx]) as Partial<AnyElement>,
  }));
  st.updateMany(patches, true);
  return count;
}
