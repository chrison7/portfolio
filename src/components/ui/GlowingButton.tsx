"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlowingButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function GlowingButton({
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  ...props
}: GlowingButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-xs font-mono tracking-wide",
    md: "px-6 py-3 text-sm font-semibold tracking-wide",
    lg: "px-8 py-4 text-base font-bold tracking-wider",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_20px_rgba(0,229,255,0.35)] hover:shadow-[0_0_35px_rgba(0,229,255,0.6)] border border-cyan-300/30",
    secondary:
      "bg-slate-900/80 backdrop-blur-md text-cyan-300 border border-cyan-500/40 hover:bg-cyan-950/40 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,229,255,0.3)]",
    outline:
      "bg-transparent text-slate-200 border border-purple-500/40 hover:border-purple-400 hover:text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]",
    ghost:
      "bg-transparent text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={twMerge(
        clsx(
          "relative inline-flex items-center justify-center gap-2.5 rounded-full font-mono transition-all duration-300 overflow-hidden cursor-pointer group",
          sizeClasses[size],
          variantClasses[variant],
          className
        )
      )}
      {...props}
    >
      {/* Animated Shimmer Line */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

      {icon && <span className="text-cyan-300 transition-transform duration-300 group-hover:scale-110">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
