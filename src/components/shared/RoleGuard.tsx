"use client";

import Link from "next/link";
import { Crown, Lock } from "lucide-react";
import type { Role } from "@/types";
import { hasRole, ROLE_META } from "@/lib/roles";
import { useAuthStore } from "@/store/useAuthStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface RoleGuardProps {
  minRole: Role;
  children: React.ReactNode;
}

export function RoleGuard({ minRole, children }: RoleGuardProps) {
  const user = useAuthStore((s) => s.user);
  const initialized = useAuthStore((s) => s.initialized);

  if (!initialized) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#7C3AED] border-t-transparent" />
      </div>
    );
  }

  const currentRole: Role = user?.role ?? "guest";

  if (!hasRole(currentRole, minRole)) {
    const meta = ROLE_META[minRole];
    return (
      <div className="mx-auto max-w-lg py-12">
        <GlassCard strong className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white">
            {minRole === "premium" ? (
              <Crown className="h-6 w-6" />
            ) : (
              <Lock className="h-6 w-6" />
            )}
          </div>
          <h2 className="text-xl font-semibold">
            {meta.label} Access Required
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {user
              ? `Your current plan is ${ROLE_META[currentRole].label}. Upgrade or sign in with a ${meta.label} demo account to unlock this workspace.`
              : "Sign in to access your personal LUMINA workspace."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={user ? "/settings" : "/login"}>
              <MagneticButton size="sm">
                {user ? "Manage Plan" : "Sign In"}
              </MagneticButton>
            </Link>
            <Link href="/dashboard">
              <MagneticButton variant="glass" size="sm">
                Back to Dashboard
              </MagneticButton>
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  return <>{children}</>;
}
