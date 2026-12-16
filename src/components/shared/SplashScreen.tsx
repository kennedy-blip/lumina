"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SPLASH_SEEN_KEY } from "@/lib/constants";

export function SplashScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SPLASH_SEEN_KEY) === "1") return;
    setShow(true);
    const t = setTimeout(() => {
      sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
      setShow(false);
    }, 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816] text-white"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] shadow-2xl shadow-[#7C3AED]/40">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-widest">LUMINA</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
