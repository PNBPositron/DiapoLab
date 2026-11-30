import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeftRight, Crop, Lock, RotateCcw, Unlock, Wand2 } from "lucide-react";
import {
  CANVAS_FORMATS,
  formatAspectRatio,
  useEditor,
  type CanvasFormat,
  type CanvasFormatCategory,
} from "@/store/editor";
import { ChipGroup, OptionGrid, SegmentedControl } from "../ui/selectors";

const MIN_DIM = 100;
const MAX_DIM = 8000;

type ResizeMode = "reflow" | "crop";
type FilterTab = "all" | CanvasFormatCategory;

function clampDim(n: number): number {
  return Math.max(MIN_DIM, Math.min(MAX_DIM, Math.round(n)));
}

function parseDim(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return null;
  return Math.round(n);
}

function fitInBox(w: number, h: number, maxW: number, maxH: number) {
  const ratio = w / Math.max(1, h);
  let rw = maxW;
  let rh = rw / ratio;
  if (rh > maxH) {
    rh = maxH;
    rw = rh * ratio;
  }
  return {
    w: Math.max(14, Math.round(rw)),
    h: Math.max(14, Math.round(rh)),
  };
}

function FormatStagePreview({ w, h }: { w: number; h: number }) {
  const { w: fw, h: fh } = fitInBox(w, h, 26, 26);
  const ox = (32 - fw) / 2;
  const oy = (32 - fh) / 2;
  return (
    <svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x={ox}
        y={oy}
        width={fw}
        height={fh}
        rx={2.5}
        fill="var(--selector-active)"
        stroke="var(--selector-accent)"
        strokeWidth={1.3}
      />
      <rect
        x={ox + 3}
        y={oy + 3}
        width={Math.max(4, fw * 0.48)}
        height={2.2}
        rx={1}
        fill="var(--selector-accent)"
        opacity={0.75}
      />
      <rect
        x={ox + 3}
        y={oy + fh - 5}
        width={Math.max(4, fw * 0.35)}
        height={1.8}
        rx={0.9}
        fill="var(--selector-accent)"
        opacity={0.35}
      />
    </svg>
  );
}

