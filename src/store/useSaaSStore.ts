"use client";

import { create } from "zustand";
import type {
  AIAgent,
  AIProviderId,
  AuditLogEntry,
  ChannelMessage,
  ChatChannel,
  ChatChannelId,
  CursorPosition,
  CustomThemeId,
  CustomThemePreset,
  InviteMethod,
  KanbanCard,
  KanbanColumnId,
  OrgInvite,
  OrgMember,
  OrgRole,
  Organization,
  PresenceUser,
  WorkspaceFile,
  WorkspaceNotification,
} from "@/types/saas";
import { DEFAULT_AI_AGENTS } from "@/services/ai-providers";
import { INITIAL_CURSORS, INITIAL_PRESENCE } from "@/services/realtime";
import { createId } from "@/utils/id";
import { nowISO } from "@/utils/date";

export const CUSTOM_THEMES: CustomThemePreset[] = [
  { id: "default", name: "Lumina Violet", accent: "#7C3AED", secondary: "#00D4FF", tertiary: "#00FFA3", bg: "#050816" },
  { id: "cyber-neon", name: "Cyber Neon", accent: "#FF2E93", secondary: "#00F5D4", tertiary: "#FEE440", bg: "#070312" },
  { id: "ocean-aurora", name: "Ocean Aurora", accent: "#0EA5E9", secondary: "#2DD4BF", tertiary: "#818CF8", bg: "#03101F" },
  { id: "space-black", name: "Space Black", accent: "#A855F7", secondary: "#38BDF8", tertiary: "#E2E8F0", bg: "#020308" },
  { id: "emerald-glass", name: "Emerald Glass", accent: "#10B981", secondary: "#34D399", tertiary: "#06B6D4", bg: "#031510" },
  { id: "royal-gold", name: "Royal Gold", accent: "#F59E0B", secondary: "#FBBF24", tertiary: "#A78BFA", bg: "#100B04" },
];

const INITIAL_ORGS: Organization[] = [
  {
    id: "org-lumina",
    name: "Lumina Labs",
    slug: "lumina-labs",
    logo: "LL",
    description: "Core product engineering & spatial AI workspace.",
    tier: "enterprise",
    ownerId: "user-demo",
    createdAt: nowISO(),
  },
  {
    id: "org-studio",
    name: "Nova Design Studio",
    slug: "nova-studio",
    logo: "ND",
    description: "Brand systems, motion design, and client sprints.",
    tier: "pro",
    ownerId: "user-demo",
    createdAt: nowISO(),
  },
];

const INITIAL_MEMBERS: OrgMember[] = [
  { id: "mem-1", orgId: "org-lumina", userId: "user-demo", name: "Aria Chen", email: "demo@lumina.app", avatar: null, role: "owner", joinedAt: nowISO() },
  { id: "mem-2", orgId: "org-lumina", userId: "user-pro", name: "Noah Vance", email: "pro@lumina.app", avatar: null, role: "admin", joinedAt: nowISO() },
  { id: "mem-3", orgId: "org-lumina", userId: "user-admin", name: "Iris Okafor", email: "admin@lumina.app", avatar: null, role: "manager", joinedAt: nowISO() },
  { id: "mem-4", orgId: "org-lumina", userId: "user-maya", name: "Maya Lin", email: "maya@lumina.app", avatar: null, role: "member", joinedAt: nowISO() },
  { id: "mem-5", orgId: "org-studio", userId: "user-demo", name: "Aria Chen", email: "demo@lumina.app", avatar: null, role: "admin", joinedAt: nowISO() },
];

const INITIAL_CHANNELS: ChatChannel[] = [
  { id: "general", orgId: "org-lumina", name: "#general", description: "Company-wide announcements & daily sync" },
  { id: "design", orgId: "org-lumina", name: "#design", description: "Glassmorphism, motion curves & Figma reviews" },
  { id: "development", orgId: "org-lumina", name: "#development", description: "Next.js, Dexie, Capacitor & CI/CD" },
  { id: "marketing", orgId: "org-lumina", name: "#marketing", description: "Launch campaigns & community growth" },
];

const INITIAL_MESSAGES: ChannelMessage[] = [
  {
    id: "cmsg-1",
    channelId: "general",
    orgId: "org-lumina",
    authorId: "user-pro",
    authorName: "Noah Vance",
    content: "Welcome to Lumina Labs! Multi-tenant workspaces and live presence are now active.",
    reactions: { "🚀": ["user-demo", "user-admin"] },
    createdAt: nowISO(),
  },
  {
    id: "cmsg-2",
    channelId: "development",
    orgId: "org-lumina",
    authorId: "user-admin",
    authorName: "Iris Okafor",
    content: "GitHub Actions APK workflow is live—push a v* tag to publish lumina.apk.",
    reactions: { "🔥": ["user-demo"] },
    createdAt: nowISO(),
  },
];

