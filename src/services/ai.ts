import type { ChatMessage } from "@/types";

export interface AIRequestPayload {
  messages: Pick<ChatMessage, "role" | "content">[];
  context?: {
    taskCount?: number;
    goalCount?: number;
    noteCount?: number;
  };
}

export interface AIResponse {
  content: string;
  provider: string;
  model: string;
}

/**
 * Provider-agnostic AI adapter.
 * When NEXT_PUBLIC_AI_ENDPOINT is configured, forwards requests to your backend/edge function.
 * Otherwise, returns a deterministic, context-aware local assistant response.
 */
export async function sendAIRequest(payload: AIRequestPayload): Promise<AIResponse> {
  const endpoint = process.env.NEXT_PUBLIC_AI_ENDPOINT;

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`AI upstream error (${res.status})`);
    }
    const data = (await res.json()) as Partial<AIResponse>;
    return {
      content: data.content ?? "No response received from AI provider.",
      provider: data.provider ?? "custom-endpoint",
      model: data.model ?? "configured",
    };
  }

  // Local intelligent fallback when no external AI provider is wired
  await new Promise((r) => setTimeout(r, 450));
  const last = payload.messages[payload.messages.length - 1]?.content ?? "";
  const lower = last.toLowerCase();
  const ctx = payload.context;

  if (lower.includes("task") || lower.includes("plan") || lower.includes("today")) {
    return {
      provider: "lumina-local",
      model: "offline-planner-v1",
      content: `Here is a focused execution plan based on your workspace (${ctx?.taskCount ?? 0} tasks, ${ctx?.goalCount ?? 0} active goals):\n\n1. **Tackle your highest-priority item first** during a 50-minute deep-work block.\n2. **Batch quick wins** (low-priority tasks) into a 20-minute afternoon window.\n3. **Review goal milestones** before wrapping up to keep momentum visible.\n\n*Tip: Connect any LLM provider via \`NEXT_PUBLIC_AI_ENDPOINT\` in \`.env.local\` for live cloud inference.*`,
    };
  }

  if (lower.includes("goal") || lower.includes("milestone")) {
    return {
      provider: "lumina-local",
      model: "offline-planner-v1",
      content: `To accelerate your ${ctx?.goalCount ?? 0} active goals:\n\n- Break any milestone larger than 2 hours into concrete tasks.\n- Update progress at the end of each day so your circular rings reflect real momentum.\n- Keep at most 3 active goals per cycle to avoid spreading focus too thin.`,
    };
  }

  return {
    provider: "lumina-local",
    model: "offline-planner-v1",
    content: `I'm running in **offline-ready local mode** (no hardcoded AI provider). You currently have **${ctx?.taskCount ?? 0} tasks**, **${ctx?.goalCount ?? 0} goals**, and **${ctx?.noteCount ?? 0} notes** stored locally in IndexedDB.\n\nAsk me to:\n- *"Plan my tasks for today"*\n- *"Suggest milestones for my goals"*\n- *"Summarize my workflow"*`,
  };
}
