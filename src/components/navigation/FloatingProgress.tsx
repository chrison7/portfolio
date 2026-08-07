"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function FloatingProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        const progress = (currentScroll / totalScroll) * 100;
        setScrollProgress(progress);
      }

      if (currentScroll > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-900 z-50 pointer-events-none">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-600 shadow-[0_0_12px_#00E5FF]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2 p-3 rounded-full bg-[#0A0F24]/90 backdrop-blur-xl border border-cyan-500/40 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:border-cyan-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] hover:text-white transition-all cursor-pointer group"
          >
            <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
            <span className="text-xs font-mono font-bold pr-1">
              {Math.round(scrollProgress)}%
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
