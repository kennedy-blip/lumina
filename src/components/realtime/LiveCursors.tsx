"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { useSaaSStore } from "@/store/useSaaSStore";

export function LiveCursors() {
  const cursors = useSaaSStore((s) => s.cursors);
  const tickCursors = useSaaSStore((s) => s.tickCursors);

  useEffect(() => {
    const id = setInterval(tickCursors, 2800);
    return () => clearInterval(id);
  }, [tickCursors]);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 hidden overflow-hidden md:block">
      {cursors.map((c) => (
        <motion.div
          key={c.userId}
          animate={{ left: `${c.x}%`, top: `${c.y}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          className="absolute flex items-start gap-1"
        >
          <MousePointer2
            className="h-4 w-4 drop-shadow"
            style={{ color: c.color, fill: c.color }}
          />
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow"
            style={{ backgroundColor: c.color }}
          >
            {c.name.split(" ")[0]}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
