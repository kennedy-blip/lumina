"use client";

import { create } from "zustand";
import type {
  BillingInterval,
  BillingPlanId,
  IntegrationApp,
  Invoice,
  MarketplaceCategory,
  MarketplaceProduct,
  SecuritySession,
  WhiteLabelConfig,
  WorkflowEdge,
  WorkflowNode,
} from "@/types/monetization";
import { createId } from "@/utils/id";
import { nowISO } from "@/utils/date";

const INITIAL_PRODUCTS: MarketplaceProduct[] = [
  {
    id: "prod-1",
    title: "SaaS Founder OS Kit",
    description: "Complete Kanban, OKR, and investor update templates.",
    category: "project_kits",
    price: 29,
    rating: 4.9,
    downloads: 1420,
    creatorName: "Aria Chen",
    version: "2.1.0",
    featured: true,
    trending: true,
    faqs: [{ q: "Does it work offline?", a: "Yes, all templates sync to IndexedDB." }],
  },
  {
    id: "prod-2",
    title: "Autonomous Sprint PM Agent",
    description: "AI agent that triages tasks, assigns priorities, and drafts standups.",
    category: "ai_agents",
    price: 49,
    rating: 4.8,
    downloads: 980,
    creatorName: "Noah Vance",
    version: "1.4.0",
    featured: true,
    trending: true,
    faqs: [{ q: "Which AI providers work?", a: "OpenAI, Claude, Gemini, Mistral, or Custom." }],
  },
  {
    id: "prod-3",
    title: "Zapier-Style Growth Pack",
    description: "12 pre-built automation workflows for lead capture & notifications.",
    category: "automation_packs",
    price: 39,
    rating: 4.7,
    downloads: 760,
    creatorName: "Iris Okafor",
    version: "1.2.0",
    trending: true,
    faqs: [{ q: "Can I customize nodes?", a: "Yes, open in the visual Workflow Builder." }],
  },
  {
    id: "prod-4",
    title: "Cyber Neon Glass Theme",
    description: "High-contrast neon aurora palette with custom glow tokens.",
    category: "themes",
    price: 15,
    rating: 4.9,
    downloads: 2150,
    creatorName: "Maya Lin",
    version: "1.0.2",
    faqs: [{ q: "Mobile compatible?", a: "Optimized for both web and Android APK." }],
  },
];

const INITIAL_APPS: IntegrationApp[] = [
  { id: "app-google", name: "Google Workspace", category: "Productivity", description: "Sync Calendar, Drive, and Gmail triggers.", connected: true },
  { id: "app-ms", name: "Microsoft 365", category: "Productivity", description: "Outlook, Teams, and OneDrive bridge.", connected: false },
  { id: "app-slack", name: "Slack", category: "Communication", description: "Post task & goal updates to channels.", connected: true },
  { id: "app-github", name: "GitHub", category: "Developer", description: "Link PRs, issues, and CI releases.", connected: true },
  { id: "app-trello", name: "Trello", category: "Projects", description: "Import boards and sync cards.", connected: false },
  { id: "app-notion", name: "Notion", category: "Knowledge", description: "Two-way sync for docs and wikis.", connected: false },
  { id: "app-discord", name: "Discord", category: "Community", description: "Webhook alerts for team servers.", connected: false },
  { id: "app-whatsapp", name: "WhatsApp", category: "Messaging", description: "Send automated reminders via WhatsApp.", connected: false },
  { id: "app-telegram", name: "Telegram", category: "Messaging", description: "Bot notifications and quick capture.", connected: false },
];

const INITIAL_NODES: WorkflowNode[] = [
  { id: "n-1", kind: "trigger", type: "task_created", label: "When Task Created", x: 60, y: 120 },
  { id: "n-2", kind: "action", type: "generate_ai_response", label: "AI Categorize & Prioritize", x: 320, y: 120 },
  { id: "n-3", kind: "action", type: "send_notification", label: "Send Team Notification", x: 580, y: 120 },
];

const INITIAL_EDGES: WorkflowEdge[] = [
  { id: "e-1", from: "n-1", to: "n-2" },
  { id: "e-2", from: "n-2", to: "n-3" },
];

interface MonetizationState {
  currentPlan: BillingPlanId;
  billingInterval: BillingInterval;
  invoices: Invoice[];
  products: MarketplaceProduct[];
  purchasedIds: string[];
  apps: IntegrationApp[];
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  undoStack: WorkflowNode[][];
  redoStack: WorkflowNode[][];
  automationRuns: number;
  referralCode: string;
  referralClicks: number;
  referralConversions: number;
  referralEarnings: number;
  twoFactorEnabled: boolean;
  sessions: SecuritySession[];
  whiteLabel: WhiteLabelConfig;

