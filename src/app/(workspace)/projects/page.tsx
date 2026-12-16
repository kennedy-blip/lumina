"use client";

import { useState } from "react";
import { Calendar, Columns3, List, Plus, Timer } from "lucide-react";
import { toast } from "sonner";
import type { KanbanColumnId } from "@/types/saas";
import { useSaaSStore } from "@/store/useSaaSStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { LiveCursors } from "@/components/realtime/LiveCursors";
import { cn } from "@/utils/cn";

const COLUMNS: { id: KanbanColumnId; label: string; color: string }[] = [
  { id: "backlog", label: "Backlog", color: "#94A3B8" },
  { id: "todo", label: "Todo", color: "#00D4FF" },
  { id: "in_progress", label: "In Progress", color: "#7C3AED" },
  { id: "review", label: "Review", color: "#FFB649" },
  { id: "done", label: "Done", color: "#00FFA3" },
];

export default function ProjectsPage() {
  const kanbanCards = useSaaSStore((s) => s.kanbanCards);
  const moveKanbanCard = useSaaSStore((s) => s.moveKanbanCard);
  const addKanbanCard = useSaaSStore((s) => s.addKanbanCard);

  const [view, setView] = useState<"board" | "list" | "calendar" | "timeline">("board");
  const [title, setTitle] = useState("");
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addKanbanCard(title, "todo", "medium");
    setTitle("");
    toast.success("Card added to Todo");
  };

  return (
    <PageTransition className="space-y-5">
      <LiveCursors />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects & Kanban</h1>
          <p className="text-xs text-muted-foreground">
            Drag cards across columns · Live collaboration ready
          </p>
        </div>

        <div className="glass-pill inline-flex rounded-full p-1">
          {[
            { id: "board", label: "Board", icon: Columns3 },
            { id: "list", label: "List", icon: List },
            { id: "calendar", label: "Calendar", icon: Calendar },
            { id: "timeline", label: "Timeline", icon: Timer },
          ].map((v) => {
            const Icon = v.icon;
            return (
              <button
                key={v.id}
                onClick={() => setView(v.id as typeof view)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  view === v.id
                    ? "bg-foreground/15 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{v.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <GlassCard hover={false}>
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add card to project board..."
            className="flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
          />
          <MagneticButton type="submit" size="sm">
            <Plus className="h-4 w-4" />
            <span>Add Card</span>
          </MagneticButton>
        </form>
      </GlassCard>

      {view === "board" ? (
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">
          {COLUMNS.map((col) => {
            const cards = kanbanCards.filter((c) => c.column === col.id);
            return (
              <div
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggingId) {
                    moveKanbanCard(draggingId, col.id);
                    setDraggingId(null);
                  }
                }}
                className="glass flex min-h-[340px] flex-col rounded-glass p-3"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: col.color }}
                    />
                    <span className="text-xs font-semibold">{col.label}</span>
                  </div>
                  <span className="rounded-full bg-foreground/10 px-2 py-0.5 text-[10px]">
                    {cards.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      draggable
                      onDragStart={() => setDraggingId(card.id)}
                      className="cursor-grab rounded-2xl border border-foreground/10 bg-foreground/5 p-3 transition-colors hover:bg-foreground/10 active:cursor-grabbing"
                    >
                      <p className="text-xs font-semibold">{card.title}</p>
                      {card.description ? (
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {card.description}
                        </p>
                      ) : null}
                      <div className="mt-2.5 flex items-center justify-between text-[10px] text-muted-foreground">
                        <span>{card.assigneeName}</span>
                        <span className="rounded-full bg-foreground/10 px-2 py-0.5 capitalize">
                          {card.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <GlassCard hover={false} className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {view} View
          </p>
          {kanbanCards.map((card) => (
            <div
              key={card.id}
              className="flex items-center justify-between rounded-2xl border border-foreground/10 bg-foreground/5 px-4 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold">{card.title}</p>
                <p className="text-[11px] text-muted-foreground">
                  {card.assigneeName}
                </p>
              </div>
              <span className="rounded-full bg-foreground/10 px-2.5 py-0.5 capitalize">
                {card.column.replace("_", " ")}
              </span>
            </div>
          ))}
        </GlassCard>
      )}
    </PageTransition>
  );
}
