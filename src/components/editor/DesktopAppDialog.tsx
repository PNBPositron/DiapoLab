import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, Monitor, Terminal } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const GITHUB_RELEASES_URL = "https://github.com/PNBPositron/DiapoLab/releases";
const GITHUB_LATEST_RELEASE_URL = "https://github.com/PNBPositron/DiapoLab/releases/latest";
const GITHUB_LATEST_API_URL = "https://api.github.com/repos/PNBPositron/DiapoLab/releases/latest";

const ELECTRON_SETUP_CMD = "npm install -D electron electron-builder";
const ELECTRON_DEV_CMD = "npm run desktop:dev";
const ELECTRON_BUILD_CMD = "npm run desktop:build";

type PlatformId = "windows" | "linux";

interface ReleaseAsset {
  name: string;
  url: string;
  size: number | null;
}

interface ReleaseAssets {
  winSetup: ReleaseAsset | null;
  winPortable: ReleaseAsset | null;
  linuxAppImage: ReleaseAsset | null;
  linuxDeb: ReleaseAsset | null;
}

interface ReleaseState {
  status: "idle" | "ready" | "fallback";
  tagName: string | null;
  assets: ReleaseAssets;
}

const EMPTY_ASSETS: ReleaseAssets = {
  winSetup: null,
  winPortable: null,
  linuxAppImage: null,
  linuxDeb: null,
};

const PLATFORM_TABS: Array<{ id: PlatformId; label: string }> = [
  { id: "windows", label: "Windows" },
  { id: "linux", label: "Linux" },
];

const PLATFORM_NOTES: Record<PlatformId, string> = {
  windows: "Builds are unsigned — if Windows SmartScreen appears, click More info → Run anyway.",
  linux: "For AppImage, make the file executable (chmod +x) before running.",
};

function safeGitHubUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    if (parsed.hostname !== "github.com" && !parsed.hostname.endsWith(".githubusercontent.com")) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function formatFileSize(bytes: number | null): string | null {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function DownloadRow({
  title,
  badge,
  filename,
  description,
  asset,
}: {
  title: string;
  badge?: string;
  filename: string;
  description: string;
  asset: ReleaseAsset | null;
}) {
  const sizeLabel = asset ? formatFileSize(asset.size) : null;
  const href = asset?.url ?? GITHUB_LATEST_RELEASE_URL;
  const isDirectAsset = Boolean(asset);

  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2.5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-900">{title}</span>
          {badge && (
            <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
              {badge}
            </span>
          )}
        </div>
        <div className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
          {asset?.name ?? filename}
          {sizeLabel ? ` · ${sizeLabel}` : ""}
        </div>
        <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{description}</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          badge
            ? "inline-flex shrink-0 items-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            : "inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
        }
      >
        {isDirectAsset ? <Download className="size-3.5" /> : <ExternalLink className="size-3.5" />}
        Download
      </a>
    </div>
  );
}

