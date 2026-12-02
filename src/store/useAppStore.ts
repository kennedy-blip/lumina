"use client";

import { create } from "zustand";
import type {
  Activity,
  ChatMessage,
  Conversation,
  Goal,
  Note,
  Priority,
  Project,
  SystemSettings,
  Task,
  TaskStatus,
  UserPreferences,
} from "@/types";
import { db, ensureSeeded } from "@/services/db";
import { enqueueSync, flushSyncQueue, getPendingSyncCount } from "@/services/sync";
import { createId } from "@/utils/id";
import { nowISO } from "@/utils/date";

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  tags?: string[];
  dueDate?: string | null;
  projectId?: string | null;
}

export interface CreateGoalInput {
  title: string;
  description?: string;
  category?: string;
  progress?: number;
  targetDate?: string | null;
  color?: string;
}

export interface CreateNoteInput {
  title: string;
  content?: string;
  category?: string;
  tags?: string[];
  pinned?: boolean;
}

interface AppState {
  hydrated: boolean;
  tasks: Task[];
  goals: Goal[];
  notes: Note[];
  projects: Project[];
  activities: Activity[];
  conversations: Conversation[];
  messages: ChatMessage[];
  preferences: UserPreferences | null;
  systemSettings: SystemSettings | null;
  pendingSyncCount: number;
  isSyncing: boolean;

  hydrate: (userId?: string) => Promise<void>;
  syncNow: () => Promise<void>;

