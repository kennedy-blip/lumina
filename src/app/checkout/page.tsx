"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, FileText, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import type { BillingInterval, BillingPlanId, Invoice, PaymentProviderId } from "@/types/monetization";
import { PAYMENT_PROVIDERS, PLANS, processCheckout } from "@/services/payments";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { cn } from "@/utils/cn";

export default function CheckoutPage() {
  const setPlan = useMonetizationStore((s) => s.setPlan);
  const addInvoice = useMonetizationStore((s) => s.addInvoice);

  const [planId, setPlanId] = useState<BillingPlanId>("pro");
  const [interval, setInterval] = useState<BillingInterval>("annual");
  const [provider, setProvider] = useState<PaymentProviderId>("stripe");
  const [processing, setProcessing] = useState(false);
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  const selectedPlan = PLANS.find((p) => p.id === planId) ?? PLANS[1];
  const total =
    interval === "annual"
      ? selectedPlan.annualPrice * 12
      : selectedPlan.monthlyPrice;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const inv = await processCheckout({ planId, interval, provider });
      setPlan(planId, interval);
      addInvoice(inv);
      setInvoice(inv);
      toast.success("Subscription activated!");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <PageTransition className="mx-auto max-w-2xl px-4 py-12">
      <GlassCard strong hover={false}>
        {invoice ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#00FFA3]" />
            <h1 className="text-2xl font-bold">Payment Successful</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Invoice <code>{invoice.id}</code> · ${invoice.amount} {invoice.currency} via{" "}
              <span className="uppercase">{invoice.provider}</span>
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/billing">
                <MagneticButton size="sm">
                  <FileText className="h-4 w-4" />
                  <span>View in Billing Portal</span>
                </MagneticButton>
              </Link>
              <Link href="/dashboard">
                <MagneticButton variant="glass" size="sm">
                  Go to Dashboard
                </MagneticButton>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">One-Page Checkout</h1>
              <p className="text-xs text-muted-foreground">
                Multi-provider payment abstraction · Instant invoice generation
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Plan</label>
                <select
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value as BillingPlanId)}
                  className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
                >
                  {PLANS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Billing Cycle</label>
                <select
                  value={interval}
                  onChange={(e) => setInterval(e.target.value as BillingInterval)}
                  className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
                >
                  <option value="annual">Annual (Save 20%)</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium">
                Select Payment Provider
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {PAYMENT_PROVIDERS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProvider(p.id)}
                    className={cn(
                      "rounded-2xl border p-3 text-left text-xs transition-colors",
                      provider === p.id
                        ? "border-[#7C3AED] bg-[#7C3AED]/15"
                        : "border-foreground/10 bg-foreground/5 hover:bg-foreground/10"
                    )}
                  >
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-[10px] text-muted-foreground">{p.region}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-3">
              <span className="text-xs text-muted-foreground">Total Due Today</span>
              <span className="text-xl font-bold">${total} USD</span>
            </div>

            <MagneticButton type="submit" disabled={processing} className="w-full">
              <CreditCard className="h-4 w-4" />
              <span>{processing ? "Processing..." : `Pay $${total} with ${provider.toUpperCase()}`}</span>
            </MagneticButton>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00FFA3]" />
              256-bit encrypted checkout · Cancel anytime
            </p>
          </form>
        )}
      </GlassCard>
    </PageTransition>
  );
}
