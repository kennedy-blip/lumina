"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Smartphone, Terminal, X, CheckCircle2 } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function ApkComingSoonModal() {
  const open = useUIStore((s) => s.apkModalOpen);
  const setOpen = useUIStore((s) => s.setApkModalOpen);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative w-full max-w-md rounded-glass p-6 text-foreground shadow-2xl"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white shadow-lg shadow-[#7C3AED]/30">
              <Smartphone className="h-6 w-6" />
            </div>

            <h3 className="text-xl font-semibold tracking-tight">
              Android APK Coming Soon
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              The signed <code className="rounded bg-foreground/10 px-1.5 py-0.5 text-xs">lumina.apk</code> binary
              hasn&apos;t been published to <code className="rounded bg-foreground/10 px-1.5 py-0.5 text-xs">/public/releases/</code> yet.
            </p>

            <div className="mt-4 space-y-2 rounded-2xl border border-foreground/10 bg-foreground/5 p-3.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <Terminal className="h-3.5 w-3.5 text-[#00D4FF]" />
                Build locally with Capacitor:
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-foreground/80">
                {`npm run build:mobile\nnpx cap sync android\nnpm run apk:debug`}
              </pre>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#00FFA3]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Meanwhile, you can install LUMINA as a PWA right from your browser!</span>
            </div>

            <div className="mt-6 flex justify-end">
              <MagneticButton size="sm" onClick={() => setOpen(false)}>
                Got it
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
