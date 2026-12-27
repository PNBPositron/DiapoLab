import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/use-pwa-install";

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 shadow-sm"
    >
      <WifiOff className="size-3.5 text-amber-600" />
      <span>Offline mode — cached files active</span>
    </div>
  );
}
