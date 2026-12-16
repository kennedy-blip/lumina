"use client";

import { useState } from "react";
import { Download, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { APK_URL, APK_FILENAME } from "@/lib/constants";
import { useUIStore } from "@/store/useUIStore";
import { isNative } from "@/lib/native";

export function useApkDownload() {
  const [checking, setChecking] = useState(false);
  const setApkModalOpen = useUIStore((s) => s.setApkModalOpen);

  const triggerDownload = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const res = await fetch(APK_URL, { method: "HEAD" });
      if (res.ok) {
        const a = document.createElement("a");
        a.href = APK_URL;
        a.download = APK_FILENAME;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        setApkModalOpen(true);
      }
    } catch {
      setApkModalOpen(true);
    } finally {
      setChecking(false);
    }
  };

  return { triggerDownload, checking };
}

export function FloatingApkButton() {
  const { triggerDownload, checking } = useApkDownload();

  if (isNative()) return null;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 320, damping: 24 }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => void triggerDownload()}
      disabled={checking}
      className="glass-strong fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-foreground shadow-xl md:bottom-6 md:right-6"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#00D4FF] text-white">
        <Smartphone className="h-3.5 w-3.5" />
      </span>
      <span className="hidden sm:inline">
        {checking ? "Checking APK..." : "Download Android APK"}
      </span>
      <Download className="h-3.5 w-3.5 text-[#00D4FF]" />
    </motion.button>
  );
}
