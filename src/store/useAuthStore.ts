"use client";

import { create } from "zustand";
import type { PublicUser } from "@/types";
import { nowISO } from "@/utils/date";

const DEFAULT_PRO_USER: PublicUser = {
  id: "user-demo",
  email: "aria@lumina.app",
  name: "Aria Chen",
  role: "admin",
  plan: "team",
  avatar: null,
  bio: "Product Architect · Full Pro Access",
  status: "active",
  createdAt: nowISO(),
  updatedAt: nowISO(),
  lastLoginAt: nowISO(),
  isDemo: false,
};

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
  user: DEFAULT_PRO_USER,
  loading: false,
  initialized: true,

  initialize: async () => {
    set({ user: DEFAULT_PRO_USER, initialized: true, loading: false });
  },

  login: async () => DEFAULT_PRO_USER,
  signUp: async (name, email) => {
    const u = { ...DEFAULT_PRO_USER, name, email };
    set({ user: u });
    return u;
  },
  logout: () => {
    // No-op: open workspace mode
  },

  updateProfile: async (patch) => {
    const current = get().user ?? DEFAULT_PRO_USER;
    set({ user: { ...current, ...patch, updatedAt: nowISO() } });
  },

  refreshUser: async () => {},
}));
