import Dexie, { type Table } from "dexie";
import type {
  Activity,
  ChatMessage,
  Conversation,
  Goal,
  Note,
  Project,
  SyncOperation,
  SystemSettings,
  Task,
  User,
  UserPreferences,
} from "@/types";
import { DEMO_PASSWORD, SEED_HISTORY_DAYS } from "@/lib/constants";
import { addDays, nowISO } from "@/utils/date";
import { createId } from "@/utils/id";

export class LuminaDB extends Dexie {
  users!: Table<User, string>;
  projects!: Table<Project, string>;
  tasks!: Table<Task, string>;
  goals!: Table<Goal, string>;
  notes!: Table<Note, string>;
  activities!: Table<Activity, string>;
  conversations!: Table<Conversation, string>;
  messages!: Table<ChatMessage, string>;
  preferences!: Table<UserPreferences, string>;
  systemSettings!: Table<SystemSettings, string>;
  syncQueue!: Table<SyncOperation, string>;

  constructor() {
    super("lumina-workspace-db");
    this.version(1).stores({
      users: "id, email, role, status",
      projects: "id, userId, status, createdAt",
      tasks: "id, projectId, status, priority, dueDate, order, completedAt",
      goals: "id, category, status, deadline",
      notes: "id, category, pinned, updatedAt",
      activities: "id, entityType, createdAt",
      conversations: "id, pinned, updatedAt",
      messages: "id, conversationId, createdAt",
      preferences: "id",
      systemSettings: "defaultRole",
      syncQueue: "id, entity, status, createdAt",
    });
  }
}

