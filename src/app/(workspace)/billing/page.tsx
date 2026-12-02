"use client";

import Link from "next/link";
import { CreditCard, FileText } from "lucide-react";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { formatDate } from "@/utils/date";

export default function BillingPortalPage() {
  const currentPlan = useMonetizationStore((s) => s.currentPlan);
  const billingInterval = useMonetizationStore((s) => s.billingInterval);
  const invoices = useMonetizationStore((s) => s.invoices);
  const purchasedIds = useMonetizationStore((s) => s.purchasedIds);

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Customer Billing Portal</h1>
          <p className="text-xs text-muted-foreground">
            Manage subscriptions, invoices, usage & marketplace downloads
          </p>
        </div>
        <Link href="/pricing">
          <MagneticButton size="sm">
            <CreditCard className="h-4 w-4" />
            <span>Change Plan</span>
          </MagneticButton>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard>
          <p className="text-xs text-muted-foreground">Current Plan</p>
          <p className="mt-1 text-2xl font-bold uppercase text-[#00D4FF]">
            {currentPlan}
          </p>
          <p className="text-[11px] capitalize text-muted-foreground">
            {billingInterval} billing
          </p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground">Invoices</p>
          <p className="mt-1 text-2xl font-bold">{invoices.length}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground">Marketplace Assets</p>
          <p className="mt-1 text-2xl font-bold text-[#00FFA3]">
            {purchasedIds.length} owned
          </p>
        </GlassCard>
      </div>

      <GlassCard hover={false}>
        <div className="mb-3 flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#7C3AED]" />
          <h2 className="text-base font-semibold">Invoice History</h2>
        </div>
        <div className="space-y-2">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold uppercase">
                  {inv.planId} Plan · {inv.provider}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {inv.id} · {formatDate(inv.createdAt)}
                </p>
              </div>
              <span className="font-bold text-[#00FFA3]">
                ${inv.amount} {inv.currency} · {inv.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </PageTransition>
  );
}
