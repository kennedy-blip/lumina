import type { BillingInterval, BillingPlanId, Invoice, PaymentProviderId, PlanDefinition } from "@/types/monetization";
import { createId } from "@/utils/id";
import { nowISO } from "@/utils/date";

export const PLANS: PlanDefinition[] = [
  {
    id: "free",
    name: "FREE",
    tagline: "For individuals getting started",
    monthlyPrice: 0,
    annualPrice: 0,
    features: ["5 Projects", "100 Tasks", "Basic AI", "Basic Storage"],
  },
  {
    id: "pro",
    name: "PRO",
    tagline: "For power users & creators",
    monthlyPrice: 15,
    annualPrice: 12,
    highlight: true,
    features: [
      "Unlimited Projects",
      "Advanced AI",
      "Custom Themes",
      "File Storage",
      "Analytics",
    ],
  },
  {
    id: "business",
    name: "BUSINESS",
    tagline: "For collaborative teams",
    monthlyPrice: 39,
    annualPrice: 32,
    features: [
      "Organizations",
      "Team Management",
      "Advanced Automations",
      "Analytics Center",
      "Priority Support",
    ],
  },
  {
    id: "enterprise",
    name: "ENTERPRISE",
    tagline: "For scale, security & white-label",
    monthlyPrice: 99,
    annualPrice: 79,
    features: [
      "Unlimited Everything",
      "Audit Logs",
      "Advanced Security",
      "Custom Branding",
      "Dedicated AI Agents",
    ],
  },
];

export const PAYMENT_PROVIDERS: {
  id: PaymentProviderId;
  name: string;
  region: string;
}[] = [
  { id: "stripe", name: "Stripe", region: "Global Cards & Apple Pay" },
  { id: "paypal", name: "PayPal", region: "Global Wallet" },
  { id: "mpesa", name: "M-Pesa", region: "East Africa Mobile Money" },
  { id: "flutterwave", name: "Flutterwave", region: "Pan-African Payments" },
  { id: "paddle", name: "Paddle", region: "Global SaaS MoR" },
];

export async function processCheckout(params: {
  planId: BillingPlanId;
  interval: BillingInterval;
  provider: PaymentProviderId;
}): Promise<Invoice> {
  await new Promise((r) => setTimeout(r, 600));
  const plan = PLANS.find((p) => p.id === params.planId) ?? PLANS[1];
  const amount =
    params.interval === "annual" ? plan.annualPrice * 12 : plan.monthlyPrice;

  return {
    id: createId("inv"),
    planId: params.planId,
    amount,
    currency: "USD",
    provider: params.provider,
    status: "paid",
    createdAt: nowISO(),
  };
}
