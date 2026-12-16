"use client";

import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Pin, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { cn } from "@/utils/cn";

export default function NotesPage() {
  const notes = useAppStore((s) => s.notes);
  const createNote = useAppStore((s) => s.createNote);
  const updateNote = useAppStore((s) => s.updateNote);
  const deleteNote = useAppStore((s) => s.deleteNote);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const activeNote =
    notes.find((n) => n.id === selectedId) ?? notes[0] ?? null;

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Write your thoughts, architecture specs, or daily journal...",
      }),
    ],
    content: activeNote?.content ?? "<p></p>",
    immediatelyRender: false,
    onUpdate: ({ editor: ed }) => {
      if (!activeNote) return;
      void updateNote(activeNote.id, { content: ed.getHTML() });
    },
  });

  useEffect(() => {
    if (editor && activeNote) {
      const current = editor.getHTML();
      if (current !== activeNote.content) {
        editor.commands.setContent(activeNote.content || "<p></p>");
      }
    }
  }, [activeNote?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = notes.filter((n) => {
    const matchesSearch =
      !search.trim() ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.plainText.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      categoryFilter === "all" || n.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleNewNote = async () => {
    const created = await createNote({
      title: "Untitled Note",
      content: "<p>Start writing...</p>",
      category: "work",
    });
    setSelectedId(created.id);
    toast.success("Note created");
  };

  return (
    <PageTransition className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Rich Notes</h1>
          <p className="text-xs text-muted-foreground">
            TipTap editor · Instant offline persistence
          </p>
        </div>
        <MagneticButton size="sm" onClick={() => void handleNewNote()}>
          <Plus className="h-4 w-4" />
          <span>New Note</span>
        </MagneticButton>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Sidebar list */}
        <GlassCard hover={false} className="space-y-3 lg:col-span-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full rounded-xl border border-foreground/15 bg-foreground/5 py-2 pl-9 pr-3 text-xs outline-none focus:border-[#7C3AED]"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {(["all", "work", "personal", "ideas", "journal"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[10px] font-medium capitalize",
                    categoryFilter === cat
                      ? "bg-[#7C3AED]/25 text-foreground"
                      : "bg-foreground/5 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
            {filtered.map((n) => {
              const selected = activeNote?.id === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setSelectedId(n.id)}
                  className={cn(
                    "w-full rounded-2xl border p-3 text-left transition-colors",
                    selected
                      ? "border-[#7C3AED]/60 bg-[#7C3AED]/15"
                      : "border-foreground/10 bg-foreground/5 hover:bg-foreground/10"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold">{n.title}</p>
                    {n.pinned ? (
                      <Pin className="h-3 w-3 shrink-0 text-[#00D4FF]" />
                    ) : null}
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                    {n.plainText || "Empty note"}
                  </p>
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Editor */}
        <GlassCard hover={false} className="lg:col-span-2">
          {activeNote ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-foreground/10 pb-3">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) =>
                    void updateNote(activeNote.id, { title: e.target.value })
                  }
                  className="w-full bg-transparent text-lg font-bold outline-none"
                />
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      void updateNote(activeNote.id, {
                        pinned: !activeNote.pinned,
                      })
                    }
                    className={cn(
                      "rounded-xl p-2 transition-colors",
                      activeNote.pinned
                        ? "bg-[#00D4FF]/20 text-[#00D4FF]"
                        : "text-muted-foreground hover:bg-foreground/10"
                    )}
                    title="Pin note"
                  >
                    <Pin className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      void deleteNote(activeNote.id);
                      setSelectedId(null);
                      toast.success("Note deleted");
                    }}
                    className="rounded-xl p-2 text-muted-foreground hover:bg-[#FF4D6D]/15 hover:text-[#FF4D6D]"
                    title="Delete note"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lumina-prose min-h-[320px] text-sm leading-relaxed">
                <EditorContent editor={editor} />
              </div>
            </div>
          ) : (
            <div className="py-20 text-center text-xs text-muted-foreground">
              Select or create a note to start writing.
            </div>
          )}
        </GlassCard>
      </div>
    </PageTransition>
  );
}
