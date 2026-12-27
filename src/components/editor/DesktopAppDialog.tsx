import { useState } from "react";
import { Check, Copy, Download, Monitor, Terminal } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePWAInstall } from "@/hooks/use-pwa-install";

const ELECTRON_SETUP_CMD = "npm install -D electron electron-builder";
const ELECTRON_DEV_CMD = "npm run desktop:dev";
const ELECTRON_BUILD_CMD = "npm run desktop:build";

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
  const { isInstallable, isInstalled, isDesktopShell, isIOS, platform, install } = usePWAInstall();

  const browserHint = isIOS
    ? "In Safari, tap Share and select Add to Home Screen."
    : platform === "mac"
      ? "In Chrome or Edge click the install icon in the address bar; in Safari choose File → Add to Dock."
      : platform === "win"
        ? "In Chrome or Edge, click the install icon in the right side of the address bar to pin DiapoLab to your desktop."
        : "In Chromium-based browsers, click the install icon in the address bar to launch DiapoLab in its own window.";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-blue-600 text-white">
              <Monitor className="size-4" />
            </span>
            DiapoLab Desktop App
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Run DiapoLab in its own dedicated window with offline support, or package native
            installers for macOS, Windows, and Linux.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-1">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {isDesktopShell
                    ? "Running in Desktop App"
                    : isInstalled
                      ? "Installed as Desktop App"
                      : "Quick Install (Windowed App)"}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {isInstalled
                    ? "You are already running DiapoLab in standalone desktop mode."
                    : isInstallable
                      ? "Install DiapoLab right now for a native window, dock icon, and offline launch."
                      : browserHint}
                </p>
              </div>
              {isInstallable && !isInstalled && (
                <button
                  type="button"
                  onClick={() => void install()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <Download className="size-3.5" />
                  Install
                </button>
              )}
            </div>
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
              . Run these locally to create `.dmg`, `.exe`, or `.AppImage` installers:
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
