import { useEffect, useMemo, useRef, useState } from "react";
import { useEditor, type AnyElement } from "@/store/editor";
import { useSettings } from "@/store/settings";
import { usePlugins, allPlugins, instantiateWidget } from "@/lib/plugins";
import { toast } from "sonner";
import {
  Search,
  CornerDownLeft,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Square,
  Bug,
  Command,
  Layers,
  Globe,
  Scissors,
  Group,
  Ungroup,
  Copy,
  Trash2,
  Undo2,
  Redo2,
  Play,
  Plus,
  FileUp,
  Palette,
  MousePointerClick,
  TextCursorInput,
  History,
  Repeat2,
  Eraser,
  Presentation,
  Heading1,
  Frame,
  LineChart,
  Droplets,
  Box,
  Puzzle,
  History as HistoryIcon,
  Shuffle,
  Zap,
  Link2,
  MousePointerSquareDashed,
  ExternalLink,
  FolderGit2,
  BookOpen,
  Command as CommandIcon,
  Grid3x3,
  Magnet,
  Moon,
  Settings,
  Download,
  Upload,
  LayoutGrid,
  AlignCenterVertical,
  AlignCenterHorizontal,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type CommandGroup =
  "Recent" | "Actions" | "Insert" | "Shortcuts" | "Features" | "Add-ons" | "Links";

type CommandItem = {
  id: string;
  label: string;
  group: CommandGroup;
  hint?: string;
  shortcut?: string[];
  icon: React.ReactNode;
  run?: () => void;
  href?: string;
  keywords?: string;
};

const GROUP_ICONS: Record<CommandGroup, React.ReactNode> = {
  Recent: <HistoryIcon className="size-2.5" />,
  Actions: <Zap className="size-2.5" />,
  Insert: <Plus className="size-2.5" />,
  Shortcuts: <Command className="size-2.5" />,
  Features: <Layers className="size-2.5" />,
  "Add-ons": <Puzzle className="size-2.5" />,
  Links: <Link2 className="size-2.5" />,
};

/* ------------------------------------------------------------------ */
/* Fuzzy match                                                         */
/* ------------------------------------------------------------------ */

function fuzzyScore(query: string, target: string): number {
  const q = query.toLowerCase().trim();
  const t = target.toLowerCase();
  if (!q) return 1;
  if (t.includes(q)) return 3 - t.indexOf(q) * 0.01;
  let ti = 0;
  let score = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found === -1) return 0;
    score += found === ti ? 1 : 0.5;
    ti = found + 1;
  }
  return score * 0.8;
}

/** Wraps the fuzzy-matched characters of "label" in highlighted marks. */
function highlightLabel(label: string, query: string): React.ReactNode {
  const q = query.toLowerCase().trim();
  if (!q) return label;
  const lower = label.toLowerCase();
  const parts: React.ReactNode[] = [];
  let ti = 0;
  let li = 0;
  for (const ch of q) {
    const found = lower.indexOf(ch, ti);
    if (found === -1) return label;
    if (found > li) parts.push(label.slice(li, found));
    parts.push(
      <mark key={found} className="rounded-sm bg-blue-100 px-0.5 font-semibold text-blue-800">
        {label[found]}
      </mark>,
    );
    li = found + 1;
    ti = found + 1;
  }
  if (li < label.length) parts.push(label.slice(li));
  return parts;
}

/* ------------------ Recent commands (localStorage) ------------------ */

const RECENTS_KEY = "diapolab.palette.recents.v1";
const RECENTS_MAX = 6;

