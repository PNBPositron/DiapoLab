import { useEffect, useRef, useState } from "react";
import type { Page } from "@/store/editor";
import { ensureFontsForPages } from "@/lib/fontLoader";
import { CanvasElement } from "./CanvasElement";
import { backgroundStyle } from "@/lib/bg";

// Renders a single slide (page) scaled to fit a container. Read-only.
export function SlideThumbnail({
  page,
  canvasW,
  canvasH,
  className,
  hidePresentElements = false,
}: {
  page: Page;
  canvasW: number;
  canvasH: number;
  className?: string;
  hidePresentElements?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.1);
  const [fontTick, setFontTick] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const sx = el.clientWidth / canvasW;
      const sy = el.clientHeight / canvasH;
      setScale(Math.min(sx, sy) || 0.1);
    };
    fit();
    const obs = new ResizeObserver(fit);
    obs.observe(el);
    return () => obs.disconnect();
  }, [canvasW, canvasH]);

  // Load the page's families before the thumbnail paints, then repaint once
  // the browser has finished resolving the web fonts.
  useEffect(() => {
    let alive = true;
    ensureFontsForPages([
      {
        elements: page.elements.flatMap((element) =>
          "fontFamily" in element && element.fontFamily ? [{ fontFamily: element.fontFamily }] : [],
        ),
      },
    ]).finally(() => {
      if (alive) setFontTick((t) => t + 1);
    });
    document.fonts.ready.then(() => {
      if (alive) setFontTick((t) => t + 1);
    });
    return () => {
      alive = false;
    };
  }, [page]);

  return (
    <div
      ref={ref}
      data-slide-thumb=""
      className={`relative overflow-hidden ${className ?? ""}`}
      style={{
        aspectRatio: `${canvasW} / ${canvasH}`,
        ...backgroundStyle(page.bgColor, page.bgImage, page.bgFit),
      }}
    >
      <div
        key={fontTick}
        className="pointer-events-none absolute left-0 top-0"
        style={{
          width: canvasW,
          height: canvasH,
          ...backgroundStyle(page.bgColor, page.bgImage, page.bgFit),
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {page.elements
          .filter((el) => !el.hidden && !(hidePresentElements && el.hideInPresent))
          .map((el) => (
            <CanvasElement key={el.id} element={el} scale={scale} preview />
          ))}
      </div>
    </div>
  );
}
