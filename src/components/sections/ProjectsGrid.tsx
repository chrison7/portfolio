"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { PROJECTS } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function ProjectsGrid() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const categories = ["All", "In Development", "Full-Stack Web App", "AI & Web App", "Creative Web Design"];

  const filteredProjects = selectedFilter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <Badge variant="cyan" icon={<Code2 className="w-3.5 h-3.5" />}>
            Portfolio Showcase
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Projects <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            Full-stack web applications, AI platforms, cybersecurity toolkits, and interactive web designs.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                selectedFilter === cat
                  ? "bg-cyan-500 text-black font-bold shadow-[0_0_15px_#00E5FF]"
                  : "bg-[#0A0F24] text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.25 }}
            >
              <GlassCard
                glowColor="cyan"
                className="flex flex-col justify-between p-6 space-y-6 group hover:border-cyan-400/60 shadow-[0_0_20px_rgba(0,229,255,0.1)] hover:shadow-[0_0_30px_rgba(0,229,255,0.25)] transition-all duration-300 h-full"
              >
              <div className="space-y-4">
                {/* Visual Thumbnail */}
                <div className="relative h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F24] via-transparent to-transparent opacity-90" />
                  
                  {/* Category Pill Overlay */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#0A0F24]/80 text-cyan-300 border border-cyan-500/40 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Status Badge Overlay */}
                  {project.status && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-950/90 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                        {project.status}
                      </span>
                    </div>
                  )}
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed mt-2 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-800/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 gap-2">
                <a
                  href={`/projects/${project.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 hover:bg-cyan-500/20 transition-all"
                >
                  <span>Case Study</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4 text-cyan-400" />
                      <span className="hidden sm:inline">Code</span>
                    </a>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs font-mono text-purple-300 hover:text-purple-200 transition-colors"
                      title="View Live Demo"
                    >
                      <span>Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null}
                </div>
              </div>

            </GlassCard>
          </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
