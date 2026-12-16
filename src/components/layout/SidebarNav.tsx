"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bot,
  Building2,
  CreditCard,
  FolderKanban,
  Gift,
  HardDrive,
  LayoutDashboard,
  ListTodo,
  LogOut,
  MessageSquare,
  NotebookPen,
  Plug,
  Settings,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { useAuthStore } from "@/store/useAuthStore";
import { isAdmin, isPremium } from "@/lib/roles";

export function SidebarNav() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/projects", label: "Projects", icon: FolderKanban },
    { href: "/tasks", label: "Tasks", icon: ListTodo },
    { href: "/goals", label: "Goals", icon: Target },
    { href: "/notes", label: "Notes", icon: NotebookPen },
    { href: "/chat", label: "Team Chat", icon: MessageSquare },
    { href: "/files", label: "Files", icon: HardDrive },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    {
      href: "/ai",
      label: "AI Workspace",
      icon: Bot,
      badge: isPremium(user?.role) ? undefined : "PRO",
    },
    { href: "/org", label: "Organization", icon: Building2 },
    { href: "/marketplace", label: "Marketplace", icon: Store },
    { href: "/creator", label: "Creator Studio", icon: Sparkles },
    { href: "/automations", label: "Automations", icon: Workflow },
    { href: "/apps", label: "App Store", icon: Plug },
    { href: "/billing", label: "Billing", icon: CreditCard },
    { href: "/referrals", label: "Referrals", icon: Gift },
    { href: "/security", label: "Security", icon: ShieldCheck },
    { href: "/releases", label: "APK Center", icon: Smartphone },
    { href: "/settings", label: "Settings", icon: Settings },
    ...(isAdmin(user?.role)
      ? [{ href: "/admin", label: "Admin", icon: Shield }]
      : []),
  ];

  return (
    <aside className="hidden w-64 shrink-0 flex-col justify-between p-4 md:flex">
      <div className="glass-strong flex h-full flex-col justify-between rounded-glass p-4">
        <div className="overflow-y-auto pr-1">
          <Link href="/" className="mb-5 flex items-center gap-3 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white shadow-md shadow-[#7C3AED]/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-wider">LUMINA</span>
              <p className="text-[10px] text-muted-foreground">SaaS Workspace</p>
            </div>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center justify-between rounded-2xl px-3.5 py-2 text-xs font-medium transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="sidebar-active"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#7C3AED]/20 to-[#00D4FF]/15 ring-1 ring-white/15"
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="relative z-10 rounded-full bg-[#7C3AED]/20 px-2 py-0.5 text-[10px] font-semibold text-[#7C3AED] dark:text-[#00D4FF]">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        {user ? (
          <div className="border-t border-foreground/10 pt-3">
            <div className="mb-2 flex items-center gap-2.5 px-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-xs font-bold text-white">
                {user.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{user.name}</p>
                <p className="truncate text-[11px] capitalize text-muted-foreground">
                  {user.role} · {user.plan}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
