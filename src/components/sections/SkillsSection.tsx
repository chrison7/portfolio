"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Brain, ShieldAlert, Code2, Wrench, Terminal, Sparkles, Zap, Lock, Database, Layers, Globe } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categoryIcons: Record<string, React.ReactNode> = {
    "Brain": <Brain className="w-5 h-5" />,
    "ShieldAlert": <ShieldAlert className="w-5 h-5" />,
    "Code2": <Code2 className="w-5 h-5" />,
    "Wrench": <Wrench className="w-5 h-5" />
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <Badge variant="cyan" icon={<Cpu className="w-3.5 h-3.5" />}>
            Technical Arsenal
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Skills & <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Specialized competencies across Artificial Intelligence, Cybersecurity Engineering, Full Stack Web Development, and Tooling.
          </p>
        </div>

        {/* Category Tabs Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-full text-xs font-mono font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_25px_rgba(0,229,255,0.4)] border border-cyan-300/40"
                    : "bg-[#0A0F24]/80 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300"
                }`}
              >
                <span className={isActive ? "text-white" : "text-cyan-400"}>
                  {categoryIcons[cat.icon]}
                </span>
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Category Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Tagline Header for active category */}
          <div className="p-4 rounded-2xl bg-[#0A0F24]/50 border border-slate-800 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {categoryIcons[SKILL_CATEGORIES[activeTab].icon]}
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-white">
                  {SKILL_CATEGORIES[activeTab].title}
                </h3>
                <p className="text-xs font-mono text-cyan-400">
                  {SKILL_CATEGORIES[activeTab].tagline}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
              {SKILL_CATEGORIES[activeTab].skills.length} Core Technologies
            </span>
          </div>

          {/* Skill Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES[activeTab].skills.map((skill, idx) => (
              <GlassCard
                key={idx}
                glowColor="cyan"
                className="p-6 space-y-4 group hover:border-cyan-400/60"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all duration-300">
                      <Zap className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold font-heading text-white group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400">Proficiency Meter</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/60">
                    {skill.level}%
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {skill.description}
                </p>

                {/* Animated Level Bar */}
                <div className="space-y-1 pt-2">
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden p-[1px] border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.05 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full shadow-[0_0_10px_#00E5FF]"
                    />
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
