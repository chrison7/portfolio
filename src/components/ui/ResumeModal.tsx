"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Check, FileText, Mail, MapPin, Award, Terminal, ExternalLink } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCE_TIMELINE, SKILL_CATEGORIES } from "@/data/portfolioData";
import { GlowingButton } from "@/components/ui/GlowingButton";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Chrison_Mathew_Joju_Resume.pdf";
    link.download = "Chrison_Mathew_Joju_Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050816]/85 backdrop-blur-xl"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl my-8 overflow-hidden rounded-3xl bg-[#0A0F24] border border-cyan-500/30 shadow-[0_0_60px_rgba(0,229,255,0.25)] z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#050816]/70 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading">
                  Curriculum Vitae / Resume
                </h3>
                <p className="text-xs font-mono text-cyan-400">
                  {PERSONAL_INFO.name} — {PERSONAL_INFO.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <GlowingButton
                variant="primary"
                size="sm"
                icon={<Download className="w-3.5 h-3.5" />}
                onClick={handleDownload}
              >
                Download PDF
              </GlowingButton>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Document Content View */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* Header Info */}
            <div className="p-6 rounded-2xl bg-[#050816]/60 border border-slate-800/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-white font-heading tracking-tight">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-sm font-mono text-cyan-300">
                    B.Sc. Mathematics & Computer Science Student | Cybersecurity & Full-Stack
                  </p>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-500/50"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Mail className="w-3.5 h-3.5 text-cyan-400" />}
                  <span>{copied ? "Copied Email!" : PERSONAL_INFO.email}</span>
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans pt-2 border-t border-slate-800/60">
                {PERSONAL_INFO.bioLong}
              </p>
            </div>

            {/* Core Competencies */}
            <div>
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Terminal className="w-4 h-4" /> Technical Competencies
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SKILL_CATEGORIES.map((cat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                    <div className="text-xs font-bold text-white mb-2 font-heading">{cat.title}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((s, j) => (
                        <span key={j} className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Education Milestones */}
            <div>
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" /> Career Milestones
              </h4>
              <div className="space-y-3">
                {EXPERIENCE_TIMELINE.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-4">
                    <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 font-mono font-bold text-xs border border-purple-500/30">
                      {item.year}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">{item.title} — <span className="text-slate-400 font-normal">{item.organization}</span></div>
                      <p className="text-xs text-slate-300 mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 bg-[#050816]/90 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Verified Portfolio Artifact</span>
            <GlowingButton variant="primary" size="sm" onClick={handleDownload} icon={<Download className="w-3.5 h-3.5" />}>
              Download Resume
            </GlowingButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
