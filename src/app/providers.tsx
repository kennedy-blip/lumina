"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { useHydrate } from "@/hooks/useHydrate";
import { AuroraBackground } from "@/components/motion/AuroraBackground";
import { SplashScreen } from "@/components/shared/SplashScreen";
import { ApkComingSoonModal } from "@/components/shared/ApkComingSoonModal";
import { FloatingApkButton } from "@/components/shared/ApkDownloadButton";
import { InstallPrompt } from "@/components/shared/InstallPrompt";
import { CommandPalette } from "@/components/shared/CommandPalette";

export function Providers({ children }: { children: React.ReactNode }) {
  useHydrate();

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore SW registration errors in unsupported environments
      });
    }
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <MotionConfig reducedMotion="user">
        <AuroraBackground />
        <SplashScreen />
        {children}
        <FloatingApkButton />
        <ApkComingSoonModal />
        <InstallPrompt />
        <CommandPalette />
        <Toaster
          position="top-right"
          toastOptions={{
            className: "glass-strong text-foreground border-white/15 rounded-2xl",
          }}
        />
      </MotionConfig>
    </ThemeProvider>
  );
}
