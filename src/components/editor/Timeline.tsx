import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, RotateCcw, Sparkles } from "lucide-react";
import { useEditor } from "@/store/editor";
import { ELEMENT_ANIMATION_LABELS } from "@/lib/motion-catalog";

export function Timeline() {
  const { pages, currentIndex, setCurrentPage, setPageDuration, update } = useEditor();
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0); // elapsed seconds
  const [animOpen, setAnimOpen] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);

  const total = pages.reduce((s, p) => s + p.duration, 0);
  const offsets: number[] = [];
  pages.reduce((acc, p, i) => {
    offsets[i] = acc;
    return acc + p.duration;
  }, 0);

  // map elapsed -> page index
  const indexAt = (elapsed: number) => {
    let acc = 0;
    for (let i = 0; i < pages.length; i++) {
      acc += pages[i].duration;
      if (elapsed < acc) return i;
    }
    return pages.length - 1;
  };

  useEffect(() => {
    if (!playing) return;
    lastRef.current = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= total) {
          setPlaying(false);
          return total;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, total]);

  // sync current page to elapsed time
  useEffect(() => {
    const idx = indexAt(t);
    if (idx !== currentIndex) setCurrentPage(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  // when user clicks page in PagesBar, snap timeline cursor
  useEffect(() => {
    if (playing) return;
    setT(offsets[currentIndex] ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, pages.length]);

  const togglePlay = () => {
    if (t >= total) setT(0);
    setPlaying((p) => !p);
  };

  const onScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setT(ratio * total);
  };

  const fmt = (s: number) =>
    `${Math.floor(s).toString().padStart(2, "0")}:${Math.floor((s % 1) * 100)
      .toString()
      .padStart(2, "0")}`;

  return (
    <div className="timeline-bar flex items-center gap-3 border-t border-slate-200 bg-white px-3 py-2 text-slate-700">
      <span className="text-[11px] font-semibold text-slate-500">Timeline</span>
      <div className="flex items-center gap-1">
        <IconBtn
          onClick={() => {
            setT(0);
            setCurrentPage(0);
          }}
          title="Restart"
        >
          <SkipBack className="h-3.5 w-3.5" strokeWidth={2.2} />
        </IconBtn>
        <button
          onClick={togglePlay}
          title={playing ? "Pause" : "Play"}
          className="grid h-8 w-8 place-items-center rounded-md bg-blue-600 text-white transition-colors hover:bg-blue-700"
        >
          {playing ? (
            <Pause className="h-4 w-4 fill-current" strokeWidth={2.2} />
          ) : (
            <Play className="h-4 w-4 fill-current" strokeWidth={2.2} />
          )}
        </button>
        <IconBtn
          onClick={() => {
            setPlaying(false);
            setT(0);
            setCurrentPage(0);
          }}
          title="Stop"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
        </IconBtn>
      </div>

      <span className="w-14 text-right font-mono text-[11px] tabular-nums text-slate-500">
        {fmt(t)}
      </span>

      {/* scrubber w/ segments */}
      <div className="relative flex-1 cursor-pointer select-none" onMouseDown={onScrub}>
        <div className="relative flex h-7 w-full overflow-hidden rounded-md border border-slate-200 bg-slate-50">
          {pages.map((p, i) => (
            <div
              key={p.id}
              className={`relative flex h-full items-center justify-center border-r border-slate-200 last:border-r-0 ${
                i === currentIndex ? "bg-blue-50 text-blue-700" : "bg-white text-slate-600"
              }`}
              style={{ width: `${(p.duration / total) * 100}%` }}
            >
              <span className="font-mono text-[10px] font-medium tabular-nums">
                {String(i + 1).padStart(2, "0")} · {p.duration.toFixed(1)}s
              </span>
            </div>
          ))}
        </div>
        {/* playhead */}
        <div
          className="pointer-events-none absolute top-0 h-7 w-[2px] bg-blue-600"
          style={{ left: `${(t / total) * 100}%` }}
        />
      </div>

      <span className="w-14 font-mono text-[11px] tabular-nums text-slate-500">{fmt(total)}</span>

      {/* per-page duration */}
      <div className="flex items-center gap-1">
        <span className="font-mono text-[10px] text-slate-400">P{currentIndex + 1}</span>
        <input
          type="number"
          min={0.2}
          max={60}
          step={0.1}
          value={pages[currentIndex]?.duration ?? 3}
          onChange={(e) => setPageDuration(currentIndex, parseFloat(e.target.value) || 3)}
          className="h-7 w-14 rounded-md border border-slate-200 bg-slate-50 px-2 font-mono text-[11px] text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/15"
        />
        <span className="font-mono text-[10px] text-slate-400">s</span>
      </div>

      {/* per-object entrance animations (played in present mode) */}
      <div className="relative">
        <IconBtn onClick={() => setAnimOpen((o) => !o)} title="Object animations">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
        </IconBtn>
        {animOpen && (
          <div className="toolbar-flyout absolute bottom-full right-0 z-50 mb-2 w-80 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xl">
            <p className="mb-1.5 px-1 text-[11px] font-semibold text-slate-500">
              Slide {currentIndex + 1} · object animations
            </p>
            <div className="max-h-56 overflow-y-auto">
              {(pages[currentIndex]?.elements ?? []).map((el) => (
                <div key={el.id} className="flex items-center gap-1.5 px-1 py-1">
                  <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-slate-700">
                    {el.type === "text" && "text" in el && typeof el.text === "string"
                      ? el.text.slice(0, 16) || "text"
                      : el.type}
                  </span>
                  <select
                    value={el.animation ?? "none"}
                    onChange={(e) => update(el.id, { animation: e.target.value } as never)}
                    title="Entrance animation"
                    className="h-7 max-w-[96px] rounded-md border border-slate-200 bg-slate-50 px-1.5 font-mono text-[10px] text-slate-700 focus:border-blue-500 focus:bg-white focus:outline-none"
                  >
                    {ELEMENT_ANIMATION_LABELS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    step={100}
                    value={el.animationDelay ?? 0}
                    onChange={(e) =>
                      update(el.id, {
                        animationDelay: Math.max(
                          0,
                          Math.min(10000, parseFloat(e.target.value) || 0),
                        ),
                      } as never)
                    }
                    title="Delay before the entrance animation (ms)"
                    className="h-7 w-14 rounded-md border border-slate-200 bg-slate-50 px-1.5 font-mono text-[10px] text-slate-700 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                  <span className="font-mono text-[10px] text-slate-400">ms</span>
                </div>
              ))}
              {(pages[currentIndex]?.elements ?? []).length === 0 && (
                <p className="px-1 py-2 text-xs text-slate-400">No objects on this slide.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function IconBtn({
  children,
  onClick,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
    >
      {children}
    </button>
  );
}
