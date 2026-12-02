"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  strength?: number;
  children: React.ReactNode;
}

export function MagneticButton({
  variant = "primary",
  size = "md",
  strength = 0.22,
  className,
  children,
  onClick,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#7C3AED] to-[#00D4FF] text-white shadow-lg shadow-[#7C3AED]/25 hover:shadow-[#7C3AED]/40",
    glass:
      "glass text-foreground hover:bg-white/15 dark:hover:bg-white/12",
    ghost:
      "bg-transparent text-foreground hover:bg-white/10",
  }[variant];

  const sizeClasses = {
    sm: "h-9 px-3.5 text-xs rounded-xl",
    md: "h-11 px-5 text-sm rounded-2xl",
    lg: "h-12 px-7 text-base rounded-2xl",
  }[size];

  return (
    <motion.button
      ref={ref}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 350, damping: 20, mass: 0.4 }}
      whileTap={{ scale: 0.96 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-medium transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        variantClasses,
        sizeClasses,
        className
      )}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
