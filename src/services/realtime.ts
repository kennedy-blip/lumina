import type { CursorPosition, PresenceUser } from "@/types/saas";
import { nowISO } from "@/utils/date";

export const INITIAL_PRESENCE: PresenceUser[] = [
  {
    id: "user-demo",
    name: "Aria Chen",
    avatar: null,
    role: "owner",
    online: true,
    typingIn: null,
    lastSeen: nowISO(),
    color: "#7C3AED",
  },
  {
    id: "user-pro",
    name: "Noah Vance",
    avatar: null,
    role: "admin",
    online: true,
    typingIn: "#development",
    lastSeen: nowISO(),
    color: "#00D4FF",
  },
  {
    id: "user-admin",
    name: "Iris Okafor",
    avatar: null,
    role: "manager",
    online: true,
    typingIn: null,
    lastSeen: nowISO(),
    color: "#00FFA3",
  },
  {
    id: "user-maya",
    name: "Maya Lin",
    avatar: null,
    role: "member",
    online: false,
    typingIn: null,
    lastSeen: nowISO(),
    color: "#FFB649",
  },
];

export const INITIAL_CURSORS: CursorPosition[] = [
  {
    userId: "user-pro",
    name: "Noah Vance",
    color: "#00D4FF",
    x: 68,
    y: 28,
    route: "/projects",
  },
  {
    userId: "user-admin",
    name: "Iris Okafor",
    color: "#00FFA3",
    x: 34,
    y: 62,
    route: "/projects",
  },
];
