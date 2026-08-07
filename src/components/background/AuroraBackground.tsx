"use client";

import React from "react";
import { motion } from "framer-motion";

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#050816]">
      {/* Primary Cyan Glow Orbs */}
      <motion.div
        className="absolute -top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-[120px]"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary Purple Glow Orbs */}
      <motion.div
        className="absolute top-[30%] -right-[10%] w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[140px]"
        animate={{
          x: [0, -90, 50, 0],
          y: [0, 70, -40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Accent Light Cyan Glow */}
      <motion.div
        className="absolute -bottom-[10%] left-[30%] w-[550px] h-[550px] rounded-full bg-sky-400/10 blur-[130px]"
        animate={{
          x: [0, 60, -70, 0],
          y: [0, -40, 60, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Cyber Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(rgba(0, 229, 255, 0.4) 1px, transparent 1px), linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: `40px 40px, 80px 80px, 80px 80px`
        }}
      />

      {/* Subtle Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050816]/60 to-[#050816]" />
    </div>
  );
}
