"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Clock, ArrowRight, X, Sparkles, User, Tag } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { GlowingButton } from "@/components/ui/GlowingButton";

export function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="purple" icon={<FileText className="w-3.5 h-3.5" />}>
            Technical Insights
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
            Blog & <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Articles</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans">
            In-depth technical writing on AI Operating Systems, Zero-Trust Architecture, and Offensive Security.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <GlassCard
              key={post.id}
              glowColor="purple"
              className="p-6 space-y-5 flex flex-col justify-between group hover:border-purple-400/60"
            >
              <div className="space-y-4">
                {/* Thumbnail Image */}
                <div className="relative h-44 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#0A0F24]/80 text-purple-300 border border-purple-500/40 backdrop-blur-md">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Date & Read Time */}
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                {/* Title & Excerpt */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read Article Trigger */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors font-bold cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>

      {/* Full Article Modal Reader */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-[#050816]/85 backdrop-blur-xl"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl my-8 overflow-hidden rounded-3xl bg-[#0A0F24] border border-purple-500/40 shadow-[0_0_60px_rgba(124,58,237,0.3)] z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#050816]/70 border-b border-slate-800">
                <span className="text-xs font-mono text-purple-400 font-bold">
                  {selectedPost.category} • {selectedPost.readTime}
                </span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
                <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
                  {selectedPost.title}
                </h1>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-400 border-b border-slate-800 pb-4">
                  <span>Author: {selectedPost.author}</span>
                  <span>Date: {selectedPost.date}</span>
                </div>

                <div className="text-slate-200 text-sm sm:text-base leading-relaxed font-sans whitespace-pre-line space-y-4">
                  {selectedPost.content}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
                  {selectedPost.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs font-mono px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-800">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
