"use client";

import { useEffect, useState } from "react";
import { Shield, Users } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@/types";
import { db } from "@/services/db";
import { useAppStore } from "@/store/useAppStore";
import { RoleGuard } from "@/components/shared/RoleGuard";
import { GlassCard } from "@/components/motion/GlassCard";
import { PageTransition } from "@/components/motion/PageTransition";

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const systemSettings = useAppStore((s) => s.systemSettings);
  const updateSystemSettings = useAppStore((s) => s.updateSystemSettings);

  useEffect(() => {
    void db.users.toArray().then(setUsers);
  }, []);

  const toggleStatus = async (u: User) => {
    const next = u.status === "active" ? "suspended" : "active";
    await db.users.update(u.id, { status: next });
    setUsers((prev) =>
      prev.map((item) => (item.id === u.id ? { ...item, status: next } : item))
    );
    toast.success(`${u.name} is now ${next}`);
  };

  return (
    <RoleGuard minRole="admin">
      <PageTransition className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Control Center</h1>
          <p className="text-xs text-muted-foreground">
            Manage workspace users, roles, and global system settings
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard hover={false} className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Users className="h-4 w-4 text-[#00D4FF]" />
              <h2 className="text-base font-semibold">Users ({users.length})</h2>
            </div>
            <div className="space-y-2.5">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-muted-foreground">
                      {u.email} · {u.role}
                    </p>
                  </div>
                  <button
                    onClick={() => void toggleStatus(u)}
                    className="glass-pill rounded-full px-3 py-1 font-medium capitalize"
                  >
                    {u.status}
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard hover={false} className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#7C3AED]" />
              <h2 className="text-base font-semibold">System Settings</h2>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>AI Workspace Enabled</span>
              <button
                onClick={() =>
                  void updateSystemSettings({
                    aiEnabled: !systemSettings?.aiEnabled,
                  })
                }
                className="glass-pill rounded-full px-3 py-1 font-medium"
              >
                {systemSettings?.aiEnabled ? "On" : "Off"}
              </button>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>Allow Registrations</span>
              <button
                onClick={() =>
                  void updateSystemSettings({
                    allowSignups: !systemSettings?.allowSignups,
                  })
                }
                className="glass-pill rounded-full px-3 py-1 font-medium"
              >
                {systemSettings?.allowSignups ? "On" : "Off"}
              </button>
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </RoleGuard>
  );
}
