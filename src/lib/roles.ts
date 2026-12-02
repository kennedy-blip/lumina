import type { Plan, Role } from "@/types";

/**
 * Role hierarchy. Higher rank implies every capability of the ranks below.
 *
 *  guest   -> landing page only
 *  user    -> dashboard, tasks, goals, notes
 *  premium -> + AI workspace, unlimited projects, analytics
 *  admin   -> + user management, system settings, analytics center
 */
export const ROLE_RANK: Record<Role, number> = {
  guest: 0,
  user: 1,
  premium: 2,
  admin: 3,
};

export type Permission =
  | "dashboard:view"
  | "tasks:manage"
  | "goals:manage"
  | "notes:manage"
  | "projects:manage"
  | "ai:use"
  | "analytics:view"
  | "admin:users"
  | "admin:settings"
  | "admin:analytics";

export const PERMISSIONS: Record<Permission, Role[]> = {
  "dashboard:view": ["user", "premium", "admin"],
  "tasks:manage": ["user", "premium", "admin"],
  "goals:manage": ["user", "premium", "admin"],
  "notes:manage": ["user", "premium", "admin"],
  "projects:manage": ["user", "premium", "admin"],
  "ai:use": ["premium", "admin"],
  "analytics:view": ["premium", "admin"],
  "admin:users": ["admin"],
  "admin:settings": ["admin"],
  "admin:analytics": ["admin"],
};

export interface RoleMeta {
  label: string;
  short: string;
  description: string;
  /** Minimum role required to unlock the role's feature set. */
  highlights: string[];
  accent: string;
}

export const ROLE_META: Record<Role, RoleMeta> = {
  guest: {
    label: "Guest",
    short: "Guest",
    description: "Exploring LUMINA before creating an account.",
    highlights: ["Landing page"],
    accent: "#94A3B8",
  },
  user: {
    label: "User",
    short: "User",
    description: "The personal workspace: tasks, goals and notes.",
    highlights: ["Dashboard", "Tasks", "Goals", "Notes", `Up to 3 projects`],
    accent: "#00D4FF",
  },
  premium: {
    label: "Premium",
    short: "Pro",
    description: "AI assistance, unlimited projects and deep analytics.",
    highlights: ["AI Workspace", "Unlimited projects", "Analytics"],
    accent: "#7C3AED",
  },
  admin: {
    label: "Admin",
    short: "Admin",
    description: "Full platform control and operational visibility.",
    highlights: ["User management", "System settings", "Analytics center"],
    accent: "#FFB649",
  },
};

export const PLAN_TO_ROLE: Record<Plan, Role> = {
  free: "user",
  premium: "premium",
  team: "admin",
};

export const ROLE_TO_PLAN: Record<Role, Plan> = {
  guest: "free",
  user: "free",
  premium: "premium",
  admin: "team",
};

export function hasRole(current: Role | null | undefined, required: Role): boolean {
  if (!current) return required === "guest";
  return ROLE_RANK[current] >= ROLE_RANK[required];
}

export function can(role: Role | null | undefined, permission: Permission): boolean {
  if (!role) return false;
  return PERMISSIONS[permission].includes(role);
}

export function isPremium(role: Role | null | undefined): boolean {
  return hasRole(role, "premium");
}

export function isAdmin(role: Role | null | undefined): boolean {
  return role === "admin";
}
