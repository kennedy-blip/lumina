"use client";

import { useState } from "react";
import { Eye, FileText, Folder, LayoutGrid, List, Upload } from "lucide-react";
import { toast } from "sonner";
import { useSaaSStore } from "@/store/useSaaSStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { formatBytes } from "@/utils/format";

export default function FilesPage() {
  const files = useSaaSStore((s) => s.files);
  const addFile = useSaaSStore((s) => s.addFile);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [previewName, setPreviewName] = useState<string | null>(null);

  const handleUpload = () => {
    const name = `Workspace-Asset-${files.length + 1}.pdf`;
    addFile(name, "Uploads", 1_240_000);
    toast.success(`Uploaded ${name}`);
  };

  return (
    <PageTransition className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">File Manager</h1>
          <p className="text-xs text-muted-foreground">
            Workspace files, folders & instant preview
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="glass-pill inline-flex rounded-full p-1">
            <button
              onClick={() => setView("grid")}
              className={`rounded-full p-1.5 ${view === "grid" ? "bg-foreground/15" : ""}`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`rounded-full p-1.5 ${view === "list" ? "bg-foreground/15" : ""}`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
          <MagneticButton size="sm" onClick={handleUpload}>
            <Upload className="h-4 w-4" />
            <span>Upload</span>
          </MagneticButton>
        </div>
      </div>

      {previewName ? (
        <GlassCard strong hover={false} className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs">
            <Eye className="h-4 w-4 text-[#00D4FF]" />
            <span>Previewing: <strong>{previewName}</strong></span>
          </div>
          <button
            onClick={() => setPreviewName(null)}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Close
          </button>
        </GlassCard>
      ) : null}

      <div className={view === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-2.5"}>
        {files.map((f) => (
          <GlassCard key={f.id} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#7C3AED]/20 text-[#00D4FF]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold">{f.name}</p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <Folder className="h-3 w-3" />
                  {f.folder} · {formatBytes(f.sizeBytes)}
                </p>
              </div>
            </div>
            <button
              onClick={() => setPreviewName(f.name)}
              className="glass-pill rounded-full px-3 py-1 text-[11px] font-medium"
            >
              Preview
            </button>
          </GlassCard>
        ))}
      </div>
    </PageTransition>
  );
}
