"use client";

import React, { useState } from "react";
import { Sparkles, Terminal, ExternalLink, CheckCircle2, Mic, Bot, Brain } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { FEATURED_PROJECT, CYBERX_ROADMAP } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Badge } from "@/components/ui/Badge";

export function FeaturedProject() {
  const [activeTab, setActiveTab] = useState<"overview" | "demo">("overview");

  return (
    <section id="featured" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="purple" icon={<Sparkles className="w-3.5 h-3.5" />}>
            Flagship Engineering Project
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Featured <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">Innovation</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Personal cybersecurity toolkit & threat intelligence system architected for vulnerability auditing, network scanning, and payload analysis.
          </p>
        </div>

        {/* Large Featured Card */}
        <GlassCard glowColor="mixed" className="p-8 sm:p-10 border-cyan-500/40 relative overflow-hidden">
          
          {/* Top Banner Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                <Brain className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">
                  {FEATURED_PROJECT.category}
                </span>
                <h3 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight">
                  {FEATURED_PROJECT.title}
                </h3>
              </div>
            </div>

            {/* Quick Action Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeTab === "overview"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Architecture
              </button>
              <button
                onClick={() => setActiveTab("demo")}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeTab === "demo"
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                OS Preview
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-sans font-normal">
                {FEATURED_PROJECT.longDescription}
              </p>

              {/* Core Features Checkmarks */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> Core System Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FEATURED_PROJECT.highlights?.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-2 space-y-2">
                <div className="text-xs font-mono text-slate-400 uppercase">Engineered With:</div>
                <div className="flex flex-wrap gap-2">
                  {FEATURED_PROJECT.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900/90 text-cyan-300 border border-cyan-500/30 shadow-[0_0_10px_rgba(0,229,255,0.1)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800/80">
                <GlowingButton
                  variant="primary"
                  size="md"
                  icon={<GithubIcon className="w-4 h-4" />}
                  onClick={() => window.open(FEATURED_PROJECT.githubUrl, "_blank")}
                >
                  GitHub Repository
                </GlowingButton>

                <GlowingButton
                  variant="secondary"
                  size="md"
                  icon={<ExternalLink className="w-4 h-4" />}
                  onClick={() => window.open(FEATURED_PROJECT.demoUrl, "_blank")}
                >
                  Live Interactive Demo
                </GlowingButton>
              </div>
            </div>

            {/* Right Column: Interactive Simulated OS GUI Mockup */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#050816] border border-cyan-500/40 overflow-hidden shadow-[0_0_40px_rgba(0,229,255,0.2)]">
                
                {/* Mockup Title Bar */}
                <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="ml-2 text-xs font-mono text-cyan-300 font-bold">CyberX (Friday) v1.0</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                    TOOLKIT READY
                  </span>
                </div>

                {/* Simulated Visual OS Interface */}
                <div className="p-6 space-y-4 font-mono text-xs text-slate-300">
                  
                  {/* Voice Wave Visualizer */}
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cyan-400">
                      <Mic className="w-4 h-4 animate-pulse" />
                      <span>Voice Listener Active</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[12, 24, 18, 30, 16, 28, 14, 20].map((h, i) => (
                        <span key={i} className="w-1 bg-cyan-400 rounded-full animate-pulse" style={{ height: `${h}px` }} />
                      ))}
                    </div>
                  </div>

                  {/* AI Agent Status Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-1">
                      <div className="text-[10px] text-cyan-400 flex items-center gap-1">
                        <Bot className="w-3 h-3" /> Module 01: Audit Engine
                      </div>
                      <div className="text-white font-bold text-xs">VULNERABILITY SCAN</div>
                      <div className="text-[10px] text-slate-400">Target: Local Network & Ports</div>
                    </div>

                    <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-1">
                      <div className="text-[10px] text-purple-400 flex items-center gap-1">
                        <Brain className="w-3 h-3" /> Threat Intelligence
                      </div>
                      <div className="text-white font-bold text-xs">100% SECURE</div>
                      <div className="text-[10px] text-slate-400">0 Active Threats Found</div>
                    </div>
                  </div>

                  {/* Code Run Telemetry */}
                  <div className="p-4 rounded-xl bg-[#03050E] border border-slate-800/80 space-y-1.5 text-[11px]">
                    <div className="text-purple-400 font-bold">&gt; cyberx.run_vulnerability_scan()</div>
                    <div className="text-slate-400">[SYSTEM] Executing port scan & packet audit across subnets</div>
                    <div className="text-emerald-400">[SUCCESS] 0 Vulnerabilities Detected • Interfaces Hardened</div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </GlassCard>

        {/* CyberX Development Roadmap Vertical Timeline */}
        <div className="mt-16 pt-12 border-t border-slate-800/80 space-y-8">
          <div className="text-center space-y-2">
            <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <Terminal className="w-4 h-4" /> Development Roadmap
            </h4>
            <h3 className="text-2xl font-bold font-heading text-white">
              CyberX Architecture Evolution
            </h3>
          </div>

          <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-8">
            {CYBERX_ROADMAP.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Status Dot */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-0 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold font-mono transition-all ${
                    item.status === "completed"
                      ? "bg-emerald-500/20 border-emerald-400 text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.4)]"
                      : item.status === "current"
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-400 animate-pulse shadow-[0_0_10px_rgba(0,229,255,0.4)]"
                      : "bg-slate-900 border-slate-700 text-slate-500"
                  }`}
                >
                  {item.status === "completed" ? "✓" : idx + 1}
                </div>

                <GlassCard className="p-5 space-y-2 border-slate-800/80 group-hover:border-cyan-500/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">{item.version}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold border ${
                        item.status === "completed"
                          ? "bg-emerald-950/80 text-emerald-400 border-emerald-500/30"
                          : item.status === "current"
                          ? "bg-cyan-950/80 text-cyan-400 border-cyan-500/30"
                          : "bg-slate-900 text-slate-400 border-slate-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h5 className="text-base font-bold font-heading text-white">{item.title}</h5>
                  <p className="text-xs font-sans text-slate-300 leading-relaxed">{item.description}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
