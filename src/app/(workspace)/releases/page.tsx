"use client";

import { CheckCircle2, Download, Smartphone } from "lucide-react";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { useApkDownload } from "@/components/shared/ApkDownloadButton";

const RELEASES = [
  {
    version: "v1.0.0",
    size: "14.2 MB",
    releasedAt: "2026-12-02",
    notes: [
      "Offline-first IndexedDB storage with background sync queue",
      "Mesh Gradient Engine 2.0 & 60fps glassmorphic UI",
      "Multi-AI Workspace, Projects Kanban & Team Chat",
    ],
  },
];

export default function ReleasesPage() {
  const { triggerDownload, checking } = useApkDownload();

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">APK Distribution Center</h1>
        <p className="text-xs text-muted-foreground">
          Native Android builds via Capacitor · OTA update ready
        </p>
      </div>

      {RELEASES.map((rel) => (
        <GlassCard key={rel.version} strong className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white">
                <Smartphone className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold">LUMINA Android {rel.version}</h2>
                <p className="text-xs text-muted-foreground">
                  Size: {rel.size} · Released {rel.releasedAt}
                </p>
              </div>
            </div>
            <MagneticButton onClick={() => void triggerDownload()} disabled={checking}>
              <Download className="h-4 w-4" />
              <span>{checking ? "Checking..." : "Download APK"}</span>
            </MagneticButton>
          </div>

          <div className="space-y-1.5 border-t border-foreground/10 pt-3">
            {rel.notes.map((n) => (
              <div key={n} className="flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#00FFA3]" />
                <span>{n}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      ))}
    </PageTransition>
  );
}
