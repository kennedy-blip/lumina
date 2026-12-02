import type { OrgRole } from "@/types/saas";

export type OrgPermission =
  | "view_workspace"
  | "create_tasks"
  | "edit_tasks"
  | "delete_tasks"
  | "manage_projects"
  | "invite_members"
  | "manage_roles"
  | "view_analytics"
  | "use_ai_workspace"
  | "delete_org"
  | "change_billing"
  | "transfer_ownership";

export const ORG_ROLE_RANK: Record<OrgRole, number> = {
  guest: 0,
  member: 1,
  manager: 2,
  admin: 3,
  owner: 4,
};

export const ORG_PERMISSIONS_MATRIX: Record<OrgRole, OrgPermission[]> = {
  guest: ["view_workspace"],
  member: ["view_workspace", "create_tasks", "edit_tasks", "use_ai_workspace"],
  manager: [
    "view_workspace",
    "create_tasks",
    "edit_tasks",
    "delete_tasks",
    "manage_projects",
    "invite_members",
    "view_analytics",
    "use_ai_workspace",
  ],
  admin: [
    "view_workspace",
    "create_tasks",
    "edit_tasks",
    "delete_tasks",
    "manage_projects",
    "invite_members",
    "manage_roles",
    "view_analytics",
    "use_ai_workspace",
  ],
  owner: [
    "view_workspace",
    "create_tasks",
    "edit_tasks",
    "delete_tasks",
    "manage_projects",
    "invite_members",
    "manage_roles",
    "view_analytics",
    "use_ai_workspace",
    "delete_org",
    "change_billing",
    "transfer_ownership",
  ],
};

export function hasOrgPermission(role: OrgRole, permission: OrgPermission): boolean {
  return ORG_PERMISSIONS_MATRIX[role].includes(permission);
}

export function isOwnerOnlyPermission(permission: OrgPermission): boolean {
  return (
    permission === "delete_org" ||
    permission === "change_billing" ||
    permission === "transfer_ownership"
  );
}
