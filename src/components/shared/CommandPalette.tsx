"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Bot, LayoutDashboard, ListTodo, NotebookPen, Settings, Target } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";

export function CommandPalette() {
  const open = useUIStore((s) => s.commandPaletteOpen);
  const setOpen = useUIStore((s) => s.setCommandPaletteOpen);
  const toggle = useUIStore((s) => s.toggleCommandPalette);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  if (!open) return null;

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-24 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-strong w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl"
      >
        <Command className="w-full">
          <Command.Input
            autoFocus
            placeholder="Jump to a workspace page..."
            className="w-full border-b border-foreground/10 bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Command.List className="max-h-72 overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-xs text-muted-foreground">
              No results found.
            </Command.Empty>
            <Command.Group heading="Navigation" className="text-[11px] text-muted-foreground">
              {[
                { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                { label: "Tasks", href: "/tasks", icon: ListTodo },
                { label: "Goals", href: "/goals", icon: Target },
                { label: "Notes", href: "/notes", icon: NotebookPen },
                { label: "AI Workspace", href: "/ai", icon: Bot },
                { label: "Settings", href: "/settings", icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.href}
                    onSelect={() => go(item.href)}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground aria-selected:bg-foreground/10"
                  >
                    <Icon className="h-4 w-4 text-[#00D4FF]" />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
