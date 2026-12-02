/**
 * LUMINA domain model.
 * Every persisted entity is JSON-serialisable so the same records can be
 * written to IndexedDB, queued for sync and shipped over the wire unchanged.
 */

export type Role = "guest" | "user" | "premium" | "admin";
export type Plan = "free" | "premium" | "team";
export type ThemeMode = "dark" | "light" | "system";
export type Language = "en" | "es" | "fr" | "de" | "sw";

export type Priority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "todo" | "in_progress" | "done";
export type GoalStatus = "active" | "completed" | "paused";
export type ProjectStatus = "active" | "completed" | "archived";

export type SyncStatus = "idle" | "offline" | "syncing" | "synced" | "error";
export type SyncAction = "create" | "update" | "delete";
export type SyncOperationStatus = "pending" | "processing" | "failed" | "synced";

export type EntityType = "task" | "goal" | "note" | "project" | "conversation";
export type ActivityType =
  | "task_created"
  | "task_completed"
  | "task_updated"
  | "goal_created"
  | "goal_milestone"
  | "goal_completed"
  | "note_created"
  | "note_updated"
  | "project_created"
  | "ai_prompt"
  | "account"
  | "sync";

export interface BaseEntity {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

/* -------------------------------------------------------------------------- */
/* Identity                                                                   */
/* -------------------------------------------------------------------------- */

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  plan: Plan;
  avatar: string | null;
  bio: string;
  status: "active" | "suspended";
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string | null;
  isDemo?: boolean;
}

/** The user object without secrets — what the UI and stores work with. */
export type PublicUser = Omit<User, "passwordHash" | "passwordSalt">;

export interface Session {
  userId: string;
  remember: boolean;
  createdAt: string;
  expiresAt: string;
}

/* -------------------------------------------------------------------------- */
/* Workspace                                                                  */
/* -------------------------------------------------------------------------- */

export interface Task extends BaseEntity {
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  tags: string[];
  dueDate: string | null;
  completedAt: string | null;
  /** Sort position inside its column. Lower comes first. */
  order: number;
  projectId: string | null;
  goalId: string | null;
  estimateMinutes: number | null;
}

export type TaskDraft = Omit<Task, "id" | "userId" | "createdAt" | "updatedAt" | "completedAt">;

export interface Milestone {
  id: string;
  title: string;
  done: boolean;
}

export interface Goal extends BaseEntity {
  title: string;
  description: string;
  category: string;
  color: string;
  deadline: string | null;
  status: GoalStatus;
  milestones: Milestone[];
  /** 0–100. Derived from milestones unless `manualProgress` is set. */
  progress: number;
  manualProgress: boolean;
  projectId: string | null;
}

export interface Note extends BaseEntity {
  title: string;
  /** Sanitised HTML produced by the rich text editor. */
  content: string;
  /** Plain-text projection used for search and previews. */
  plainText: string;
  category: string;
  tags: string[];
  pinned: boolean;
  color: string;
  wordCount: number;
}

export interface Project extends BaseEntity {
  name: string;
  description: string;
  color: string;
  status: ProjectStatus;
}

export interface Activity {
  id: string;
  userId: string;
  type: ActivityType;
  title: string;
  description: string;
  entityType: EntityType | null;
  entityId: string | null;
  createdAt: string;
}

/* -------------------------------------------------------------------------- */
/* AI workspace                                                               */
/* -------------------------------------------------------------------------- */

export type ChatRole = "user" | "assistant" | "system";

export interface Conversation extends BaseEntity {
  title: string;
  pinned: boolean;
  provider: string;
  messageCount: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  status: "streaming" | "done" | "error";
  latencyMs?: number;
}

/* -------------------------------------------------------------------------- */
/* Settings                                                                   */
/* -------------------------------------------------------------------------- */

export interface NotificationPrefs {
  push: boolean;
  email: boolean;
  inApp: boolean;
  taskReminders: boolean;
  goalMilestones: boolean;
  aiInsights: boolean;
  weeklyReport: boolean;
  quietHours: boolean;
}

export interface SecurityPrefs {
  twoFactor: boolean;
  biometric: boolean;
  sessionTimeout: "never" | "1h" | "24h" | "7d";
  loginAlerts: boolean;
}

export interface UserPreferences {
  id: string; // userId
  language: Language;
  effects: "full" | "lite";
  haptics: boolean;
  notifications: NotificationPrefs;
  security: SecurityPrefs;
  updatedAt: string;
}

export interface SystemSettings {
  allowSignups: boolean;
  maintenanceMode: boolean;
  defaultRole: Role;
  aiEnabled: boolean;
  analyticsEnabled: boolean;
  projectsEnabled: boolean;
  telemetry: boolean;
  maxFreeProjects: number;
  updatedAt: string;
}

/* -------------------------------------------------------------------------- */
/* Offline sync                                                               */
/* -------------------------------------------------------------------------- */

export interface SyncOperation {
  id: string;
  userId: string;
  entity: EntityType;
  entityId: string;
  action: SyncAction;
  payload: unknown;
  createdAt: string;
  attempts: number;
  status: SyncOperationStatus;
  lastError: string | null;
}

/* -------------------------------------------------------------------------- */
/* Misc                                                                       */
/* -------------------------------------------------------------------------- */

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

export type IconName = string;
