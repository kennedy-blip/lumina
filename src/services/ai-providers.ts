import type { AIAgent, AIProviderId, AITool } from "@/types/saas";

export interface AIProviderMeta {
  id: AIProviderId;
  name: string;
  models: string[];
  description: string;
}

export const AI_PROVIDERS: AIProviderMeta[] = [
  {
    id: "openai",
    name: "OpenAI",
    models: ["gpt-4.1", "gpt-4o-mini"],
    description: "Fast reasoning & structured tool execution.",
  },
  {
    id: "gemini",
    name: "Gemini",
    models: ["gemini-2.5-pro", "gemini-2.5-flash"],
    description: "Long-context multimodal synthesis.",
  },
  {
    id: "claude",
    name: "Claude",
    models: ["claude-3.7-sonnet", "claude-3.5-haiku"],
    description: "Nuanced writing, architecture & code review.",
  },
  {
    id: "mistral",
    name: "Mistral",
    models: ["mistral-large", "codestral"],
    description: "Efficient European open-weight inference.",
  },
  {
    id: "custom",
    name: "Custom API",
    models: ["configured-endpoint"],
    description: "Your own NEXT_PUBLIC_AI_ENDPOINT or self-hosted LLM.",
  },
];

export const AI_TOOLS: AITool[] = [
  {
    id: "tool-research",
    name: "Research Assistant",
    icon: "compass",
    description: "Synthesize specs, compare options, and surface key insights.",
    capabilityLevel: "Expert",
    promptPrefix: "[Research Assistant] Analyze and summarize: ",
  },
  {
    id: "tool-marketing",
    name: "Marketing Writer",
    icon: "sparkles",
    description: "Craft launch copy, release notes, and positioning.",
    capabilityLevel: "Pro",
    promptPrefix: "[Marketing Writer] Draft compelling copy for: ",
  },
  {
    id: "tool-code",
    name: "Code Generator",
    icon: "code",
    description: "Generate TypeScript, React, and SQL snippets cleanly.",
    capabilityLevel: "Expert",
    promptPrefix: "[Code Generator] Write clean, typed code for: ",
  },
  {
    id: "tool-planner",
    name: "Task Planner",
    icon: "list",
    description: "Break any goal into prioritized sprints and tasks.",
    capabilityLevel: "Standard",
    promptPrefix: "[Task Planner] Break down into actionable tasks: ",
  },
  {
    id: "tool-meeting",
    name: "Meeting Summarizer",
    icon: "file",
    description: "Extract decisions, owners, and action items from notes.",
    capabilityLevel: "Pro",
    promptPrefix: "[Meeting Summarizer] Summarize decisions and actions: ",
  },
  {
    id: "tool-analyst",
    name: "Business Analyst",
    icon: "chart",
    description: "Evaluate metrics, conversion funnels, and growth levers.",
    capabilityLevel: "Expert",
    promptPrefix: "[Business Analyst] Evaluate metrics and recommend actions: ",
  },
];

export const DEFAULT_AI_AGENTS: AIAgent[] = [
  {
    id: "agent-pm",
    name: "Project Manager",
    role: "Delivery & Sprint Lead",
    prompt: "Keep milestones unblocked, prioritize ruthlessly, and surface risks early.",
    personality: "Structured, calm, decisive",
    model: "gpt-4.1",
    provider: "openai",
    actions: ["Create Sprint Plan", "Triage Backlog", "Draft Status Update"],
  },
  {
    id: "agent-coach",
    name: "Business Coach",
    role: "Executive Strategy",
    prompt: "Challenge assumptions and focus on high-leverage outcomes.",
    personality: "Direct, encouraging, strategic",
    model: "claude-3.7-sonnet",
    provider: "claude",
    actions: ["Weekly Review", "OKR Check-in", "Decision Matrix"],
  },
  {
    id: "agent-analyst",
    name: "Data Analyst",
    role: "Metrics & Telemetry",
    prompt: "Turn raw workspace numbers into clear trends and recommendations.",
    personality: "Analytical, precise",
    model: "gemini-2.5-pro",
    provider: "gemini",
    actions: ["Velocity Report", "Completion Forecast"],
  },
  {
    id: "agent-research",
    name: "Research Assistant",
    role: "Deep Synthesis",
    prompt: "Compare approaches, cite trade-offs, and structure findings.",
    personality: "Thorough, objective",
    model: "claude-3.7-sonnet",
    provider: "claude",
    actions: ["Competitive Brief", "Tech Radar"],
  },
  {
    id: "agent-finance",
    name: "Financial Advisor",
    role: "Runway & Budgets",
    prompt: "Optimize burn, SaaS unit economics, and resource allocation.",
    personality: "Prudent, quantitative",
    model: "gpt-4.1",
    provider: "openai",
    actions: ["Budget Audit", "Pricing Model"],
  },
  {
    id: "agent-code",
    name: "Coding Mentor",
    role: "Staff Engineer",
    prompt: "Review architecture, suggest clean TypeScript patterns, and debug.",
    personality: "Pragmatic, clear",
    model: "codestral",
    provider: "mistral",
    actions: ["Refactor Plan", "API Schema Review"],
  },
];

export async function runMultiAI(params: {
  provider: AIProviderId;
  agent?: AIAgent | null;
  prompt: string;
}): Promise<{ content: string; provider: AIProviderId; model: string }> {
  const endpoint = process.env.NEXT_PUBLIC_AI_ENDPOINT;
  const model =
    params.agent?.model ??
    AI_PROVIDERS.find((p) => p.id === params.provider)?.models[0] ??
    "pollinations-free";

  const systemPrompt = params.agent
    ? `You are ${params.agent.name} (${params.agent.role}). ${params.agent.prompt}`
    : "You are LUMINA AI, a concise, high-signal productivity assistant.";

  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: params.provider,
          model,
          agent: params.agent,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: params.prompt },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { content?: string };
        if (data.content) {
          return { content: data.content, provider: params.provider, model };
        }
      }
    } catch {
      // Fall through to free public AI endpoint
    }
  }

  // Free, zero-key live AI inference via Pollinations AI
  if (typeof navigator === "undefined" || navigator.onLine) {
    try {
      const res = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: params.prompt },
          ],
          model: "openai",
        }),
      });
      if (res.ok) {
        const text = await res.text();
        if (text.trim()) {
          return {
            provider: params.provider,
            model: `${model} (free-live)`,
            content: text.trim(),
          };
        }
      }
    } catch {
      // Fall back to offline mode if network/CORS fails
    }
  }

  const agentLabel = params.agent ? `${params.agent.name} (${params.agent.role})` : "LUMINA AI";
  return {
    provider: params.provider,
    model,
    content: `**[${agentLabel} · Offline Mode]**\n\nHere is a structured response for: *"${params.prompt}"*\n\n- **Key Insight**: Focus on the highest-leverage milestone first and keep tasks atomic.\n- **Next Action**: Convert this into a Kanban card in **Projects** or pin it to **Notes**.`,
  };
}
