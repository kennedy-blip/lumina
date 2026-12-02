"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Calendar,
  CheckCircle2,
  Circle,
  GripVertical,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import type { Priority, Task } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { formatDate } from "@/utils/date";
import { cn } from "@/utils/cn";

function SortableTaskRow({
  task,
  onToggle,
  onDelete,
}: {
  task: Task;
  onToggle: (t: Task) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const done = task.status === "done";

  const priorityColor: Record<Priority, string> = {
    low: "text-muted-foreground bg-foreground/10",
    medium: "text-[#00D4FF] bg-[#00D4FF]/15",
    high: "text-[#FFB649] bg-[#FFB649]/15",
    urgent: "text-[#FF4D6D] bg-[#FF4D6D]/15",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          {...attributes}
          {...listeners}
          aria-label="Drag task"
          className="cursor-grab text-muted-foreground hover:text-foreground active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <button onClick={() => onToggle(task)} className="shrink-0">
          {done ? (
            <CheckCircle2 className="h-5 w-5 text-[#00FFA3]" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground hover:text-foreground" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "truncate text-sm font-medium",
              done && "text-muted-foreground line-through"
            )}
          >
            {task.title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
            {task.dueDate ? (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(task.dueDate)}
              </span>
            ) : null}
            {task.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-foreground/10 px-2 py-0.5 text-[10px]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize",
            priorityColor[task.priority]
          )}
        >
          {task.priority}
        </span>
        <button
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          className="rounded-xl p-1.5 text-muted-foreground hover:bg-[#FF4D6D]/15 hover:text-[#FF4D6D]"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function TasksPage() {
  const tasks = useAppStore((s) => s.tasks);
  const createTask = useAppStore((s) => s.createTask);
  const updateTask = useAppStore((s) => s.updateTask);
  const deleteTask = useAppStore((s) => s.deleteTask);
  const reorderTasks = useAppStore((s) => s.reorderTasks);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState<"all" | "open" | "done">("all");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const filtered = tasks.filter((t) => {
    if (filter === "open") return t.status !== "done";
    if (filter === "done") return t.status === "done";
    return true;
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await createTask({
      title,
      priority,
      dueDate: dueDate || null,
      tags: ["focus"],
    });
    setTitle("");
    setDueDate("");
    toast.success("Task saved offline");
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = tasks.findIndex((t) => t.id === active.id);
    const newIndex = tasks.findIndex((t) => t.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    const moved = arrayMove(tasks, oldIndex, newIndex).map((t) => t.id);
    void reorderTasks(moved);
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Task Manager</h1>
          <p className="text-xs text-muted-foreground">
            Drag to reorder · Saved instantaneously in IndexedDB
          </p>
        </div>

        <div className="glass-pill inline-flex rounded-full p-1">
          {(["all", "open", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                filter === f
                  ? "bg-foreground/15 text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Add Task */}
      <GlassCard hover={false}>
        <form onSubmit={handleCreate} className="flex flex-wrap gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="min-w-[200px] flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED]"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2.5 text-xs outline-none"
          />
          <MagneticButton type="submit" size="md">
            <Plus className="h-4 w-4" />
            <span>Add Task</span>
          </MagneticButton>
        </form>
      </GlassCard>

      {/* Task List */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filtered.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2.5">
            {filtered.length === 0 ? (
              <GlassCard hover={false} className="py-10 text-center text-xs text-muted-foreground">
                No tasks match this filter.
              </GlassCard>
            ) : (
              filtered.map((task) => (
                <SortableTaskRow
                  key={task.id}
                  task={task}
                  onToggle={(t) =>
                    void updateTask(t.id, {
                      status: t.status === "done" ? "todo" : "done",
                    })
                  }
                  onDelete={(id) => {
                    void deleteTask(id);
                    toast.success("Task deleted");
                  }}
                />
              ))
            )}
          </div>
        </SortableContext>
      </DndContext>
    </PageTransition>
  );
}
