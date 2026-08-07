import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Shield, CheckCircle2, Cpu, Wrench, Lightbulb, Sparkles, Layers } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { PROJECTS } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Navbar } from "@/components/navigation/Navbar";
import { FooterSection } from "@/components/sections/FooterSection";
import { ProjectGallery } from "@/components/ui/ProjectGallery";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const details = project.details;

  return (
    <div className="min-h-screen bg-[#050816] text-white relative font-sans selection:bg-cyan-500/30 selection:text-cyan-300">
      <Navbar />

      <main className="pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        {/* Hero Card */}
        <GlassCard className="p-8 sm:p-12 relative overflow-hidden space-y-6 border-cyan-500/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Badge variant="cyan" pulse icon={<Sparkles className="w-3.5 h-3.5" />}>
              {project.category}
            </Badge>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-mono text-white hover:border-cyan-400 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-cyan-400" /> View Repository
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-xs font-mono font-bold text-white shadow-lg hover:shadow-cyan-500/25 transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              )}
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
            {project.title}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {project.longDescription || project.description}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-xs font-mono text-cyan-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Hero Banner Image */}
          <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl mt-6">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </GlassCard>

        {details && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Overview */}
              <GlassCard className="p-8 space-y-4">
                <h2 className="text-xl font-bold font-heading text-white flex items-center gap-3">
                  <Shield className="w-5 h-5 text-cyan-400" /> Project Overview
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {details.overview}
                </p>
              </GlassCard>

              {/* Key Features */}
              <GlassCard className="p-8 space-y-4">
                <h2 className="text-xl font-bold font-heading text-white flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Key Features & Capabilities
                </h2>
                <ul className="space-y-3 font-mono text-xs sm:text-sm text-slate-300">
                  {details.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-cyan-400 font-bold">&gt;</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              {/* System Architecture */}
              <GlassCard className="p-8 space-y-4">
                <h2 className="text-xl font-bold font-heading text-white flex items-center gap-3">
                  <Layers className="w-5 h-5 text-purple-400" /> Architecture & Design
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-mono">
                  {details.architecture}
                </p>
              </GlassCard>

              {/* Interactive Screenshot Gallery */}
              {details.screenshots && details.screenshots.length > 0 && (
                <GlassCard className="p-8 space-y-4">
                  <h2 className="text-xl font-bold font-heading text-white flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-cyan-400" /> Interactive Gallery & Screenshots
                  </h2>
                  <ProjectGallery screenshots={details.screenshots} />
                </GlassCard>
              )}
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-4 space-y-8">
              {/* Technical Challenges */}
              <GlassCard className="p-6 space-y-4 border-amber-500/20">
                <h3 className="text-base font-bold font-heading text-amber-300 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-amber-400" /> Key Challenges
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {details.challenges.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              {/* What I Learned */}
              <GlassCard className="p-6 space-y-4 border-emerald-500/20">
                <h3 className="text-base font-bold font-heading text-emerald-300 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-emerald-400" /> What I Learned
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {details.whatILearned.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              {/* Future Improvements */}
              <GlassCard className="p-6 space-y-4 border-purple-500/20">
                <h3 className="text-base font-bold font-heading text-purple-300 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" /> Future Improvements
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {details.futureImprovements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-purple-400">&gt;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </div>
        )}
      </main>

      <FooterSection />
    </div>
  );
}
