import { useState, useMemo } from "react";
import { Check, Sparkles, User, Filter, Boxes } from "lucide-react";
import { newImage, useEditor } from "@/store/editor";
import { useSettings } from "@/store/settings";
import { PanelHeader, SearchField, SegmentedControl } from "../ui/selectors";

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
  const { add } = useEditor();
  const editorTheme = useSettings((state) => state.editorTheme);
  const editorDark = useSettings((state) => state.editorDark);
  const isDark = editorDark || editorTheme?.includes("dark");

  const [activeTab, setActiveTab] = useState<Collection>("Highlights");
  const [searchQuery, setSearchQuery] = useState("");
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);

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

    add(
      newImage(src, {
        illustrationFormat: isHighlight ? "svg" : "png",
        fit: "contain",
        ...(isHighlight ? { tint: isDark ? "#ffffff" : "#0f172a" } : {}),
      }),
    );

    setRecentlyAdded(file);
    setTimeout(() => setRecentlyAdded(null), 1200);
  };

  return (
    <div className={embedded ? "space-y-3.5" : "panel-content space-y-3.5"}>
      {!embedded && (
        <PanelHeader
          kicker="Library"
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
          { value: "Highlights", label: "Highlights", icon: Sparkles, title: "Highlights" },
          {
            value: "Transhumans",
            label: "Characters",
            icon: User,
            title: "Transhumans characters",
          },
          { value: "Icons", label: "3D", icon: Boxes, title: "3D icons" },
        ]}
      />
      <SearchField
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder={`Search ${
          activeTab === "Icons"
            ? "3D icons"
            : activeTab === "Transhumans"
              ? "characters"
              : "highlights"
        }...`}
      />

      {/* Grid */}
      <div className="relative min-h-[220px] flex-1">
        {filteredFiles.length === 0 ? (
          <div className="flex h-44 flex-col items-center justify-center gap-1.5 text-center text-slate-400">
            <Filter className="size-5 opacity-40" />
            <p className="text-xs">No illustrations found</p>
            <span className="text-[11px] opacity-70">Try searching for something else</span>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 overflow-y-auto pr-0.5 pb-2 max-h-[calc(100vh-240px)]">
            {filteredFiles.map((file) => {
              const src = `/illustrations/${
                activeTab === "Transhumans" ? "transhumans/" : activeTab === "Icons" ? "icons/" : ""
              }${file}`;
              const name = displayName(file);
              const isAdded = recentlyAdded === file;

              return (
                <button
                  key={file}
                  type="button"
                  onClick={() => handleInsert(file)}
                  title={name}
                  className="group relative flex aspect-square flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-2 transition-colors hover:border-blue-400 hover:bg-blue-50/30 active:scale-95"
                >
                  <div className="flex size-full items-center justify-center">
                    <img
                      src={src}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className={`max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105 ${
                        activeTab === "Highlights" && isDark ? "invert" : ""
                      }`}
                    />
                  </div>

                  {isAdded && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-blue-600/90 text-white backdrop-blur-[1px] animate-in fade-in zoom-in-75 duration-150">
                      <Check className="size-4 stroke-[3]" />
                    </div>
                  )}

                  <span className="pointer-events-none absolute bottom-1 truncate px-1 text-[9px] font-medium text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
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