function CommandRow({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    void navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div className="space-y-1">
      <div className="text-[11px] font-medium text-slate-500">{label}</div>
      <div className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-800">
        <code className="truncate">{command}</code>
        <button
          type="button"
          onClick={copy}
          className="flex size-6 shrink-0 items-center justify-center rounded text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          title="Copy command"
        >
          {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}

export function DesktopAppDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [activePlatform, setActivePlatform] = useState<PlatformId>("windows");
  const [release, setRelease] = useState<ReleaseState>({
    status: "idle",
    tagName: null,
    assets: EMPTY_ASSETS,
  });
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!open || fetchedRef.current) return;

    fetchedRef.current = true;
    const controller = new AbortController();

    fetch(GITHUB_LATEST_API_URL, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
        return res.json() as Promise<{
          tag_name?: unknown;
          assets?: Array<{ name?: unknown; browser_download_url?: unknown; size?: unknown }>;
        }>;
      })
      .then((data) => {
        const rawAssets = Array.isArray(data.assets) ? data.assets : [];
        const parsed: ReleaseAsset[] = rawAssets
          .map((item) => {
            const url = safeGitHubUrl(item.browser_download_url);
            if (typeof item.name !== "string" || !url) return null;
            return {
              name: item.name,
              url,
              size: typeof item.size === "number" ? item.size : null,
            };
          })
          .filter((item): item is ReleaseAsset => item !== null);

        const exeAssets = parsed.filter((a) => a.name.toLowerCase().endsWith(".exe"));
        const assets: ReleaseAssets = {
          winSetup: exeAssets.find((a) => a.name.toLowerCase().includes("setup")) ?? null,
          winPortable: exeAssets.find((a) => !a.name.toLowerCase().includes("setup")) ?? null,
          linuxAppImage: parsed.find((a) => a.name.toLowerCase().endsWith(".appimage")) ?? null,
          linuxDeb: parsed.find((a) => a.name.toLowerCase().endsWith(".deb")) ?? null,
        };
        const hasAnyAsset = Object.values(assets).some(Boolean);
        const tagName = typeof data.tag_name === "string" ? data.tag_name : null;

        setRelease({ status: hasAnyAsset ? "ready" : "fallback", tagName, assets });
      })
      .catch(() => {
        if (controller.signal.aborted) {
          fetchedRef.current = false;
          return;
        }
        setRelease({ status: "fallback", tagName: null, assets: EMPTY_ASSETS });
      });

    return () => {
      controller.abort();
    };
  }, [open]);

  const rowsByPlatform: Record<
    PlatformId,
    Array<{
      title: string;
      badge?: string;
      filename: string;
      description: string;
      asset: ReleaseAsset | null;
    }>
  > = {
    windows: [
      {
        title: "Setup Installer",
        badge: "Recommended",
        filename: "DiapoLab Setup 1.0.0.exe",
        description: "Installs with Start Menu & desktop shortcuts and an uninstaller.",
        asset: release.assets.winSetup,
      },
      {
        title: "Portable",
        filename: "DiapoLab 1.0.0.exe",
        description: "Runs without installing — great for quick testing or a USB drive.",
        asset: release.assets.winPortable,
      },
    ],
    linux: [
      {
        title: "AppImage",
        badge: "Recommended",
        filename: "DiapoLab-1.0.0.AppImage",
        description: "Portable single-file app that runs on most Linux distros.",
        asset: release.assets.linuxAppImage,
      },
      {
        title: "Debian Package (.deb)",
        filename: "diapolab_1.0.0_amd64.deb",
        description: "Installs on Ubuntu, Debian, and derivatives.",
        asset: release.assets.linuxDeb,
      },
    ],
  };

  const activeRows = rowsByPlatform[activePlatform];
  const note =
    release.status === "fallback"
      ? `Latest release assets aren't published yet, so buttons open GitHub Releases. ${PLATFORM_NOTES[activePlatform]}`
      : PLATFORM_NOTES[activePlatform];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-blue-600 text-white">
              <Monitor className="size-4" />
            </span>
            DiapoLab Desktop App
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Download native desktop installers for Windows and Linux, or package them locally with
            Electron.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-1">
          <div className="space-y-2.5 rounded-lg border border-slate-200 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Download className="size-4 text-slate-600" />
                Desktop Downloads
                {release.tagName && (
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600">
                    {release.tagName}
                  </span>
                )}
              </div>
              <a
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700 hover:underline"
              >
                All releases
                <ExternalLink className="size-3" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-md bg-slate-100 p-1">
              {PLATFORM_TABS.map((tab) => {
                const isActive = tab.id === activePlatform;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePlatform(tab.id)}
                    className={
                      isActive
                        ? "rounded bg-white px-2 py-1 text-xs font-semibold text-slate-900 shadow-xs"
                        : "rounded px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              {activeRows.map((row) => (
                <DownloadRow key={row.title} {...row} />
              ))}
            </div>
            <p className="text-[11px] leading-snug text-slate-500">{note}</p>
          </div>

          <div className="space-y-2.5 rounded-lg border border-slate-200 p-3.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Terminal className="size-4 text-slate-600" />
              Native Electron Packaging
            </div>
            <p className="text-xs text-slate-600">
              Electron main, preload, and builder configs are included in{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px]">
                electron/
              </code>
              . Run these locally to create `.exe`, `.AppImage`, or `.deb` installers:
            </p>
            <div className="space-y-2 pt-1">
              <CommandRow label="1. Install Electron tooling" command={ELECTRON_SETUP_CMD} />
              <CommandRow label="2. Launch in dev mode" command={ELECTRON_DEV_CMD} />
              <CommandRow label="3. Build native installer" command={ELECTRON_BUILD_CMD} />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
