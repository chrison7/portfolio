"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

interface Screenshot {
  url: string;
  caption: string;
}

interface ProjectGalleryProps {
  screenshots: Screenshot[];
}

export function ProjectGallery({ screenshots }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev !== null ? (prev + 1) % screenshots.length : 0));
    }
  }, [selectedIndex, screenshots.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev !== null ? (prev - 1 + screenshots.length) % screenshots.length : 0));
    }
  }, [selectedIndex, screenshots.length]);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev, handleClose]);

  const activeImage = selectedIndex !== null ? screenshots[selectedIndex] : null;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {screenshots.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(idx)}
            className="group relative h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer shadow-lg hover:border-cyan-500/50"
          >
            <img
              src={item.url}
              alt={item.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-200 line-clamp-1">{item.caption}</span>
                <Maximize2 className="w-4 h-4 text-cyan-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal Enlargement View */}
      <AnimatePresence>
        {activeImage && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#0A0F24] border border-cyan-500/40 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(0,229,255,0.3)] space-y-4 p-4"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 px-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-cyan-300 font-bold">{activeImage.caption}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {selectedIndex + 1} / {screenshots.length}
                  </span>
                </div>
                <button
                  onClick={handleClose}
                  aria-label="Close Lightbox"
                  className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Zoomed Image Container */}
              <div className="relative max-h-[70vh] overflow-hidden rounded-xl bg-slate-950 flex items-center justify-center group">
                <motion.img
                  key={selectedIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={activeImage.url}
                  alt={activeImage.caption}
                  className="w-full h-full object-contain max-h-[68vh]"
                />

                {/* Left/Right Navigation Arrows */}
                {screenshots.length > 1 && (
                  <>
                    <button
                      onClick={handlePrev}
                      aria-label="Previous Screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-400 text-white transition-all cursor-pointer shadow-lg"
                    >
                      <ChevronLeft className="w-6 h-6 text-cyan-400" />
                    </button>
                    <button
                      onClick={handleNext}
                      aria-label="Next Screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-400 text-white transition-all cursor-pointer shadow-lg"
                    >
                      <ChevronRight className="w-6 h-6 text-cyan-400" />
                    </button>
                  </>
                )}
              </div>

              {/* Keyboard Hints Footer */}
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-2 pt-1 border-t border-slate-800/60">
                <span>Use Left / Right arrow keys to navigate</span>
                <span className="hidden sm:inline">Press Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
