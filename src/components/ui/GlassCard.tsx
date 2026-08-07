"use client";

import React, { useRef, useState } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  glowColor?: "cyan" | "purple" | "mixed";
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  className,
  tilt = true,
  glowColor = "cyan",
  hoverEffect = true,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setSpotlightPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });

    if (tilt) {
      const rx = ((y - centerY) / centerY) * -8;
      const ry = ((x - centerX) / centerX) * 8;
      setRotateX(rx);
      setRotateY(ry);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const glowBorder = {
    cyan: "border-cyan-500/30 hover:border-cyan-400/70 hover:shadow-[0_0_30px_rgba(0,229,255,0.25)]",
    purple: "border-purple-500/30 hover:border-purple-400/70 hover:shadow-[0_0_30px_rgba(124,58,237,0.25)]",
    mixed: "border-cyan-500/30 hover:border-cyan-300/80 hover:shadow-[0_0_35px_rgba(0,229,255,0.2),0_0_15px_rgba(124,58,237,0.3)]",
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        scale: hoverEffect && isHovered ? 1.015 : 1,
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      style={{ transformStyle: "preserve-3d" }}
      className={twMerge(
        clsx(
          "relative overflow-hidden rounded-[20px] bg-[#0A0F24]/60 backdrop-blur-xl border transition-all duration-300",
          glowBorder[glowColor],
          className
        )
      )}
      {...props}
    >
      {/* Mouse Spotlight Layer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(600px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(0, 229, 255, 0.12), transparent 40%)`,
        }}
      />

      {/* Subtle Specular Top Border Glow */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      {children}
    </motion.div>
  );
}
