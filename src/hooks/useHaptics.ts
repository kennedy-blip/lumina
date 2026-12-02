"use client";

import { useCallback } from "react";
import { isNative } from "@/lib/native";

export function useHaptics() {
  const impact = useCallback(async (style: "light" | "medium" | "heavy" = "light") => {
    if (!isNative()) return;
    try {
      const { Haptics, ImpactStyle } = await import("@capacitor/haptics");
      const map = {
        light: ImpactStyle.Light,
        medium: ImpactStyle.Medium,
        heavy: ImpactStyle.Heavy,
      };
      await Haptics.impact({ style: map[style] });
    } catch {
      // Ignore on unsupported platforms
    }
  }, []);

  return { impact };
}
