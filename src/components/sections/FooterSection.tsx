"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function FooterSection() {
  return (
    <footer className="relative z-10 border-t border-cyan-500/20 bg-[#03050E] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Brand & Developer Info */}
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-[#0A0F24] rounded-[7px] flex items-center justify-center font-mono font-bold text-xs text-white">
                  {PERSONAL_INFO.initials}
                </div>
              </div>
              <span className="font-heading font-bold text-base text-white tracking-tight">
                Designed & Developed by Chrison Mathew Joju
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Cybersecurity • Full-Stack Development • AI Security
            </p>
          </div>

          {/* Center Copyright */}
          <div className="text-xs font-mono text-slate-400 space-y-1">
            <div>
              Designed & Developed by <span className="text-cyan-300 font-bold">{PERSONAL_INFO.name}</span>
            </div>
            <div className="text-slate-500">
              Built with Next.js, TypeScript, TailwindCSS & Framer Motion. Deployed on Vercel.
            </div>
          </div>

          {/* Right Action Link */}
          <a
            href="https://github.com/chrison7/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-cyan-300 hover:border-cyan-400 transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>GitHub Repository</span>
          </a>

        </div>
      </div>
    </footer>
  );
}
