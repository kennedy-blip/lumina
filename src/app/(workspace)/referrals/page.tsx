"use client";

import { Copy, Gift, Trophy } from "lucide-react";
import { toast } from "sonner";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";

export default function ReferralsPage() {
  const code = useMonetizationStore((s) => s.referralCode);
  const clicks = useMonetizationStore((s) => s.referralClicks);
  const conversions = useMonetizationStore((s) => s.referralConversions);
  const earnings = useMonetizationStore((s) => s.referralEarnings);

  const copyLink = () => {
    void navigator.clipboard?.writeText(`https://lumina.app/?ref=${code}`);
    toast.success("Referral link copied!");
  };

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Referrals & Affiliate Center</h1>
        <p className="text-xs text-muted-foreground">
          Earn 25% recurring commission for every team you bring to LUMINA
        </p>
      </div>

      <GlassCard strong hover={false} className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white">
            <Gift className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Your Unique Referral Code</p>
            <p className="font-mono text-lg font-bold">{code}</p>
          </div>
        </div>
        <MagneticButton size="sm" onClick={copyLink}>
          <Copy className="h-4 w-4" />
          <span>Copy Invite Link</span>
        </MagneticButton>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard>
          <p className="text-xs text-muted-foreground">Link Clicks</p>
          <p className="mt-1 text-2xl font-bold">{clicks}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground">Conversions</p>
          <p className="mt-1 text-2xl font-bold text-[#00D4FF]">{conversions}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground">Total Commissions</p>
          <p className="mt-1 text-2xl font-bold text-[#00FFA3]">${earnings}</p>
        </GlassCard>
      </div>

      <GlassCard hover={false}>
        <div className="mb-3 flex items-center gap-2">
          <Trophy className="h-4 w-4 text-[#FFB649]" />
          <h2 className="text-base font-semibold">Affiliate Leaderboard</h2>
        </div>
        <div className="space-y-2 text-xs">
          {[
            { name: "Aria Chen", conversions: 28, earned: "$420" },
            { name: "Noah Vance", conversions: 19, earned: "$285" },
            { name: "Iris Okafor", conversions: 14, earned: "$210" },
          ].map((row, idx) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-2.5"
            >
              <span>
                #{idx + 1} <strong>{row.name}</strong>
              </span>
              <span className="text-muted-foreground">
                {row.conversions} conversions · <strong className="text-[#00FFA3]">{row.earned}</strong>
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </PageTransition>
  );
}
