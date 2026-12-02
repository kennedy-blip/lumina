"use client";

import { create } from "zustand";
import type { PublicUser } from "@/types";
import {
  clearSession,
  getCurrentUser,
  loginWithEmail,
  signUpWithEmail,
  toPublicUser,
} from "@/services/auth";
import { db } from "@/services/db";
import { nowISO } from "@/utils/date";

interface AuthState {
  user: PublicUser | null;
  loading: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  login: (email: string, password: string, remember?: boolean) => Promise<PublicUser>;
  signUp: (name: string, email: string, password: string) => Promise<PublicUser>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<PublicUser, "name" | "bio" | "avatar">>) => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  initialized: false,

  initialize: async () => {
    if (get().initialized) return;
    set({ loading: true });
    try {
      const user = await getCurrentUser();
      set({ user, initialized: true, loading: false });
    } catch {
      set({ user: null, initialized: true, loading: false });
    }
  },

  login: async (email, password, remember = true) => {
    set({ loading: true });
    try {
      const user = await loginWithEmail(email, password, remember);
      set({ user, loading: false, initialized: true });
      return user;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  signUp: async (name, email, password) => {
    set({ loading: true });
    try {
      const user = await signUpWithEmail(name, email, password);
      set({ user, loading: false, initialized: true });
      return user;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  logout: () => {
    clearSession();
    set({ user: null });
  },

  updateProfile: async (patch) => {
    const current = get().user;
    if (!current) return;
    await db.users.update(current.id, { ...patch, updatedAt: nowISO() });
    const updated = await db.users.get(current.id);
    if (updated) set({ user: toPublicUser(updated) });
  },

  refreshUser: async () => {
    const current = get().user;
    if (!current) return;
    const updated = await db.users.get(current.id);
    if (updated) set({ user: toPublicUser(updated) });
  },
}));
