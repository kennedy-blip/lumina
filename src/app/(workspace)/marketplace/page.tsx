"use client";

import { useState } from "react";
import { Download, Search, Star, X } from "lucide-react";
import { toast } from "sonner";
import type { MarketplaceProduct } from "@/types/monetization";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { cn } from "@/utils/cn";

export default function MarketplacePage() {
  const products = useMonetizationStore((s) => s.products);
  const purchasedIds = useMonetizationStore((s) => s.purchasedIds);
  const purchaseProduct = useMonetizationStore((s) => s.purchaseProduct);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<MarketplaceProduct | null>(null);

  const filtered = products.filter((p) => {
    const matchSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "all" || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">LUMINA Marketplace</h1>
          <p className="text-xs text-muted-foreground">
            Templates, AI Agents, Workflow Packs, Themes & Project Kits
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search marketplace..."
            className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 py-2 pl-9 pr-3 text-xs outline-none focus:border-[#7C3AED]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[
          "all",
          "templates",
          "ai_agents",
          "workflow_packs",
          "themes",
          "project_kits",
          "automation_packs",
        ].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-full px-3 py-1 text-[11px] font-medium capitalize",
              category === cat
                ? "bg-[#7C3AED]/25 text-foreground"
                : "bg-foreground/5 text-muted-foreground hover:text-foreground"
            )}
          >
            {cat.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const owned = purchasedIds.includes(p.id);
          return (
            <GlassCard key={p.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="rounded-full bg-foreground/10 px-2.5 py-0.5 capitalize">
                    {p.category.replace("_", " ")}
                  </span>
                  <span className="flex items-center gap-1 text-[#FFB649]">
                    <Star className="h-3 w-3 fill-[#FFB649]" />
                    {p.rating}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-semibold">{p.title}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{p.description}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-foreground/10 pt-3">
                <div>
                  <p className="text-sm font-bold">${p.price}</p>
                  <p className="text-[10px] text-muted-foreground">
                    by {p.creatorName} · {p.downloads} downloads
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelected(p)}
                    className="glass-pill rounded-full px-3 py-1.5 text-xs font-medium"
                  >
                    Details
                  </button>
                  <MagneticButton
                    size="sm"
                    onClick={() => {
                      purchaseProduct(p.id);
                      toast.success(owned ? "Downloaded!" : `Purchased ${p.title}`);
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{owned ? "Install" : "Buy"}</span>
                  </MagneticButton>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <GlassCard
            strong
            hover={false}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg space-y-4"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground hover:bg-foreground/10"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 className="text-xl font-bold">{selected.title}</h2>
            <p className="text-xs text-muted-foreground">
              v{selected.version} · Created by {selected.creatorName}
            </p>
            <p className="text-sm">{selected.description}</p>
            {selected.faqs.length > 0 ? (
              <div className="space-y-2 border-t border-foreground/10 pt-3">
                <p className="text-xs font-semibold">FAQs</p>
                {selected.faqs.map((f) => (
                  <div key={f.q} className="text-xs">
                    <p className="font-medium">{f.q}</p>
                    <p className="text-muted-foreground">{f.a}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </GlassCard>
        </div>
      ) : null}
    </PageTransition>
  );
}
