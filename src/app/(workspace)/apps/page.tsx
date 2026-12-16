"use client";

import { Check, Plug } from "lucide-react";
import { toast } from "sonner";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { PageTransition } from "@/components/motion/PageTransition";

export default function AppStorePage() {
  const apps = useMonetizationStore((s) => s.apps);
  const toggleApp = useMonetizationStore((s) => s.toggleApp);

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">LUMINA App Store</h1>
        <p className="text-xs text-muted-foreground">
          Connect Google, Microsoft, Slack, GitHub, Notion, Discord, WhatsApp & Telegram
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <GlassCard key={app.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-foreground/10 px-2.5 py-0.5 text-[10px] font-medium">
                  {app.category}
                </span>
                {app.connected ? (
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[#00FFA3]">
                    <Check className="h-3.5 w-3.5" />
                    Connected
                  </span>
                ) : null}
              </div>
              <h2 className="mt-3 text-base font-semibold">{app.name}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{app.description}</p>
            </div>

            <button
              onClick={() => {
                toggleApp(app.id);
                toast.success(
                  app.connected ? `Disconnected ${app.name}` : `Connected ${app.name}`
                );
              }}
              className="glass-pill mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-2 text-xs font-semibold hover:bg-foreground/10"
            >
              <Plug className="h-3.5 w-3.5" />
              <span>{app.connected ? "Disconnect" : "Connect"}</span>
            </button>
          </GlassCard>
        ))}
      </div>
    </PageTransition>
  );
}
