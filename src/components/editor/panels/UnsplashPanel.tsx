import { useEffect, useRef, useState } from "react";
import { Search, Loader2, Camera } from "lucide-react";
import { newImage, useEditor } from "@/store/editor";
import { searchPhotos, type UnsplashPhoto } from "@/lib/unsplash";
import { PanelHeader } from "../ui/selectors";

export function UnsplashPanel({ embedded = false }: { embedded?: boolean } = {}) {
  const { add, setBgImage } = useEditor();
  const [query, setQuery] = useState("abstract presentation");
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searched = useRef(false);

  const search = async (q = query) => {
    setLoading(true);
    setError(null);
    try {
      const result = await searchPhotos({ data: q.trim() || "abstract presentation" });
      setPhotos(result.results);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load Unsplash images.");
    } finally {
      setLoading(false);
    }
  };

  // Auto-search once on first open so the panel is never empty.
  useEffect(() => {
    if (!searched.current) {
      searched.current = true;
      void search();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="panel-content">
      {!embedded && (
        <PanelHeader
          kicker="Unsplash"
          title="Photos"
          description="Free photos from Unsplash creators — click to add, or set as background."
          icon={Camera}
        />
      )}

      <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-slate-400 transition-all duration-200 focus-within:border-blue-400 focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(59,130,246,0.14)]">
        <Search className="size-4" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229)
              void search();
          }}
          placeholder="Search Unsplash"
          aria-label="Search Unsplash"
          className="min-w-0 flex-1 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
        />
        <button
          type="button"
          onClick={() => void search()}
          disabled={loading}
          className="grid size-7 shrink-0 place-items-center rounded-lg bg-slate-900 text-white transition hover:bg-slate-700 disabled:opacity-60"
          aria-label="Search Unsplash"
        >
          {loading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Search className="size-3.5" />
          )}
        </button>
      </label>
      {error && (
        <div className="space-y-2 rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 text-[11px] text-rose-700">
          <p className="leading-snug">{error}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => void search()}
              disabled={loading}
              className="rounded-md border border-rose-200 bg-white px-2 py-1 text-[10px] font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-60"
            >
              Retry
            </button>
            {typeof window !== "undefined" &&
              window.diapolabDesktop?.openDataFolder &&
              error.toLowerCase().includes("not configured") && (
                <button
                  type="button"
                  onClick={() => void window.diapolabDesktop?.openDataFolder?.()}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Open data folder
                </button>
              )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100"
          >
            <button
              type="button"
              onClick={() => add(newImage(photo.urls.regular))}
              className="size-full"
              title={`Add photo by ${photo.user.name}`}
            >
              <img
                src={photo.urls.small}
                alt={photo.alt_description || `Unsplash photo by ${photo.user.name}`}
                className="size-full object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
            <button
              type="button"
              onClick={() => setBgImage(photo.urls.regular, "cover")}
              className="absolute inset-x-1 bottom-1 rounded-md bg-slate-950/75 px-1.5 py-1 text-[8px] font-semibold text-white opacity-0 transition group-hover:opacity-100 hover:bg-slate-900 focus-visible:opacity-100"
              title="Use as slide background"
            >
              Use as background
            </button>
          </div>
        ))}
      </div>
      {photos.length === 0 && !loading && (
        <p className="py-3 text-center text-[10px] text-slate-400">
          Search for a photo to add to your slide.
        </p>
      )}
      <p className="text-[9px] text-slate-400">
        Photos by Unsplash creators. Click an image to add it, or use the button to set it as the
        slide background.
      </p>
    </div>
  );
}
