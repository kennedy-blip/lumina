import { db, ensureSeeded } from "./db";
import type { PublicUser, Session, User } from "@/types";
import { SESSION_STORAGE_KEY } from "@/lib/constants";
import { nowISO } from "@/utils/date";
import { createId } from "@/utils/id";

export function toPublicUser(user: User): PublicUser {
  const { passwordHash: _pw, passwordSalt: _salt, ...rest } = user;
  void _pw;
  void _salt;
  return rest;
}

export function getStoredSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      localStorage.getItem(SESSION_STORAGE_KEY) ??
      sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function saveSession(session: Session, remember = true): void {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(session);
  if (remember) {
    localStorage.setItem(SESSION_STORAGE_KEY, serialized);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } else {
    sessionStorage.setItem(SESSION_STORAGE_KEY, serialized);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_STORAGE_KEY);
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
}

export async function loginWithEmail(
  email: string,
  password: string,
  remember = true
): Promise<PublicUser> {
  await ensureSeeded();
  const normalized = email.trim().toLowerCase();
  const user = await db.users.where("email").equals(normalized).first();
  if (!user || user.passwordHash !== password) {
    throw new Error("Invalid email or password.");
  }
  if (user.status === "suspended") {
    throw new Error("This account has been suspended.");
  }
  const now = nowISO();
  await db.users.update(user.id, { lastLoginAt: now, updatedAt: now });
  const session: Session = {
    userId: user.id,
    remember,
    createdAt: now,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };
  saveSession(session, remember);
  return toPublicUser(user);
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string
): Promise<PublicUser> {
  await ensureSeeded();
  const normalized = email.trim().toLowerCase();
  const existing = await db.users.where("email").equals(normalized).first();
  if (existing) {
    throw new Error("An account with this email already exists.");
  }
  const now = nowISO();
  const newUser: User = {
    id: createId("user"),
    name: name.trim(),
    email: normalized,
    passwordHash: password,
    passwordSalt: "local",
    role: "user",
    plan: "free",
    status: "active",
    avatar: null,
    bio: "Creator",
    createdAt: now,
    updatedAt: now,
    lastLoginAt: now,
  };
  await db.users.put(newUser);
  await db.preferences.put({
    id: newUser.id,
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
  });
  const session: Session = {
    userId: newUser.id,
    remember: true,
    createdAt: now,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };
  saveSession(session, true);
  return toPublicUser(newUser);
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  await ensureSeeded();
  const session = getStoredSession();
  if (!session) return null;
  const user = await db.users.get(session.userId);
  if (!user) {
    clearSession();
    return null;
  }
  return toPublicUser(user);
}