export const db = new LuminaDB();

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (typeof window === "undefined") return;
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const userCount = await db.users.count();
    if (userCount > 0) return;

    const now = nowISO();
    const createdPast = addDays(new Date(), -SEED_HISTORY_DAYS).toISOString();

    const demoUsers: User[] = [
      {
        id: "user-demo",
        name: "Aria Chen",
        email: "demo@lumina.app",
        passwordHash: DEMO_PASSWORD,
        passwordSalt: "local",
        role: "user",
        plan: "free",
        status: "active",
        avatar: null,
        bio: "Product Designer",
        isDemo: true,
        createdAt: createdPast,
        updatedAt: now,
        lastLoginAt: now,
      },
      {
        id: "user-pro",
        name: "Noah Vance",
        email: "pro@lumina.app",
        passwordHash: DEMO_PASSWORD,
        passwordSalt: "local",
        role: "premium",
        plan: "premium",
        status: "active",
        avatar: null,
        bio: "Principal Engineer",
        isDemo: true,
        createdAt: createdPast,
        updatedAt: now,
        lastLoginAt: now,
      },
      {
        id: "user-admin",
        name: "Iris Okafor",
        email: "admin@lumina.app",
        passwordHash: DEMO_PASSWORD,
        passwordSalt: "local",
        role: "admin",
        plan: "team",
        status: "active",
        avatar: null,
        bio: "Head of Operations",
        isDemo: true,
        createdAt: createdPast,
        updatedAt: now,
        lastLoginAt: now,
      },
    ];

    const projects: Project[] = [
      {
        id: "proj-core",
        userId: "user-demo",
        name: "LUMINA Launch",
        description: "Core product release, PWA polish, and Android APK packaging.",
        color: "#7C3AED",
        status: "active",
        createdAt: addDays(new Date(), -21).toISOString(),
        updatedAt: now,
      },
      {
        id: "proj-growth",
        userId: "user-demo",
        name: "Q4 Deep Work",
        description: "High-leverage engineering and design sprints.",
        color: "#00D4FF",
        status: "active",
        createdAt: addDays(new Date(), -14).toISOString(),
        updatedAt: now,
      },
      {
        id: "proj-wellness",
        userId: "user-demo",
        name: "Personal OS",
        description: "Health, reading, and weekly reflection rituals.",
        color: "#00FFA3",
        status: "active",
        createdAt: addDays(new Date(), -10).toISOString(),
        updatedAt: now,
      },
    ];

    const tasks: Task[] = [
      {
        id: "task-1",
        userId: "user-demo",
        title: "Finalize glassmorphic design tokens",
        description: "Verify 24px backdrop blur, 28px radius, and 60fps aurora blobs.",
        status: "in_progress",
        priority: "urgent",
        tags: ["design", "ui"],
        dueDate: now,
        projectId: "proj-core",
        goalId: "goal-1",
        estimateMinutes: 45,
        order: 0,
        completedAt: null,
        createdAt: addDays(new Date(), -3).toISOString(),
        updatedAt: now,
      },
      {
        id: "task-2",
        userId: "user-demo",
        title: "Test offline IndexedDB sync queue",
        description: "Simulate airplane mode and verify queued mutations replay cleanly.",
        status: "todo",
        priority: "high",
        tags: ["offline", "dexie"],
        dueDate: addDays(new Date(), 1).toISOString(),
        projectId: "proj-core",
        goalId: "goal-1",
        estimateMinutes: 30,
        order: 1,
        completedAt: null,
        createdAt: addDays(new Date(), -2).toISOString(),
        updatedAt: now,
      },
      {
        id: "task-3",
        userId: "user-demo",
        title: "Prepare Capacitor Android build",
        description: "Run cap sync android and verify splash screen & status bar.",
        status: "todo",
        priority: "medium",
        tags: ["mobile", "android"],
        dueDate: addDays(new Date(), 3).toISOString(),
        projectId: "proj-core",
        goalId: null,
        estimateMinutes: 60,
        order: 2,
        completedAt: null,
        createdAt: addDays(new Date(), -2).toISOString(),
        updatedAt: now,
      },
      {
        id: "task-4",
        userId: "user-demo",
        title: "Ship weekly product changelog",
        description: "Summarize key milestones and share with early adopters.",
        status: "done",
        priority: "low",
        tags: ["growth"],
        dueDate: addDays(new Date(), -1).toISOString(),
        projectId: "proj-growth",
        goalId: null,
        estimateMinutes: 20,
        order: 3,
        completedAt: addDays(new Date(), -1).toISOString(),
        createdAt: addDays(new Date(), -5).toISOString(),
        updatedAt: addDays(new Date(), -1).toISOString(),
      },
      {
        id: "task-5",
        userId: "user-demo",
        title: "Morning 5km run & mobility",
        description: "Keep streak alive before deep work block.",
        status: "done",
        priority: "medium",
        tags: ["health"],
        dueDate: now,
        projectId: "proj-wellness",
        goalId: "goal-3",
        estimateMinutes: 35,
        order: 4,
        completedAt: now,
        createdAt: addDays(new Date(), -1).toISOString(),
        updatedAt: now,
      },
    ];

    const goals: Goal[] = [
      {
        id: "goal-1",
        userId: "user-demo",
        title: "Ship LUMINA v1.0",
        description: "Launch web, PWA, and Android APK with 99.9% offline reliability.",
        category: "career",
        progress: 74,
        status: "active",
        deadline: addDays(new Date(), 14).toISOString(),
        manualProgress: true,
        projectId: null,
        color: "#7C3AED",
        milestones: [
          { id: "m-1", title: "Design system & aurora canvas", done: true },
          { id: "m-2", title: "Offline-first Dexie CRUD", done: true },
          { id: "m-3", title: "AI Workspace & Vercel deploy", done: false },
        ],
        createdAt: addDays(new Date(), -20).toISOString(),
        updatedAt: now,
      },
      {
        id: "goal-2",
        userId: "user-demo",
        title: "Deep Work Hours",
        description: "Complete 40 hours of distraction-free focus this month.",
        category: "learning",
        progress: 70,
        status: "active",
        deadline: addDays(new Date(), 10).toISOString(),
        manualProgress: true,
        projectId: null,
        color: "#00D4FF",
        milestones: [
          { id: "m-4", title: "First 15 hours", done: true },
          { id: "m-5", title: "Reach 30 hours", done: false },
        ],
        createdAt: addDays(new Date(), -15).toISOString(),
        updatedAt: now,
      },
      {
        id: "goal-3",
        userId: "user-demo",
        title: "Run 100km",
        description: "Consistent Zone 2 cardio across the quarter.",
        category: "health",
        progress: 62,
        status: "active",
        deadline: addDays(new Date(), 25).toISOString(),
        manualProgress: true,
        projectId: null,
        color: "#00FFA3",
        milestones: [
          { id: "m-6", title: "50km milestone", done: true },
          { id: "m-7", title: "75km milestone", done: false },
        ],
        createdAt: addDays(new Date(), -30).toISOString(),
        updatedAt: now,
      },
    ];

    const notes: Note[] = [
      {
        id: "note-1",
        userId: "user-demo",
        title: "LUMINA Architecture & Offline Strategy",
        content:
          "<h2>Offline-First Principles</h2><p>Every mutation writes to <strong>IndexedDB</strong> via Dexie first, then enqueues a <code>SyncOperation</code> for background replay when connectivity returns.</p><ul><li>Zero loading spinners for local CRUD</li><li>Optimistic UI updates with spring physics</li><li>Pluggable AI provider adapter</li></ul>",
        plainText:
          "Offline-First Principles. Every mutation writes to IndexedDB via Dexie first, then enqueues a SyncOperation for background replay when connectivity returns.",
        category: "work",
        tags: ["architecture", "offline"],
        pinned: true,
        color: "#7C3AED",
        wordCount: 24,
        createdAt: addDays(new Date(), -7).toISOString(),
        updatedAt: now,
      },
      {
        id: "note-2",
        userId: "user-demo",
        title: "Weekly Reflection — Focus & Energy",
        content:
          "<h2>What went well</h2><p>Morning deep work blocks before checking messages doubled output. Keeping the workspace minimal and distraction-free made a huge difference.</p>",
        plainText:
          "What went well. Morning deep work blocks before checking messages doubled output.",
        category: "journal",
        tags: ["reflection", "habits"],
        pinned: false,
        color: "#7C3AED",
        wordCount: 24,
        createdAt: addDays(new Date(), -2).toISOString(),
        updatedAt: addDays(new Date(), -2).toISOString(),
      },
    ];

    const activities: Activity[] = [
      {
        id: createId("act"),
        userId: "user-demo",
        type: "task_completed",
        title: "Completed Morning 5km run & mobility",
        description: "",
        entityType: "task",
        entityId: "task-5",
        createdAt: now,
      },
      {
        id: createId("act"),
        userId: "user-demo",
        type: "goal_milestone",
        title: "Updated Ship LUMINA v1.0 to 74%",
        description: "",
        entityType: "goal",
        entityId: "goal-1",
        createdAt: addDays(new Date(), -1).toISOString(),
      },
      {
        id: createId("act"),
        userId: "user-demo",
        type: "note_created",
        title: "Pinned LUMINA Architecture & Offline Strategy",
        description: "",
        entityType: "note",
        entityId: "note-1",
        createdAt: addDays(new Date(), -2).toISOString(),
      },
    ];

    const conversations: Conversation[] = [
      {
        id: "conv-1",
        userId: "user-demo",
        title: "Sprint Planning & Prioritization",
        provider: "lumina-local",
        messageCount: 1,
        pinned: true,
        createdAt: addDays(new Date(), -1).toISOString(),
        updatedAt: now,
      },
    ];

    const messages: ChatMessage[] = [
      {
        id: "msg-1",
        conversationId: "conv-1",
        role: "assistant",
        content:
          "Welcome to LUMINA AI. I can help you break down goals into actionable tasks, summarize your notes, or plan your deep-work blocks. What are we focusing on today?",
        status: "done",
        createdAt: addDays(new Date(), -1).toISOString(),
      },
    ];

    const systemSettings: SystemSettings = {
      allowSignups: true,
      maintenanceMode: false,
      defaultRole: "user",
      aiEnabled: true,
      analyticsEnabled: true,
      projectsEnabled: true,
      telemetry: false,
      maxFreeProjects: 3,
      updatedAt: now,
    };

    const preferences: UserPreferences[] = demoUsers.map((u) => ({
      id: u.id,
      language: "en",
      effects: "full",
      haptics: true,
      notifications: {
        push: true,
        email: true,
        inApp: true,
        taskReminders: true,
        goalMilestones: true,
        aiInsights: true,
        weeklyReport: false,
        quietHours: false,
      },
      security: {
        twoFactor: false,
        biometric: false,
        sessionTimeout: "24h",
        loginAlerts: true,
      },
      updatedAt: now,
    }));

    await db.transaction(
      "rw",
      [
        db.users,
        db.projects,
        db.tasks,
        db.goals,
        db.notes,
        db.activities,
        db.conversations,
        db.messages,
        db.systemSettings,
        db.preferences,
      ],
      async () => {
        await db.users.bulkPut(demoUsers);
        await db.projects.bulkPut(projects);
        await db.tasks.bulkPut(tasks);
        await db.goals.bulkPut(goals);
        await db.notes.bulkPut(notes);
        await db.activities.bulkPut(activities);
        await db.conversations.bulkPut(conversations);
        await db.messages.bulkPut(messages);
        await db.systemSettings.put(systemSettings);
        await db.preferences.bulkPut(preferences);
      }
    );
  })();

  return seedPromise;
}
