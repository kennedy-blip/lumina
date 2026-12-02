"use client";

import { useState } from "react";
import { Play, Plus, Redo2, Undo2, Zap, ZoomIn, ZoomOut } from "lucide-react";
import { toast } from "sonner";
import { useMonetizationStore } from "@/store/useMonetizationStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";

export default function AutomationsPage() {
  const nodes = useMonetizationStore((s) => s.nodes);
  const edges = useMonetizationStore((s) => s.edges);
  const automationRuns = useMonetizationStore((s) => s.automationRuns);
  const addWorkflowNode = useMonetizationStore((s) => s.addWorkflowNode);
  const undoWorkflow = useMonetizationStore((s) => s.undoWorkflow);
  const redoWorkflow = useMonetizationStore((s) => s.redoWorkflow);
  const runWorkflowTest = useMonetizationStore((s) => s.runWorkflowTest);

  const [zoom, setZoom] = useState(1);

  return (
    <PageTransition className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Workflow Automation Builder</h1>
          <p className="text-xs text-muted-foreground">
            Visual AI Automation Hub · {automationRuns} total runs
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={undoWorkflow} className="glass-pill rounded-full p-2" title="Undo">
            <Undo2 className="h-4 w-4" />
          </button>
          <button onClick={redoWorkflow} className="glass-pill rounded-full p-2" title="Redo">
            <Redo2 className="h-4 w-4" />
          </button>
          <button onClick={() => setZoom((z) => Math.max(0.7, z - 0.1))} className="glass-pill rounded-full p-2">
            <ZoomOut className="h-4 w-4" />
          </button>
          <button onClick={() => setZoom((z) => Math.min(1.3, z + 0.1))} className="glass-pill rounded-full p-2">
            <ZoomIn className="h-4 w-4" />
          </button>
          <MagneticButton
            size="sm"
            onClick={() => {
              runWorkflowTest();
              toast.success("Workflow executed successfully!");
            }}
          >
            <Play className="h-3.5 w-3.5" />
            <span>Test Run</span>
          </MagneticButton>
        </div>
      </div>

      {/* Add Nodes */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => addWorkflowNode("trigger", "goal_completed", "When Goal Completed")}
          className="glass-pill flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
        >
          <Plus className="h-3.5 w-3.5 text-[#00D4FF]" />
          Add Trigger
        </button>
        <button
          onClick={() => addWorkflowNode("action", "create_task", "Create Follow-up Task")}
          className="glass-pill flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
        >
          <Plus className="h-3.5 w-3.5 text-[#7C3AED]" />
          Add Action
        </button>
      </div>

      {/* Canvas */}
      <GlassCard hover={false} className="relative h-[420px] overflow-auto">
        <div
          style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
          className="relative h-full min-w-[780px] transition-transform"
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full">
            {edges.map((e) => {
              const from = nodes.find((n) => n.id === e.from);
              const to = nodes.find((n) => n.id === e.to);
              if (!from || !to) return null;
              return (
                <line
                  key={e.id}
                  x1={from.x + 180}
                  y1={from.y + 34}
                  x2={to.x}
                  y2={to.y + 34}
                  stroke="#00D4FF"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
              );
            })}
          </svg>

          {nodes.map((node) => (
            <div
              key={node.id}
              style={{ left: node.x, top: node.y }}
              className="glass-strong absolute w-48 rounded-2xl p-3 shadow-xl"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#00D4FF]">
                <Zap className="h-3 w-3" />
                {node.kind}
              </div>
              <p className="mt-1 text-xs font-semibold">{node.label}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </PageTransition>
  );
}