function loadRecents(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECENTS_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function saveRecent(id: string) {
  try {
    const next = [id, ...loadRecents().filter((x) => x !== id)].slice(0, RECENTS_MAX);
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    /* private mode — ignore */
  }
}

function openSidebarTool(
  tool: "home" | "text" | "elements" | "library" | "media" | "components" | "design" | "layers",
) {
  useEditor.getState().setTool(tool);
  window.dispatchEvent(new CustomEvent("diapolab:open-sidebar", { detail: { tool } }));
}

/* ------------------------------------------------------------------ */
/* The palette                                                         */
/* ------------------------------------------------------------------ */

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const store = useEditor();
  const selected = store.elements.find((e) => e.id === store.selectedId);
  const [recents, setRecents] = useState<string[]>([]);

  /* ------------------ Command registry ------------------ */
  const commands = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "undo",
        label: "Undo",
        group: "Actions",
        shortcut: ["Ctrl", "Z"],
        icon: <Undo2 className="size-4" />,
        keywords: "undo history revert",
        run: () => store.undo(),
      },
      {
        id: "redo",
        label: "Redo",
        group: "Actions",
        shortcut: ["Ctrl", "⇧", "Z"],
        icon: <Redo2 className="size-4" />,
        keywords: "redo history",
        run: () => store.redo(),
      },
      {
        id: "duplicate",
        label: "Duplicate selection",
        group: "Actions",
        shortcut: ["Ctrl", "D"],
        icon: <Copy className="size-4" />,
        hint: selected ? `selected: ${selected.type}` : "no selection",
        keywords: "duplicate copy clone",
        run: () => {
          if (store.selectedIds.length || store.selectedId) store.duplicateSelected();
        },
      },
      {
        id: "group",
        label: "Group selection",
        group: "Actions",
        shortcut: ["Ctrl", "G"],
        icon: <Group className="size-4" />,
        hint:
          store.selectedIds.length > 1
            ? store.selectedIds.length + " elements selected"
            : "select 2+ elements first (shift+click)",
        keywords: "group bind block together move",
        run: () => store.groupSelected(),
      },
      {
        id: "ungroup",
        label: "Ungroup selection",
        group: "Actions",
        shortcut: ["Ctrl", "⇧", "G"],
        icon: <Ungroup className="size-4" />,
        hint: "removes the group link",
        keywords: "ungroup split detach separate",
        run: () => store.ungroupSelected(),
      },
      {
        id: "align-center-h",
        label: "Center horizontally on slide",
        group: "Actions",
        icon: <AlignCenterVertical className="size-4" />,
        keywords: "align center horizontally slide",
        run: () => store.alignSelected("center-h"),
      },
      {
        id: "align-middle-v",
        label: "Center vertically on slide",
        group: "Actions",
        icon: <AlignCenterHorizontal className="size-4" />,
        keywords: "align middle vertically slide",
        run: () => store.alignSelected("middle"),
      },
      {
        id: "auto-arrange",
        label: "Auto-arrange slide elements",
        group: "Actions",
        icon: <LayoutGrid className="size-4" />,
        keywords: "auto arrange layout tidy overlap grid",
        run: () => store.autoArrangeSelected({ scope: "all" }),
      },
      {
        id: "delete",
        label: "Delete selection",
        group: "Actions",
        shortcut: ["Del"],
        icon: <Trash2 className="size-4" />,
        hint: selected ? `selected: ${selected.type}` : "no selection",
        keywords: "delete remove trash",
        run: () => {
          if (store.selectedIds.length || store.selectedId) store.removeSelected();
        },
      },
      {
        id: "clear-slide",
        label: "Clear current slide",
        group: "Actions",
        icon: <Eraser className="size-4" />,
        keywords: "clear empty reset slide",
        run: () => {
          store.clear();
          toast("Slide cleared", {
            action: { label: "Undo", onClick: () => useEditor.getState().undo() },
          });
        },
      },
      {
        id: "new-slide",
        label: "Add blank slide",
        group: "Actions",
        icon: <Plus className="size-4" />,
        keywords: "new slide page add",
        run: () => store.addPage(),
      },
      {
        id: "dup-slide",
        label: "Duplicate current slide",
        group: "Actions",
        icon: <Copy className="size-4" />,
        keywords: "duplicate clone slide page",
        run: () => store.duplicatePage(store.currentIndex),
      },
      {
        id: "prev-slide",
        label: "Previous slide",
        group: "Actions",
        shortcut: ["PgUp"],
        icon: <ArrowLeft className="size-4" />,
        keywords: "previous slide back page",
        run: () => store.setCurrentPage(Math.max(0, store.currentIndex - 1)),
      },
      {
        id: "next-slide",
        label: "Next slide",
        group: "Actions",
        shortcut: ["PgDn"],
        icon: <ArrowRight className="size-4" />,
        keywords: "next slide forward page",
        run: () => store.setCurrentPage(Math.min(store.pages.length - 1, store.currentIndex + 1)),
      },
      {
        id: "present",
        label: "Present from current slide",
        group: "Actions",
        shortcut: ["Ctrl", "↵"],
        icon: <Presentation className="size-4" />,
        keywords: "present play fullscreen slideshow",
        run: () => store.setPresenting(true),
      },
      {
        id: "present-start",
        label: "Present from first slide",
        group: "Actions",
        icon: <Play className="size-4" />,
        keywords: "present start slide 1 beginning slideshow",
        run: () => {
          store.setCurrentPage(0);
          store.setPresenting(true);
        },
      },
      {
        id: "find-replace",
        label: "Find & replace text",
        group: "Actions",
        shortcut: ["Ctrl", "F"],
        icon: <Search className="size-4" />,
        keywords: "find replace search text deck",
        run: () => window.dispatchEvent(new CustomEvent("diapolab:open-find")),
      },
      {
        id: "toggle-grid",
        label: "Toggle alignment grid",
        group: "Actions",
        icon: <Grid3x3 className="size-4" />,
        keywords: "grid overlay lines alignment",
        run: () => useSettings.getState().toggleCanvasGrid(),
      },
      {
        id: "toggle-snapping",
        label: "Toggle smart snapping",
        group: "Actions",
        icon: <Magnet className="size-4" />,
        keywords: "snap guides magnetic alignment",
        run: () => store.toggleSnapping(),
      },
      {
        id: "toggle-dark",
        label: "Toggle dark editor mode",
        group: "Actions",
        icon: <Moon className="size-4" />,
        keywords: "dark light theme chrome mode",
        run: () => {
          const s = useSettings.getState();
          s.setEditorDark(!s.editorDark);
        },
      },
      {
        id: "open-import",
        label: "Import .json or .pptx deck",
        group: "Actions",
        icon: <Upload className="size-4" />,
        keywords: "import powerpoint pptx json file open",
        run: () => window.dispatchEvent(new CustomEvent("diapolab:open-import")),
      },
      {
        id: "export-pdf",
        label: "Export deck as PDF",
        group: "Actions",
        icon: <Download className="size-4" />,
        keywords: "export pdf print download",
        run: () =>
          window.dispatchEvent(new CustomEvent("diapolab:export", { detail: { kind: "pdf" } })),
      },
      {
        id: "export-pptx",
        label: "Export deck as PowerPoint (.PPTX)",
        group: "Actions",
        icon: <Download className="size-4" />,
        keywords: "export pptx powerpoint download",
        run: () =>
          window.dispatchEvent(new CustomEvent("diapolab:export", { detail: { kind: "pptx" } })),
      },
      {
        id: "export-png",
        label: "Export current slide as PNG",
        group: "Actions",
        icon: <Download className="size-4" />,
        keywords: "export png image screenshot download",
        run: () =>
          window.dispatchEvent(new CustomEvent("diapolab:export", { detail: { kind: "png" } })),
      },
      {
        id: "open-settings",
        label: "Open settings",
        group: "Actions",
        icon: <Settings className="size-4" />,
        keywords: "settings preferences appearance sounds",
        run: () => window.dispatchEvent(new CustomEvent("diapolab:open-settings")),
      },
    ];

    const insert: CommandItem[] = [
      {
        id: "insert-text",
        label: "Insert text",
        group: "Insert",
        icon: <Heading1 className="size-4" />,
        keywords: "add text title heading paragraph",
        run: () =>
          store.add({
            type: "text",
            id: crypto.randomUUID(),
            x: 200,
            y: 200,
            width: 520,
            height: 120,
            rotation: 0,
            text: "Edit me",
            fontSize: 72,
            color: "#0f172a",
            fontWeight: 700,
            fontFamily: "Plus Jakarta Sans",
            align: "left",
          } as unknown as AnyElement),
      },
      {
        id: "insert-shape",
        label: "Insert shape",
        group: "Insert",
        icon: <Square className="size-4" />,
        keywords: "add rectangle square rect box",
        run: () =>
          store.add({
            type: "shape",
            id: crypto.randomUUID(),
            x: 200,
            y: 200,
            width: 320,
            height: 320,
            rotation: 0,
            shape: "rect",
            fill: "#ffd84a",
            stroke: "#0a0f1f",
            strokeWidth: 6,
          } as unknown as AnyElement),
      },
      {
        id: "insert-chart",
        label: "Insert chart",
        group: "Insert",
        icon: <LineChart className="size-4" />,
        keywords: "add chart bar graph data",
        run: () =>
          store.add({
            type: "chart",
            id: crypto.randomUUID(),
            x: 160,
            y: 160,
            width: 720,
            height: 520,
            rotation: 0,
            chart: "bar",
            data: [
              { label: "Q1", value: 32 },
              { label: "Q2", value: 58 },
              { label: "Q3", value: 45 },
              { label: "Q4", value: 78 },
            ],
            colors: ["#7df9ff", "#ff0080", "#ffd84a", "#4d7cff", "#00ff88", "#b16bff"],
            bgColor: "#0a0f1f",
            fgColor: "#ffffff",
            title: "Quarterly results",
            showValues: true,
            showAxes: true,
          } as unknown as AnyElement),
      },
    ];

    const shortcuts: CommandItem[] = [
      {
        id: "sc-palette",
        label: "Toggle command palette",
        group: "Shortcuts",
        shortcut: ["Ctrl", "K"],
        icon: <CommandIcon className="size-4" />,
        keywords: "command palette search menu",
        run: () => onOpenChange(!open),
      },
      {
        id: "sc-delete",
        label: "Delete selected element",
        group: "Shortcuts",
        shortcut: ["Del"],
        icon: <Trash2 className="size-4" />,
        keywords: "delete remove",
        run: () => {
          if (store.selectedIds.length || store.selectedId) store.removeSelected();
          else toast.info("Select an element on the slide first");
        },
      },
      {
        id: "sc-duplicate",
        label: "Duplicate selected element",
        group: "Shortcuts",
        shortcut: ["Ctrl", "D"],
        icon: <Copy className="size-4" />,
        keywords: "duplicate copy",
        run: () => {
          if (store.selectedIds.length || store.selectedId) store.duplicateSelected();
          else toast.info("Select an element on the slide first");
        },
      },
      {
        id: "sc-undo",
        label: "Undo last change",
        group: "Shortcuts",
        shortcut: ["Ctrl", "Z"],
        icon: <History className="size-4" />,
        keywords: "undo history",
        run: () => store.undo(),
      },
      {
        id: "sc-redo",
        label: "Redo",
        group: "Shortcuts",
        shortcut: ["Ctrl", "⇧", "Z"],
        icon: <Repeat2 className="size-4" />,
        keywords: "redo",
        run: () => store.redo(),
      },
      {
        id: "sc-shiftclick",
        label: "Select all elements on slide",
        group: "Shortcuts",
        shortcut: ["Ctrl", "A"],
        icon: <MousePointerSquareDashed className="size-4" />,
        keywords: "multi select group shift click all",
        run: () => store.selectAll(),
      },
      {
        id: "sc-dblclick",
        label: "Open Text presets panel",
        group: "Shortcuts",
        shortcut: ["Alt", "2"],
        icon: <TextCursorInput className="size-4" />,
        keywords: "edit text inline fonts headings",
        run: () => openSidebarTool("text"),
      },
      {
        id: "sc-present",
        label: "Play presentation",
        group: "Shortcuts",
        shortcut: ["Ctrl", "↵"],
        icon: <Play className="size-4" />,
        keywords: "present play",
        run: () => store.setPresenting(true),
      },
    ];

    const features: CommandItem[] = [
      {
        id: "ft-brand",
        label: "Brand Kit — colors & fonts",
        group: "Features",
        icon: <Palette className="size-4" />,
        hint: "Opens Design → Brand & master",
        keywords: "brand kit palette fonts theme identity",
        run: () => {
          store.setDesignSection("brand");
          openSidebarTool("design");
        },
      },
      {
        id: "ft-masks",
        label: "Shapes & masks",
        group: "Features",
        icon: <Scissors className="size-4" />,
        hint: "Opens Elements panel",
        keywords: "mask clip hexagon circle knockout silhouette shapes",
        run: () => openSidebarTool("elements"),
      },
      {
        id: "ft-slidebg",
        label: "Slide background & fills",
        group: "Features",
        icon: <Frame className="size-4" />,
        hint: "Opens Design → Background fill",
        keywords: "knockout background gradient texture fill",
        run: () => {
          store.setDesignSection("background");
          openSidebarTool("design");
        },
      },
      {
        id: "ft-glass",
        label: "Canvas size & format",
        group: "Features",
        icon: <Droplets className="size-4" />,
        hint: "Opens Design → Canvas format",
        keywords: "aspect ratio 16:9 4:5 a4 size format",
        run: () => {
          store.setDesignSection("canvas");
          openSidebarTool("design");
        },
      },
      {
        id: "ft-3d",
        label: "Layers & element order",
        group: "Features",
        icon: <Box className="size-4" />,
        hint: "Opens Layers panel",
        keywords: "layers order lock hide stack",
        run: () => openSidebarTool("layers"),
      },
      {
        id: "ft-morph",
        label: "Enable Morph slide transition",
        group: "Features",
        icon: <Shuffle className="size-4" />,
        hint: "Applies Morph transition to current slide",
        keywords: "transition morph tween animation",
        run: () => {
          store.setTransition("morph");
          toast.success("Morph transition enabled on this slide");
        },
      },
      {
        id: "ft-interaction",
        label: "Preset cards & interactive widgets",
        group: "Features",
        icon: <MousePointerClick className="size-4" />,
        hint: "Opens Presets panel",
        keywords: "interactive link navigation presets widgets",
        run: () => openSidebarTool("components"),
      },
      {
        id: "ft-publish",
        label: "Publish template to community",
        group: "Features",
        icon: <FileUp className="size-4" />,
        hint: "Opens publish template dialog",
        keywords: "publish share community template",
        run: () => window.dispatchEvent(new CustomEvent("diapolab:open-publish")),
      },
    ];

    const links: CommandItem[] = [
      {
        id: "lk-github",
        label: "DiapoLab on GitHub",
        group: "Links",
        icon: <FolderGit2 className="size-4" />,
        href: "https://github.com/PNBPositron/DiapoLab",
        keywords: "github repo source code",
      },
      {
        id: "lk-issues",
        label: "Report a bug / feature request",
        group: "Links",
        icon: <Bug className="size-4" />,
        href: "https://github.com/PNBPositron/DiapoLab/issues",
        keywords: "issue bug feedback report",
      },
      {
        id: "lk-live",
        label: "Live app",
        group: "Links",
        icon: <Globe className="size-4" />,
        href: "/",
        keywords: "app live deploy site",
      },
      {
        id: "lk-wiki",
        label: "Wiki — help & documentation",
        group: "Links",
        icon: <BookOpen className="size-4" />,
        href: "/wiki",
        keywords: "wiki help docs documentation guide faq",
      },
    ];

    /* Plugin content — widgets become insertable, apps open their tool */
    const pluginList = allPlugins(usePlugins.getState().plugins);
    const pluginCmds: CommandItem[] = pluginList
      .filter((p) => p.enabled)
      .flatMap((p) => [
        ...p.widgets.map((w, i) => ({
          id: `pw-${p.id}-${i}`,
          label: w.name,
          group: "Add-ons" as CommandGroup,
          icon: <Puzzle className="size-4" />,
          hint: `widget · ${p.name}`,
          keywords: `addon pack widget insert ${w.name} ${p.name}`,
          run: () => store.addGroup(instantiateWidget(w)),
        })),
      ]);

    return [...actions, ...insert, ...shortcuts, ...features, ...pluginCmds, ...links];
  }, [store, selected, open, onOpenChange]);

  /* ------------------ Filtering ------------------ */
  const filtered = useMemo(() => {
    if (!query.trim()) {
      const recentCmds = recents
        .map((id) => commands.find((c) => c.id === id))
        .filter((c): c is CommandItem => !!c && !c.href);
      const recentIds = new Set(recentCmds.map((c) => c.id));
      return [...recentCmds, ...commands.filter((c) => !recentIds.has(c.id))];
    }
    return commands
      .map((c) => {
        const target = `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""} ${(c.shortcut ?? []).join(" ")}`;
        return { c, score: fuzzyScore(query, target) };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.c);
  }, [query, commands, recents]);

  /* ------------------ Behavior ------------------ */
  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setRecents(loadRecents());
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  useEffect(() => {
    listRef.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  const runCommand = (c: CommandItem) => {
    if (c.href)
      window.open(c.href, c.href.startsWith("/") ? "_self" : "_blank", "noopener,noreferrer");
    else c.run?.();
    if (c.run) saveRecent(c.id);
    onOpenChange(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = filtered[activeIndex];
      if (c) runCommand(c);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onOpenChange(false);
    }
  };

  let lastGroup: CommandGroup | null = null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/30 p-4 pt-[10vh] backdrop-blur-sm animate-in fade-in duration-150"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        className="w-full max-w-[600px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl animate-in slide-in-from-top-2 zoom-in-95 duration-150"
      >
        {/* Search bar */}
        <div className="border-b border-slate-200 bg-white px-4">
          <div className="flex items-center gap-2.5 py-2.5">
            <Search className="size-4 shrink-0 text-slate-400" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands, panels, export formats, widgets…"
              className="h-9 min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
            />
            <kbd className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500">
              ESC
            </kbd>
          </div>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-[52vh] overflow-y-auto bg-white p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12">
              <Search className="size-5 text-slate-300" />
              <div className="text-center">
                <p className="text-xs font-semibold text-slate-800">No results for “{query}”</p>
                <p className="mt-1 text-xs text-slate-500">
                  Try “insert”, “export”, “grid”, “morph”, “present”…
                </p>
              </div>
            </div>
          ) : (
            filtered.map((c, i) => {
              const showHeader = c.group !== lastGroup;
              lastGroup = c.group;
              const active = i === activeIndex;
              return (
                <div key={c.id}>
                  {showHeader && (
                    <div className="flex items-center gap-1.5 px-2.5 pb-1 pt-2.5 text-[11px] font-medium text-slate-400">
                      <span className="text-slate-400">{GROUP_ICONS[c.group]}</span>
                      {c.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => runCommand(c)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                      active ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-md border transition-colors ${
                        active
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-500"
                      }`}
                    >
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-xs font-medium ${active ? "text-slate-900" : "text-slate-800"}`}
                      >
                        {highlightLabel(c.label, query)}
                      </span>
                      {c.hint && (
                        <span className="block truncate text-[11px] text-slate-500">{c.hint}</span>
                      )}
                    </span>
                    {c.href && (
                      <ExternalLink
                        className={`size-3.5 shrink-0 ${active ? "text-blue-600" : "text-slate-400"}`}
                      />
                    )}
                    {c.shortcut && (
                      <span className="flex shrink-0 items-center gap-1">
                        {c.shortcut.map((k) => (
                          <kbd
                            key={k}
                            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                              active
                                ? "border-slate-300 bg-white text-slate-700"
                                : "border-slate-200 bg-slate-50 text-slate-500"
                            }`}
                          >
                            {k}
                          </kbd>
                        ))}
                      </span>
                    )}
                    {active && <CornerDownLeft className="size-3.5 shrink-0 text-blue-600" />}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 border-t border-slate-200 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <ArrowUp className="size-3" />
            <ArrowDown className="size-3" /> navigate
          </span>
          <span className="flex items-center gap-1">
            <CornerDownLeft className="size-3" /> run
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
              Ctrl K
            </kbd>
            toggle
          </span>
        </div>
      </div>
    </div>
  );
}
