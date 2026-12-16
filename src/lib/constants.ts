import type { GoalStatus, Priority, ProjectStatus, TaskStatus } from "@/types";

export const APP_NAME = "LUMINA";
export const APP_TAGLINE = "Organize Everything. Achieve More.";
export const APP_DESCRIPTION =
  "LUMINA is a premium, offline-first workspace that brings tasks, goals, notes and an AI assistant together in one calm, glassmorphic space.";

export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://lumina.app";
export const APP_VERSION = "1.0.0";

/** Public download location for the Android build. */
export const APK_URL = "/releases/lumina.apk";
export const APK_FILENAME = "lumina.apk";

export const SESSION_STORAGE_KEY = "lumina.session";
export const INSTALL_DISMISSED_KEY = "lumina.install-dismissed";
export const SPLASH_SEEN_KEY = "lumina.splash-seen";

/** Free accounts can create this many projects. Premium removes the cap. */
export const FREE_PROJECT_LIMIT = 3;

export const TASK_STATUSES: { id: TaskStatus; label: string; color: string }[] = [
  { id: "todo", label: "To do", color: "#00D4FF" },
  { id: "in_progress", label: "In progress", color: "#FFB649" },
  { id: "done", label: "Done", color: "#00FFA3" },
];

export const TASK_STATUS_LABEL: Record<TaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

export const PRIORITIES: { id: Priority; label: string; color: string; weight: number }[] = [
  { id: "low", label: "Low", color: "#94A3B8", weight: 0 },
  { id: "medium", label: "Medium", color: "#00D4FF", weight: 1 },
  { id: "high", label: "High", color: "#FFB649", weight: 2 },
  { id: "urgent", label: "Urgent", color: "#FF4D6D", weight: 3 },
];

export const PRIORITY_META: Record<Priority, { label: string; color: string; weight: number }> =
  PRIORITIES.reduce(
    (acc, item) => {
      acc[item.id] = { label: item.label, color: item.color, weight: item.weight };
      return acc;
    },
    {} as Record<Priority, { label: string; color: string; weight: number }>,
  );

export const GOAL_STATUSES: { id: GoalStatus; label: string; color: string }[] = [
  { id: "active", label: "Active", color: "#00D4FF" },
  { id: "completed", label: "Completed", color: "#00FFA3" },
  { id: "paused", label: "Paused", color: "#FFB649" },
];

export const PROJECT_STATUSES: { id: ProjectStatus; label: string }[] = [
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
  { id: "archived", label: "Archived" },
];

export const NOTE_CATEGORIES = [
  "Ideas",
  "Meeting",
  "Research",
  "Planning",
  "Journal",
  "Reference",
] as const;

export const GOAL_CATEGORIES = [
  "Career",
  "Product",
  "Health",
  "Finance",
  "Learning",
  "Personal",
] as const;

export const BRAND_COLORS = [
  "#7C3AED",
  "#00D4FF",
  "#00FFA3",
  "#FFB649",
  "#FF4D6D",
  "#F472B6",
  "#60A5FA",
  "#A78BFA",
];

export const DEMO_ACCOUNTS = {
  user: { email: "demo@lumina.app", name: "Aria Chen" },
  premium: { email: "pro@lumina.app", name: "Noah Vance" },
  admin: { email: "admin@lumina.app", name: "Iris Okafor" },
} as const;

export const DEMO_PASSWORD = "lumina123";

/** Number of days of history the sample workspace spans. */
export const SEED_HISTORY_DAYS = 45;
