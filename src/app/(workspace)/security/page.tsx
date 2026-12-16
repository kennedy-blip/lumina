"use client";

import { KeyRound, Palette, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { PageTransition } from "@/components/motion/PageTransition";
import { CircularProgress } from "@/components/shared/CircularProgress";

export default function SecurityCenterPage() {
  const twoFactorEnabled = useMonetizationStore((s) => s.twoFactorEnabled);
  const toggleTwoFactor = useMonetizationStore((s) => s.toggleTwoFactor);
  const sessions = useMonetizationStore((s) => s.sessions);
  const revokeSession = useMonetizationStore((s) => s.revokeSession);
  const whiteLabel = useMonetizationStore((s) => s.whiteLabel);
  const updateWhiteLabel = useMonetizationStore((s) => s.updateWhiteLabel);

  const score = twoFactorEnabled ? 96 : 68;

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Security & White-Label Center</h1>
        <p className="text-xs text-muted-foreground">
          2FA, device sessions, access policies & enterprise branding
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard hover={false} className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#00FFA3]" />
              <h2 className="text-base font-semibold">Security Score</h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Two-Factor Authentication (2FA) is{" "}
              <strong>{twoFactorEnabled ? "Enabled" : "Disabled"}</strong>
            </p>
            <button
              onClick={() => {
                toggleTwoFactor();
                toast.success("2FA setting updated");
              }}
              className="glass-pill mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
            >
              <KeyRound className="h-3.5 w-3.5" />
              {twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
            </button>
          </div>
          <CircularProgress value={score} color="#00FFA3" size={90} />
        </GlassCard>

        <GlassCard hover={false} className="space-y-3">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-[#00D4FF]" />
            <h2 className="text-base font-semibold">Active Device Sessions</h2>
          </div>
          {sessions.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-2xl border border-foreground/10 bg-foreground/5 px-3.5 py-2 text-xs"
            >
              <div>
                <p className="font-semibold">{s.device}</p>
                <p className="text-[11px] text-muted-foreground">
                  {s.location} · {s.lastActive}
                </p>
              </div>
              {!s.current ? (
                <button
                  onClick={() => {
                    revokeSession(s.id);
                    toast.success("Session revoked");
                  }}
                  className="text-[#FF4D6D] hover:underline"
                >
                  Revoke
                </button>
              ) : (
                <span className="text-[#00FFA3]">Current</span>
              )}
            </div>
          ))}
        </GlassCard>

        <GlassCard hover={false} className="space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-[#7C3AED]" />
            <h2 className="text-base font-semibold">Enterprise White-Label Branding</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={whiteLabel.brandName}
              onChange={(e) => updateWhiteLabel({ brandName: e.target.value })}
              placeholder="Brand Name"
              className="rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-xs outline-none"
            />
            <input
              type="text"
              value={whiteLabel.customDomain}
              onChange={(e) => updateWhiteLabel({ customDomain: e.target.value })}
              placeholder="Custom Domain"
              className="rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-xs outline-none"
            />
            <input
              type="color"
              value={whiteLabel.primaryColor}
              onChange={(e) => updateWhiteLabel({ primaryColor: e.target.value })}
              className="h-9 w-full cursor-pointer rounded-2xl border border-foreground/15 bg-foreground/5 px-2"
            />
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
