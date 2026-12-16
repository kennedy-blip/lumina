"use client";

import { create } from "zustand";

interface UIState {
  apkModalOpen: boolean;
  commandPaletteOpen: boolean;
  mobileMenuOpen: boolean;
  setApkModalOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  apkModalOpen: false,
  commandPaletteOpen: false,
  mobileMenuOpen: false,
  setApkModalOpen: (open) => set({ apkModalOpen: open }),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleCommandPalette: () =>
    set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),
}));
