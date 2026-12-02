"use client";

import Link from "next/link";
import {
  Activity as ActivityIcon,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Circle,
  ListTodo,
  NotebookPen,
  Sparkles,
  Target,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { PageTransition } from "@/components/motion/PageTransition";
import { CircularProgress } from "@/components/shared/CircularProgress";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { formatRelative } from "@/utils/date";
import { cn } from "@/utils/cn";

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const hydrated = useAppStore((s) => s.hydrated);
  const tasks = useAppStore((s) => s.tasks);
  const goals = useAppStore((s) => s.goals);
  const notes = useAppStore((s) => s.notes);
  const activities = useAppStore((s) => s.activities);
  const updateTask = useAppStore((s) => s.updateTask);

  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const openTasks = tasks.filter((t) => t.status !== "done");
  const completionRate =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  if (!hydrated) {
    return (
      <div className="grid gap-5 md:grid-cols-3">
        <SkeletonLoader className="h-36" />
        <SkeletonLoader className="h-36" />
        <SkeletonLoader className="h-36" />
      </div>
    );
  }

  return (
    <PageTransition className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#00D4FF]">
            Workspace Overview
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {user?.name.split(" ")[0] ?? "Creator"}
          </h1>
        </div>
        <Link
          href="/ai"
          className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold hover:bg-foreground/10"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" />
          <span>Ask LUMINA AI</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Completion Rate",
            value: `${completionRate}%`,
            sub: `${completedTasks} of ${tasks.length} tasks`,
            color: "#00FFA3",
          },
          {
            label: "Open Tasks",
            value: String(openTasks.length),
            sub: "Ready for focus",
            color: "#7C3AED",
          },
          {
            label: "Active Goals",
            value: String(goals.length),
            sub: "Tracked with milestones",
            color: "#00D4FF",
          },
          {
            label: "Knowledge Notes",
            value: String(notes.length),
            sub: "Stored offline in Dexie",
            color: "#FFB649",
          },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p
              className="mt-1 text-2xl font-bold tabular-nums"
              style={{ color: stat.color }}
            >
              {stat.value}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">{stat.sub}</p>
          </GlassCard>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today Tasks */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ListTodo className="h-4 w-4 text-[#7C3AED]" />
              <h2 className="text-base font-semibold">Today&apos;s Tasks</h2>
            </div>
            <Link
              href="/tasks"
              className="text-xs font-medium text-[#00D4FF] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="space-y-2.5">
            {tasks.slice(0, 5).map((task) => {
              const done = task.status === "done";
              return (
                <button
                  key={task.id}
                  onClick={() =>
                    void updateTask(task.id, {
                      status: done ? "todo" : "done",
                    })
                  }
                  className="flex w-full items-center justify-between rounded-2xl border border-foreground/10 bg-foreground/5 px-3.5 py-2.5 text-left transition-colors hover:bg-foreground/10"
                >
                  <div className="flex items-center gap-3">
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00FFA3]" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                    <span
                      className={cn(
                        "text-sm font-medium",
                        done && "text-muted-foreground line-through"
                      )}
                    >
                      {task.title}
                    </span>
                  </div>
                  <span className="rounded-full bg-foreground/10 px-2 py-0.5 text-[10px] capitalize text-muted-foreground">
                    {task.priority}
                  </span>
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* AI Assistant Card */}
        <GlassCard strong className="flex flex-col justify-between">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white">
              <Bot className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold">AI Assistant</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Plan your deep-work blocks, break down goals into milestones, or
              summarize your notes.
            </p>
          </div>
          <Link
            href="/ai"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#00D4FF] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#7C3AED]/25"
          >
            <span>Open AI Workspace</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </GlassCard>

        {/* Goals Progress */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#00D4FF]" />
              <h2 className="text-base font-semibold">Goals Progress</h2>
            </div>
            <Link
              href="/goals"
              className="text-xs font-medium text-[#00D4FF] hover:underline"
            >
              Manage
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {goals.slice(0, 3).map((goal) => (
                <div
                  key={goal.id}
                  className="flex flex-col items-center rounded-2xl border border-foreground/10 bg-foreground/5 p-4 text-center"
                >
                  <CircularProgress value={goal.progress} color={goal.color} size={70} />
                  <p className="mt-3 text-xs font-semibold">{goal.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {goal.progress}% complete
                  </p>
                </div>
            ))}
          </div>
        </GlassCard>

        {/* Activity Feed */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <ActivityIcon className="h-4 w-4 text-[#00FFA3]" />
            <h2 className="text-base font-semibold">Activity Feed</h2>
          </div>
          <div className="space-y-3">
            {activities.slice(0, 4).map((act) => (
              <div key={act.id} className="text-xs">
                <p className="font-medium text-foreground">{act.title}</p>
                <p className="text-[11px] text-muted-foreground">
                  {formatRelative(act.createdAt)}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Notes */}
        <GlassCard className="lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <NotebookPen className="h-4 w-4 text-[#FFB649]" />
              <h2 className="text-base font-semibold">Recent Notes</h2>
            </div>
            <Link
              href="/notes"
              className="text-xs font-medium text-[#00D4FF] hover:underline"
            >
              Open Notes
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {notes.slice(0, 2).map((note) => (
              <Link
                key={note.id}
                href="/notes"
                className="rounded-2xl border border-foreground/10 bg-foreground/5 p-4 transition-colors hover:bg-foreground/10"
              >
                <p className="text-sm font-semibold">{note.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {note.plainText}
                </p>
              </Link>
            ))}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
