"use client";

import { memo } from "react";
import { CUSTOM_THEMES, useSaaSStore } from "@/store/useSaaSStore";

export const AuroraBackground = memo(function AuroraBackground() {
  const customTheme = useSaaSStore((s) => s.customTheme);
  const preset =
    CUSTOM_THEMES.find((t) => t.id === customTheme) ?? CUSTOM_THEMES[0];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background transition-colors duration-700"
    >
      {/* Layer 1: Slow deep mesh */}
      <div
        className="aurora-blob absolute -left-36 -top-36 h-[580px] w-[580px] rounded-full opacity-35 blur-[120px] dark:opacity-30"
        style={{
          background: `radial-gradient(circle, ${preset.accent} 0%, transparent 70%)`,
          animation: "aurora-drift-1 30s ease-in-out infinite",
        }}
      />

      {/* Layer 2: Medium mid-depth mesh */}
      <div
        className="aurora-blob absolute -right-28 top-1/4 h-[480px] w-[480px] rounded-full opacity-30 blur-[110px] dark:opacity-25"
        style={{
          background: `radial-gradient(circle, ${preset.secondary} 0%, transparent 70%)`,
          animation: "aurora-drift-2 22s ease-in-out infinite",
        }}
      />

      {/* Layer 3: Fast foreground accent mesh */}
      <div
        className="aurora-blob absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full opacity-25 blur-[100px] dark:opacity-20"
        style={{
          background: `radial-gradient(circle, ${preset.tertiary} 0%, transparent 70%)`,
          animation: "aurora-drift-3 16s ease-in-out infinite",
        }}
      />

      <div
        className="absolute inset-0 opacity-40 dark:opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, transparent 0%, hsl(var(--background)) 85%)",
        }}
      />
    </div>
  );
});
