"use client";

import { useState } from "react";
import { Hash, Paperclip, Reply, Send } from "lucide-react";
import type { ChatChannelId } from "@/types/saas";
import { useSaaSStore } from "@/store/useSaaSStore";
import { useAuthStore } from "@/store/useAuthStore";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";
import { formatTime } from "@/utils/date";
import { cn } from "@/utils/cn";

export default function TeamChatPage() {
  const user = useAuthStore((s) => s.user);
  const channels = useSaaSStore((s) => s.channels);
  const messages = useSaaSStore((s) => s.channelMessages);
  const sendChannelMessage = useSaaSStore((s) => s.sendChannelMessage);
  const toggleReaction = useSaaSStore((s) => s.toggleReaction);

  const [activeChannel, setActiveChannel] = useState<ChatChannelId>("general");
  const [input, setInput] = useState("");
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  const thread = messages.filter((m) => m.channelId === activeChannel);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChannelMessage(
      activeChannel,
      user?.name ?? "Aria Chen",
      input,
      replyToId,
      attachmentName
    );
    setInput("");
    setReplyToId(null);
    setAttachmentName(null);
  };

  return (
    <PageTransition className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Team Chat</h1>
        <p className="text-xs text-muted-foreground">
          Real-time channels, replies, reactions & attachments
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        <GlassCard hover={false} className="space-y-1.5 lg:col-span-1">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Channels
          </p>
          {channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChannel(ch.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-left text-xs font-medium transition-colors",
                activeChannel === ch.id
                  ? "bg-[#7C3AED]/20 text-foreground"
                  : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
              )}
            >
              <Hash className="h-3.5 w-3.5 text-[#00D4FF]" />
              <span>{ch.id}</span>
            </button>
          ))}
        </GlassCard>

        <GlassCard
          hover={false}
          className="flex h-[520px] flex-col justify-between lg:col-span-3"
        >
          <div className="border-b border-foreground/10 pb-3">
            <p className="text-sm font-semibold">#{activeChannel}</p>
            <p className="text-[11px] text-muted-foreground">
              {channels.find((c) => c.id === activeChannel)?.description}
            </p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto py-3 pr-1">
            {thread.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-foreground/10 bg-foreground/5 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{m.authorName}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {formatTime(m.createdAt)}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed">{m.content}</p>
                {m.attachmentName ? (
                  <p className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-foreground/10 px-2 py-0.5 text-[10px]">
                    <Paperclip className="h-3 w-3" />
                    {m.attachmentName}
                  </p>
                ) : null}
                <div className="mt-2 flex items-center gap-2">
                  {["🚀", "🔥", "👍"].map((emoji) => {
                    const count = m.reactions[emoji]?.length ?? 0;
                    return (
                      <button
                        key={emoji}
                        onClick={() =>
                          toggleReaction(m.id, emoji, user?.id ?? "user-demo")
                        }
                        className="rounded-full bg-foreground/10 px-2 py-0.5 text-[11px] hover:bg-foreground/15"
                      >
                        {emoji} {count > 0 ? count : ""}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setReplyToId(m.id)}
                    className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground"
                  >
                    <Reply className="h-3 w-3" />
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="space-y-2 border-t border-foreground/10 pt-3">
            {replyToId ? (
              <div className="flex items-center justify-between text-[11px] text-[#00D4FF]">
                <span>Replying to message</span>
                <button type="button" onClick={() => setReplyToId(null)}>
                  Cancel
                </button>
              </div>
            ) : null}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAttachmentName("design-spec.pdf")}
                className="glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-muted-foreground hover:text-foreground"
                title="Attach file"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Message #${activeChannel}...`}
                className="flex-1 rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm outline-none focus:border-[#7C3AED]"
              />
              <MagneticButton type="submit" size="sm">
                <Send className="h-4 w-4" />
              </MagneticButton>
            </div>
          </form>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
