"use client";

import { useState } from "react";
import { Bot, Plus, Send, Sparkles, Trash2, Wrench } from "lucide-react";
import { toast } from "sonner";
import type { AIProviderId } from "@/types/saas";
import { useAppStore } from "@/store/useAppStore";
import { useSaaSStore } from "@/store/useSaaSStore";
import { AI_PROVIDERS, AI_TOOLS, runMultiAI } from "@/services/ai-providers";
import { RoleGuard } from "@/components/shared/RoleGuard";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { VoiceInputButton } from "@/components/shared/VoiceInputButton";
import { cn } from "@/utils/cn";

export default function AIWorkspacePage() {
  const conversations = useAppStore((s) => s.conversations);
  const messages = useAppStore((s) => s.messages);
  const createConversation = useAppStore((s) => s.createConversation);
  const addMessage = useAppStore((s) => s.addMessage);
  const deleteConversation = useAppStore((s) => s.deleteConversation);

  const aiProvider = useSaaSStore((s) => s.aiProvider);
  const setAIProvider = useSaaSStore((s) => s.setAIProvider);
  const agents = useSaaSStore((s) => s.agents);
  const activeAgentId = useSaaSStore((s) => s.activeAgentId);
  const setActiveAgent = useSaaSStore((s) => s.setActiveAgent);

  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const currentConv =
    conversations.find((c) => c.id === activeConvId) ?? conversations[0] ?? null;
  const thread = messages.filter((m) => m.conversationId === currentConv?.id);
  const activeAgent = agents.find((a) => a.id === activeAgentId) ?? agents[0];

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
      const reply = await runMultiAI({
        provider: aiProvider,
        agent: activeAgent,
        prompt: text,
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
              Multi-provider AI · Agents · Tool Marketplace · Voice Input
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={aiProvider}
              onChange={(e) => setAIProvider(e.target.value as AIProviderId)}
              className="rounded-2xl border border-foreground/15 bg-foreground/5 px-3 py-2 text-xs font-medium outline-none"
            >
              {AI_PROVIDERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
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
        </div>

        {/* 3-Column Layout */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Conversation History */}
          <GlassCard hover={false} className="space-y-2 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              History
            </p>
            <div className="space-y-1.5">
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
            </div>
          </GlassCard>

          {/* Center: Current Chat */}
          <GlassCard
            hover={false}
            className="flex h-[540px] flex-col justify-between lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-foreground/10 pb-2.5 text-xs">
              <span className="font-semibold">
                Agent: <span className="text-[#00D4FF]">{activeAgent?.name}</span>
              </span>
              <span className="rounded-full bg-foreground/10 px-2.5 py-0.5 text-[10px] uppercase">
                {aiProvider}
              </span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-3 pr-2">
              {thread.length === 0 ? (
                <div className="pt-8 text-center text-xs text-muted-foreground">
                  Select an AI Tool or Agent on the right, or type below.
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
                        "max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-xs leading-relaxed",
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
              className="mt-2 flex gap-2 border-t border-foreground/10 pt-3"
            >
              <VoiceInputButton onTranscript={(t) => setInput(t)} />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask ${activeAgent?.name ?? "AI"}...`}
                className="flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
              />
              <MagneticButton type="submit" disabled={sending} size="sm">
                <Send className="h-4 w-4" />
              </MagneticButton>
            </form>
          </GlassCard>

          {/* Right: AI Tools & Agents */}
          <GlassCard hover={false} className="space-y-4 overflow-y-auto lg:col-span-3 lg:max-h-[540px]">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-[#00D4FF]" />
                AI Agents
              </p>
              <div className="space-y-1.5">
                {agents.map((ag) => (
                  <button
                    key={ag.id}
                    onClick={() => setActiveAgent(ag.id)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-2 text-left text-xs transition-colors",
                      activeAgentId === ag.id
                        ? "border-[#00D4FF]/60 bg-[#00D4FF]/15"
                        : "border-foreground/10 bg-foreground/5 hover:bg-foreground/10"
                    )}
                  >
                    <p className="font-semibold">{ag.name}</p>
                    <p className="text-[10px] text-muted-foreground">{ag.role}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-foreground/10 pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Wrench className="h-3.5 w-3.5 text-[#7C3AED]" />
                Tool Marketplace
              </p>
              <div className="space-y-1.5">
                {AI_TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => setInput(tool.promptPrefix)}
                    className="w-full rounded-xl border border-foreground/10 bg-foreground/5 p-2.5 text-left text-xs hover:bg-foreground/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{tool.name}</span>
                      <span className="rounded-full bg-foreground/10 px-1.5 py-0.5 text-[9px]">
                        {tool.capabilityLevel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {tool.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </RoleGuard>
  );
}