const INITIAL_NOTIFICATIONS: WorkspaceNotification[] = [
  { id: "not-1", kind: "task_assigned", title: "Task Assigned", body: "Noah assigned 'Wireframe Kanban Engine' to you.", read: false, createdAt: nowISO() },
  { id: "not-2", kind: "mentioned", title: "Mentioned in #design", body: "Iris mentioned @Aria in Mesh Gradient 2.0 thread.", read: false, createdAt: nowISO() },
  { id: "not-3", kind: "goal_completed", title: "Goal Milestone", body: "Ship LUMINA v1.0 reached 74% completion.", read: true, createdAt: nowISO() },
];

const INITIAL_KANBAN: KanbanCard[] = [
  { id: "k-1", orgId: "org-lumina", projectId: "proj-core", title: "Mesh Gradient Engine 2.0", description: "3-layer depth parallax aurora", column: "done", priority: "high", assigneeName: "Aria Chen", dueDate: null, order: 0 },
  { id: "k-2", orgId: "org-lumina", projectId: "proj-core", title: "Multi-AI Provider Adapter", description: "OpenAI, Gemini, Claude, Mistral, Custom", column: "in_progress", priority: "urgent", assigneeName: "Noah Vance", dueDate: null, order: 1 },
  { id: "k-3", orgId: "org-lumina", projectId: "proj-core", title: "Supabase Realtime Bridge", description: "WebSocket presence & cursor sync", column: "review", priority: "high", assigneeName: "Iris Okafor", dueDate: null, order: 2 },
  { id: "k-4", orgId: "org-lumina", projectId: "proj-core", title: "APK OTA Distribution", description: "Signed release binary & changelog", column: "todo", priority: "medium", assigneeName: "Maya Lin", dueDate: null, order: 3 },
  { id: "k-5", orgId: "org-lumina", projectId: "proj-core", title: "Voice AI Mode", description: "Web Speech API hands-free commands", column: "backlog", priority: "low", assigneeName: "Aria Chen", dueDate: null, order: 4 },
];

const INITIAL_FILES: WorkspaceFile[] = [
  { id: "f-1", orgId: "org-lumina", name: "LUMINA-Architecture-v2.pdf", folder: "Specs", sizeBytes: 2_450_000, mimeType: "application/pdf", updatedAt: nowISO(), uploadedBy: "Noah Vance" },
  { id: "f-2", orgId: "org-lumina", name: "Glass-Tokens-Figma.fig", folder: "Design", sizeBytes: 8_120_000, mimeType: "application/octet-stream", updatedAt: nowISO(), uploadedBy: "Aria Chen" },
  { id: "f-3", orgId: "org-lumina", name: "Q4-Growth-Metrics.csv", folder: "Analytics", sizeBytes: 420_000, mimeType: "text/csv", updatedAt: nowISO(), uploadedBy: "Iris Okafor" },
];

interface SaaSState {
  organizations: Organization[];
  activeOrgId: string;
  members: OrgMember[];
  invites: OrgInvite[];
  presence: PresenceUser[];
  cursors: CursorPosition[];
  channels: ChatChannel[];
  channelMessages: ChannelMessage[];
  notifications: WorkspaceNotification[];
  aiProvider: AIProviderId;
  agents: AIAgent[];
  activeAgentId: string;
  kanbanCards: KanbanCard[];
  files: WorkspaceFile[];
  customTheme: CustomThemeId;
  auditLogs: AuditLogEntry[];

