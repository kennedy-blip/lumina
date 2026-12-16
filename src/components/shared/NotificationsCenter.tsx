"use client";

import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSaaSStore } from "@/store/useSaaSStore";
import { formatRelative } from "@/utils/date";
import { cn } from "@/utils/cn";

export function NotificationsCenter() {
  const [open, setOpen] = useState(false);
  const notifications = useSaaSStore((s) => s.notifications);
  const markRead = useSaaSStore((s) => s.markNotificationRead);
  const markAllRead = useSaaSStore((s) => s.markAllNotificationsRead);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="glass-pill relative flex h-9 w-9 items-center justify-center rounded-full text-foreground/80 hover:text-foreground"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 ? (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF4D6D] text-[10px] font-bold text-white"
          >
            {unreadCount}
          </motion.span>
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="glass-strong absolute right-0 top-11 z-50 w-80 rounded-2xl p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-semibold">Notifications</span>
              <button
                onClick={markAllRead}
                className="flex items-center gap-1 text-[11px] text-[#00D4FF] hover:underline"
              >
                <CheckCheck className="h-3 w-3" />
                Mark all read
              </button>
            </div>
            <div className="max-h-72 space-y-1.5 overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={cn(
                    "w-full rounded-xl border p-2.5 text-left transition-colors",
                    n.read
                      ? "border-transparent bg-foreground/5 opacity-70"
                      : "border-[#7C3AED]/40 bg-[#7C3AED]/10"
                  )}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>{n.title}</span>
                    <span className="text-[10px] font-normal text-muted-foreground">
                      {formatRelative(n.createdAt)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{n.body}</p>
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
