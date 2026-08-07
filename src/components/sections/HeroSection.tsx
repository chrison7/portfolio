"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, ShieldCheck, Cpu, ArrowRight, FileText, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Badge } from "@/components/ui/Badge";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % PERSONAL_INFO.subtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2"
            >
              <Badge variant="cyan" pulse icon={<Sparkles className="w-3.5 h-3.5" />}>
                {PERSONAL_INFO.status} — {PERSONAL_INFO.availability}
              </Badge>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black font-heading tracking-tight text-white uppercase leading-[1.05]">
                CHRISON <br />
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,229,255,0.4)]">
                  MATHEW JOJU
                </span>
              </h1>
            </motion.div>

            {/* Subtitle Rotator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-10 flex items-center justify-center lg:justify-start"
            >
              <div className="text-lg sm:text-2xl font-mono text-cyan-300 font-bold flex items-center gap-3">
                <span className="text-purple-400">&gt;</span>
                <motion.span
                  key={subtitleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="border-b-2 border-cyan-400/60 pb-0.5"
                >
                  {PERSONAL_INFO.subtitles[subtitleIndex]}
                </motion.span>
                <span className="animate-pulse text-cyan-400">_</span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed"
            >
              {PERSONAL_INFO.bioShort}
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <GlowingButton
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => scrollToSection("projects")}
              >
                View Projects
              </GlowingButton>

              <GlowingButton
                variant="secondary"
                size="lg"
                icon={<FileText className="w-4 h-4" />}
                onClick={onOpenResume}
              >
                Download Resume
              </GlowingButton>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-400">100%</div>
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Cyber Focus</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-purple-400">CyberX</div>
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Cybersecurity</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">B.Sc.</div>
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Math & CS</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Code IDE Terminal & Floating Tech Icons */}
          <div className="lg:col-span-5 relative">
            
            {/* Ambient Background Glow behind Terminal */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-3xl blur-2xl -z-10" />

            {/* IDE Glass Window & Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-[20px] bg-[#0A0F24]/90 border border-cyan-500/30 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,229,255,0.2)] overflow-hidden"
            >
              {/* Top Badge & Status Header Bar */}
              <div className="px-4 py-2 bg-[#050816] border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 font-bold">
                  CyberX Framework
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 font-bold">ONLINE</span>
                </div>
              </div>

              {/* Portrait & Terminal Header */}
              <div className="p-4 bg-[#050816]/90 border-b border-slate-800 flex items-center gap-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border-2 border-cyan-400/60 shadow-[0_0_25px_rgba(0,229,255,0.4)] p-0.5 bg-gradient-to-tr from-cyan-500 to-purple-600">
                  <img
                    src="/portrait.png"
                    alt="Chrison Mathew Joju"
                    className="w-full h-full object-cover rounded-[12px] object-top"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-base text-white">Chrison Mathew Joju</span>
                  </div>
                  <div className="text-[11px] font-mono text-cyan-300 mt-1 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> cyberx.py
                  </div>
                </div>
              </div>

              {/* CyberX Runtime Dashboard Terminal Content */}
              <div className="p-5 font-mono text-xs space-y-3 leading-relaxed text-slate-300">
                
                {/* Terminal Command & Framework Banner */}
                <div className="space-y-2">
                  <div className="text-cyan-300 font-bold flex items-center gap-2">
                    <span className="text-purple-400">$</span> python cyberx.py
                  </div>

                  <div className="text-purple-300 font-bold text-sm pt-0.5">
                    CyberX Framework v2.0
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400 font-bold">[INFO]</span>
                      <span className="text-slate-200">Initializing Security Platform...</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400 font-bold">[INFO]</span>
                      <span className="text-slate-200">Loading Core Modules...</span>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">[OK]</span>
                      <span className="text-slate-200">Threat Intelligence Ready</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">[OK]</span>
                      <span className="text-slate-200">Attack Surface Monitor Ready</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">[OK]</span>
                      <span className="text-slate-200">Vulnerability Assessment Ready</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">[OK]</span>
                      <span className="text-slate-200">SOC Monitor Online</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">[OK]</span>
                      <span className="text-slate-200">AI Security Assistant Ready</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">[OK]</span>
                      <span className="text-slate-200">Incident Reporter Active</span>
                    </div>
                  </div>

                  <div className="pt-2 text-[11px] space-y-0.5 border-t border-slate-800/60 text-slate-400">
                    <div>Environment : <span className="text-cyan-300 font-bold">Kali Linux</span></div>
                    <div>Workspace   : <span className="text-cyan-300 font-bold">CyberX Framework</span></div>
                    <div>Version     : <span className="text-cyan-300 font-bold">2.0.0</span></div>
                  </div>
                </div>

                {/* SECURITY MODULES Section */}
                <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2 text-[11px]">
                  <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    SECURITY MODULES
                  </div>

                  <div className="space-y-1.5 pt-1 font-mono">
                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>Threat Intelligence</span>
                      </div>
                      <span className="text-slate-600 select-none hidden sm:inline">........</span>
                      <span className="text-emerald-400 font-bold">ACTIVE</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>Attack Surface Monitor</span>
                      </div>
                      <span className="text-slate-600 select-none hidden sm:inline">.....</span>
                      <span className="text-emerald-400 font-bold">READY</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>Vulnerability Assessment</span>
                      </div>
                      <span className="text-slate-600 select-none hidden sm:inline">...</span>
                      <span className="text-emerald-400 font-bold">READY</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>SOC Monitor</span>
                      </div>
                      <span className="text-slate-600 select-none hidden sm:inline">................</span>
                      <span className="text-emerald-400 font-bold">ONLINE</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>AI Security Assistant</span>
                      </div>
                      <span className="text-slate-600 select-none hidden sm:inline">......</span>
                      <span className="text-emerald-400 font-bold">ACTIVE</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>Incident Reporter</span>
                      </div>
                      <span className="text-slate-600 select-none hidden sm:inline">..........</span>
                      <span className="text-emerald-400 font-bold">READY</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Telemetry Statistics */}
                <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px] font-mono text-center">
                  <div className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400">Workspace</div>
                    <div className="text-cyan-400 font-bold text-xs mt-0.5">Kali Linux</div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400">Version</div>
                    <div className="text-purple-300 font-bold text-xs mt-0.5">2.0</div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400">Risk Score</div>
                    <div className="text-emerald-400 font-bold text-xs mt-0.5">LOW</div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400">Critical Issues</div>
                    <div className="text-emerald-400 font-bold text-xs mt-0.5">0</div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400">Last Scan</div>
                    <div className="text-cyan-300 font-bold text-xs mt-0.5">Today</div>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Floating Tech Badges around Terminal */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 p-3 rounded-2xl bg-[#0A0F24]/90 border border-cyan-500/40 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.3)] hidden sm:flex items-center gap-2 text-xs font-mono"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>AI Engineering</span>
            </motion.div>

            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 p-3 rounded-2xl bg-[#0A0F24]/90 border border-purple-500/40 text-purple-300 shadow-[0_0_20px_rgba(124,58,237,0.3)] hidden sm:flex items-center gap-2 text-xs font-mono"
            >
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>CyberX Platform</span>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
