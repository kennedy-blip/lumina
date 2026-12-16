"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { CircularProgress } from "@/components/shared/CircularProgress";

export default function GoalsPage() {
  const goals = useAppStore((s) => s.goals);
  const createGoal = useAppStore((s) => s.createGoal);
  const updateGoal = useAppStore((s) => s.updateGoal);
  const deleteGoal = useAppStore((s) => s.deleteGoal);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("career");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await createGoal({
      title,
      progress: 0,
      category,
    });
    setTitle("");
    toast.success("Goal created");
  };

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Goals & Milestones</h1>
        <p className="text-xs text-muted-foreground">
          Track measurable outcomes with animated progress rings
        </p>
      </div>

      <GlassCard hover={false}>
        <form onSubmit={handleCreate} className="flex flex-wrap gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New goal title..."
            className="min-w-[200px] flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED]"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
          >
            <option value="career">Career</option>
            <option value="health">Health</option>
            <option value="learning">Learning</option>
            <option value="finance">Finance</option>
            <option value="personal">Personal</option>
          </select>
          <MagneticButton type="submit">
            <Plus className="h-4 w-4" />
            <span>Add Goal</span>
          </MagneticButton>
        </form>
      </GlassCard>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => (
          <GlassCard key={goal.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="rounded-full bg-foreground/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">
                    {goal.category}
                  </span>
                  <h2 className="mt-2 text-base font-semibold">{goal.title}</h2>
                </div>
                <button
                  onClick={() => {
                    void deleteGoal(goal.id);
                    toast.success("Goal removed");
                  }}
                  className="rounded-xl p-1.5 text-muted-foreground hover:bg-[#FF4D6D]/15 hover:text-[#FF4D6D]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="my-5 flex items-center gap-5">
                <CircularProgress value={goal.progress} color={goal.color} size={84} />
                <div className="space-y-2">
                  <p className="text-sm font-semibold tabular-nums">
                    {goal.progress}% complete
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        void updateGoal(goal.id, {
                          progress: Math.max(0, goal.progress - 10),
                        })
                      }
                      className="glass-pill rounded-full p-1.5 hover:bg-foreground/10"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        void updateGoal(goal.id, {
                          progress: Math.min(100, goal.progress + 10),
                        })
                      }
                      className="glass-pill rounded-full p-1.5 hover:bg-foreground/10"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {goal.milestones.length > 0 ? (
                <div className="space-y-1.5 border-t border-foreground/10 pt-3">
                  {goal.milestones.map((m) => (
                    <button
                      key={m.id}
                      onClick={() =>
                        void updateGoal(goal.id, {
                          milestones: goal.milestones.map((item) =>
                            item.id === m.id
                              ? { ...item, done: !item.done }
                              : item
                          ),
                        })
                      }
                      className="flex w-full items-center gap-2 text-left text-xs text-muted-foreground hover:text-foreground"
                    >
                      {m.done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00FFA3]" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span className={m.done ? "line-through" : ""}>
                        {m.title}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </GlassCard>
        ))}
      </div>
    </PageTransition>
  );
}