  createTask: (draft: CreateTaskInput) => Promise<Task>;
  updateTask: (id: string, patch: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  reorderTasks: (orderedIds: string[]) => Promise<void>;

  createGoal: (draft: CreateGoalInput) => Promise<Goal>;
  updateGoal: (id: string, patch: Partial<Goal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;

  createNote: (draft: CreateNoteInput) => Promise<Note>;
  updateNote: (id: string, patch: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;

  updatePreferences: (userId: string, patch: Partial<UserPreferences>) => Promise<void>;
  updateSystemSettings: (patch: Partial<SystemSettings>) => Promise<void>;

  createConversation: (title: string) => Promise<Conversation>;
  addMessage: (conversationId: string, role: "user" | "assistant", content: string) => Promise<ChatMessage>;
  deleteConversation: (id: string) => Promise<void>;

  clearWorkspaceData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  hydrated: false,
  tasks: [],
  goals: [],
  notes: [],
  projects: [],
  activities: [],
  conversations: [],
  messages: [],
  preferences: null,
  systemSettings: null,
  pendingSyncCount: 0,
  isSyncing: false,

  hydrate: async (userId) => {
    await ensureSeeded();
    const [
      tasks,
      goals,
      notes,
      projects,
      activities,
      conversations,
      messages,
      systemSettings,
      pendingSyncCount,
      preferences,
    ] = await Promise.all([
      db.tasks.orderBy("order").toArray(),
      db.goals.toArray(),
      db.notes.orderBy("updatedAt").reverse().toArray(),
      db.projects.toArray(),
      db.activities.orderBy("createdAt").reverse().limit(25).toArray(),
      db.conversations.orderBy("updatedAt").reverse().toArray(),
      db.messages.orderBy("createdAt").toArray(),
      db.systemSettings.toCollection().first(),
      getPendingSyncCount(),
      userId ? db.preferences.get(userId) : Promise.resolve(undefined),
    ]);

    set({
      hydrated: true,
      tasks,
      goals,
      notes,
      projects,
      activities,
      conversations,
      messages,
      systemSettings: systemSettings ?? null,
      preferences: preferences ?? null,
      pendingSyncCount,
    });
  },

  syncNow: async () => {
    set({ isSyncing: true });
    try {
      await flushSyncQueue();
      const pendingSyncCount = await getPendingSyncCount();
      set({ pendingSyncCount, isSyncing: false });
    } catch {
      set({ isSyncing: false });
    }
  },

  createTask: async (draft) => {
    const now = nowISO();
    const task: Task = {
      id: createId("task"),
      userId: "user-demo",
      title: draft.title.trim(),
      description: draft.description?.trim() ?? "",
      status: draft.status ?? "todo",
      priority: draft.priority ?? "medium",
      tags: draft.tags ?? [],
      dueDate: draft.dueDate ?? null,
      projectId: draft.projectId ?? get().projects[0]?.id ?? "proj-core",
      goalId: null,
      estimateMinutes: null,
      order: get().tasks.length,
      completedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    await db.tasks.put(task);
    const act: Activity = {
      id: createId("act"),
      userId: "user-demo",
      type: "task_created",
      title: `Created task "${task.title}"`,
      description: "",
      entityType: "task",
      entityId: task.id,
      createdAt: now,
    };
    await db.activities.put(act);
    await enqueueSync("task", task.id, "create", task);
    set((s) => ({
      tasks: [...s.tasks, task],
      activities: [act, ...s.activities].slice(0, 25),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
    return task;
  },

  updateTask: async (id, patch) => {
    const now = nowISO();
    const completedAt =
      patch.status === "done" ? patch.completedAt ?? now : patch.status ? null : undefined;
    const nextPatch: Partial<Task> = {
      ...patch,
      updatedAt: now,
      ...(completedAt !== undefined ? { completedAt } : {}),
    };
    await db.tasks.update(id, nextPatch);
    const updated = await db.tasks.get(id);
    if (!updated) return;
    await enqueueSync("task", id, "update", nextPatch);
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? updated : t)),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
  },

  deleteTask: async (id) => {
    await db.tasks.delete(id);
    await enqueueSync("task", id, "delete", { id });
    set((s) => ({
      tasks: s.tasks.filter((t) => t.id !== id),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
  },

  reorderTasks: async (orderedIds) => {
    const map = new Map(get().tasks.map((t) => [t.id, t]));
    const reordered: Task[] = [];
    orderedIds.forEach((id, idx) => {
      const item = map.get(id);
      if (item) reordered.push({ ...item, order: idx });
    });
    set({ tasks: reordered });
    await db.transaction("rw", db.tasks, async () => {
      for (const t of reordered) {
        await db.tasks.update(t.id, { order: t.order });
      }
    });
  },

  createGoal: async (draft) => {
    const now = nowISO();
    const goal: Goal = {
      id: createId("goal"),
      userId: "user-demo",
      title: draft.title.trim(),
      description: draft.description?.trim() ?? "",
      category: draft.category ?? "career",
      progress: draft.progress ?? 0,
      status: "active",
      deadline: draft.targetDate ?? null,
      manualProgress: true,
      projectId: null,
      color: draft.color ?? "#7C3AED",
      milestones: [],
      createdAt: now,
      updatedAt: now,
    };
    await db.goals.put(goal);
    await enqueueSync("goal", goal.id, "create", goal);
    set((s) => ({
      goals: [goal, ...s.goals],
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
    return goal;
  },

  updateGoal: async (id, patch) => {
    const now = nowISO();
    await db.goals.update(id, { ...patch, updatedAt: now });
    const updated = await db.goals.get(id);
    if (!updated) return;
    await enqueueSync("goal", id, "update", patch);
    set((s) => ({
      goals: s.goals.map((g) => (g.id === id ? updated : g)),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
  },

  deleteGoal: async (id) => {
    await db.goals.delete(id);
    await enqueueSync("goal", id, "delete", { id });
    set((s) => ({
      goals: s.goals.filter((g) => g.id !== id),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
  },

  createNote: async (draft) => {
    const now = nowISO();
    const content = draft.content ?? "<p></p>";
    const note: Note = {
      id: createId("note"),
      userId: "user-demo",
      title: draft.title.trim() || "Untitled Note",
      content,
      plainText: stripHtml(content),
      category: draft.category ?? "work",
      tags: draft.tags ?? [],
      pinned: draft.pinned ?? false,
      color: "#7C3AED",
      wordCount: stripHtml(content).split(/\s+/).filter(Boolean).length,
      createdAt: now,
      updatedAt: now,
    };
    await db.notes.put(note);
    await enqueueSync("note", note.id, "create", note);
    set((s) => ({
      notes: [note, ...s.notes],
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
    return note;
  },

  updateNote: async (id, patch) => {
    const now = nowISO();
    const nextPatch: Partial<Note> = {
      ...patch,
      updatedAt: now,
      ...(patch.content !== undefined ? { plainText: stripHtml(patch.content) } : {}),
    };
    await db.notes.update(id, nextPatch);
    const updated = await db.notes.get(id);
    if (!updated) return;
    await enqueueSync("note", id, "update", nextPatch);
    set((s) => ({
      notes: s.notes.map((n) => (n.id === id ? updated : n)),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
  },

  deleteNote: async (id) => {
    await db.notes.delete(id);
    await enqueueSync("note", id, "delete", { id });
    set((s) => ({
      notes: s.notes.filter((n) => n.id !== id),
      pendingSyncCount: s.pendingSyncCount + 1,
    }));
  },

  updatePreferences: async (userId, patch) => {
    const existing = get().preferences;
    const next: UserPreferences = {
      id: userId,
      language: existing?.language ?? "en",
      effects: existing?.effects ?? "full",
      haptics: existing?.haptics ?? true,
      notifications: existing?.notifications ?? {
        push: true,
        email: true,
        inApp: true,
        taskReminders: true,
        goalMilestones: true,
        aiInsights: true,
        weeklyReport: false,
        quietHours: false,
      },
      security: existing?.security ?? {
        twoFactor: false,
        biometric: false,
        sessionTimeout: "24h",
        loginAlerts: true,
      },
      ...patch,
      updatedAt: nowISO(),
    };
    await db.preferences.put(next);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute(
        "data-effects",
        next.effects === "lite" ? "lite" : "full"
      );
    }
    set({ preferences: next });
  },

  updateSystemSettings: async (patch) => {
    const existing = get().systemSettings;
    const next: SystemSettings = {
      allowSignups: existing?.allowSignups ?? true,
      maintenanceMode: existing?.maintenanceMode ?? false,
      defaultRole: existing?.defaultRole ?? "user",
      aiEnabled: existing?.aiEnabled ?? true,
      analyticsEnabled: existing?.analyticsEnabled ?? true,
      projectsEnabled: existing?.projectsEnabled ?? true,
      telemetry: existing?.telemetry ?? false,
      maxFreeProjects: existing?.maxFreeProjects ?? 3,
      ...patch,
      updatedAt: nowISO(),
    };
    await db.systemSettings.put(next);
    set({ systemSettings: next });
  },

  createConversation: async (title) => {
    const now = nowISO();
    const conv: Conversation = {
      id: createId("conv"),
      userId: "user-demo",
      title: title.trim() || "New Conversation",
      provider: "lumina-local",
      messageCount: 0,
      pinned: false,
      createdAt: now,
      updatedAt: now,
    };
    await db.conversations.put(conv);
    set((s) => ({ conversations: [conv, ...s.conversations] }));
    return conv;
  },

  addMessage: async (conversationId, role, content) => {
    const now = nowISO();
    const msg: ChatMessage = {
      id: createId("msg"),
      conversationId,
      role,
      content,
      status: "done",
      createdAt: now,
    };
    await db.messages.put(msg);
    await db.conversations.update(conversationId, { updatedAt: now });
    set((s) => ({
      messages: [...s.messages, msg],
      conversations: s.conversations.map((c) =>
        c.id === conversationId ? { ...c, updatedAt: now } : c
      ),
    }));
    return msg;
  },

  deleteConversation: async (id) => {
    await db.conversations.delete(id);
    await db.messages.where("conversationId").equals(id).delete();
    set((s) => ({
      conversations: s.conversations.filter((c) => c.id !== id),
      messages: s.messages.filter((m) => m.conversationId !== id),
    }));
  },

  clearWorkspaceData: async () => {
    await db.delete();
    await db.open();
    await ensureSeeded();
    await get().hydrate();
  },
}));
