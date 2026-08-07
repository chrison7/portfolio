"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Brain, ShieldAlert, Code2, Wrench, Zap, Terminal } from "lucide-react";
import { SKILL_CATEGORIES, CURRENTLY_LEARNING } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categoryIcons: Record<string, React.ReactNode> = {
    "Brain": <Brain className="w-5 h-5" />,
    "ShieldAlert": <ShieldAlert className="w-5 h-5" />,
    "Code2": <Code2 className="w-5 h-5" />,
    "Wrench": <Wrench className="w-5 h-5" />,
    "Terminal": <Terminal className="w-5 h-5" />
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

        {/* Tech Stack Grid Section */}
        <div className="mt-16 pt-12 border-t border-slate-800/80 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold font-heading text-white flex items-center justify-center gap-2">
              <Code2 className="w-5 h-5 text-cyan-400" /> Complete Core Tech Stack
            </h3>
            <p className="text-xs font-mono text-slate-400">
              Languages, frameworks, databases, penetration testing suites, and ethical hacking platforms
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-5xl mx-auto">
            {[
              { name: "Python", cat: "Language" },
              { name: "PHP", cat: "Backend" },
              { name: "Java", cat: "OOP" },
              { name: "JavaScript", cat: "Frontend" },
              { name: "TypeScript", cat: "Typed JS" },
              { name: "React", cat: "UI Framework" },
              { name: "Next.js", cat: "App Router" },
              { name: "Tailwind CSS", cat: "Styling" },
              { name: "MySQL", cat: "Database" },
              { name: "Linux", cat: "System OS" },
              { name: "Git", cat: "Version Control" },
              { name: "GitHub", cat: "Repositories" },
              { name: "Docker", cat: "Containers" },
              { name: "Kali Linux", cat: "Offensive OS" },
              { name: "Burp Suite", cat: "Web Pentest" },
              { name: "Wireshark", cat: "Packet Audit" },
              { name: "Nmap", cat: "Reconnaissance" },
              { name: "Hack The Box", cat: "Pentest Labs" },
              { name: "TryHackMe", cat: "Security Rooms" },
              { name: "Cisco", cat: "Networking" },
              { name: "Microsoft Learn", cat: "Security Paths" }
            ].map((tech, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-xl bg-[#0A0F24] border border-cyan-500/30 text-xs font-mono text-slate-200 hover:border-cyan-400 hover:text-cyan-300 hover:scale-105 transition-all cursor-default flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="font-bold">{tech.name}</span>
                <span className="text-[10px] text-slate-500">({tech.cat})</span>
              </span>
            ))}
          </div>
        </div>

        {/* Currently Learning Section */}
        <div className="mt-16 pt-12 border-t border-slate-800/80 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold font-heading text-white flex items-center justify-center gap-2">
              <Zap className="w-5 h-5 text-purple-400" /> Currently Learning & Expanding
            </h3>
            <p className="text-xs font-mono text-slate-400">
              Active security research domains, cloud infrastructure, and advanced defense tools
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CURRENTLY_LEARNING.map((item, idx) => (
              <GlassCard
                key={idx}
                className="p-4 text-center space-y-1.5 border-purple-500/20 hover:border-purple-400/60 transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-purple-400 mx-auto animate-pulse" />
                <h4 className="text-xs font-mono font-bold text-white leading-tight">{item.name}</h4>
                <p className="text-[10px] text-slate-400 line-clamp-1">{item.category}</p>
              </GlassCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
