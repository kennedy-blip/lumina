"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, FolderKanban, Home, MessageSquare, Plus, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { useHaptics } from "@/hooks/useHaptics";

const items = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/ai", label: "AI", icon: Bot },
  { href: "/chat", label: "Inbox", icon: MessageSquare },
  { href: "/settings", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const { impact } = useHaptics();

  return (
    <>
      {/* Mobile Create FAB */}
      <Link
        href="/tasks"
        onClick={() => void impact("medium")}
        aria-label="Create task"
        className="fixed bottom-20 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white shadow-xl shadow-[#7C3AED]/30 md:hidden"
      >
        <Plus className="h-5 w-5" />
      </Link>

      <nav
        aria-label="Mobile navigation"
        className="pb-safe fixed bottom-3 left-3 right-3 z-40 md:hidden"
      >
        <div className="glass-strong mx-auto flex max-w-md items-center justify-around rounded-full px-2 py-1.5 shadow-2xl">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => void impact("light")}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 rounded-full px-3.5 py-1.5 text-[10px] font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="bottom-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7C3AED]/25 to-[#00D4FF]/20"
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
