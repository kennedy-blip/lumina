"use client";

import { useState } from "react";
import { Bell, Database, Globe, Palette, Shield, Trash2, User } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";
import { useAppStore } from "@/store/useAppStore";
import { CUSTOM_THEMES, useSaaSStore } from "@/store/useSaaSStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const clearWorkspaceData = useAppStore((s) => s.clearWorkspaceData);
  const customTheme = useSaaSStore((s) => s.customTheme);
  const setCustomTheme = useSaaSStore((s) => s.setCustomTheme);

  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ name, bio });
    toast.success("Profile updated");
  };

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-xs text-muted-foreground">
          Manage your profile, appearance, notifications, and offline storage
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile */}
        <GlassCard hover={false}>
          <div className="mb-4 flex items-center gap-2">
            <User className="h-4 w-4 text-[#7C3AED]" />
            <h2 className="text-base font-semibold">Profile</h2>
          </div>
          <form onSubmit={handleSaveProfile} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs text-muted-foreground">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted-foreground">
                Role / Title
              </label>
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
              />
            </div>
            <MagneticButton type="submit" size="sm">
              Save Profile
            </MagneticButton>
          </form>
        </GlassCard>

        {/* Appearance */}
        <GlassCard hover={false} className="space-y-4">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-[#00D4FF]" />
            <h2 className="text-base font-semibold">Theme & Effects</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Color Theme</p>
              <p className="text-xs text-muted-foreground">
                Dark, light, or system preference
              </p>
            </div>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between border-t border-foreground/10 pt-3">
            <div>
              <p className="text-sm font-medium">Effects Quality</p>
              <p className="text-xs text-muted-foreground">
                Switch to Lite for battery-saving mode
              </p>
            </div>
            <button
              onClick={() => {
                if (!user) return;
                const next =
                  preferences?.effects === "lite" ? "full" : "lite";
                void updatePreferences(user.id, { effects: next });
                toast.success(`Effects set to ${next}`);
              }}
              className="glass-pill rounded-full px-3.5 py-1.5 text-xs font-medium capitalize"
            >
              {preferences?.effects ?? "full"}
            </button>
          </div>
          <div className="border-t border-foreground/10 pt-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Custom Aurora Theme
            </p>
            <div className="flex flex-wrap gap-2">
              {CUSTOM_THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setCustomTheme(t.id);
                    toast.success(`Theme: ${t.name}`);
                  }}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
                    customTheme === t.id
                      ? "border-[#00D4FF] bg-foreground/10"
                      : "border-foreground/10 bg-foreground/5"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: t.accent }}
                  />
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Notifications & Language */}
        <GlassCard hover={false} className="space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-[#00FFA3]" />
            <h2 className="text-base font-semibold">Notifications & Language</h2>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Push & Local Reminders</span>
            <button
              onClick={() => {
                if (!user || !preferences) return;
                void updatePreferences(user.id, {
                  notifications: {
                    ...preferences.notifications,
                    taskReminders: !preferences.notifications.taskReminders,
                  },
                });
              }}
              className="glass-pill rounded-full px-3 py-1 text-xs font-medium"
            >
              {preferences?.notifications.taskReminders ? "Enabled" : "Muted"}
            </button>
          </div>
          <div className="flex items-center justify-between border-t border-foreground/10 pt-3">
            <span className="flex items-center gap-2 text-sm">
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
              Language
            </span>
            <select
              value={preferences?.language ?? "en"}
              onChange={(e) => {
                if (!user) return;
                void updatePreferences(user.id, {
                  language: e.target.value as "en" | "es" | "fr" | "de",
                });
              }}
              className="rounded-xl border border-foreground/15 bg-foreground/5 px-3 py-1.5 text-xs outline-none"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </GlassCard>

        {/* Security & Storage */}
        <GlassCard hover={false} className="space-y-4">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-[#FFB649]" />
            <h2 className="text-base font-semibold">Security & Offline Storage</h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="h-4 w-4 text-[#00FFA3]" />
            <span>All data is stored locally in IndexedDB (Dexie).</span>
          </div>
          <button
            onClick={async () => {
              await clearWorkspaceData();
              toast.success("Workspace reset to fresh seed data");
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#FF4D6D]/30 bg-[#FF4D6D]/10 px-4 py-2 text-xs font-semibold text-[#FF4D6D] hover:bg-[#FF4D6D]/20"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset Local IndexedDB
          </button>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
