"use client";

import React from "react";
import { Clock } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" icon={<Clock className="w-3.5 h-3.5" />}>
            Journey & Milestones
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Experience <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Chronological progression from foundational programming to advanced AI operating systems and cybersecurity defense.
          </p>
        </div>

        {/* Vertical Glowing Timeline */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Glowing Center Laser Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500 to-sky-400 -translate-x-1/2 shadow-[0_0_15px_#00E5FF]" />

          {/* Timeline Nodes */}
          <div className="space-y-12 relative">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isFuture = item.status === "future";
              const isCurrent = item.status === "current";

              return (
                <div
                  key={idx}
                  className={`flex flex-col sm:flex-row items-center ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Card Container */}
                  <div className="w-full sm:w-1/2 pl-10 sm:pl-0 sm:px-8">
                    <GlassCard
                      glowColor={isCurrent ? "mixed" : isFuture ? "purple" : "cyan"}
                      className={`p-6 space-y-3 relative border-cyan-500/30 ${
                        isCurrent ? "border-cyan-400 shadow-[0_0_25px_rgba(0,229,255,0.25)]" : ""
                      }`}
                    >
                      {/* Top Year & Status */}
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          {item.year}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Active Focus
                          </span>
                        )}
                        {isFuture && (
                          <span className="text-[10px] font-mono text-purple-300">
                            Upcoming Goal
                          </span>
                        )}
                      </div>

                      {/* Title & Organization */}
                      <div>
                        <h3 className="text-lg font-bold font-heading text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs font-mono text-cyan-400 mt-0.5">
                          {item.organization}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {item.description}
                      </p>

                      {/* Impact Bullets if available */}
                      {item.impactBullets && item.impactBullets.length > 0 && (
                        <ul className="space-y-1.5 pt-1 font-sans text-xs text-slate-300">
                          {item.impactBullets.map((bullet, bulletIdx) => (
                            <li key={bulletIdx} className="flex items-start gap-2">
                              <span className="text-cyan-400 font-bold">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.badges.map((b, bIdx) => (
                          <span
                            key={bIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>

                  {/* Center Pulsing Circle Checkpoint */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0A0F24] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_#00E5FF] z-10">
                    <span className={`w-2.5 h-2.5 rounded-full ${isCurrent ? "bg-emerald-400 animate-ping" : "bg-cyan-400"}`} />
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