function FormatPresetIllustration({ preset }: { preset: CanvasFormat }) {
  const { w, h, category, name, ratio } = preset;
  const box = fitInBox(w, h, 74, 46);
  const pad = 3;
  const svgW = box.w + pad * 2;
  const svgH = box.h + pad * 2;
  const x = pad;
  const y = pad;
  const fw = box.w;
  const fh = box.h;
  const isPoster = name === "Poster 3:4";
  const isFoldedDoc = category === "print" && !isPoster;
  const fold = Math.min(8, Math.round(Math.min(fw, fh) * 0.22));
  const badgeText = name === "US Letter" ? "LTR" : ratio;

  return (
    <svg
      width={svgW}
      height={svgH}
      viewBox={`0 0 ${svgW} ${svgH}`}
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
    >
      {/* Frame silhouette */}
      {isFoldedDoc ? (
        <>
          <path
            d={`M${x + 2.5} ${y} H${x + fw - fold} L${x + fw} ${y + fold} V${y + fh - 2.5} A2.5 2.5 0 0 1 ${x + fw - 2.5} ${y + fh} H${x + 2.5} A2.5 2.5 0 0 1 ${x} ${y + fh - 2.5} V${y + 2.5} A2.5 2.5 0 0 1 ${x + 2.5} ${y} Z`}
            fill="var(--selector-surface)"
            stroke="var(--selector-border)"
            strokeWidth={1.25}
          />
          <path
            d={`M${x + fw - fold} ${y} V${y + fold} H${x + fw}`}
            fill="var(--selector-muted)"
            stroke="var(--selector-border)"
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
        </>
      ) : (
        <rect
          x={x}
          y={y}
          width={fw}
          height={fh}
          rx={3.5}
          fill="var(--selector-surface)"
          stroke="var(--selector-border)"
          strokeWidth={1.25}
        />
      )}

      {/* Category-specific crisp composition */}
      {category === "slides" && (
        <>
          {/* Subtle top header strip */}
          <rect
            x={x + 4}
            y={y + 4}
            width={Math.round(fw * 0.42)}
            height={3.2}
            rx={1.4}
            fill="var(--selector-accent)"
            opacity={0.85}
          />
          <rect
            x={x + 4}
            y={y + 9}
            width={Math.round(fw * 0.28)}
            height={2}
            rx={1}
            fill="var(--selector-subtle)"
            opacity={0.35}
          />
          {/* Right visual card */}
          <rect
            x={x + Math.round(fw * 0.56)}
            y={y + 4}
            width={Math.max(10, Math.round(fw * 0.36))}
            height={Math.max(10, fh - 16)}
            rx={2}
            fill="var(--selector-active)"
            stroke="var(--selector-accent)"
            strokeOpacity={0.32}
            strokeWidth={0.9}
          />
          {/* Tiny bar chart accent inside right card */}
          <rect
            x={x + Math.round(fw * 0.62)}
            y={y + fh - 18}
            width={2.5}
            height={4}
            rx={0.8}
            fill="var(--selector-accent)"
            opacity={0.45}
          />
          <rect
            x={x + Math.round(fw * 0.62) + 4}
            y={y + fh - 21}
            width={2.5}
            height={7}
            rx={0.8}
            fill="var(--selector-accent)"
            opacity={0.75}
          />
          <rect
            x={x + Math.round(fw * 0.62) + 8}
            y={y + fh - 19}
            width={2.5}
            height={5}
            rx={0.8}
            fill="var(--selector-accent)"
            opacity={0.55}
          />
        </>
      )}

      {category === "social" && name === "Story" && (
        <>
          {/* Story progress ticks */}
          <rect
            x={x + 3.5}
            y={y + 3.5}
            width={fw - 7}
            height={1.6}
            rx={0.8}
            fill="var(--selector-accent)"
            opacity={0.6}
          />
          {/* Tall media frame */}
          <rect
            x={x + 3.5}
            y={y + 7}
            width={fw - 7}
            height={fh - 20}
            rx={2}
            fill="var(--selector-active)"
            stroke="var(--selector-accent)"
            strokeOpacity={0.35}
            strokeWidth={0.9}
          />
          <circle
            cx={x + fw / 2}
            cy={y + 7 + (fh - 20) * 0.46}
            r={4.2}
            fill="var(--selector-accent)"
            opacity={0.7}
          />
        </>
      )}

      {category === "social" && name === "Post 4:5" && (
        <>
          <rect
            x={x + 3.5}
            y={y + 3.5}
            width={fw - 7}
            height={Math.round(fh * 0.52)}
            rx={2}
            fill="var(--selector-active)"
            stroke="var(--selector-accent)"
            strokeOpacity={0.35}
            strokeWidth={0.9}
          />
          <circle
            cx={x + fw / 2}
            cy={y + 3.5 + fh * 0.26}
            r={4.5}
            fill="var(--selector-accent)"
            opacity={0.65}
          />
          <rect
            x={x + 4}
            y={y + Math.round(fh * 0.52) + 6}
            width={Math.round(fw * 0.58)}
            height={2.4}
            rx={1.1}
            fill="var(--selector-subtle)"
            opacity={0.45}
          />
        </>
      )}

      {category === "social" && name === "Square" && (
        <>
          <rect
            x={x + 4}
            y={y + 4}
            width={fw - 8}
            height={fh - 18}
            rx={2.2}
            fill="var(--selector-active)"
            stroke="var(--selector-accent)"
            strokeOpacity={0.35}
            strokeWidth={0.9}
          />
          <circle
            cx={x + fw / 2}
            cy={y + 4 + (fh - 18) / 2}
            r={5.5}
            fill="var(--selector-accent)"
            opacity={0.68}
          />
        </>
      )}

      {category === "social" && name === "Social Banner" && (
        <>
          <rect
            x={x + 4}
            y={y + 4}
            width={fw - 8}
            height={fh - 16}
            rx={2}
            fill="var(--selector-active)"
            stroke="var(--selector-accent)"
            strokeOpacity={0.3}
            strokeWidth={0.9}
          />
          <rect
            x={x + 8}
            y={y + 9}
            width={Math.round(fw * 0.44)}
            height={3.2}
            rx={1.4}
            fill="var(--selector-accent)"
            opacity={0.85}
          />
          <rect
            x={x + 8}
            y={y + 14.5}
            width={Math.round(fw * 0.28)}
            height={2.2}
            rx={1}
            fill="var(--selector-accent)"
            opacity={0.45}
          />
        </>
      )}

      {isFoldedDoc && (
        <>
          <rect
            x={x + 4.5}
            y={y + 5}
            width={Math.max(10, fw - fold - 8)}
            height={2.8}
            rx={1.2}
            fill="var(--selector-accent)"
            opacity={0.82}
          />
          <rect
            x={x + 4.5}
            y={y + 10.5}
            width={fw - 9}
            height={2}
            rx={1}
            fill="var(--selector-subtle)"
            opacity={0.32}
          />
          <rect
            x={x + 4.5}
            y={y + 14.5}
            width={Math.round((fw - 9) * 0.78)}
            height={2}
            rx={1}
            fill="var(--selector-subtle)"
            opacity={0.25}
          />
          {fh > 36 && (
            <rect
              x={x + 4.5}
              y={y + 19}
              width={fw - 9}
              height={Math.max(6, fh - 32)}
              rx={1.5}
              fill="var(--selector-active)"
              stroke="var(--selector-accent)"
              strokeOpacity={0.28}
              strokeWidth={0.8}
            />
          )}
        </>
      )}

      {isPoster && (
        <>
          <rect
            x={x + 4}
            y={y + 4}
            width={fw - 8}
            height={fh - 18}
            rx={2}
            fill="var(--selector-active)"
          />
          <circle
            cx={x + fw / 2}
            cy={y + 4 + (fh - 18) * 0.45}
            r={6}
            fill="var(--selector-accent)"
            opacity={0.72}
          />
          <rect
            x={x + 7}
            y={y + fh - 18}
            width={fw - 14}
            height={2.4}
            rx={1}
            fill="var(--selector-accent)"
            opacity={0.85}
          />
        </>
      )}

      {/* Crisp bottom-left aspect ratio tag inside every frame */}
      <text
        x={x + 4}
        y={y + fh - 3.5}
        fontSize="6.5"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fill="var(--selector-subtle)"
        letterSpacing="0.02em"
      >
        {badgeText}
      </text>
    </svg>
  );
}

