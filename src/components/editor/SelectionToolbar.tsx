import { useState } from "react";
import { useEditor } from "@/store/editor";
import {
  AlignCenter,
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalSpaceBetween,
  AlignLeft,
  AlignRight,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalSpaceBetween,
  Bold,
  ChevronDown,
  ChevronUp,
  Copy,
  Group,
  Lock,
  Minus,
  Paintbrush,
  Plus,
  Trash2,
  Ungroup,
  Unlock,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/** Grid presets: the selected elements are arranged over their bounding box. */
const GRID_PRESETS = [
  { label: "2×1", cols: 2, rows: 1, title: "Grid 2 columns × 1 row" },
  { label: "1×2", cols: 1, rows: 2, title: "Grid 1 column × 2 rows" },
  { label: "2×2", cols: 2, rows: 2, title: "Grid 2 × 2" },
  { label: "3×1", cols: 3, rows: 1, title: "Grid 3 columns × 1 row" },
];

const ELEMENT_TYPE_LABEL: Record<string, string> = {
  text: "Text",
  shape: "Shape",
  image: "Image",
  chart: "Chart",
  button: "Button",
  table: "Table",
  quiz: "Poll",
  code: "Code",
  icon: "Icon",
  ui: "Card",
  embed: "Embed",
  video: "Video",
  confetti: "Effect",
  frame: "Frame",
};

/* Contextual floating bar: keeps the most frequent formatting, alignment,
 * ordering, and locking actions one click away above the canvas. */
export function SelectionToolbar() {
  const {
    presenting,
    selectedId,
    selectedIds,
    elements,
    update,
    removeSelected,
    duplicateSelected,
    groupSelected,
    ungroupSelected,
    alignSelected,
    distributeSelected,
    bringForward,
    sendBackward,
    formatPainter,
    startFormatPainter,
  } = useEditor();
  const [alignOpen, setAlignOpen] = useState(false);

  // Single selection is handled by PropertiesPanel's floatingHUD (which includes Format Painter & Inspector).
  if (presenting || !selectedId || selectedIds.length <= 1) return null;
  const el = elements.find((e) => e.id === selectedId);
  if (!el) return null;

  const activeIds = selectedIds.length > 0 ? selectedIds : [selectedId];
  const selectedElements = elements.filter((e) => activeIds.includes(e.id));
  const multi = selectedElements.length > 1;
  const sharedGroupId = selectedElements[0]?.groupId;
  const isGrouped = Boolean(
    multi && sharedGroupId && selectedElements.every((item) => item.groupId === sharedGroupId),
  );

  const isText = el.type === "text" || el.type === "button";
  const text = el as {
    fontSize?: number;
    fontWeight?: number;
    align?: "left" | "center" | "right";
  };
  const btn = "grid size-7 place-items-center rounded-md transition";
  const clampFont = (v: number) => Math.max(8, Math.min(700, Math.round(v)));

  // Arrange the multi-selection into a photo grid over its bounding box,
  // then group it so the whole grid can be moved as one block.
  const applyGrid = (cols: number, rows: number) => {
    const sel = elements.filter((e) => activeIds.includes(e.id));
    if (sel.length < 2) return;
    const minX = Math.min(...sel.map((e) => e.x));
    const minY = Math.min(...sel.map((e) => e.y));
    const maxX = Math.max(...sel.map((e) => e.x + e.width));
    const maxY = Math.max(...sel.map((e) => e.y + e.height));
    const gap = 8;
    const cw = Math.max(10, Math.round((maxX - minX - gap * (cols - 1)) / cols));
    const ch = Math.max(10, Math.round((maxY - minY - gap * (rows - 1)) / rows));
    sel.forEach((e, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      update(e.id, { x: minX + c * (cw + gap), y: minY + r * (ch + gap), width: cw, height: ch });
    });
    groupSelected();
  };

  const allLocked = selectedElements.every((item) => item.locked);

  return (
    <div className="selection-toolbar studio-dock absolute left-1/2 top-4 z-30 flex max-w-[92vw] -translate-x-1/2 flex-wrap items-center gap-0.5 px-2 py-1">
      <span className="whitespace-nowrap px-2 text-xs font-semibold tabular-nums text-slate-600">
        {multi ? `${selectedElements.length} selected` : (ELEMENT_TYPE_LABEL[el.type] ?? "Element")}
      </span>
      <span className="mx-1 h-4 w-px bg-slate-200" />
      {isText && (
        <>
          <button
            type="button"
            title="Bold (Ctrl+B)"
            aria-pressed={(text.fontWeight ?? 500) >= 700}
            onClick={() =>
              update(el.id, { fontWeight: (text.fontWeight ?? 500) >= 700 ? 500 : 700 } as never)
            }
            className={`${btn} ${(text.fontWeight ?? 500) >= 700 ? "!bg-slate-900 !text-white" : ""}`}
          >
            <Bold className="size-3.5" />
          </button>
          <button
            type="button"
            title="Smaller text"
            onClick={() =>
              update(el.id, { fontSize: clampFont((text.fontSize ?? 16) - 2) } as never)
            }
            className={btn}
          >
            <Minus className="size-3.5" />
          </button>
          <span className="min-w-7 text-center font-mono text-[11px] font-semibold tabular-nums text-slate-600">
            {text.fontSize ?? 16}
          </span>
          <button
            type="button"
            title="Bigger text"
            onClick={() =>
              update(el.id, { fontSize: clampFont((text.fontSize ?? 16) + 2) } as never)
            }
            className={btn}
          >
            <Plus className="size-3.5" />
          </button>
          {el.type === "text" && (
            <>
              <span className="mx-1 h-4 w-px bg-slate-200" />
              <button
                type="button"
                title="Align text left"
                aria-pressed={text.align === "left"}
                onClick={() => update(el.id, { align: "left" } as never)}
                className={`${btn} ${text.align === "left" ? "!bg-blue-50 !text-blue-600" : ""}`}
              >
                <AlignLeft className="size-3.5" />
              </button>
              <button
                type="button"
                title="Align text center"
                aria-pressed={text.align === "center"}
                onClick={() => update(el.id, { align: "center" } as never)}
                className={`${btn} ${text.align === "center" ? "!bg-blue-50 !text-blue-600" : ""}`}
              >
                <AlignCenter className="size-3.5" />
              </button>
              <button
                type="button"
                title="Align text right"
                aria-pressed={text.align === "right"}
                onClick={() => update(el.id, { align: "right" } as never)}
                className={`${btn} ${text.align === "right" ? "!bg-blue-50 !text-blue-600" : ""}`}
              >
                <AlignRight className="size-3.5" />
              </button>
            </>
          )}
          <span className="mx-1 h-4 w-px bg-slate-200" />
        </>
      )}
      {!multi ? (
        <Popover open={alignOpen} onOpenChange={setAlignOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              title="Align element to slide"
              className="flex h-7 items-center gap-1 whitespace-nowrap rounded-md px-2 text-xs font-medium text-slate-600 transition"
            >
              <AlignCenterVertical className="size-3.5" />
              <span>Align</span>
              <ChevronDown className="size-3 opacity-60" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="center" sideOffset={8} className="toolbar-flyout w-44 p-1.5">
            <div className="px-2 py-1 text-[11px] font-semibold text-slate-400">Align to slide</div>
            <div className="grid grid-cols-3 gap-1">
              {[
                { mode: "left" as const, title: "Left edge", Icon: AlignStartVertical },
                {
                  mode: "center-h" as const,
                  title: "Center horizontally",
                  Icon: AlignCenterVertical,
                },
                { mode: "right" as const, title: "Right edge", Icon: AlignEndVertical },
                { mode: "top" as const, title: "Top edge", Icon: AlignStartHorizontal },
                {
                  mode: "middle" as const,
                  title: "Center vertically",
                  Icon: AlignCenterHorizontal,
                },
                { mode: "bottom" as const, title: "Bottom edge", Icon: AlignEndHorizontal },
              ].map(({ mode, title, Icon }) => (
                <button
                  key={mode}
                  type="button"
                  title={title}
                  onClick={() => {
                    alignSelected(mode);
                    setAlignOpen(false);
                  }}
                  className="grid h-8 place-items-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      ) : (
        <>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              title="Align left"
              onClick={() => alignSelected("left")}
              className={btn}
            >
              <AlignStartVertical className="size-3.5" />
            </button>
            <button
              type="button"
              title="Align center horizontally"
              onClick={() => alignSelected("center-h")}
              className={btn}
            >
              <AlignCenterVertical className="size-3.5" />
            </button>
            <button
              type="button"
              title="Align right"
              onClick={() => alignSelected("right")}
              className={btn}
            >
              <AlignEndVertical className="size-3.5" />
            </button>
            <button
              type="button"
              title="Align top"
              onClick={() => alignSelected("top")}
              className={btn}
            >
              <AlignStartHorizontal className="size-3.5" />
            </button>
            <button
              type="button"
              title="Align middle vertically"
              onClick={() => alignSelected("middle")}
              className={btn}
            >
              <AlignCenterHorizontal className="size-3.5" />
            </button>
            <button
              type="button"
              title="Align bottom"
              onClick={() => alignSelected("bottom")}
              className={btn}
            >
              <AlignEndHorizontal className="size-3.5" />
            </button>
          </div>
          {selectedElements.length >= 3 && (
            <>
              <span className="mx-1 h-4 w-px bg-slate-200" />
              <button
                type="button"
                title="Distribute horizontally"
                onClick={() => distributeSelected("h")}
                className={btn}
              >
                <AlignHorizontalSpaceBetween className="size-3.5" />
              </button>
              <button
                type="button"
                title="Distribute vertically"
                onClick={() => distributeSelected("v")}
                className={btn}
              >
                <AlignVerticalSpaceBetween className="size-3.5" />
              </button>
            </>
          )}
          <span className="mx-1 h-4 w-px bg-slate-200" />
          <div className="flex items-center gap-0.5 rounded-md bg-slate-100 p-0.5">
            {GRID_PRESETS.map((g) => (
              <button
                key={g.label}
                type="button"
                title={g.title}
                onClick={() => applyGrid(g.cols, g.rows)}
                className="rounded px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-white hover:text-slate-900"
              >
                {g.label}
              </button>
            ))}
          </div>
          <span className="mx-1 h-4 w-px bg-slate-200" />
          <button
            type="button"
            title={isGrouped ? "Ungroup selection (Ctrl+Shift+G)" : "Group selection (Ctrl+G)"}
            onClick={isGrouped ? ungroupSelected : groupSelected}
            className={`${btn} ${isGrouped ? "!bg-blue-50 !text-blue-600" : ""}`}
          >
            {isGrouped ? <Ungroup className="size-3.5" /> : <Group className="size-3.5" />}
          </button>
        </>
      )}
      <button
        type="button"
        title="Bring forward (Ctrl+])"
        onClick={() => bringForward(el.id)}
        className={btn}
      >
        <ChevronUp className="size-3.5" />
      </button>
      <button
        type="button"
        title="Send backward (Ctrl+[)"
        onClick={() => sendBackward(el.id)}
        className={btn}
      >
        <ChevronDown className="size-3.5" />
      </button>
      <button
        type="button"
        title={
          formatPainter?.locked
            ? "Format Painter locked — click elements to apply style (Esc or click to exit)"
            : formatPainter
              ? "Format Painter active — click an element to apply style (Esc to cancel)"
              : "Format Painter — click to copy style once, double-click to apply to multiple elements"
        }
        aria-pressed={Boolean(formatPainter)}
        onClick={() => startFormatPainter(false)}
        onDoubleClick={(e) => {
          e.preventDefault();
          startFormatPainter(true);
        }}
        className={`${btn} ${
          formatPainter
            ? formatPainter.locked
              ? "!bg-blue-600 !text-white"
              : "!bg-blue-50 !text-blue-700 ring-1 ring-inset ring-blue-300"
            : ""
        }`}
      >
        <Paintbrush className="size-3.5" />
      </button>
      <button type="button" title="Duplicate (Ctrl+D)" onClick={duplicateSelected} className={btn}>
        <Copy className="size-3.5" />
      </button>
      <button
        type="button"
        title={allLocked ? (multi ? "Unlock all" : "Unlock") : multi ? "Lock all" : "Lock"}
        onClick={() => {
          for (const item of selectedElements) {
            update(item.id, { locked: !allLocked } as never);
          }
        }}
        className={`${btn} ${allLocked ? "!bg-amber-100 !text-amber-700" : ""}`}
      >
        {allLocked ? <Lock className="size-3.5" /> : <Unlock className="size-3.5" />}
      </button>
      <span className="mx-1 h-4 w-px bg-slate-200" />
      <button
        type="button"
        title="Delete (Del)"
        onClick={removeSelected}
        className="grid size-7 place-items-center rounded-md text-slate-600 transition hover:!bg-rose-50 hover:!text-rose-600"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
