"use client";

import React, { useEffect, useState } from "react";
import { Code2, ExternalLink, ShieldCheck, Star, GitFork, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { GITHUB_STATS } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { GlowingButton } from "@/components/ui/GlowingButton";

interface ApiRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

export function GithubSection() {
  const [repos, setRepos] = useState<ApiRepo[]>([]);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch("https://api.github.com/users/chrison7/repos?sort=updated&per_page=6");
        if (res.ok) {
          const data: ApiRepo[] = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setRepos(data);
          }
        }
      } catch (err) {
        console.error("Error fetching GitHub repos:", err);
      }
    }
    fetchRepos();
  }, []);

  return (
    <section id="github" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" icon={<GithubIcon className="w-3.5 h-3.5" />}>
            Open Source & Repositories
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            GitHub <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Activity</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Real-time public repositories, full-stack web applications, cybersecurity toolkits, and active codebases.
          </p>
        </div>

        {/* Top Hub Banner Card */}
        <GlassCard glowColor="mixed" className="p-8 mb-12 border-cyan-500/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                <GithubIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-white flex items-center gap-2">
                  @{GITHUB_STATS.username}
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                </h3>
                <p className="text-xs font-mono text-slate-300 mt-1">
                  Full-Stack Development & Cybersecurity Engineering Repository Hub
                </p>
              </div>
            </div>

            <GlowingButton
              variant="primary"
              size="md"
              icon={<ExternalLink className="w-4 h-4" />}
              onClick={() => window.open(GITHUB_STATS.profileUrl, "_blank")}
            >
              Visit GitHub Profile
            </GlowingButton>
          </div>

          {/* Core Tech Stack Badges */}
          <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-slate-400">Primary Ecosystem Languages:</span>
            <div className="flex flex-wrap gap-2">
              {GITHUB_STATS.languages.map((lang, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-800 text-slate-200 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                  {lang.name}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Public Repositories Grid */}
        <div>
          <h3 className="text-lg font-bold font-heading text-white mb-6 flex items-center gap-2">
            <Code2 className="w-4 h-4 text-cyan-400" /> Latest Public Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(repos.length > 0 ? repos : GITHUB_STATS.pinnedRepos.map((r, i) => ({
              id: i,
              name: r.name,
              description: r.description,
              html_url: r.url,
              stargazers_count: 0,
              forks_count: 0,
              language: r.language,
              updated_at: new Date().toISOString()
            }))).map((repo) => (
              <GlassCard
                key={repo.id || repo.name}
                glowColor="cyan"
                className="p-6 space-y-4 group hover:border-cyan-400/60 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <GithubIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold font-mono text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                      >
                        <span className="line-clamp-1">{repo.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                      </a>
                    </div>
                    {repo.language && (
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800 shrink-0">
                        {repo.language}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-2">
                    {repo.description || "Open-source codebase by Chrison Mathew Joju"}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <GitFork className="w-3.5 h-3.5 text-purple-400" /> {repo.forks_count}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 text-[10px] hidden sm:flex">
                      <Calendar className="w-3 h-3" /> {new Date(repo.updated_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <span>Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
