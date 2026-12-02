"use client";

import { memo } from "react";

export const AuroraBackground = memo(function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background transition-colors duration-500"
    >
      {/* Primary violet aurora blob */}
      <div
        className="aurora-blob absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full opacity-35 blur-[110px] dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.85) 0%, rgba(124,58,237,0) 70%)",
          animation: "aurora-drift-1 24s ease-in-out infinite",
        }}
      />

      {/* Secondary cyan aurora blob */}
      <div
        className="aurora-blob absolute -right-24 top-1/4 h-[460px] w-[460px] rounded-full opacity-30 blur-[110px] dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.8) 0%, rgba(0,212,255,0) 70%)",
          animation: "aurora-drift-2 28s ease-in-out infinite",
        }}
      />

      {/* Emerald accent aurora blob */}
      <div
        className="aurora-blob absolute -bottom-36 left-1/3 h-[440px] w-[440px] rounded-full opacity-20 blur-[120px] dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,163,0.65) 0%, rgba(0,255,163,0) 70%)",
          animation: "aurora-drift-3 32s ease-in-out infinite",
        }}
      />

      {/* Subtle radial vignette */}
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
