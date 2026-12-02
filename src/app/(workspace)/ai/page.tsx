"use client";

import { useState } from "react";
import { Bot, Plus, Send, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";
import { sendAIRequest } from "@/services/ai";
import { RoleGuard } from "@/components/shared/RoleGuard";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { cn } from "@/utils/cn";

export default function AIWorkspacePage() {
  const conversations = useAppStore((s) => s.conversations);
  const messages = useAppStore((s) => s.messages);
  const tasks = useAppStore((s) => s.tasks);
  const goals = useAppStore((s) => s.goals);
  const notes = useAppStore((s) => s.notes);
  const createConversation = useAppStore((s) => s.createConversation);
  const addMessage = useAppStore((s) => s.addMessage);
  const deleteConversation = useAppStore((s) => s.deleteConversation);

  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const currentConv =
    conversations.find((c) => c.id === activeConvId) ?? conversations[0] ?? null;
  const thread = messages.filter((m) => m.conversationId === currentConv?.id);

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || sending) return;

    let convId = currentConv?.id;
    if (!convId) {
      const created = await createConversation(text.slice(0, 36));
      convId = created.id;
      setActiveConvId(convId);
    }

    setInput("");
    setSending(true);
    try {
      await addMessage(convId, "user", text);
      const reply = await sendAIRequest({
        messages: [
          ...thread.map((m) => ({ role: m.role, content: m.content })),
          { role: "user", content: text },
        ],
        context: {
          taskCount: tasks.length,
          goalCount: goals.length,
          noteCount: notes.length,
        },
      });
      await addMessage(convId, "assistant", reply.content);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "AI request failed");
    } finally {
      setSending(false);
    }
  };

  return (
    <RoleGuard minRole="premium">
      <PageTransition className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">AI Workspace</h1>
            <p className="text-xs text-muted-foreground">
              Provider-agnostic assistant · Connect any LLM via NEXT_PUBLIC_AI_ENDPOINT
            </p>
          </div>
          <MagneticButton
            size="sm"
            onClick={async () => {
              const c = await createConversation("New Strategy Session");
              setActiveConvId(c.id);
            }}
          >
            <Plus className="h-4 w-4" />
            <span>New Chat</span>
          </MagneticButton>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {/* History */}
          <GlassCard hover={false} className="space-y-2 lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Conversations
            </p>
            {conversations.map((c) => (
              <div
                key={c.id}
                className={cn(
                  "flex items-center justify-between rounded-2xl border px-3 py-2 text-xs transition-colors",
                  currentConv?.id === c.id
                    ? "border-[#7C3AED]/60 bg-[#7C3AED]/15"
                    : "border-foreground/10 bg-foreground/5 hover:bg-foreground/10"
                )}
              >
                <button
                  onClick={() => setActiveConvId(c.id)}
                  className="flex-1 truncate text-left font-medium"
                >
                  {c.title}
                </button>
                <button
                  onClick={() => void deleteConversation(c.id)}
                  className="ml-2 text-muted-foreground hover:text-[#FF4D6D]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </GlassCard>

          {/* Chat */}
          <GlassCard
            hover={false}
            className="flex h-[520px] flex-col justify-between lg:col-span-3"
          >
            <div className="flex-1 space-y-3 overflow-y-auto pr-2">
              {thread.length === 0 ? (
                <div className="grid gap-3 pt-6 sm:grid-cols-3">
                  {[
                    "Plan my tasks for today",
                    "Suggest milestones for my goals",
                    "Summarize my workflow",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => void handleSend(prompt)}
                      className="rounded-2xl border border-foreground/10 bg-foreground/5 p-3.5 text-left text-xs hover:bg-foreground/10"
                    >
                      <Sparkles className="mb-2 h-4 w-4 text-[#00D4FF]" />
                      <p className="font-medium">{prompt}</p>
                    </button>
                  ))}
                </div>
              ) : (
                thread.map((m) => (
                  <div
                    key={m.id}
                    className={cn(
                      "flex gap-3",
                      m.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {m.role === "assistant" ? (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white">
                        <Bot className="h-4 w-4" />
                      </div>
                    ) : null}
                    <div
                      className={cn(
                        "max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-xs leading-relaxed",
                        m.role === "user"
                          ? "bg-[#7C3AED] text-white"
                          : "border border-foreground/10 bg-foreground/5 text-foreground"
                      )}
                    >
                      {m.content}
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend();
              }}
              className="mt-4 flex gap-2 border-t border-foreground/10 pt-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask LUMINA AI anything..."
                className="flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED]"
              />
              <MagneticButton type="submit" disabled={sending}>
                <Send className="h-4 w-4" />
              </MagneticButton>
            </form>
          </GlassCard>
        </div>
      </PageTransition>
    </RoleGuard>
  );
}
