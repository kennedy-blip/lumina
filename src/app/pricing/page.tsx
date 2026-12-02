"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, Check, Sparkles } from "lucide-react";
import { PLANS } from "@/services/payments";
import type { BillingInterval } from "@/types/monetization";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { cn } from "@/utils/cn";

export default function PricingPage() {
  const [interval, setInterval] = useState<BillingInterval>("annual");
  const [teamSize, setTeamSize] = useState(10);
  const hoursSavedPerPerson = 6;
  const hourlyRate = 45;
  const monthlyROI = teamSize * hoursSavedPerPerson * 4 * hourlyRate;

  return (
    <PageTransition className="mx-auto max-w-6xl space-y-10 px-4 py-10 md:px-8">
      <div className="text-center">
        <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[#00D4FF]">
          <Sparkles className="h-3.5 w-3.5" />
          Transparent SaaS Pricing
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Scale Your Workspace
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Save 20% with annual billing across Pro, Business, and Enterprise.
        </p>

        <div className="glass-pill mt-6 inline-flex rounded-full p-1">
          {(["monthly", "annual"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setInterval(mode)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors",
                interval === mode
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#00D4FF] text-white"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {mode} {mode === "annual" ? "(-20%)" : ""}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Plan Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => {
          const price =
            interval === "annual" ? plan.annualPrice : plan.monthlyPrice;
          return (
            <GlassCard
              key={plan.id}
              strong={plan.highlight}
              className={cn(
                "flex flex-col justify-between",
                plan.highlight && "ring-1 ring-[#7C3AED]/60"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold tracking-wider">{plan.name}</h2>
                  {plan.highlight ? (
                    <span className="rounded-full bg-[#7C3AED]/25 px-2 py-0.5 text-[10px] font-semibold text-[#00D4FF]">
                      POPULAR
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-3xl font-bold">
                  ${price}
                  <span className="text-xs font-normal text-muted-foreground">
                    /mo
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{plan.tagline}</p>

                <ul className="mt-5 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#00FFA3]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/checkout?plan=${plan.id}&interval=${interval}`}
                className="mt-6 block"
              >
                <MagneticButton
                  variant={plan.highlight ? "primary" : "glass"}
                  size="sm"
                  className="w-full"
                >
                  {plan.id === "free" ? "Start Free" : `Choose ${plan.name}`}
                </MagneticButton>
              </Link>
            </GlassCard>
          );
        })}
      </div>

      {/* ROI & Savings Calculator */}
      <GlassCard strong hover={false} className="grid gap-6 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Calculator className="h-4 w-4 text-[#00D4FF]" />
            <span>ROI & Savings Calculator</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Estimate monthly productivity value unlocked with LUMINA AI & Automations.
          </p>
          <div className="mt-4">
            <label className="text-xs font-medium">
              Team Size: <strong>{teamSize} members</strong>
            </label>
            <input
              type="range"
              min={1}
              max={100}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="mt-2 w-full accent-[#7C3AED]"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-2xl border border-foreground/10 bg-foreground/5 p-5 text-center">
          <p className="text-xs text-muted-foreground">Estimated Monthly Value</p>
          <p className="mt-1 text-3xl font-bold text-[#00FFA3]">
            ${monthlyROI.toLocaleString()}/mo
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Based on {hoursSavedPerPerson} hrs/wk saved per member
          </p>
        </div>
      </GlassCard>
    </PageTransition>
  );
}
