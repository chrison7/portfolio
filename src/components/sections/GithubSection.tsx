"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, GitFork, GitCommit, Flame, Code2, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { GITHUB_STATS } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function GithubSection() {
  // Generate simulated GitHub contribution matrix (52 weeks x 7 days)
  const generateContributionMatrix = () => {
    const weeks = [];
    for (let w = 0; w < 36; w++) {
      const days = [];
      for (let d = 0; d < 7; d++) {
        const level = Math.floor(Math.random() * 5); // 0 to 4
        days.push(level);
      }
      weeks.push(days);
    }
    return weeks;
  };

  const matrix = generateContributionMatrix();

  const getHeatColor = (level: number) => {
    switch (level) {
      case 0: return "bg-slate-900/60 border-slate-800/40";
      case 1: return "bg-cyan-950 border-cyan-800/40";
      case 2: return "bg-cyan-700/60 border-cyan-500/50 shadow-[0_0_5px_rgba(0,229,255,0.3)]";
      case 3: return "bg-cyan-500 border-cyan-400 shadow-[0_0_8px_rgba(0,229,255,0.5)]";
      case 4: return "bg-purple-500 border-purple-400 shadow-[0_0_10px_rgba(124,58,237,0.7)]";
      default: return "bg-slate-900";
    }
  };

  return (
    <section id="github" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" icon={<GithubIcon className="w-3.5 h-3.5" />}>
            Open Source Telemetry
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            GitHub <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Activity</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Real-time contribution frequency, language distribution, and pinned open source repositories.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Contribution Heatmap Card */}
          <GlassCard glowColor="mixed" className="lg:col-span-8 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold font-heading text-white">
                    {GITHUB_STATS.totalContributions} Contributions in the last year
                  </h3>
                  <div className="text-xs font-mono text-cyan-400">
                    @{GITHUB_STATS.username} • Active Commit Streak
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <Flame className="w-4 h-4 fill-amber-400" />
                  <span>{GITHUB_STATS.currentStreak} Days Streak</span>
                </div>
              </div>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto pb-2">
              <div className="inline-flex gap-1.5 min-w-[600px]">
                {matrix.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {week.map((level, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-3 h-3 rounded-[3px] border ${getHeatColor(level)} transition-all hover:scale-125`}
                        title={`Day activity level ${level}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap Legend */}
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
              <span>Less</span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <div key={lvl} className={`w-3 h-3 rounded-[3px] border ${getHeatColor(lvl)}`} />
                ))}
              </div>
              <span>More</span>
            </div>
          </GlassCard>

          {/* Languages Distribution Card */}
          <GlassCard glowColor="purple" className="lg:col-span-4 p-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-300 border border-purple-500/20">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold font-heading text-white">Languages Breakdown</h3>
                <div className="text-xs font-mono text-purple-300">Primary Codebase Metrics</div>
              </div>
            </div>

            {/* Language Progress Bar */}
            <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-900 border border-slate-800 p-[1px]">
              {GITHUB_STATS.languages.map((lang, idx) => (
                <div
                  key={idx}
                  style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  className="h-full first:rounded-l-full last:rounded-r-full"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Language List */}
            <div className="space-y-3 pt-2">
              {GITHUB_STATS.languages.map((lang, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="text-slate-200 font-bold">{lang.name}</span>
                  </div>
                  <span className="text-cyan-400">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>

        {/* Pinned Repositories Grid */}
        <div>
          <h3 className="text-lg font-bold font-heading text-white mb-6 flex items-center gap-2">
            <Star className="w-4 h-4 text-cyan-400" /> Pinned Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GITHUB_STATS.pinnedRepos.map((repo, idx) => (
              <GlassCard
                key={idx}
                glowColor="cyan"
                className="p-6 space-y-4 group hover:border-cyan-400/60"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <GithubIcon className="w-4 h-4 text-cyan-400" />
                    <a
                      href={
                        repo.name === "Hospital-Management-System"
                          ? "https://github.com/chrison7/Hospital-Management-System"
                          : repo.name === "ayurveda_ai"
                          ? "https://github.com/chrison7/ayurveda_ai"
                          : "https://github.com/chrison7"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold font-mono text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                    >
                      <span>{repo.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    </a>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {repo.language}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {repo.description}
                </p>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{repo.stars} stars</span>
                  </div>
                  <div className="flex items-center gap-1 text-cyan-400">
                    <GitFork className="w-3.5 h-3.5" />
                    <span>{repo.forks} forks</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