  switchOrg: (orgId: string) => void;
  createOrg: (name: string, description: string) => void;
  inviteMember: (email: string, role: OrgRole, method: InviteMethod) => OrgInvite;
  updateMemberRole: (memberId: string, role: OrgRole) => void;
  sendChannelMessage: (channelId: ChatChannelId, authorName: string, content: string, replyToId?: string | null, attachmentName?: string | null) => void;
  toggleReaction: (messageId: string, emoji: string, userId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  setAIProvider: (provider: AIProviderId) => void;
  setActiveAgent: (agentId: string) => void;
  moveKanbanCard: (cardId: string, column: KanbanColumnId) => void;
  addKanbanCard: (title: string, column: KanbanColumnId, priority: KanbanCard["priority"]) => void;
  addFile: (name: string, folder: string, sizeBytes: number) => void;
  setCustomTheme: (theme: CustomThemeId) => void;
  tickCursors: () => void;
}

export const useSaaSStore = create<SaaSState>((set, get) => ({
  organizations: INITIAL_ORGS,
  activeOrgId: INITIAL_ORGS[0].id,
  members: INITIAL_MEMBERS,
  invites: [],
  presence: INITIAL_PRESENCE,
  cursors: INITIAL_CURSORS,
  channels: INITIAL_CHANNELS,
  channelMessages: INITIAL_MESSAGES,
  notifications: INITIAL_NOTIFICATIONS,
  aiProvider: "openai",
  agents: DEFAULT_AI_AGENTS,
  activeAgentId: DEFAULT_AI_AGENTS[0].id,
  kanbanCards: INITIAL_KANBAN,
  files: INITIAL_FILES,
  customTheme: "default",
  auditLogs: [
    { id: "aud-1", orgId: "org-lumina", actor: "Aria Chen", action: "created_organization", target: "Lumina Labs", createdAt: nowISO() },
  ],

  switchOrg: (orgId) => set({ activeOrgId: orgId }),

  createOrg: (name, description) => {
    const id = createId("org");
    const org: Organization = {
      id,
      name: name.trim(),
      slug: name.trim().toLowerCase().replace(/\s+/g, "-"),
      logo: name.trim().slice(0, 2).toUpperCase(),
      description: description.trim(),
      tier: "pro",
      ownerId: "user-demo",
      createdAt: nowISO(),
    };
    const ownerMember: OrgMember = {
      id: createId("mem"),
      orgId: id,
      userId: "user-demo",
      name: "Aria Chen",
      email: "demo@lumina.app",
      avatar: null,
      role: "owner",
      joinedAt: nowISO(),
    };
    set((s) => ({
      organizations: [...s.organizations, org],
      members: [...s.members, ownerMember],
      activeOrgId: id,
    }));
  },

  inviteMember: (email, role, method) => {
    const inv: OrgInvite = {
      id: createId("inv"),
      orgId: get().activeOrgId,
      email: email.trim(),
      role,
      method,
      token: createId("tok"),
      status: "pending",
      createdAt: nowISO(),
      expiresAt: new Date(Date.now() + 7 * 86400_000).toISOString(),
    };
    set((s) => ({
      invites: [inv, ...s.invites],
      auditLogs: [
        { id: createId("aud"), orgId: s.activeOrgId, actor: "Aria Chen", action: "invited_member", target: email, createdAt: nowISO() },
        ...s.auditLogs,
      ],
    }));
    return inv;
  },

  updateMemberRole: (memberId, role) =>
    set((s) => ({
      members: s.members.map((m) => (m.id === memberId ? { ...m, role } : m)),
    })),

  sendChannelMessage: (channelId, authorName, content, replyToId = null, attachmentName = null) => {
    const msg: ChannelMessage = {
      id: createId("cmsg"),
      channelId,
      orgId: get().activeOrgId,
      authorId: "user-demo",
      authorName,
      content: content.trim(),
      replyToId,
      reactions: {},
      attachmentName,
      createdAt: nowISO(),
    };
    set((s) => ({ channelMessages: [...s.channelMessages, msg] }));
  },

  toggleReaction: (messageId, emoji, userId) =>
    set((s) => ({
      channelMessages: s.channelMessages.map((m) => {
        if (m.id !== messageId) return m;
        const list = m.reactions[emoji] ?? [];
        const next = list.includes(userId)
          ? list.filter((id) => id !== userId)
          : [...list, userId];
        return { ...m, reactions: { ...m.reactions, [emoji]: next } };
      }),
    })),

  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),

  markAllNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),

  setAIProvider: (aiProvider) => set({ aiProvider }),
  setActiveAgent: (activeAgentId) => set({ activeAgentId }),

  moveKanbanCard: (cardId, column) =>
    set((s) => ({
      kanbanCards: s.kanbanCards.map((c) => (c.id === cardId ? { ...c, column } : c)),
    })),

  addKanbanCard: (title, column, priority) => {
    const card: KanbanCard = {
      id: createId("k"),
      orgId: get().activeOrgId,
      projectId: "proj-core",
      title: title.trim(),
      description: "",
      column,
      priority,
      assigneeName: "Aria Chen",
      dueDate: null,
      order: get().kanbanCards.length,
    };
    set((s) => ({ kanbanCards: [card, ...s.kanbanCards] }));
  },

  addFile: (name, folder, sizeBytes) => {
    const file: WorkspaceFile = {
      id: createId("f"),
      orgId: get().activeOrgId,
      name,
      folder,
      sizeBytes,
      mimeType: "application/octet-stream",
      updatedAt: nowISO(),
      uploadedBy: "Aria Chen",
    };
    set((s) => ({ files: [file, ...s.files] }));
  },

  setCustomTheme: (customTheme) => set({ customTheme }),

  tickCursors: () =>
    set((s) => ({
      cursors: s.cursors.map((c) => ({
        ...c,
        x: Math.max(12, Math.min(88, c.x + (Math.random() - 0.5) * 14)),
        y: Math.max(15, Math.min(82, c.y + (Math.random() - 0.5) * 12)),
      })),
    })),
}));
