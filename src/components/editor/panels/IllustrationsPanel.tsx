import { useMemo, useState } from "react";
import { Search, X, Check, Sparkles, User, Filter, Boxes, Palette } from "lucide-react";
import { newImage, useEditor, type ImageElement } from "@/store/editor";
import { useSettings } from "@/store/settings";
import {
  ILLUSTRATION_SWATCHES,
  isColorableIllustration,
  isDarkSlideBackground,
  isSvgIllustration,
} from "@/lib/illustrations";
import { PanelHeader, SegmentedControl } from "../ui/selectors";

const HIGHLIGHTS = [
  ...Array.from({ length: 17 }, (_, i) => `Arrow-${i + 1}.svg`),
  ...Array.from({ length: 12 }, (_, i) => `Blob-${i + 1}.svg`),
  ...Array.from({ length: 14 }, (_, i) => `Doodle-${i + 1}.svg`),
  "Donuts-1.svg",
  "Donuts-2.svg",
  ...Array.from({ length: 11 }, (_, i) => `Line-${i + 1}.svg`),
  ...Array.from({ length: 8 }, (_, i) => `Loop-${i + 1}.svg`),
  ...Array.from({ length: 8 }, (_, i) => `Spiral-${i + 1}.svg`),
  ...Array.from({ length: 10 }, (_, i) => `Scribble-${i + 1}.svg`),
  ...Array.from({ length: 9 }, (_, i) => `Punctuation-${i + 1}.svg`),
  ...Array.from({ length: 8 }, (_, i) => `Sprinkle-${i + 1}.svg`),
  ...Array.from({ length: 10 }, (_, i) => `Underline-${i + 1}.svg`),
  ...Array.from({ length: 8 }, (_, i) => `Whirl-${i + 1}.svg`),
];

const TRANSHUMANS = [
  "astro.png",
  "bueno.png",
  "chaotic-good.png",
  "chillin.png",
  "chilly.png",
  "coffee.png",
  "consumer.png",
  "cube-leg.png",
  "ecto-plasma.png",
  "entertainment.png",
  "experiments.png",
  "feliz.png",
  "fling.png",
  "gamestation.png",
  "groceries.png",
  "growth.png",
  "jumping-air.png",
  "kiddo.png",
  "late-for-class.png",
  "looking-ahead.png",
  "mask.png",
  "mechanical-love.png",
  "meela-pantalones.png",
  "new-beginnings.png",
  "pacheco.png",
  "pilot.png",
  "plants.png",
  "polka-pup.png",
  "pondering.png",
  "puppy.png",
  "reflecting.png",
  "roboto.png",
  "rogue.png",
  "runner.png",
  "waiting.png",
  "walking-contradiction.png",
  "whoa.png",
  "wont-stop.png",
];

const ICONS = [
  "3dicons-bag-dynamic-color.png",
  "3dicons-bulb-dynamic-color.png",
  "3dicons-calender-dynamic-color.png",
  "3dicons-camera-dynamic-color.png",
  "3dicons-chart-dynamic-color.png",
  "3dicons-chat-bubble-dynamic-color.png",
  "3dicons-chat-text-dynamic-color.png",
  "3dicons-computer-dynamic-color.png",
  "3dicons-credit-card-dynamic-color.png",
  "3dicons-file-text-dynamic-color.png",
  "3dicons-flash-dynamic-color.png",
  "3dicons-folder-dynamic-color.png",
  "3dicons-gift-box-dynamic-color.png",
  "3dicons-headphone-dynamic-color.png",
  "3dicons-heart-dynamic-color.png",
  "3dicons-lab-dynamic-color.png",
  "3dicons-megaphone-dynamic-color.png",
  "3dicons-mobile-dynamic-color.png",
  "3dicons-notebook-dynamic-color.png",
  "3dicons-puzzle-dynamic-color.png",
  "3dicons-rocket-dynamic-color.png",
  "3dicons-setting-dynamic-color.png",
  "3dicons-shield-dynamic-color.png",
  "3dicons-star-dynamic-color.png",
  "3dicons-sun-dynamic-color.png",
  "3dicons-target-dynamic-color.png",
  "3dicons-tick-dynamic-color.png",
  "3dicons-tools-dynamic-color.png",
  "3dicons-travel-dynamic-color.png",
  "3dicons-wifi-dynamic-color.png",
  "3dicons-zoom-dynamic-color.png",
];

// "3dicons-rocket-dynamic-color.png" → "rocket"
function displayName(file: string): string {
  return file
    .replace(/\.(svg|png)$/i, "")
    .replace(/^3dicons-/, "")
    .replace(/-dynamic-color$/, "")
    .replaceAll("-", " ");
}

type Collection = "Highlights" | "Transhumans" | "Icons";

