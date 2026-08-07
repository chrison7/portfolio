"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, GraduationCap, ShieldAlert, Cpu, Sparkles, Binary, CheckCircle2, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function AboutSection() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "B.Sc. Mathematics & CS",
      desc: "Strong analytical grounding in discrete math, cryptography, algorithms, and computational logic.",
      color: "cyan"
    },
    {
      icon: Cpu,
      title: "CyberX (Friday) Developer",
      desc: "Architecting personal cybersecurity toolkit for threat intelligence and vulnerability auditing.",
      color: "purple"
    },
    {
      icon: ShieldAlert,
      title: "Offensive Security Specialist",
      desc: "Certified penetration tester skilled in network audits, vulnerability analysis, and Linux hardening.",
      color: "emerald"
    },
    {
      icon: Binary,
      title: "Full Stack Engineer",
      desc: "Building high-throughput web applications with Next.js 15, TypeScript, Node.js, and modern databases.",
      color: "amber"
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" icon={<User className="w-3.5 h-3.5" />}>
            Personal Background
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Who <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">I Am</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Combining rigorous mathematical foundations with cutting-edge AI and cybersecurity engineering.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Cybernetic Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <GlassCard glowColor="mixed" className="p-6 max-w-md w-full text-center relative group">
              {/* Profile Image Wrapper */}
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden p-1 bg-gradient-to-tr from-cyan-500 via-purple-500 to-sky-400 shadow-[0_0_30px_rgba(0,229,255,0.3)]">
                <div className="w-full h-full rounded-[14px] bg-[#050816] flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  
                  {/* Cyber Pattern Visual */}
                  <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#00E5FF_1px,transparent_1px)] [background-size:16px_16px]" />
                  
                  {/* Avatar Initials / Visual Icon */}
                  <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-600/30 border border-cyan-400/40 flex items-center justify-center font-heading font-black text-3xl text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.4)]">
                    {PERSONAL_INFO.initials}
                  </div>

                  <span className="relative z-10 text-xs font-mono text-cyan-300 font-bold mt-3">
                    CHRISON M. JOJU
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Currently Building: CyberX (Friday)</span>
                </div>

                <div className="text-xs font-mono text-slate-400">
                  B.Sc. Math & CS • Security Practitioner
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Bio & Highlight Grid */}
          <div className="lg:col-span-7 space-y-6">
            <GlassCard className="p-8 space-y-4 border-slate-800/80">
              <h3 className="text-2xl font-bold font-heading text-white flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-cyan-400" />
                Innovating at the Intersection of AI & Cyber Defense
              </h3>
              
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                I&apos;m <strong className="text-cyan-300 font-semibold">Chrison Mathew Joju</strong>, a B.Sc. Mathematics & Computer Science student passionate about Artificial Intelligence, Cybersecurity, Ethical Hacking, and Full Stack Development.
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                Currently building <strong className="text-purple-300 font-semibold">CyberX (Friday)</strong>, my personal cybersecurity toolkit, while continuously improving my cybersecurity and software engineering skills through real-world projects.
              </p>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" /> AI Systems
                </span>
                <span className="flex items-center gap-1.5 text-purple-400">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" /> Ethical Hacking
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Full Stack Web
                </span>
              </div>
            </GlassCard>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <GlassCard key={idx} className="p-5 space-y-2 hover:border-cyan-500/50">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold font-heading text-white">{item.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans pl-1">
                      {item.desc}
                    </p>
                  </GlassCard>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
