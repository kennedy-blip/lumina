"use client";

import { Command, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useAppStore } from "@/store/useAppStore";
import { useUIStore } from "@/store/useUIStore";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { OrganizationSwitcher } from "@/components/layout/OrganizationSwitcher";
import { LivePresenceBar } from "@/components/realtime/LivePresenceBar";
import { NotificationsCenter } from "@/components/shared/NotificationsCenter";
import { cn } from "@/utils/cn";

export function TopBar({ title }: { title?: string }) {
  const online = useOnlineStatus();
  const pendingSyncCount = useAppStore((s) => s.pendingSyncCount);
  const isSyncing = useAppStore((s) => s.isSyncing);
  const syncNow = useAppStore((s) => s.syncNow);
  const setCommandPaletteOpen = useUIStore((s) => s.setCommandPaletteOpen);

  return (
    <header className="pt-safe sticky top-0 z-30 flex items-center justify-between gap-3 px-4 py-3 md:px-6">
      <div className="flex items-center gap-3">
        <OrganizationSwitcher />
        {title ? (
          <h1 className="hidden text-lg font-semibold tracking-tight lg:block">
            {title}
          </h1>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <LivePresenceBar />

        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="glass-pill hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground sm:flex"
        >
          <Command className="h-3.5 w-3.5" />
          <span>Search</span>
          <kbd className="rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-[10px]">
            ⌘K
          </kbd>
        </button>

        <button
          onClick={() => void syncNow()}
          title={
            online
              ? `${pendingSyncCount} queued changes`
              : "Offline mode — changes saved locally"
          }
          className={cn(
            "glass-pill flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium",
            online ? "text-[#00FFA3]" : "text-[#FFB649]"
          )}
        >
          {online ? (
            <Wifi className="h-3.5 w-3.5" />
          ) : (
            <WifiOff className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">
            {online ? (pendingSyncCount > 0 ? `${pendingSyncCount} queued` : "Synced") : "Offline"}
          </span>
          {isSyncing ? <RefreshCw className="h-3 w-3 animate-spin" /> : null}
        </button>

        <NotificationsCenter />
        <ThemeToggle compact />
      </div>
    </header>
  );
}
