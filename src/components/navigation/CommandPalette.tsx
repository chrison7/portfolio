"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Terminal, Code2, User, Cpu, Award, BookOpen, Mail, FileText, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
}

export function CommandPalette({ isOpen, onClose, onSelectSection }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery("");
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const items = [
    { id: "hero", label: "Home", icon: Terminal, category: "Navigation" },
    { id: "about", label: "About Chrison", icon: User, category: "Navigation" },
    { id: "skills", label: "Skills & Expertise", icon: Cpu, category: "Navigation" },
    { id: "featured", label: "CyberX (Friday) (Featured)", icon: Terminal, category: "Navigation" },
    { id: "projects", label: "Projects Grid", icon: Code2, category: "Navigation" },
    { id: "experience", label: "Experience Timeline", icon: BookOpen, category: "Navigation" },
    { id: "certifications", label: "Certifications", icon: Award, category: "Navigation" },
    { id: "blog", label: "Technical Blog", icon: FileText, category: "Navigation" },
    { id: "contact", label: "Contact Form", icon: Mail, category: "Navigation" },
    { id: "github", label: "GitHub Profile", icon: GithubIcon, category: "External Links", url: PERSONAL_INFO.github },
    { id: "linkedin", label: "LinkedIn Profile", icon: LinkedinIcon, category: "External Links", url: PERSONAL_INFO.linkedin },
  ];

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050816]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-[#0A0F24] border border-cyan-500/30 shadow-[0_0_50px_rgba(0,229,255,0.2)] z-10"
        >
          {/* Input Header */}
          <div className="flex items-center px-4 border-b border-slate-800 bg-[#050816]/50">
            <Search className="w-5 h-5 text-cyan-400 mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search section (e.g. CyberX, Skills, Contact)..."
              className="w-full py-4 text-sm bg-transparent text-white placeholder-slate-400 focus:outline-none font-mono"
              autoFocus
            />
            <button
              onClick={onClose}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2">
            {filteredItems.length === 0 ? (
              <div className="p-6 text-center text-slate-400 text-sm font-mono">
                No commands or sections found matching &quot;{query}&quot;
              </div>
            ) : (
              filteredItems.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (item.url) {
                        window.open(item.url, "_blank");
                      } else {
                        onSelectSection(item.id);
                      }
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/30 border border-transparent text-left transition-all duration-200 group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-900/80 text-cyan-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/20">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-100 group-hover:text-cyan-300">
                          {item.label}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          {item.category}
                        </div>
                      </div>
                    </div>
                    {item.url ? (
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
                    ) : (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 group-hover:bg-cyan-950 group-hover:text-cyan-300">
                        Jump
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#050816] border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">↑↓</kbd> navigate
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 ml-2">↵</kbd> select
            </div>
            <div>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">ESC</kbd> close
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
