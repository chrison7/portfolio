"use client";

import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "purple" | "emerald" | "amber" | "slate";
  icon?: React.ReactNode;
  className?: string;
  pulse?: boolean;
}

export function Badge({
  children,
  variant = "cyan",
  icon,
  className,
  pulse = false,
}: BadgeProps) {
  const variantStyles = {
    cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-[0_0_10px_rgba(0,229,255,0.15)]",
    purple: "bg-purple-500/10 text-purple-300 border-purple-500/30 shadow-[0_0_10px_rgba(124,58,237,0.15)]",
    emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]",
    amber: "bg-amber-500/10 text-amber-300 border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.15)]",
    slate: "bg-slate-800/60 text-slate-300 border-slate-700/60",
  };

  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-all duration-200",
          variantStyles[variant],
          className
        )
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
        </span>
      )}
      {icon && <span className="text-current">{icon}</span>}
      {children}
    </span>
  );
}
