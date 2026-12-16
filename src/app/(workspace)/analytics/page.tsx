"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useSaaSStore } from "@/store/useSaaSStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { PageTransition } from "@/components/motion/PageTransition";
import { CircularProgress } from "@/components/shared/CircularProgress";

export default function AnalyticsPage() {
  const tasks = useAppStore((s) => s.tasks);
  const goals = useAppStore((s) => s.goals);
  const kanbanCards = useSaaSStore((s) => s.kanbanCards);

  const doneCount = tasks.filter((t) => t.status === "done").length;
  const taskRate = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  const avgGoal =
    goals.length > 0
      ? Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / goals.length)
      : 0;

  const weeklyBars = [62, 74, 68, 85, 91, 78, 94];

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Executive Analytics</h1>
        <p className="text-xs text-muted-foreground">
          Productivity, task completion, team performance & workspace growth
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Productivity Index", value: "94%", color: "#00FFA3" },
          { label: "Task Completion", value: `${taskRate}%`, color: "#7C3AED" },
          { label: "Goals Success Rate", value: `${avgGoal}%`, color: "#00D4FF" },
          { label: "Active Board Cards", value: String(kanbanCards.length), color: "#FFB649" },
        ].map((m) => (
          <GlassCard key={m.label}>
            <p className="text-xs text-muted-foreground">{m.label}</p>
            <p className="mt-1 text-3xl font-bold tabular-nums" style={{ color: m.color }}>
              {m.value}
            </p>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#00D4FF]" />
              <h2 className="text-base font-semibold">Weekly Team Velocity</h2>
            </div>
            <span className="flex items-center gap-1 text-xs text-[#00FFA3]">
              <TrendingUp className="h-3.5 w-3.5" />
              +18% vs last week
            </span>
          </div>
          <div className="flex h-48 items-end justify-between gap-3 pt-4">
            {weeklyBars.map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ delay: idx * 0.06, type: "spring", stiffness: 200, damping: 20 }}
                  className="w-full rounded-t-xl bg-gradient-to-t from-[#7C3AED] to-[#00D4FF]"
                />
                <span className="text-[10px] text-muted-foreground">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx]}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center text-center">
          <CircularProgress value={avgGoal} color="#00FFA3" size={120} strokeWidth={10} />
          <h3 className="mt-4 text-base font-semibold">Workspace Growth</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            On track for Q4 objectives across all active organizations.
          </p>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
