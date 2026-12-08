import { useEffect, useRef, useState } from "react";
import { useEditor } from "@/store/editor";
import { useSettings } from "@/store/settings";
import {
  Plus,
  Copy,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  FileText,
  Eye,
  EyeOff,
  Languages,
  MoreHorizontal,
  WandSparkles,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SlideThumbnail } from "./SlideThumbnail";
import { SlideGridDialog } from "./SlideGridDialog";
import { SLIDE_LAYOUTS, createLayoutPage, type SlideLayoutId } from "@/lib/slide-layouts";

export function PagesBar() {
  const {
    pages,
    currentIndex,
    bgColor,
    setCurrentPage,
    addPage,
    insertPageAfter,
    duplicatePage,
    removePage,
    movePage,
    togglePageHiddenInPresent,
    canvasW,
    canvasH,
  } = useEditor();
  const editorDark = useSettings((s) => s.editorDark);

  const rowRef = useRef<HTMLDivElement>(null);
  const [rowWidth, setRowWidth] = useState(0);
  const [gridOpen, setGridOpen] = useState(false);
  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const [slideMenu, setSlideMenu] = useState<{ index: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const update = () => setRowWidth(el.clientWidth);
    update();
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!slideMenu) return;
    const close = () => setSlideMenu(null);
    window.addEventListener("mousedown", close);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("blur", close);
    };
  }, [slideMenu]);

  // Slightly larger previews by default; they shrink to fit the row instead
  // of overflowing once there are too many slides.
  const BASE_THUMB = 126;
  const MAX_THUMB_H = 84;
  const fit = Math.floor((rowWidth - 120 - 12) / Math.max(1, pages.length)) - 12;
  const size = rowWidth > 0 ? Math.max(48, Math.min(BASE_THUMB, fit)) : BASE_THUMB;
  const ratio = canvasW / canvasH;
  let thumbW: number;
  let thumbH: number;
  if (ratio >= 1) {
    thumbW = size;
    thumbH = size / ratio;
  } else {
    thumbH = Math.min(size, MAX_THUMB_H);
    thumbW = thumbH * ratio;
  }

  const openMenuAt = (index: number, clientX: number, clientY: number) => {
    const menuW = 208;
    const menuH = 264;
    setSlideMenu({
      index,
      x: Math.max(12, Math.min(clientX, window.innerWidth - menuW - 12)),
      y: Math.max(12, Math.min(clientY - menuH, window.innerHeight - menuH - 12)),
    });
  };

  const addWithLayout = (layoutId: SlideLayoutId) => {
    insertPageAfter(createLayoutPage(layoutId, canvasW, canvasH, bgColor));
    setLayoutMenuOpen(false);
  };

  return (
    <div className="pages-bar flex shrink-0 items-center bg-transparent px-5 pb-3.5 pt-1 text-slate-700">
      <div
        ref={rowRef}
        className="flex min-w-0 flex-1 items-center justify-center gap-3 overflow-x-auto py-1"
      >
        {pages.map((p, i) => {
          const active = i === currentIndex;
          const isDropTarget = dragOver === i && dragFrom !== null && dragFrom !== i;
          const hasTransition = Boolean(p.transition && p.transition !== "none");
          return (
            <div
              key={p.id}
              draggable
              onDragStart={(e) => {
                setDragFrom(i);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", String(i));
              }}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                if (dragOver !== i) setDragOver(i);
              }}
              onDragLeave={() => {
                if (dragOver === i) setDragOver(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragFrom !== null && dragFrom !== i) {
                  movePage(dragFrom, i);
                }
                setDragFrom(null);
                setDragOver(null);
              }}
              onDragEnd={() => {
                setDragFrom(null);
                setDragOver(null);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                openMenuAt(i, e.clientX, e.clientY);
              }}
              className={`group relative shrink-0 transition-opacity ${
                dragFrom === i ? "opacity-45" : ""
              }`}
            >
              {isDropTarget && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-0.5 bottom-0 z-20 w-0.5 rounded-full bg-blue-600 ${
                    dragFrom! < i ? "-right-1.5" : "-left-1.5"
                  }`}
                />
              )}
              <div
                role="button"
                tabIndex={0}
                aria-label={`Select slide ${i + 1}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setCurrentPage(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCurrentPage(i);
                  }
                }}
                className={`relative cursor-pointer overflow-hidden rounded-lg bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? "border-2 border-blue-600 ring-2 ring-blue-600/20 shadow-md"
                    : "border border-slate-200/90 opacity-90 shadow-sm hover:border-slate-300 hover:opacity-100"
                }`}
                style={{ width: thumbW + 2, height: thumbH + 2 }}
              >
                <SlideThumbnail
                  page={p}
                  canvasW={canvasW}
                  canvasH={canvasH}
                  className={`h-full w-full ${p.hiddenInPresent ? "opacity-45" : ""}`}
                />
                {p.notes?.trim() && (
                  <span
                    title="Has speaker notes"
                    className="absolute left-1.5 top-1.5 grid size-4 place-items-center rounded bg-amber-600 text-white"
                  >
                    <FileText className="size-2.5" />
                  </span>
                )}
                {p.hiddenInPresent && (
                  <span
                    title="Hidden in present mode"
                    className="absolute left-1.5 bottom-1.5 flex items-center gap-0.5 rounded bg-slate-900/85 px-1 py-0.5 text-[9px] font-semibold text-amber-300"
                  >
                    <EyeOff className="size-2.5" />
                  </span>
                )}
                {!p.hiddenInPresent && hasTransition && (
                  <span
                    title={`Transition: ${p.transition}`}
                    className="absolute bottom-1.5 left-1.5 grid size-4 place-items-center rounded bg-slate-900/75 text-blue-300"
                  >
                    <WandSparkles className="size-2.5" />
                  </span>
                )}
                <span
                  className={`absolute bottom-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded px-1 font-mono text-[10px] font-semibold tabular-nums transition-opacity ${
                    active
                      ? "bg-blue-600 text-white opacity-100"
                      : "bg-slate-900/80 text-white opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {i + 1}
                </span>
              </div>
              {/* Non-occluding top-right micro actions */}
              <div className="studio-dock absolute right-1 top-1 z-10 flex items-center gap-0.5 p-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    duplicatePage(i);
                  }}
                  title="Duplicate slide"
                  aria-label={`Duplicate slide ${i + 1}`}
                  className="grid size-5 place-items-center rounded text-blue-600"
                >
                  <Copy className="size-2.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const rect = e.currentTarget.getBoundingClientRect();
                    openMenuAt(i, rect.left, rect.top);
                  }}
                  title="More slide actions"
                  aria-label={`More actions for slide ${i + 1}`}
                  className="grid size-5 place-items-center rounded"
                >
                  <MoreHorizontal className="size-3" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Split Add Slide + Layout Picker */}
        <div
          className="flex shrink-0 overflow-hidden rounded-lg border border-dashed border-slate-300 bg-white text-slate-600 transition-colors hover:border-blue-500"
          style={{ height: thumbH + 2 }}
        >
          <button
            type="button"
            onClick={addPage}
            title="Add blank slide"
            aria-label="Add blank slide"
            className="grid place-items-center px-2.5 text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
          </button>
          <Popover open={layoutMenuOpen} onOpenChange={setLayoutMenuOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                title="Add slide from layout"
                aria-label="Add slide from layout"
                className="grid place-items-center border-l border-slate-200 px-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              side="top"
              align="center"
              data-editor-modal=""
              className={`w-60 rounded-xl border p-1.5 shadow-xl ${
                editorDark
                  ? "border-slate-700 bg-slate-900 text-slate-100"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <div
                className={`px-2 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                  editorDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Insert layout
              </div>
              {SLIDE_LAYOUTS.map((layout) => (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => addWithLayout(layout.id)}
                  className={`flex w-full flex-col rounded-md px-2.5 py-1.5 text-left transition ${
                    editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                  }`}
                >
                  <span className="text-xs font-medium">{layout.label}</span>
                  <span
                    className={`text-[10px] ${editorDark ? "text-slate-400" : "text-slate-500"}`}
                  >
                    {layout.description}
                  </span>
                </button>
              ))}
            </PopoverContent>
          </Popover>
        </div>

        <button
          type="button"
          onClick={() => setGridOpen(true)}
          title="Slide grid overview & reorder"
          aria-label="Slide grid overview"
          className="grid shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-xs transition-colors hover:border-blue-500 hover:text-blue-600"
          style={{ height: thumbH + 2, width: Math.max(36, Math.round(thumbH * 0.72)) }}
        >
          <LayoutGrid className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      {slideMenu && pages[slideMenu.index] && (
        <div
          data-editor-modal=""
          onMouseDown={(e) => e.stopPropagation()}
          style={{ left: slideMenu.x, top: slideMenu.y }}
          className={`fixed z-[80] w-52 rounded-xl border p-1.5 text-xs shadow-xl ${
            editorDark
              ? "border-slate-700 bg-slate-900 text-slate-100"
              : "border-slate-200 bg-white text-slate-800"
          }`}
        >
          <div
            className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
              editorDark ? "text-slate-400" : "text-slate-400"
            }`}
          >
            Slide #{slideMenu.index + 1}
          </div>
          <button
            type="button"
            onClick={() => {
              setCurrentPage(slideMenu.index);
              addPage();
              setSlideMenu(null);
            }}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
              editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
            }`}
          >
            <Plus className="size-3.5 text-slate-400" />
            New slide after
          </button>
          <button
            type="button"
            onClick={() => {
              duplicatePage(slideMenu.index);
              setSlideMenu(null);
            }}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
              editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
            }`}
          >
            <Copy className="size-3.5 text-slate-400" />
            Duplicate slide
          </button>
          <button
            type="button"
            onClick={() => {
              togglePageHiddenInPresent(slideMenu.index);
              setSlideMenu(null);
            }}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
              editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
            }`}
          >
            {pages[slideMenu.index].hiddenInPresent ? (
              <>
                <Eye className="size-3.5 text-amber-500" />
                Show in present
              </>
            ) : (
              <>
                <EyeOff className="size-3.5 text-slate-400" />
                Hide in present
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentPage(slideMenu.index);
              setSlideMenu(null);
              window.dispatchEvent(
                new CustomEvent("diapolab:open-translate", { detail: { scope: "slide" } }),
              );
            }}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
              editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
            }`}
          >
            <Languages className="size-3.5 text-slate-400" />
            Translate slide
          </button>
          {slideMenu.index > 0 && (
            <button
              type="button"
              onClick={() => {
                movePage(slideMenu.index, slideMenu.index - 1);
                setSlideMenu(null);
              }}
              className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
              }`}
            >
              <ChevronLeft className="size-3.5 text-slate-400" />
              Move left
            </button>
          )}
          {slideMenu.index < pages.length - 1 && (
            <button
              type="button"
              onClick={() => {
                movePage(slideMenu.index, slideMenu.index + 1);
                setSlideMenu(null);
              }}
              className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition ${
                editorDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
              }`}
            >
              <ChevronRight className="size-3.5 text-slate-400" />
              Move right
            </button>
          )}
          {pages.length > 1 && (
            <>
              <div className={`my-1 h-px ${editorDark ? "bg-slate-800" : "bg-slate-100"}`} />
              <button
                type="button"
                onClick={() => {
                  removePage(slideMenu.index);
                  setSlideMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-rose-500 transition hover:bg-rose-500/10"
              >
                <Trash2 className="size-3.5" />
                Delete slide
              </button>
            </>
          )}
        </div>
      )}

      <SlideGridDialog open={gridOpen} onOpenChange={setGridOpen} />
    </div>
  );
}