  setPlan: (plan: BillingPlanId, interval: BillingInterval) => void;
  addInvoice: (inv: Invoice) => void;
  purchaseProduct: (productId: string) => void;
  publishProduct: (p: { title: string; description: string; category: MarketplaceCategory; price: number }) => void;
  toggleApp: (appId: string) => void;
  addWorkflowNode: (kind: "trigger" | "action", type: WorkflowNode["type"], label: string) => void;
  moveWorkflowNode: (id: string, x: number, y: number) => void;
  undoWorkflow: () => void;
  redoWorkflow: () => void;
  runWorkflowTest: () => void;
  toggleTwoFactor: () => void;
  revokeSession: (id: string) => void;
  updateWhiteLabel: (patch: Partial<WhiteLabelConfig>) => void;
}

export const useMonetizationStore = create<MonetizationState>((set) => ({
  currentPlan: "pro",
  billingInterval: "annual",
  invoices: [
    {
      id: "inv-1001",
      planId: "pro",
      amount: 144,
      currency: "USD",
      provider: "stripe",
      status: "paid",
      createdAt: nowISO(),
    },
  ],
  products: INITIAL_PRODUCTS,
  purchasedIds: ["prod-1"],
  apps: INITIAL_APPS,
  nodes: INITIAL_NODES,
  edges: INITIAL_EDGES,
  undoStack: [],
  redoStack: [],
  automationRuns: 148,
  referralCode: "LUMINA-ARIA-25",
  referralClicks: 342,
  referralConversions: 28,
  referralEarnings: 420,
  twoFactorEnabled: true,
  sessions: [
    { id: "ses-1", device: "Chrome · macOS", location: "Nairobi, KE", lastActive: "Active now", current: true },
    { id: "ses-2", device: "LUMINA Android APK", location: "Meru, KE", lastActive: "2h ago", current: false },
  ],
  whiteLabel: {
    brandName: "LUMINA",
    primaryColor: "#7C3AED",
    customDomain: "workspace.lumina.app",
    logoText: "LM",
  },

  setPlan: (currentPlan, billingInterval) => set({ currentPlan, billingInterval }),

  addInvoice: (inv) => set((s) => ({ invoices: [inv, ...s.invoices] })),

  purchaseProduct: (productId) =>
    set((s) => ({
      purchasedIds: s.purchasedIds.includes(productId)
        ? s.purchasedIds
        : [...s.purchasedIds, productId],
      products: s.products.map((p) =>
        p.id === productId ? { ...p, downloads: p.downloads + 1 } : p
      ),
    })),

  publishProduct: (p) =>
    set((s) => ({
      products: [
        {
          id: createId("prod"),
          title: p.title,
          description: p.description,
          category: p.category,
          price: p.price,
          rating: 5.0,
          downloads: 0,
          creatorName: "Aria Chen",
          version: "1.0.0",
          trending: true,
          faqs: [],
        },
        ...s.products,
      ],
    })),

  toggleApp: (appId) =>
    set((s) => ({
      apps: s.apps.map((a) => (a.id === appId ? { ...a, connected: !a.connected } : a)),
    })),

  addWorkflowNode: (kind, type, label) =>
    set((s) => {
      const nextNode: WorkflowNode = {
        id: createId("n"),
        kind,
        type,
        label,
        x: 120 + (s.nodes.length % 4) * 180,
        y: 100 + Math.floor(s.nodes.length / 4) * 120,
      };
      const last = s.nodes[s.nodes.length - 1];
      const nextEdges = last
        ? [...s.edges, { id: createId("e"), from: last.id, to: nextNode.id }]
        : s.edges;
      return {
        undoStack: [...s.undoStack, s.nodes],
        redoStack: [],
        nodes: [...s.nodes, nextNode],
        edges: nextEdges,
      };
    }),

  moveWorkflowNode: (id, x, y) =>
    set((s) => ({
      nodes: s.nodes.map((n) => (n.id === id ? { ...n, x, y } : n)),
    })),

  undoWorkflow: () =>
    set((s) => {
      if (s.undoStack.length === 0) return s;
      const prev = s.undoStack[s.undoStack.length - 1];
      return {
        nodes: prev,
        undoStack: s.undoStack.slice(0, -1),
        redoStack: [...s.redoStack, s.nodes],
      };
    }),

  redoWorkflow: () =>
    set((s) => {
      if (s.redoStack.length === 0) return s;
      const next = s.redoStack[s.redoStack.length - 1];
      return {
        nodes: next,
        redoStack: s.redoStack.slice(0, -1),
        undoStack: [...s.undoStack, s.nodes],
      };
    }),

  runWorkflowTest: () => set((s) => ({ automationRuns: s.automationRuns + 1 })),

  toggleTwoFactor: () => set((s) => ({ twoFactorEnabled: !s.twoFactorEnabled })),

  revokeSession: (id) =>
    set((s) => ({ sessions: s.sessions.filter((ses) => ses.id !== id) })),

  updateWhiteLabel: (patch) =>
    set((s) => ({ whiteLabel: { ...s.whiteLabel, ...patch } })),
}));