export function SizePanel() {
  const canvasW = useEditor((s) => s.canvasW);
  const canvasH = useEditor((s) => s.canvasH);
  const pageCount = useEditor((s) => s.pages.length);
  const setCanvasSize = useEditor((s) => s.setCanvasSize);
  const magicResize = useEditor((s) => s.magicResize);

  const [resizeMode, setResizeMode] = useState<ResizeMode>("reflow");
  const [category, setCategory] = useState<FilterTab>("all");
  const [wInput, setWInput] = useState(String(canvasW));
  const [hInput, setHInput] = useState(String(canvasH));
  const [aspectLocked, setAspectLocked] = useState(true);
  const lockedRatioRef = useRef(canvasW / Math.max(1, canvasH));

  useEffect(() => {
    setWInput(String(canvasW));
    setHInput(String(canvasH));
    lockedRatioRef.current = canvasW / Math.max(1, canvasH);
  }, [canvasW, canvasH]);

  const applyDimensions = (nw: number, nh: number) => {
    const cw = clampDim(nw);
    const ch = clampDim(nh);
    if (resizeMode === "reflow") {
      magicResize(cw, ch);
    } else {
      setCanvasSize(cw, ch, true);
    }
    setWInput(String(cw));
    setHInput(String(ch));
    lockedRatioRef.current = cw / Math.max(1, ch);
  };

  const activePreset = useMemo(
    () => CANVAS_FORMATS.find((p) => p.w === canvasW && p.h === canvasH),
    [canvasW, canvasH],
  );

  const filteredFormats = useMemo(
    () =>
      category === "all" ? CANVAS_FORMATS : CANVAS_FORMATS.filter((p) => p.category === category),
    [category],
  );

  const parsedW = parseDim(wInput);
  const parsedH = parseDim(hInput);
  const validRange =
    parsedW !== null &&
    parsedH !== null &&
    parsedW >= MIN_DIM &&
    parsedW <= MAX_DIM &&
    parsedH >= MIN_DIM &&
    parsedH <= MAX_DIM;
  const clampedW = parsedW !== null ? clampDim(parsedW) : null;
  const clampedH = parsedH !== null ? clampDim(parsedH) : null;
  const hasPendingChange =
    clampedW !== null && clampedH !== null && (clampedW !== canvasW || clampedH !== canvasH);

  const handleWidthChange = (raw: string) => {
    setWInput(raw);
    if (!aspectLocked) return;
    const nw = parseDim(raw);
    if (nw !== null && nw > 0) {
      const nextH = clampDim(nw / lockedRatioRef.current);
      setHInput(String(nextH));
    }
  };

  const handleHeightChange = (raw: string) => {
    setHInput(raw);
    if (!aspectLocked) return;
    const nh = parseDim(raw);
    if (nh !== null && nh > 0) {
      const nextW = clampDim(nh * lockedRatioRef.current);
      setWInput(String(nextW));
    }
  };

  const toggleLock = () => {
    if (!aspectLocked) {
      const rw = parsedW && parsedW > 0 ? parsedW : canvasW;
      const rh = parsedH && parsedH > 0 ? parsedH : canvasH;
      lockedRatioRef.current = rw / Math.max(1, rh);
    }
    setAspectLocked((prev) => !prev);
  };

  const resetDraft = () => {
    setWInput(String(canvasW));
    setHInput(String(canvasH));
    lockedRatioRef.current = canvasW / Math.max(1, canvasH);
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && clampedW !== null && clampedH !== null) {
      e.preventDefault();
      applyDimensions(clampedW, clampedH);
    } else if (e.key === "Escape") {
      e.preventDefault();
      resetDraft();
    }
  };

  const handleSwapOrientation = () => {
    if (canvasW === canvasH) return;
    applyDimensions(canvasH, canvasW);
  };

  const slideLabel = pageCount === 1 ? "1 slide" : `${pageCount} slides`;

  return (
    <div className="space-y-3">
      {/* Current canvas summary + quick orientation swap */}
      <div className="flex items-center gap-2.5 rounded-lg border border-selector-border bg-selector-muted px-2.5 py-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-md border border-selector-border bg-selector-surface">
          <FormatStagePreview w={canvasW} h={canvasH} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11.5px] font-semibold text-selector-ink">
            {activePreset ? activePreset.name : `Custom ${formatAspectRatio(canvasW, canvasH)}`}
          </div>
          <div className="truncate font-mono text-[10.5px] tabular-nums text-selector-subtle">
            {canvasW} × {canvasH} px
          </div>
        </div>
        <button
          type="button"
          onClick={handleSwapOrientation}
          disabled={canvasW === canvasH}
          title={
            canvasW === canvasH
              ? "Square canvas has equal width and height"
              : `Swap to ${canvasH}×${canvasW}`
          }
          aria-label="Swap width and height"
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-selector-border bg-selector-surface px-2 text-[10.5px] font-medium text-selector-ink transition-colors hover:border-selector-accent hover:text-selector-accent disabled:pointer-events-none disabled:opacity-40"
        >
          <ArrowLeftRight className="size-3" aria-hidden="true" />
          <span>Flip</span>
        </button>
      </div>

      {/* Resize mode */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10.5px]">
          <span className="font-semibold text-selector-subtle">Resize mode</span>
          <span className="text-selector-subtle tabular-nums">{slideLabel}</span>
        </div>
        <SegmentedControl
          value={resizeMode}
          onChange={setResizeMode}
          label="Canvas resize mode"
          options={[
            {
              value: "reflow",
              label: "Reflow items",
              icon: Wand2,
              title: "Proportionally scale and reposition elements to fit the new ratio",
            },
            {
              value: "crop",
              label: "Crop canvas",
              icon: Crop,
              title: "Change canvas bounds without scaling or moving elements",
            },
          ]}
        />
        <p className="text-[10.5px] leading-snug text-selector-subtle">
          {resizeMode === "reflow"
            ? `Scales and repositions items across ${slideLabel}.`
            : "Changes canvas bounds without scaling existing items."}
        </p>
      </div>

      {/* Custom dimensions */}
      <div className="space-y-2 border-t border-selector-border pt-2.5">
        <div className="flex items-center justify-between text-[10.5px]">
          <span className="font-semibold text-selector-subtle">Custom size (px)</span>
          {hasPendingChange ? (
            <button
              type="button"
              onClick={resetDraft}
              className="inline-flex items-center gap-1 text-[10.5px] font-medium text-selector-subtle transition-colors hover:text-selector-ink"
            >
              <RotateCcw className="size-2.5" aria-hidden="true" />
              Reset
            </button>
          ) : (
            <span className="font-mono text-[10px] text-selector-subtle">
              {MIN_DIM}–{MAX_DIM}
            </span>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-1.5">
          <label className="block min-w-0">
            <span className="mb-1 block text-[10px] font-medium text-selector-subtle">Width</span>
            <input
              type="number"
              min={MIN_DIM}
              max={MAX_DIM}
              value={wInput}
              onChange={(e) => handleWidthChange(e.target.value)}
              onKeyDown={handleInputKeyDown}
              aria-label="Canvas width in pixels"
              className="h-8 w-full rounded-lg border border-selector-border bg-selector-muted px-2 font-mono text-xs tabular-nums text-selector-ink outline-none transition focus:border-selector-accent focus:bg-selector-surface focus:ring-2 focus:ring-blue-500/15"
            />
          </label>

          <button
            type="button"
            onClick={toggleLock}
            aria-pressed={aspectLocked}
            aria-label={aspectLocked ? "Unlock aspect ratio" : "Lock aspect ratio"}
            title={
              aspectLocked
                ? "Aspect ratio locked — width and height scale together"
                : "Aspect ratio unlocked — edit width and height independently"
            }
            className={`selector-lock grid h-8 w-8 place-items-center rounded-lg border transition-colors ${
              aspectLocked
                ? "border-selector-accent bg-selector-active text-selector-accent"
                : "border-selector-border bg-selector-muted text-selector-subtle hover:text-selector-ink"
            }`}
          >
            {aspectLocked ? (
              <Lock className="size-3.5" aria-hidden="true" />
            ) : (
              <Unlock className="size-3.5" aria-hidden="true" />
            )}
          </button>

          <label className="block min-w-0">
            <span className="mb-1 block text-[10px] font-medium text-selector-subtle">Height</span>
            <input
              type="number"
              min={MIN_DIM}
              max={MAX_DIM}
              value={hInput}
              onChange={(e) => handleHeightChange(e.target.value)}
              onKeyDown={handleInputKeyDown}
              aria-label="Canvas height in pixels"
              className="h-8 w-full rounded-lg border border-selector-border bg-selector-muted px-2 font-mono text-xs tabular-nums text-selector-ink outline-none transition focus:border-selector-accent focus:bg-selector-surface focus:ring-2 focus:ring-blue-500/15"
            />
          </label>
        </div>

        {!validRange && (parsedW !== null || parsedH !== null) && (
          <p className="text-[10.5px] text-amber-600">
            Clamped to {MIN_DIM}–{MAX_DIM} px on apply
          </p>
        )}

        {hasPendingChange && clampedW && clampedH && (
          <button
            type="button"
            onClick={() => applyDimensions(clampedW, clampedH)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:scale-[0.99]"
          >
            {resizeMode === "reflow"
              ? `Reflow to ${clampedW}×${clampedH}`
              : `Crop to ${clampedW}×${clampedH}`}
          </button>
        )}
      </div>

      {/* Categorized format presets */}
      <div className="space-y-2 border-t border-selector-border pt-2.5">
        <div className="flex items-center justify-between text-[10.5px]">
          <span className="font-semibold text-selector-subtle">Format presets</span>
          <span className="font-mono tabular-nums text-selector-subtle">
            {filteredFormats.length}
          </span>
        </div>

        <ChipGroup
          value={category}
          onChange={setCategory}
          label="Canvas format category"
          options={[
            { value: "all", label: "All" },
            { value: "slides", label: "Slides" },
            { value: "social", label: "Social" },
            { value: "print", label: "Print" },
          ]}
        />

        <OptionGrid
          className="format-preset-grid"
          label="Canvas format presets"
          value={activePreset?.name}
          onChange={(name) => {
            const preset = CANVAS_FORMATS.find((p) => p.name === name);
            if (!preset) return;
            applyDimensions(preset.w, preset.h);
          }}
          options={filteredFormats.map((p) => ({
            value: p.name,
            title: `${p.name} (${p.subtitle}) — ${p.w}×${p.h} px (${p.ratio})`,
            label: (
              <span className="block w-full min-w-0 space-y-0.5 text-center">
                <span className="block truncate font-semibold">{p.name}</span>
                <span className="block truncate font-mono text-[9.5px] font-normal tabular-nums text-selector-subtle">
                  {p.w} × {p.h}
                </span>
              </span>
            ),
            preview: <FormatPresetIllustration preset={p} />,
          }))}
        />
      </div>
    </div>
  );
}
