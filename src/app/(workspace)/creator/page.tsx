"use client";

import { useState } from "react";
import { DollarSign, Plus, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import type { MarketplaceCategory } from "@/types/monetization";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";

export default function CreatorStudioPage() {
  const products = useMonetizationStore((s) => s.products);
  const publishProduct = useMonetizationStore((s) => s.publishProduct);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<MarketplaceCategory>("templates");
  const [price, setPrice] = useState(29);

  const totalRevenue = products.reduce(
    (acc, p) => acc + p.price * Math.round(p.downloads * 0.15),
    0
  );

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    publishProduct({ title, description, category, price: Number(price) || 19 });
    setTitle("");
    setDescription("");
    toast.success("Asset published to Marketplace!");
  };

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Creator Studio</h1>
        <p className="text-xs text-muted-foreground">
          Publish templates, AI agents & themes · Track revenue & payouts
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard>
          <p className="text-xs text-muted-foreground">Estimated Revenue</p>
          <p className="mt-1 flex items-center gap-1 text-2xl font-bold text-[#00FFA3]">
            <DollarSign className="h-5 w-5" />
            {totalRevenue.toLocaleString()}
          </p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground">Published Assets</p>
          <p className="mt-1 text-2xl font-bold text-[#00D4FF]">{products.length}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground">Payout Status</p>
          <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-[#7C3AED]">
            <TrendingUp className="h-4 w-4" />
            Ready for Stripe / M-Pesa
          </p>
        </GlassCard>
      </div>

      <GlassCard hover={false}>
        <h2 className="mb-4 text-base font-semibold">Publish New Asset</h2>
        <form onSubmit={handlePublish} className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Asset title..."
            className="rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED]"
          />
          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MarketplaceCategory)}
              className="flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
            >
              <option value="templates">Templates</option>
              <option value="ai_agents">AI Agents</option>
              <option value="workflow_packs">Workflow Packs</option>
              <option value="themes">Themes</option>
              <option value="project_kits">Project Kits</option>
            </select>
            <input
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-24 rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
            />
          </div>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description..."
            className="rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED] sm:col-span-2"
          />
          <MagneticButton type="submit" className="sm:col-span-2">
            <Plus className="h-4 w-4" />
            <span>Publish to Marketplace</span>
          </MagneticButton>
        </form>
      </GlassCard>
    </PageTransition>
  );
}
