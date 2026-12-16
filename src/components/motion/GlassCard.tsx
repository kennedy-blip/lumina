"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
  strong?: boolean;
  children: React.ReactNode;
}

export function GlassCard({
  hover = true,
  strong = false,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -3,
              transition: { type: "spring", stiffness: 380, damping: 26 },
            }
          : undefined
      }
      whileTap={
        hover
          ? {
              scale: 0.992,
              transition: { type: "spring", stiffness: 500, damping: 30 },
            }
          : undefined
      }
      className={cn(
        strong ? "glass-strong" : "glass",
        "rounded-glass p-5 transition-colors duration-200",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
