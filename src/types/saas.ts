export type OrgRole = "owner" | "admin" | "manager" | "member" | "guest";

export type SubscriptionTier = "free" | "pro" | "enterprise";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  tier: SubscriptionTier;
  ownerId: string;
  createdAt: string;
}

export interface OrgMember {
  id: string;
  orgId: string;
  userId: string;
  name: string;
  email: string;
  avatar: string | null;
  role: OrgRole;
  joinedAt: string;
}

export type InviteStatus = "pending" | "accepted" | "expired";
export type InviteMethod = "email" | "link" | "qr";

export interface OrgInvite {
  id: string;
  orgId: string;
  email: string;
  role: OrgRole;
  method: InviteMethod;
  token: string;
  status: InviteStatus;
  createdAt: string;
  expiresAt: string;
}

export interface PresenceUser {
  id: string;
  name: string;
  avatar: string | null;
  role: OrgRole;
  online: boolean;
  typingIn?: string | null;
  lastSeen: string;
  color: string;
}

export interface CursorPosition {
  userId: string;
  name: string;
  color: string;
  x: number;
  y: number;
  route: string;
}

export type ChatChannelId = "general" | "design" | "development" | "marketing";

export interface ChatChannel {
  id: ChatChannelId;
  orgId: string;
  name: string;
  description: string;
}

export interface ChannelMessage {
  id: string;
  channelId: ChatChannelId;
  orgId: string;
  authorId: string;
  authorName: string;
  content: string;
  replyToId?: string | null;
  reactions: Record<string, string[]>;
  attachmentName?: string | null;
  createdAt: string;
}

export type NotificationKind =
  | "task_assigned"
  | "comment_added"
  | "mentioned"
  | "goal_completed";

export interface WorkspaceNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export type AIProviderId = "openai" | "gemini" | "claude" | "mistral" | "custom";

export interface AITool {
  id: string;
  name: string;
  icon: string;
  description: string;
  capabilityLevel: "Standard" | "Pro" | "Expert";
  promptPrefix: string;
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  prompt: string;
  personality: string;
  model: string;
  provider: AIProviderId;
  actions: string[];
}

export type KanbanColumnId =
  | "backlog"
  | "todo"
  | "in_progress"
  | "review"
  | "done";

export interface KanbanCard {
  id: string;
  orgId: string;
  projectId: string;
  title: string;
  description: string;
  column: KanbanColumnId;
  priority: "low" | "medium" | "high" | "urgent";
  assigneeName: string;
  dueDate: string | null;
  order: number;
}

export interface WorkspaceFile {
  id: string;
  orgId: string;
  name: string;
  folder: string;
  sizeBytes: number;
  mimeType: string;
  updatedAt: string;
  uploadedBy: string;
}

export type CustomThemeId =
  | "default"
  | "cyber-neon"
  | "ocean-aurora"
  | "space-black"
  | "emerald-glass"
  | "royal-gold";

export interface CustomThemePreset {
  id: CustomThemeId;
  name: string;
  accent: string;
  secondary: string;
  tertiary: string;
  bg: string;
}

export interface AuditLogEntry {
  id: string;
  orgId: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
}

export interface ApkReleaseInfo {
  version: string;
  size: string;
  releasedAt: string;
  notes: string[];
}
