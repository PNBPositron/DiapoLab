import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

/**
 * Modern Dropdown — replaces native <select> controls with a consistent,
 * styled menu (rounded panel, hover + active states, keyboard navigation,
 * optional search filter, click-outside to close). Same mental model as a
 * controlled <select>: value / options / onChange.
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
  searchable = false,
  searchPlaceholder = "Search...",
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
  searchable?: boolean;
  searchPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const normalized: DropdownOption<T>[] = useMemo(
    () => options.map((o) => (typeof o === "string" ? { value: o } : o)),
    [options],
  );
  const selected = normalized.find((o) => o.value === value);
  const filtered = useMemo(() => {
    if (!searchable) return normalized;
    const q = query.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter(
      (o) => (o.label ?? o.value).toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    );
  }, [normalized, query, searchable]);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    if (searchable) {
      requestAnimationFrame(() => searchRef.current?.focus());
    }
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
  }, [open, searchable]);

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
          filtered.findIndex((o) => o.value === value),
        ),
      );
      setOpen(true);
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((i) => {
        const next = e.key === "ArrowDown" ? i + 1 : i - 1;
        const clamped = (next + filtered.length) % filtered.length;
        listRef.current?.children[clamped]?.scrollIntoView({ block: "nearest" });
        return clamped;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const o = filtered[activeIndex];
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
        className={`flex w-full items-center justify-between gap-1.5 border border-[var(--color-border)] bg-[var(--color-background-surface)] text-left font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-emphasized)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-muted)] disabled:cursor-not-allowed disabled:opacity-50 ${triggerSizing} ${open ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent-muted)]" : ""} ${className}`}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          {selected?.swatch && (
            <span
              className="size-2.5 shrink-0 rounded-sm border border-[var(--color-border)]"
              style={{ background: selected.swatch }}
            />
          )}
          {selected?.icon}
          <span className="truncate">
            {selected?.label ?? selected?.value ?? placeholder ?? ""}
          </span>
        </span>
        <ChevronDown
          className={`size-3.5 shrink-0 text-[var(--color-text-secondary)] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div
          className={`absolute left-0 right-0 z-50 min-w-[160px] overflow-hidden rounded-[var(--radius-element)] border border-[var(--color-border)] bg-[var(--color-background-popover)] shadow-[var(--shadow-high)] animate-in fade-in zoom-in-95 duration-100 ${menuPosition} ${menuClassName}`}
        >
          {searchable && (
            <div className="flex items-center gap-1.5 border-b border-[var(--color-border)] bg-[var(--color-background-muted)] px-2 py-1.5">
              <Search className="size-3 shrink-0 text-[var(--color-text-secondary)]" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={searchPlaceholder}
                className="w-full min-w-0 bg-transparent text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
              />
            </div>
          )}
          <div ref={listRef} role="listbox" className="max-h-60 overflow-y-auto p-1">
            {filtered.map((o, i) => {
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
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-inner)] px-2 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[var(--color-accent-muted)] font-medium text-[var(--color-text-accent)]"
                      : active
                        ? "bg-[var(--color-overlay-hover)] text-[var(--color-text-primary)]"
                        : "text-[var(--color-text-secondary)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {o.swatch && (
                      <span
                        className="size-2.5 shrink-0 rounded-sm border border-[var(--color-border)]"
                        style={{ background: o.swatch }}
                      />
                    )}
                    {o.icon}
                    <span className="truncate">{o.label ?? o.value}</span>
                  </span>
                  {isSelected && (
                    <Check
                      className="size-3 shrink-0 text-[var(--color-text-accent)]"
                      strokeWidth={2.5}
                    />
                  )}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="px-2 py-3 text-center text-[11px] text-[var(--color-text-secondary)]">
                No matches
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
