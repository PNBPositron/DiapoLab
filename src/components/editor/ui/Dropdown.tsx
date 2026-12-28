import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * Modern Dropdown — replaces native <select> controls with a consistent,
 * styled menu (rounded panel, hover + active states, keyboard navigation,
 * click-outside to close). Same mental model as a controlled <select>:
 * value / options / onChange.
 */

export type DropdownOption<T extends string = string> = {
  value: T;
  label?: string;
  /** optional leading swatch (color square) */
  swatch?: string;
  /** optional leading icon node */
  icon?: ReactNode;
};

export function Dropdown<T extends string = string>({
  value,
  options,
  onChange,
  className = "",
  menuClassName = "",
  placeholder,
  disabled,
  title,
  ariaLabel,
  size = "default",
  placement = "bottom",
}: {
  value: T | "";
  options: readonly (T | DropdownOption<T>)[];
  onChange: (v: T) => void;
  /** extra classes for the trigger button (width, text size...) */
  className?: string;
  /** extra classes for the popup list */
  menuClassName?: string;
  placeholder?: string;
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
  size?: "default" | "sm";
  placement?: "bottom" | "top";
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const normalized: DropdownOption<T>[] = options.map((o) =>
    typeof o === "string" ? { value: o } : o,
  );
  const selected = normalized.find((o) => o.value === value);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (v: T) => {
    onChange(v);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setActiveIndex(
        Math.max(
          0,
          normalized.findIndex((o) => o.value === value),
        ),
      );
      setOpen(true);
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => {
        const next = e.key === "ArrowDown" ? i + 1 : i - 1;
        const clamped = (next + normalized.length) % normalized.length;
        listRef.current?.children[clamped]?.scrollIntoView({ block: "nearest" });
        return clamped;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const o = normalized[activeIndex];
      if (o) select(o.value);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const triggerSizing =
    size === "sm" ? "h-7 rounded-md px-2 text-[11px]" : "rounded-lg px-2.5 py-1.5 text-xs";
  const menuPosition = placement === "top" ? "bottom-[calc(100%+4px)]" : "top-[calc(100%+4px)]";

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        title={title}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => {
          if (!open)
            setActiveIndex(
              Math.max(
                0,
                normalized.findIndex((o) => o.value === value),
              ),
            );
          setOpen((v) => !v);
        }}
        onKeyDown={onKeyDown}
        className={`flex w-full items-center justify-between gap-1.5 border border-slate-200 bg-white text-left font-medium text-slate-800 transition-colors hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:opacity-50 ${triggerSizing} ${open ? "border-blue-500 ring-2 ring-blue-500/15" : ""} ${className}`}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          {selected?.swatch && (
            <span
              className="size-2.5 shrink-0 rounded-sm border border-slate-200"
              style={{ background: selected.swatch }}
            />
          )}
          {selected?.icon}
          <span className="truncate">
            {selected?.label ?? selected?.value ?? placeholder ?? ""}
          </span>
        </span>
        <ChevronDown
          className={`size-3.5 shrink-0 text-slate-400 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div
          ref={listRef}
          role="listbox"
          className={`absolute left-0 right-0 z-50 max-h-60 min-w-[140px] overflow-y-auto rounded-lg border border-slate-200 bg-white p-1 shadow-lg animate-in fade-in zoom-in-95 duration-100 ${menuPosition} ${menuClassName}`}
        >
          {normalized.map((o, i) => {
            const active = i === activeIndex;
            const isSelected = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => select(o.value)}
                className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors ${
                  isSelected
                    ? "bg-blue-50 font-medium text-blue-700"
                    : active
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-700"
                }`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  {o.swatch && (
                    <span
                      className="size-2.5 shrink-0 rounded-sm border border-slate-200"
                      style={{ background: o.swatch }}
                    />
                  )}
                  {o.icon}
                  <span className="truncate">{o.label ?? o.value}</span>
                </span>
                {isSelected && (
                  <Check className="size-3 shrink-0 text-blue-600" strokeWidth={2.5} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