export function IllustrationsPanel({ embedded = false }: { embedded?: boolean } = {}) {
  const { add, update, elements, selectedId, bgColor } = useEditor();
  const brandKit = useSettings((state) => state.brandKit);

  const [activeTab, setActiveTab] = useState<Collection>("Highlights");
  const [searchQuery, setSearchQuery] = useState("");
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  // "auto" adapts SVG highlights to the active slide's contrast; null keeps PNGs original.
  const [highlightColor, setHighlightColor] = useState<string>("auto");
  const [pngColor, setPngColor] = useState<string | null>(null);

  const slideAutoColor = isDarkSlideBackground(bgColor) ? "#ffffff" : "#0f172a";

  const selectedIllustration = useMemo<ImageElement | null>(() => {
    if (!selectedId) return null;
    const el = elements.find((item) => item.id === selectedId);
    if (!el || el.type !== "image" || !isColorableIllustration(el)) return null;
    return el;
  }, [elements, selectedId]);

  const swatches = useMemo(() => {
    const brandColors = [brandKit?.primary, brandKit?.secondary, brandKit?.accent].filter(
      (c): c is string => Boolean(c && /^#[0-9a-f]{3,8}$/i.test(c)),
    );
    const seen = new Set<string>();
    const list: string[] = [];
    for (const c of [...brandColors, ...ILLUSTRATION_SWATCHES]) {
      const key = c.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(c);
      }
    }
    return list;
  }, [brandKit]);

  const isSelectedSvg = selectedIllustration ? isSvgIllustration(selectedIllustration) : false;

  // Color currently shown as active in the swatch bar
  const currentBarColor: string | null = selectedIllustration
    ? (selectedIllustration.tint ?? (isSelectedSvg ? slideAutoColor : null))
    : activeTab === "Highlights"
      ? highlightColor === "auto"
        ? slideAutoColor
        : highlightColor
      : pngColor;

  const isAutoOrOriginal = selectedIllustration
    ? !selectedIllustration.tint
    : activeTab === "Highlights"
      ? highlightColor === "auto"
      : pngColor === null;

  const applyColor = (next: string | null) => {
    if (selectedIllustration) {
      update(selectedIllustration.id, {
        tint: next ?? (isSelectedSvg ? slideAutoColor : undefined),
      });
    }
    if (selectedIllustration ? isSelectedSvg : activeTab === "Highlights") {
      setHighlightColor(next ?? "auto");
    } else {
      setPngColor(next);
    }
  };

  const filteredFiles = useMemo(() => {
    const pool =
      activeTab === "Highlights" ? HIGHLIGHTS : activeTab === "Transhumans" ? TRANSHUMANS : ICONS;
    if (!searchQuery.trim()) return pool;

    const query = searchQuery.trim().toLowerCase();
    return pool.filter((file) => {
      const readableName = displayName(file).toLowerCase();
      return readableName.includes(query);
    });
  }, [activeTab, searchQuery]);

  const handleInsert = (file: string) => {
    const isHighlight = activeTab === "Highlights";
    const isIcon = activeTab === "Icons";
    const src = `/illustrations/${isHighlight ? "" : isIcon ? "icons/" : "transhumans/"}${file}`;
    const resolvedHighlightColor = highlightColor === "auto" ? slideAutoColor : highlightColor;

    add(
      newImage(src, {
        illustrationFormat: isHighlight ? "svg" : "png",
        fit: "contain",
        ...(isHighlight ? { tint: resolvedHighlightColor } : pngColor ? { tint: pngColor } : {}),
      }),
    );

    setRecentlyAdded(file);
    setTimeout(() => setRecentlyAdded(null), 1200);
  };

  const highlightPreviewColor = highlightColor === "auto" ? slideAutoColor : highlightColor;

  return (
    <div className="panel-content flex h-full w-full flex-col gap-3 text-slate-800">
      {!embedded && (
        <PanelHeader
          kicker="Illus."
          title="Illustrations"
          description="Hand-drawn highlights, characters and 3D icons for your slides."
          icon={Sparkles}
        />
      )}

      {/* Tabs — shared SegmentedControl, same as every other panel */}
      <SegmentedControl
        label="Illustration collection"
        value={activeTab}
        onChange={setActiveTab}
        options={[
          { value: "Highlights", label: "Highl.", icon: Sparkles, title: "Highlights" },
          {
            value: "Transhumans",
            label: "Transhumans",
            icon: User,
            title: "Transhumans characters",
          },
          { value: "Icons", label: "3D", icon: Boxes, title: "3D icons" },
        ]}
      />

      {/* Illustration color bar (applies to selected illustration & next insert) */}
      <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold text-slate-600">
            {selectedIllustration ? "Selected illustration color" : "Illustration color"}
          </span>
          <span className="font-mono text-[10px] tabular-nums text-slate-400">
            {isAutoOrOriginal
              ? activeTab === "Highlights" && !selectedIllustration
                ? "Auto"
                : selectedIllustration && isSelectedSvg
                  ? slideAutoColor
                  : "Original"
              : currentBarColor?.toUpperCase()}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Auto / Original reset swatch */}
          <button
            type="button"
            onClick={() => applyColor(null)}
            title={
              selectedIllustration
                ? isSelectedSvg
                  ? "Match slide contrast"
                  : "Restore original colors"
                : activeTab === "Highlights"
                  ? "Auto match slide background"
                  : "Keep original colors"
            }
            aria-pressed={isAutoOrOriginal}
            className={`grid size-6 shrink-0 place-items-center rounded-md border text-[9px] font-bold transition ${
              isAutoOrOriginal
                ? "border-blue-600 ring-2 ring-blue-500/25"
                : "border-slate-200 hover:border-blue-400"
            }`}
            style={
              activeTab === "Highlights" && !(selectedIllustration && !isSelectedSvg)
                ? {
                    background: "linear-gradient(135deg, #0f172a 50%, #ffffff 50%)",
                  }
                : {
                    background:
                      "conic-gradient(#f43f5e, #f59e0b, #10b981, #2563eb, #8b5cf6, #f43f5e)",
                  }
            }
          />

          {swatches.map((swatch) => {
            const active =
              !isAutoOrOriginal && currentBarColor?.toLowerCase() === swatch.toLowerCase();
            return (
              <button
                key={swatch}
                type="button"
                onClick={() => applyColor(swatch)}
                title={`Color ${swatch}`}
                aria-pressed={active}
                className={`size-6 shrink-0 rounded-md border transition ${
                  active
                    ? "border-blue-600 ring-2 ring-blue-500/30"
                    : "border-slate-300 hover:scale-105"
                }`}
                style={{ backgroundColor: swatch }}
              />
            );
          })}

          {/* Custom color picker */}
          <label
            title="Custom color"
            className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-md border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-blue-400 hover:text-blue-600"
          >
            <Palette className="size-3.5" />
            <input
              type="color"
              value={currentBarColor ?? "#2563eb"}
              onChange={(e) => applyColor(e.target.value)}
              className="sr-only"
              aria-label="Pick custom illustration color"
            />
          </label>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${
            activeTab === "Icons"
              ? "3D icons"
              : activeTab === "Transhumans"
                ? "transhumans"
                : "highlights"
          }…`}
          className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-7 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-500"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="relative min-h-[220px] flex-1">
        {filteredFiles.length === 0 ? (
          <div className="flex h-44 flex-col items-center justify-center gap-1.5 text-center text-slate-400">
            <Filter className="size-5 opacity-40" />
            <p className="text-xs">No illustrations found</p>
            <span className="text-[11px] opacity-70">Try searching for something else</span>
          </div>
        ) : (
          <div className="grid max-h-[calc(100vh-310px)] grid-cols-3 gap-2 overflow-y-auto pb-2 pr-0.5">
            {filteredFiles.map((file) => {
              const src = `/illustrations/${
                activeTab === "Transhumans" ? "transhumans/" : activeTab === "Icons" ? "icons/" : ""
              }${file}`;
              const name = displayName(file);
              const isAdded = recentlyAdded === file;
              const isLightPreview =
                activeTab === "Highlights" && !isDarkSlideBackground(highlightPreviewColor);

              return (
                <button
                  key={file}
                  type="button"
                  onClick={() => handleInsert(file)}
                  title={name}
                  style={
                    activeTab === "Highlights"
                      ? { backgroundColor: isLightPreview ? "#0f172a" : "#ffffff" }
                      : undefined
                  }
                  className={`group relative flex aspect-square flex-col items-center justify-center rounded-xl border p-2 transition hover:-translate-y-0.5 hover:border-blue-400 active:translate-y-0 active:scale-95 ${
                    isLightPreview ? "border-slate-700" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex size-full items-center justify-center">
                    {activeTab === "Highlights" ? (
                      <div
                        aria-label={name}
                        className="size-full transition-transform duration-200 group-hover:scale-110"
                        style={{
                          backgroundColor: highlightPreviewColor,
                          WebkitMaskImage: `url("${src}")`,
                          maskImage: `url("${src}")`,
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                        }}
                      />
                    ) : (
                      <div className="relative flex size-full items-center justify-center transition-transform duration-200 group-hover:scale-110">
                        <img
                          src={src}
                          alt={name}
                          loading="lazy"
                          decoding="async"
                          className="max-h-full max-w-full object-contain"
                        />
                        {pngColor && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              backgroundColor: pngColor,
                              mixBlendMode: "color",
                              opacity: 0.9,
                              WebkitMaskImage: `url("${src}")`,
                              maskImage: `url("${src}")`,
                              WebkitMaskSize: "contain",
                              maskSize: "contain",
                              WebkitMaskPosition: "center",
                              maskPosition: "center",
                              WebkitMaskRepeat: "no-repeat",
                              maskRepeat: "no-repeat",
                            }}
                          />
                        )}
                      </div>
                    )}
                  </div>

                  {isAdded && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-blue-600/90 text-white backdrop-blur-[1px] animate-in fade-in zoom-in-75 duration-150">
                      <Check className="size-4 stroke-[3]" />
                    </div>
                  )}

                  <span
                    className={`pointer-events-none absolute bottom-1 truncate px-1 text-[9px] font-medium opacity-0 transition-opacity group-hover:opacity-100 ${
                      isLightPreview ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
